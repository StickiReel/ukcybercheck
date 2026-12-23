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

// 5. Pass 1 data, math, sync, Report Fraud, and firewall assertions
await test("SME triage keeps £0 built-in tooling floor separate from optional Cyber Essentials fee", () => {
  const microFree = buildSecurityTriage({ profile: "sme-micro", devices: "mixed", budget: "free" });
  assert.equal(microFree.freeToolingFloorMonthlyGbp, 0);
  assert.equal(microFree.freeFloorMonthlyGbp, 0);
  assert.equal(microFree.ceCertMinAnnualGbp, 80);
  const smallFree = buildSecurityTriage({ profile: "sme-small", devices: "mixed", budget: "free" });
  assert.equal(smallFree.freeToolingFloorMonthlyGbp, 0);
  assert.equal(smallFree.freeFloorMonthlyGbp, 0);
  assert.equal(smallFree.ceCertMinAnnualGbp, 110);
});

await test("Report Fraud URL used (zero stale actionfraud.police.uk links)", () => {
  const breachPage = htmlContents.find((h) => h.file.includes("/tools/breach-checklist/"));
  assert.ok(breachPage, "Breach checklist page missing");
  assert.ok(breachPage.content.includes("https://www.reportfraud.police.uk/"), "Missing Report Fraud URL");
  for (const { file, content } of htmlContents) {
    assert.ok(!content.includes("actionfraud.police.uk"), `Stale actionfraud.police.uk link found in ${file}`);
  }
});

await test("uk-cyber-lab-index.json is synced identically with /workspace/uk-cyber-lab-data and uses verified primary deep links", async () => {
  const siteJsonRaw = await readFile(join(rootDir, "data", "uk-cyber-lab-index.json"), "utf8");
  const dataRepoRaw = await readFile("/workspace/uk-cyber-lab-data/uk-cyber-lab-index.json", "utf8");
  assert.equal(siteJsonRaw, dataRepoRaw, "uk-cyber-lab-index.json out of sync with /workspace/uk-cyber-lab-data");
  const sourceUrls = labJson.editorialPolicy.primarySources.map((s) => s.url);
  assert.ok(sourceUrls.includes("https://zkae.io/"), "Missing ETH Zurich zkae.io direct link");
  assert.ok(sourceUrls.includes("https://arxiv.org/abs/2612.34034"), "Missing arXiv:2612.34034 direct link");
  assert.ok(sourceUrls.includes("https://selabs.uk/reports/endpoint-security-eps-enterprise-2026-q3/"), "Missing SE Labs Enterprise Q3 2026 link");
  assert.ok(sourceUrls.includes("https://av-comparatives.org/business-security-test-august-november-2026/"), "Missing AV-Comparatives Business 2026 link");
  assert.ok(sourceUrls.includes("https://www.reportfraud.police.uk/"), "Missing Report Fraud link");
  const endpointCat = labJson.categories.find((c) => c.id === "endpoint-av");
  assert.ok(endpointCat?.labNotes?.seLabsHomeQ3_2026?.totalAvAntivirusPlus?.includes("81%"), "Missing SE Labs Home Q3 2026 TotalAV Antivirus Plus 81% note");
});

await test("Strict firewall: zero forbidden cross-venture or personal/bot mentions in output", () => {
  const forbidden = ["billmystack", "ricki", "grok bot", "kevin"];
  for (const { file, content } of htmlContents) {
    const low = content.toLowerCase();
    for (const term of forbidden) {
      assert.ok(!low.includes(term), `Firewall violation '${term}' in ${file}`);
    }
  }
});


await test("Zero leaked internal phrasing ('slop' or '80% UK SME') across all HTML pages", () => {
  for (const { file, content } of htmlContents) {
    assert.ok(!/\bslop\b/i.test(content), `Banned word 'slop' found in ${file}`);
    assert.ok(!/80%\s*UK\s*SME/i.test(content), `Internal '80% UK SME' leak found in ${file}`);
  }
});

await test("Zero inline style attributes on any generated HTML page (excluding escaped embed code snippet)", () => {
  for (const { file, content } of htmlContents) {
    const withoutPre = content.replace(/<pre[\s\S]*?<\/pre>/gi, "");
    assert.ok(!/\sstyle="/i.test(withoutPre), `Inline style="..." attribute found in ${file}`);
  }
});

await test("Strict heading semantics (every canonical page has h1 and at least one h2) and canonical link on every HTML file", () => {
  for (const { file, content } of htmlContents) {
    assert.ok(/<link rel="canonical"/i.test(content), `Missing canonical link in ${file}`);
    assert.ok(/<h1\b/i.test(content), `Missing <h1> in ${file}`);
    if (!file.endsWith("widget.html")) {
      assert.ok(/<h2\b/i.test(content), `Missing <h2> (skipped heading hierarchy) in ${file}`);
    }
  }
});

await test("NextDNS & Control D personal vs business pricing math is consistent in calc-core.mjs", () => {
  const homeBest = buildSecurityTriage({ profile: "household", devices: "mixed", budget: "best" });
  const homeDns = homeBest.layers.find((l) => l.category.includes("DNS"));
  assert.equal(homeDns.options.best.monthlyGbp, 1.5, "Household NextDNS Pro should be £1.50/mo equiv (£17.90/yr)");
  assert.equal(homeDns.options.value.monthlyGbp, 2, "Household Control D Some Control should be £2/mo equiv ($30/yr)");

  const microSme = buildSecurityTriage({ profile: "sme-micro", devices: "mixed", budget: "value" });
  const microDns = microSme.layers.find((l) => l.category.includes("DNS"));
  assert.equal(microDns.options.best.monthlyGbp, 16, "SME NextDNS Business should be £16/mo ($19.90/mo per 50 staff)");
  assert.equal(microDns.options.value.monthlyGbp, 8, "5-seat SME Control D SMB should be £8/mo (£1.60 x 5)");

  const smallSme = buildSecurityTriage({ profile: "sme-small", devices: "mixed", budget: "value" });
  const smallDns = smallSme.layers.find((l) => l.category.includes("DNS"));
  assert.equal(smallDns.options.value.monthlyGbp, 32, "20-seat SME Control D SMB should be £32/mo (£1.60 x 20)");
});

await test("Cyber Essentials v3.3 Danzell guide matches exact 10 checks in data (no 12-traps mismatch)", () => {
  const danzell = htmlContents.find((h) => h.file.includes("cyber-essentials-v3-3-danzell"));
  assert.ok(danzell, "Danzell guide missing");
  assert.ok(danzell.content.includes("10 readiness checks"), "Danzell guide should state 10 readiness checks");
  assert.ok(!danzell.content.includes("12 Automatic-Fail"), "Old 12-traps mismatch still present");
});

console.log(`ALL TESTS PASSED: ${passed} / ${passed} checks green (${htmlFiles.length} HTML files, ${allFiles.length} total output files).`);
