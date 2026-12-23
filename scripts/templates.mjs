import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  SITE_URL,
  SITE_DOMAIN,
  SITE_NAME,
  SITE_TAGLINE,
  VERIFIED_DATE,
  VERIFIED_DATE_HUMAN,
  NON_ENDORSEMENT,
  ASA_DISCLOSURE_SHORT,
} from "../config.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
export const partnersData = JSON.parse(
  readFileSync(join(__dirname, "..", "data", "partners.json"), "utf8")
);
export const labIndexData = JSON.parse(
  readFileSync(join(__dirname, "..", "data", "uk-cyber-lab-index.json"), "utf8")
);

export function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function partnerLink(id, customLabel) {
  const p = partnersData.partners[id];
  if (!p) throw new Error("Unknown partner id: " + id);
  const rel = p.isAffiliate ? "sponsored noopener noreferrer" : "noopener noreferrer";
  const label = customLabel || p.name;
  const suffix = p.isAffiliate ? ' <span class="badge badge-warn" style="font-size:0.68rem;">Partner</span>' : "";
  return `<a href="${escapeHtml(p.url)}" target="_blank" rel="${rel}">${escapeHtml(label)}</a>${suffix}`;
}

export function renderCeCalculatorMarkup({ compact = false } = {}) {
  return `
  <section class="tool-shell" data-ce-calculator aria-label="UK Cyber Essentials Cost, Funding and v3.3 Danzell Readiness Calculator">
    <div class="tool-header">
      <h2>UK Cyber Essentials Cost, Funding &amp; v3.3 Danzell Calculator</h2>
      <span class="badge badge-best">2026–2027 GBP + VAT</span>
    </div>
    <div class="tool-body">
      <div class="calc-layout">
        <div>
          <div class="field-group">
            <span class="field-label">1. UK organisation size (headcount)</span>
            <div class="btn-group" role="group" aria-label="Organisation size">
              <button type="button" class="seg-btn active" data-ce-size="micro" aria-pressed="true">Micro (0–9)</button>
              <button type="button" class="seg-btn" data-ce-size="small" aria-pressed="false">Small (10–49)</button>
              <button type="button" class="seg-btn" data-ce-size="medium" aria-pressed="false">Medium (50–249)</button>
              <button type="button" class="seg-btn" data-ce-size="large" aria-pressed="false">Large (250+)</button>
            </div>
          </div>

          <div class="field-group">
            <span class="field-label">2. Held Cyber Essentials in the last 4 years?</span>
            <div class="btn-group" role="group" aria-label="Held Cyber Essentials in last 4 years">
              <button type="button" class="seg-btn active" data-ce-toggle="heldCeLast4Years" data-val="no" aria-pressed="true">No (First time / &gt;4 yrs)</button>
              <button type="button" class="seg-btn" data-ce-toggle="heldCeLast4Years" data-val="yes" aria-pressed="false">Yes (Renewal)</button>
            </div>
          </div>

          <div class="field-group">
            <span class="field-label">3. Nominated by a Cyber Resilience Pledge signatory?</span>
            <div class="btn-group" role="group" aria-label="Cyber Resilience Pledge nominee">
              <button type="button" class="seg-btn active" data-ce-toggle="pledgeNominee" data-val="no" aria-pressed="true">No</button>
              <button type="button" class="seg-btn" data-ce-toggle="pledgeNominee" data-val="yes" aria-pressed="false">Yes (Suppliers Grant to Mar 2029)</button>
            </div>
          </div>

          <div class="field-group">
            <span class="field-label">4. Do you also need Cyber Essentials Plus (hands-on audit)?</span>
            <div class="btn-group" role="group" aria-label="Need Cyber Essentials Plus">
              <button type="button" class="seg-btn active" data-ce-toggle="needPlus" data-val="no" aria-pressed="true">No (Standard CE)</button>
              <button type="button" class="seg-btn" data-ce-toggle="needPlus" data-val="yes" aria-pressed="false">Yes (+ Audit estimate)</button>
            </div>
          </div>

          ${compact ? "" : `
          <div class="field-group">
            <span class="field-label">5. NCSC v3.3 / IASME Danzell Readiness Check (tick what is in place)</span>
            <div class="check-list" data-ce-checks></div>
          </div>
          `}
        </div>

        <div>
          <div class="result-box">
            <div style="font-size:0.82rem;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:var(--accent);" data-out-scheme>First Step Fund (75% Government Discount)</div>
            <div class="price-big" data-out-year1-ex>£80 + VAT</div>
            <div class="price-sub" data-out-year1-inc>£96 inc. 20% VAT</div>
            <p style="font-size:0.88rem;color:var(--text-muted);margin:10px 0 14px;" data-out-funding-note></p>

            <div class="stat-row"><span>Funding saving</span><strong class="mono" data-out-savings>Save £240 + VAT (75% off)</strong></div>
            <div class="stat-row" data-out-plus-row style="display:none;"><span>Typical CE Plus audit</span><strong class="mono" data-out-plus-range></strong></div>
            <div class="stat-row" data-out-total-row style="display:none;"><span>Estimated Year 1 total</span><strong class="mono" data-out-total-range></strong></div>
            <div class="stat-row"><span>Year 2 renewal (standard rate)</span><span class="mono" data-out-renewal>£320 + VAT (£384 inc. VAT)</span></div>
            ${compact ? "" : `<div class="stat-row"><span>v3.3 Danzell readiness</span><strong data-out-readiness-score>4 / 10 checks met</strong></div>`}

            ${compact ? "" : `<div data-out-flags class="callout callout-warn" style="margin-top:14px;"></div>`}

            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;" class="no-print">
              <button type="button" class="btn-primary" data-ce-share>Copy shareable link</button>
              ${compact
                ? `<a class="btn-secondary" href="${SITE_URL}/tools/cyber-essentials-calculator/" target="_top">Full v3.3 checklist &rarr;</a>`
                : `<a class="btn-secondary" href="/guides/iasme-direct-vs-cybersmart-vs-certification-body/">Compare DIY vs CyberSmart &rarr;</a>`}
            </div>
          </div>

          ${compact ? "" : `
          <div class="card" style="margin-top:14px;">
            <h3 style="margin-top:0;font-size:1rem;">3-Tier Execution Ladder (Zero Sponsor Bias)</h3>
            <ul style="margin:0;padding-left:18px;font-size:0.88rem;display:flex;flex-direction:column;gap:6px;">
              <li><span class="badge badge-free">Lowest Cost</span> <strong>IASME Direct</strong> — Official £80–£125 + VAT (First Step Fund) or £0 (Suppliers Grant). Best if you have basic IT confidence.</li>
              <li><span class="badge badge-value">Best-Value</span> <strong>Independent UK Certification Body</strong> — Human UK assessor reviews your Danzell answers before submission and runs CE Plus audits.</li>
              <li><span class="badge badge-best">Best-in-Class</span> <strong>${partnerLink("cybersmart", "CyberSmart")}</strong> — Guided UK platform + continuous endpoint compliance checks (~£500–£1,500+/yr).</li>
            </ul>
          </div>
          `}
        </div>
      </div>
    </div>
  </section>`;
}

