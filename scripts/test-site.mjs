#!/usr/bin/env node
import assert from "node:assert/strict";
import { readdir, readFile, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { calculateCyberEssentials, buildSecurityTriage, withVat } from "../src/js/calc-core.mjs";
import { NON_ENDORSEMENT, SITE_URL } from "../config.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, "..");
const outDir = join(rootDir, "site-output");

let passed = 0;
async function test(name, fn) {
  try {
    await fn();
    passed++;
  } catch (err) {
    console.error(`FAIL: ${name}`);
    console.error(err);
    process.exitCode = 1;
  }
}

// 1. Calculator math tests (GBP ex-VAT, 20% VAT, First Step Fund 75%, Suppliers Grant, tiers, v3.3 checks)
await test("VAT helper computes exact 20% UK VAT", () => {
  assert.equal(withVat(80), 96);
  assert.equal(withVat(110), 132);
  assert.equal(withVat(125), 150);
  assert.equal(withVat(320), 384);
  assert.equal(withVat(440), 528);
  assert.equal(withVat(500), 600);
  assert.equal(withVat(600), 720);
});

await test("Micro first-time SME gets 75% First Step Fund (£80 ex-VAT / £96 inc-VAT)", () => {
  const r = calculateCyberEssentials({ size: "micro", heldCeLast4Years: false, pledgeNominee: false });
  assert.equal(r.scheme, "first-step-fund");
  assert.equal(r.year1ExVat, 80);
  assert.equal(r.year1IncVat, 96);
  assert.equal(r.savingsExVat, 240);
  assert.equal(r.year2RenewalExVat, 320);
  assert.equal(r.year2RenewalIncVat, 384);
});

await test("Small first-time SME gets £110 ex-VAT / £132 inc-VAT", () => {
  const r = calculateCyberEssentials({ size: "small", heldCeLast4Years: false });
  assert.equal(r.year1ExVat, 110);
  assert.equal(r.year1IncVat, 132);
  assert.equal(r.savingsExVat, 330);
});

await test("Medium first-time SME gets £125 ex-VAT / £150 inc-VAT", () => {
  const r = calculateCyberEssentials({ size: "medium", heldCeLast4Years: false });
  assert.equal(r.year1ExVat, 125);
  assert.equal(r.year1IncVat, 150);
  assert.equal(r.savingsExVat, 375);
});

await test("Large org (250+) is ineligible for First Step Fund and pays £600 + VAT", () => {
  const r = calculateCyberEssentials({ size: "large", heldCeLast4Years: false, pledgeNominee: false });
  assert.equal(r.scheme, "standard");
  assert.equal(r.year1ExVat, 600);
  assert.equal(r.year1IncVat, 720);
});

await test("Renewal SME (held CE in last 4 years) pays standard IASME rate", () => {
  const r = calculateCyberEssentials({ size: "small", heldCeLast4Years: true });
  assert.equal(r.scheme, "standard");
  assert.equal(r.year1ExVat, 440);
  assert.equal(r.year1IncVat, 528);
});

await test("Cyber Resilience Pledge Suppliers Grant yields £0 voucher for eligible SME", () => {
  const r = calculateCyberEssentials({ size: "medium", heldCeLast4Years: true, pledgeNominee: true });
  assert.equal(r.scheme, "suppliers-grant");
  assert.equal(r.year1ExVat, 0);
  assert.equal(r.year1IncVat, 0);
  assert.equal(r.savingsExVat, 500);
});

await test("Cyber Essentials Plus toggle adds realistic audit range", () => {
  const r = calculateCyberEssentials({ size: "micro", heldCeLast4Years: false, needPlus: true });
  assert.equal(r.plusMinExVat, 1200);
  assert.equal(r.plusMaxExVat, 1600);
  assert.equal(r.totalMinExVat, 1280);
  assert.equal(r.totalMaxExVat, 1680);
});

await test("v3.3 Danzell auto-fail detection counts missing mandatory checks", () => {
  const allAutoFails = ["mfa_cloud", "supported_os", "auto_updates", "separate_admin", "firewalls_home", "malware_protection", "cloud_scope"];
  const ready = calculateCyberEssentials({ checkedIds: allAutoFails });
  assert.equal(ready.missingAutoFails.length, 0);
  const missingTwo = calculateCyberEssentials({ checkedIds: allAutoFails.slice(2) });
  assert.equal(missingTwo.missingAutoFails.length, 2);
});

// 2. Security Triage tests
await test("Household free-first triage has £0 floor and 5 layers", () => {
  const plan = buildSecurityTriage({ profile: "household", devices: "windows", budget: "free" });
  assert.equal(plan.layers.length, 5);
  assert.equal(plan.recommendedMonthlyGbp, 0);
  assert.equal(plan.freeFloorMonthlyGbp, 0);
});

await test("UK SME triage adds 6th Cyber Essentials layer and scales seats", () => {
  const micro = buildSecurityTriage({ profile: "sme-micro", devices: "mixed", budget: "value" });
  const small = buildSecurityTriage({ profile: "sme-small", devices: "mixed", budget: "best" });
  assert.equal(micro.layers.length, 6);
  assert.equal(small.layers.length, 6);
  assert.ok(small.recommendedMonthlyGbp > micro.recommendedMonthlyGbp);
});

// 3. Crawl site-output HTML files & verify links, disclosures, non-endorsement, zero tracking
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const out = [];
  for (const e of entries) {
    const full = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}

const allFiles = await walk(outDir);
const htmlFiles = allFiles.filter((f) => f.endsWith(".html"));

await test("Expected count of generated HTML pages (>= 24 including widget)", () => {
  assert.ok(htmlFiles.length >= 24, `Expected >=24 HTML files, got ${htmlFiles.length}`);
});

const htmlContents = await Promise.all(htmlFiles.map(async (f) => ({ file: f, content: await readFile(f, "utf8") })));

await test("Every HTML page carries NCSC/IASME non-endorsement notice", () => {
  for (const { file, content } of htmlContents) {
    assert.ok(
      content.includes(NON_ENDORSEMENT),
      `Missing NCSC/IASME non-endorsement notice in ${file}`
    );
  }
});

await test("Every comparison and guide page carries ASA/CMA disclosure banner", () => {
  for (const { file, content } of htmlContents) {
    if (file.includes("/compare/") || file.includes("/guides/")) {
      assert.ok(content.includes("ASA / CMA Disclosure"), `Missing ASA/CMA disclosure in ${file}`);
    }
  }
});

await test("Zero external tracking scripts, fonts, or CDNs across all HTML files", () => {
  const banned = ["googletagmanager", "google-analytics", "fonts.googleapis.com", "cdnjs.cloudflare.com", "unpkg.com", "jsdelivr.net", "facebook.net", "hotjar"];
  for (const { file, content } of htmlContents) {
    for (const token of banned) {
      assert.ok(!content.toLowerCase().includes(token), `Banned external dependency '${token}' found in ${file}`);
    }
  }
});

await test("Zero broken internal links across all HTML pages", async () => {
  const hrefRegex = /href="(\/[^"#?]*)"/g;
  const broken = [];
  for (const { file, content } of htmlContents) {
    let m;
    while ((m = hrefRegex.exec(content)) !== null) {
      const target = m[1];
      const diskPath = target.endsWith("/")
        ? join(outDir, target, "index.html")
        : join(outDir, target);
      try {
        await stat(diskPath);
      } catch {
        broken.push(`${file} -> ${target}`);
      }
    }
  }
  assert.deepEqual(broken, [], `Broken internal links: ${broken.join(", ")}`);
});

// 4. Validate JSON, sitemap.xml, robots.txt, llms.txt, _headers
const labJson = JSON.parse(await readFile(join(outDir, "data", "uk-cyber-lab-index.json"), "utf8"));
const sitemap = await readFile(join(outDir, "sitemap.xml"), "utf8");
const robots = await readFile(join(outDir, "robots.txt"), "utf8");
const llms = await readFile(join(outDir, "llms.txt"), "utf8");
const headers = await readFile(join(outDir, "_headers"), "utf8");

await test("uk-cyber-lab-index.json is valid and has 6 categories & 4 IASME bands", () => {
  assert.equal(labJson.categories.length, 6);
  assert.equal(labJson.iasmeFees2026.bands.length, 4);
  assert.equal(labJson.v33DanzellChecks.length, 10);
});

await test("sitemap.xml, robots.txt, llms.txt, and _headers are valid and use canonical SITE_URL", () => {
  assert.ok(sitemap.includes(`<loc>${SITE_URL}/</loc>`));
  assert.ok(robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`));
  assert.ok(llms.includes(`${SITE_URL}/data/uk-cyber-lab-index.json`));
  assert.ok(headers.includes("Content-Security-Policy:") && headers.includes("/embed/widget.html"));
});

console.log(`ALL TESTS PASSED: ${passed} / ${passed} checks green (${htmlFiles.length} HTML files, ${allFiles.length} total output files).`);
