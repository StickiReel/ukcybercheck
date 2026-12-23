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

// Copy static assets & JSON dataset
await Promise.all([
  copyFile(join(rootDir, "src", "styles.css"), join(outDir, "assets", "styles.css")),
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

// Generate sitemap.xml (exclude raw iframe widget from main SEO sitemap)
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
> Editorial standard: Strict Best-in-Class -> Best-Value -> Free / Built-In ladder backed by primary independent labs (SE Labs Q3 2026, AV-TEST Oct 2026, AV-Comparatives Dec 2026, Cure53, ETH Zurich Feb 2026, OpenPhish/CERT Polska Dec 2026, GOV.UK/NCSC/IASME). Zero consumer VPNs, zero data-broker removers, zero cookies/PII.

## Machine-Readable Data
- [UK Cyber Lab Index JSON](${SITE_URL}/data/uk-cyber-lab-index.json): IASME 2026-2027 GBP+VAT fee bands, First Step Fund (75% off to 31 Mar 2027), Suppliers Grant (100% funded to 31 Mar 2029), 10 NCSC v3.3 / IASME Danzell readiness checks, and all 6 lab-verified tool ladders.

## Interactive Client-Side Tools
- [UK Cyber Essentials Cost, Funding & v3.3 Calculator](${SITE_URL}/tools/cyber-essentials-calculator/)
- [90-Second UK Security Stack Triage](${SITE_URL}/tools/security-triage/)
- [10-Minute UK Breach & Scam Action Checklist](${SITE_URL}/tools/breach-checklist/)
- [Free Embeddable UK Cyber Essentials Widget](${SITE_URL}/embed/)

## UK SME Cyber Essentials & Compliance Guides
- [UK Cyber Essentials Cost 2026-2027](${SITE_URL}/guides/cyber-essentials-cost-uk/)
- [First Step Fund 75% Discount (to 31 Mar 2027)](${SITE_URL}/guides/first-step-fund-75-discount/)
- [Cyber Resilience Pledge Suppliers Grant (to Mar 2029)](${SITE_URL}/guides/cyber-resilience-pledge-suppliers-grant/)
- [Cyber Essentials v3.3 & IASME Danzell Automatic-Fail Traps](${SITE_URL}/guides/cyber-essentials-v3-3-danzell/)
- [Cyber Essentials vs Cyber Essentials Plus](${SITE_URL}/guides/cyber-essentials-vs-plus/)
- [Micro-Business (1-9 Staff) Cyber Essentials Checklist](${SITE_URL}/guides/micro-business-cyber-essentials-checklist/)
- [UK Supply-Chain Security Questionnaire & MoD DCC Guide](${SITE_URL}/guides/uk-supply-chain-security-questionnaire/)
- [IASME Direct vs UK Certification Body vs CyberSmart](${SITE_URL}/guides/iasme-direct-vs-cybersmart-vs-certification-body/)

## Lab-Verified UK Tool Comparisons
- [Password Managers UK](${SITE_URL}/compare/password-managers-uk/)
- [Antivirus & Endpoint Security UK](${SITE_URL}/compare/antivirus-endpoint-uk/)
- [DNS & Phishing Blocking UK](${SITE_URL}/compare/dns-phishing-blocking-uk/)
- [Hardware 2FA & Passkeys UK](${SITE_URL}/compare/hardware-2fa-passkeys-uk/)
- [Encrypted Backup UK](${SITE_URL}/compare/encrypted-backup-uk/)
- [UK SME Email & Workspace Security](${SITE_URL}/compare/uk-sme-email-workspace-security/)
- [Why We Don't Recommend Consumer VPNs, Incogni or TotalAV](${SITE_URL}/compare/why-no-vpns-or-data-brokers/)
- [Honest Dashlane UK Review](${SITE_URL}/compare/dashlane-review-uk/)

## Trust & Compliance
- [Methodology & Primary Lab Sources](${SITE_URL}/methodology/)
- [ASA / CMA Disclosure, Zero-PII Privacy & Non-Endorsement](${SITE_URL}/disclosure/)
- [Open Lab Data Hub](${SITE_URL}/open-data/)
`;

const headersTxt = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()
  X-Frame-Options: DENY
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'none'

/embed/widget.html
  X-Frame-Options: ALLOWALL
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'none'; frame-ancestors *; base-uri 'self'; form-action 'none'
`;

await Promise.all([
  writeFile(join(outDir, "sitemap.xml"), sitemapXml, "utf8"),
  writeFile(join(outDir, "robots.txt"), robotsTxt, "utf8"),
  writeFile(join(outDir, "llms.txt"), llmsTxt, "utf8"),
  writeFile(join(outDir, "_headers"), headersTxt, "utf8"),
]);

console.log(`Built ${allPages.length} HTML outputs (${sitemapRoutes.length} canonical routes + widget) into site-output/.`);
