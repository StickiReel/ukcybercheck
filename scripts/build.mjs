#!/usr/bin/env node
import { mkdir, writeFile, copyFile, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_URL, SITE_NAME, SITE_TAGLINE, VERIFIED_DATE } from "../config.mjs";
import { buildGuidePages } from "./pages-guides.mjs";
import { buildComparePages } from "./pages-compare.mjs";
import { buildCoreAndTrustPages } from "./pages-trust.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, "..");
const outDir = join(rootDir, "site-output");

await rm(outDir, { recursive: true, force: true });
await mkdir(join(outDir, "assets", "js"), { recursive: true });
await mkdir(join(outDir, "data"), { recursive: true });

await Promise.all([
  copyFile(join(rootDir, "src", "styles.css"), join(outDir, "assets", "styles.css")),
  copyFile(join(rootDir, "src", "favicon.svg"), join(outDir, "assets", "favicon.svg")),
  copyFile(join(rootDir, "src", "og-image.svg"), join(outDir, "assets", "og-image.svg")),
  copyFile(join(rootDir, "src", "js", "theme.js"), join(outDir, "assets", "js", "theme.js")),
  copyFile(join(rootDir, "src", "js", "calc-core.mjs"), join(outDir, "assets", "js", "calc-core.mjs")),
  copyFile(join(rootDir, "src", "js", "ce-calculator.js"), join(outDir, "assets", "js", "ce-calculator.js")),
  copyFile(join(rootDir, "src", "js", "security-triage.js"), join(outDir, "assets", "js", "security-triage.js")),
  copyFile(join(rootDir, "src", "js", "breach-checklist.js"), join(outDir, "assets", "js", "breach-checklist.js")),
  copyFile(join(rootDir, "data", "uk-cyber-lab-index.json"), join(outDir, "data", "uk-cyber-lab-index.json")),
]);

const allPages = [
  ...buildCoreAndTrustPages(),
  ...buildGuidePages(),
  ...buildComparePages(),
];

for (const page of allPages) {
  const dest = page.rawFile
    ? join(outDir, page.path.replace(/^\//, ""))
    : join(outDir, page.path.replace(/^\//, ""), "index.html");
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, page.html, "utf8");
}

const sitemapRoutes = allPages.filter((p) => !p.rawFile).map((p) => p.path);
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapRoutes
  .map(
    (route) => `  <url>
    <loc>${SITE_URL}${route}</loc>
    <lastmod>${VERIFIED_DATE}</lastmod>
  </url>`
  )
  .join("\n")}
</urlset>
`;

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

const llmsTxt = `# ${SITE_NAME}
> ${SITE_TAGLINE}
> Canonical: ${SITE_URL}
> Last verified: ${VERIFIED_DATE}

## Open Data
- Lab & Cyber Essentials JSON: ${SITE_URL}/data/uk-cyber-lab-index.json

## Core Tools
- Cyber Essentials Cost & Readiness Calculator: ${SITE_URL}/tools/cyber-essentials-calculator/
- 90-Second UK Security Plan: ${SITE_URL}/tools/security-triage/
- Calm UK Scam & Breach Checklist: ${SITE_URL}/tools/breach-checklist/

## Editorial Policy
- Strict Best-in-Class -> Best-Value -> Free / Built-In ladder.
- Ranked on named independent lab tests (SE Labs, AV-TEST, AV-Comparatives, Cure53, ETH Zurich / USI, arXiv:2612.34034) and GOV.UK / NCSC / IASME primary sources.
- Zero consumer VPN, data-broker removal (Incogni/DeleteMe/Aura), or pay-to-rank recommendations.
`;

const headersFile = `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'none'

/embed/widget.html
  X-Frame-Options: ALLOWALL
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'none'; frame-ancestors *; base-uri 'self'; form-action 'none'
`;

await Promise.all([
  writeFile(join(outDir, "sitemap.xml"), sitemapXml, "utf8"),
  writeFile(join(outDir, "robots.txt"), robotsTxt, "utf8"),
  writeFile(join(outDir, "llms.txt"), llmsTxt, "utf8"),
  writeFile(join(outDir, "_headers"), headersFile, "utf8"),
]);

console.log(`Built ${allPages.length} HTML outputs (${sitemapRoutes.length} canonical routes + widget) into site-output/.`);