export function renderPage({
  title,
  description,
  path,
  body,
  section = "",
  showDisclosure = false,
  scripts = [],
  jsonLd = [],
  breadcrumbs = [],
}) {
  const canonical = SITE_URL + path;
  const fullTitle = path === "/" ? `${SITE_NAME} — ${title}` : `${title} | ${SITE_NAME}`;

  const ldScripts = jsonLd
    .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
    .join("\n  ");

  const bcHtml = breadcrumbs.length
    ? `<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> ${breadcrumbs
        .map((b) => (b.href ? `&rsaquo; <a href="${b.href}">${escapeHtml(b.label)}</a>` : `&rsaquo; <span>${escapeHtml(b.label)}</span>`))
        .join(" ")}</nav>`
    : "";

  const disclosureHtml = showDisclosure
    ? `<div class="disclosure-bar" role="note"><strong>ASA / CMA Disclosure:</strong> ${escapeHtml(ASA_DISCLOSURE_SHORT)} <a href="/disclosure/">Full disclosure &amp; methodology</a>.</div>`
    : "";

  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(fullTitle)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <link rel="canonical" href="${escapeHtml(canonical)}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />
  <meta property="og:title" content="${escapeHtml(fullTitle)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${escapeHtml(canonical)}" />
  <meta property="og:locale" content="en_GB" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escapeHtml(fullTitle)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <link rel="stylesheet" href="/assets/styles.css" />
  ${ldScripts}
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="/">
        <span class="brand-mark" aria-hidden="true">UK</span>
        <span>${escapeHtml(SITE_NAME)}</span>
      </a>
      <nav class="site-nav" aria-label="Primary">
        <a href="/tools/cyber-essentials-calculator/" ${section === "ce-calc" ? 'aria-current="page"' : ""}>CE Calculator</a>
        <a href="/tools/security-triage/" ${section === "triage" ? 'aria-current="page"' : ""}>90s Stack Triage</a>
        <a href="/tools/breach-checklist/" ${section === "breach" ? 'aria-current="page"' : ""}>Breach Checklist</a>
        <a href="/guides/cyber-essentials-cost-uk/" ${section === "guides" ? 'aria-current="page"' : ""}>UK SME Guides</a>
        <a href="/compare/password-managers-uk/" ${section === "compare" ? 'aria-current="page"' : ""}>Lab Comparisons</a>
        <a href="/methodology/" ${section === "trust" ? 'aria-current="page"' : ""}>Methodology</a>
        <button type="button" class="theme-btn" id="theme-toggle" aria-pressed="false">Dark mode</button>
      </nav>
    </div>
  </header>

  <div class="trust-strip">
    <div class="container trust-strip-inner">
      <div class="trust-pills">
        <span class="trust-pill">Verified ${escapeHtml(VERIFIED_DATE_HUMAN)}</span>
        <span class="trust-pill">Zero cookies &bull; Zero tracking &bull; Zero PII</span>
        <span class="trust-pill">No VPN or scareware slop</span>
      </div>
      <div><a href="/open-data/">Open Lab JSON</a> &middot; <a href="/embed/">Free SME Widget</a></div>
    </div>
  </div>

  <main id="main-content">
    <div class="container">
      ${bcHtml}
      ${disclosureHtml}
    </div>
    ${body}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <h4>${escapeHtml(SITE_NAME)}</h4>
          <p style="margin:0;color:#94a3b8;">${escapeHtml(SITE_TAGLINE)}. 80% UK SME compliance &amp; tooling, 20% UK household essentials.</p>
        </div>
        <div>
          <h4>Interactive Tools</h4>
          <ul>
            <li><a href="/tools/cyber-essentials-calculator/">Cyber Essentials Cost &amp; v3.3 Calculator</a></li>
            <li><a href="/tools/security-triage/">90-Second UK Security Stack Triage</a></li>
            <li><a href="/tools/breach-checklist/">10-Minute UK Breach &amp; Scam Checklist</a></li>
            <li><a href="/embed/">Embeddable UK SME Widget</a></li>
          </ul>
        </div>
        <div>
          <h4>UK SME Guides</h4>
          <ul>
            <li><a href="/guides/cyber-essentials-cost-uk/">Cyber Essentials Cost 2026–2027</a></li>
            <li><a href="/guides/first-step-fund-75-discount/">First Step Fund (75% Off)</a></li>
            <li><a href="/guides/cyber-resilience-pledge-suppliers-grant/">Suppliers Grant (to Mar 2029)</a></li>
            <li><a href="/guides/cyber-essentials-v3-3-danzell/">v3.3 &amp; IASME Danzell Traps</a></li>
          </ul>
        </div>
        <div>
          <h4>Lab Comparisons &amp; Trust</h4>
          <ul>
            <li><a href="/compare/password-managers-uk/">Password Managers UK</a></li>
            <li><a href="/compare/antivirus-endpoint-uk/">Antivirus &amp; Endpoint UK</a></li>
            <li><a href="/compare/why-no-vpns-or-data-brokers/">Why No VPNs or Incogni</a></li>
            <li><a href="/methodology/">Methodology &amp; Primary Labs</a></li>
            <li><a href="/disclosure/">ASA / CMA Disclosure &amp; Privacy</a></li>
            <li><a href="/open-data/">Open Lab Data (/llms.txt)</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-legal">
        <div><strong>${escapeHtml(NON_ENDORSEMENT)}</strong></div>
        <div>All prices verified in GBP (&pound;) ex-VAT &amp; inc. 20% VAT as of ${escapeHtml(VERIFIED_DATE_HUMAN)}. Zero cookies, zero PII collected, zero third-party ad trackers.</div>
        <div>Canonical: ${escapeHtml(SITE_DOMAIN)} &middot; <a href="/data/uk-cyber-lab-index.json">uk-cyber-lab-index.json</a> &middot; <a href="/llms.txt">llms.txt</a></div>
      </div>
    </div>
  </footer>

  <script src="/assets/js/theme.js" defer></script>
  ${scripts.map((s) => `<script type="module" src="${s}"></script>`).join("\n  ")}
</body>
</html>`;
}
