import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  SITE_URL,
  SITE_NAME,
  SITE_TAGLINE,
  VERIFIED_DATE,
  VERIFIED_DATE_HUMAN,
  CONTACT_EMAIL,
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
  const suffix = p.isAffiliate ? ' <span class="tier-tag tier-partner">Partner</span>' : "";
  return `<a href="${escapeHtml(p.url)}" target="_blank" rel="${rel}">${escapeHtml(label)}</a>${suffix}`;
}

export function renderInShort(text, whoFor) {
  return `<section class="in-short" aria-label="Plain-English summary">
    <div class="in-short-label">In plain English</div>
    <p>${text}</p>
    ${whoFor ? `<p class="small-note"><strong>Who this is for:</strong> ${whoFor}</p>` : ""}
  </section>`;
}

export function renderLadderCards(items) {
  return `<div class="ladder-grid">
    ${items.map((item) => {
      const cls = item.tier === "Best-in-Class" ? "tier-best" : item.tier === "Best-Value" ? "tier-value" : "tier-free";
      return `<article class="ladder-card">
        <div class="ladder-card-head">
          <span class="tier-tag ${cls}">${escapeHtml(item.tier)}</span>
        </div>
        <h3 class="ladder-title">${item.titleHtml}</h3>
        <div class="ladder-price">${escapeHtml(item.price)}</div>
        <p class="small-note">${item.plain}</p>
        <div class="ladder-skip"><strong>Who should skip this:</strong> ${item.skip}</div>
      </article>`;
    }).join("")}
  </div>`;
}

export function renderLabProof({ title = "Lab proof, methodology & primary sources", open = false, bodyHtml }) {
  return `<details class="lab-proof" ${open ? "open" : ""}>
    <summary>${escapeHtml(title)}</summary>
    <div class="details-body">${bodyHtml}</div>
  </details>`;
}

export function renderCeCalculatorMarkup({ compact = false } = {}) {
  const headingTag = compact ? "h3" : "h2";
  return `
  <section class="tool-shell" data-ce-calculator aria-label="UK Cyber Essentials Cost, Funding and v3.3 Danzell Readiness Calculator">
    <div class="tool-header">
      <${headingTag}>UK Cyber Essentials Cost, Funding &amp; Readiness Calculator</${headingTag}>
      <span class="tool-header-meta">2026–2027 · GBP (£) + 20% VAT</span>
    </div>
    <div class="tool-body">
      <div class="preset-bar" aria-label="Quick UK business presets">
        <span class="preset-label">Quick examples:</span>
        <button type="button" class="preset-btn" data-ce-preset="micro-first">5-person UK firm (first time)</button>
        <button type="button" class="preset-btn" data-ce-preset="small-nhs">20-person NHS / council bidder (+ Plus)</button>
        <button type="button" class="preset-btn" data-ce-preset="pledge-supplier">Pledge-nominated supplier (£0)</button>
      </div>
      <div class="calc-layout">
        <div>
          <div class="field-group">
            <span class="field-label">1. How many people work for your business?</span>
            <span class="field-hint">Include part-time staff. Official IASME fees are set by headcount band.</span>
            <div class="btn-group" role="group" aria-label="Organisation size">
              <button type="button" class="seg-btn active" data-ce-size="micro" aria-pressed="true">Micro (0–9)</button>
              <button type="button" class="seg-btn" data-ce-size="small" aria-pressed="false">Small (10–49)</button>
              <button type="button" class="seg-btn" data-ce-size="medium" aria-pressed="false">Medium (50–249)</button>
              <button type="button" class="seg-btn" data-ce-size="large" aria-pressed="false">Large (250+)</button>
            </div>
          </div>

          <div class="field-group">
            <span class="field-label">2. Has your business held Cyber Essentials in the last 4 years?</span>
            <div class="btn-group" role="group" aria-label="Held Cyber Essentials in last 4 years">
              <button type="button" class="seg-btn active" data-ce-toggle="heldCeLast4Years" data-val="no" aria-pressed="true">No (first time / &gt;4 yrs)</button>
              <button type="button" class="seg-btn" data-ce-toggle="heldCeLast4Years" data-val="yes" aria-pressed="false">Yes (renewal)</button>
            </div>
          </div>

          <div class="field-group">
            <span class="field-label">3. Has a large client signed up to the Cyber Resilience Pledge offered to nominate you?</span>
            <span class="field-hint">If you are not sure, choose No.</span>
            <div class="btn-group" role="group" aria-label="Cyber Resilience Pledge nominee">
              <button type="button" class="seg-btn active" data-ce-toggle="pledgeNominee" data-val="no" aria-pressed="true">No</button>
              <button type="button" class="seg-btn" data-ce-toggle="pledgeNominee" data-val="yes" aria-pressed="false">Yes (Suppliers Grant to Mar 2029)</button>
            </div>
          </div>

          <div class="field-group">
            <span class="field-label">4. Has anyone specifically asked for Cyber Essentials Plus?</span>
            <span class="field-hint">Plus is the same five controls, checked hands-on by an independent assessor.</span>
            <div class="btn-group" role="group" aria-label="Need Cyber Essentials Plus">
              <button type="button" class="seg-btn active" data-ce-toggle="needPlus" data-val="no" aria-pressed="true">No (Standard CE)</button>
              <button type="button" class="seg-btn" data-ce-toggle="needPlus" data-val="yes" aria-pressed="false">Yes (+ hands-on audit estimate)</button>
            </div>
          </div>

          <div class="field-group">
            <span class="field-label">5. Which of these security basics are already in place? (Requirements v3.3 / Danzell)</span>
            <span class="field-hint">Tick what you already do. Missing an "Auto-fail" item will fail an assessment until fixed.</span>
            <div class="check-list" data-ce-checks></div>
          </div>
        </div>

        <aside class="result-panel" data-ce-result aria-live="polite"></aside>
      </div>
    </div>
  </section>`;
}

export function renderPage({
  path,
  title,
  description,
  bodyHtml,
  breadcrumbs = [],
  showDisclosure = true,
  scripts = [],
  schema = null,
}) {
  const canonical = `${SITE_URL}${path}`;
  const navItems = [
    { href: "/tools/cyber-essentials-calculator/", label: "Cyber Essentials cost" },
    { href: "/tools/security-triage/", label: "Find my security plan" },
    { href: "/guides/cyber-essentials-cost-uk/", label: "Business guides" },
    { href: "/compare/password-managers-uk/", label: "Compare tools" },
    { href: "/methodology/", label: "How we choose" },
    { href: "/tools/breach-checklist/", label: "Scammed or hacked?", urgent: true },
  ];

  const breadcrumbHtml = breadcrumbs.length
    ? `<nav class="breadcrumbs" aria-label="Breadcrumb">${breadcrumbs
        .map((b, idx) =>
          idx === breadcrumbs.length - 1
            ? `<span aria-current="page">${escapeHtml(b.label)}</span>`
            : `<a href="${escapeHtml(b.href)}">${escapeHtml(b.label)}</a> › `
        )
        .join("")}</nav>`
    : "";

  const disclosureHtml = showDisclosure
    ? `<div class="disclosure-bar"><strong>ASA / CMA Disclosure:</strong> ${escapeHtml(ASA_DISCLOSURE_SHORT)} <a href="/disclosure/">Full disclosure &amp; methodology</a>.</div>`
    : "";

  const jsonLd = schema
    ? `<script type="application/ld+json">${JSON.stringify(schema)}</script>`
    : "";

  const scriptTags = [
    '<script src="/assets/js/theme.js" defer></script>',
    ...scripts.map((s) => `<script type="module" src="${escapeHtml(s)}"></script>`),
  ].join("\n  ");

  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <link rel="canonical" href="${escapeHtml(canonical)}" />
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${escapeHtml(canonical)}" />
  <meta property="og:image" content="${escapeHtml(SITE_URL + "/assets/og-image.svg")}" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="stylesheet" href="/assets/styles.css" />
  ${jsonLd}
</head>
<body>
  <a class="skip-link" href="#main">Skip to main content</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="/">
        <img class="brand-mark" src="/assets/favicon.svg" alt="" width="28" height="28" />
        <span>${escapeHtml(SITE_NAME)}</span>
      </a>
      <nav class="site-nav" id="site-nav" aria-label="Main navigation">
        ${navItems
          .map((item) => {
            const current = path === item.href ? ' aria-current="page"' : "";
            const cls = item.urgent ? ' class="nav-urgent"' : "";
            return `<a href="${item.href}"${cls}${current}>${escapeHtml(item.label)}</a>`;
          })
          .join("")}
      </nav>
      <div class="header-controls">
        <button type="button" class="icon-btn" id="theme-toggle" aria-pressed="false" aria-label="Switch to dark mode">Dark</button>
        <button type="button" class="icon-btn menu-toggle" id="nav-toggle" aria-expanded="false" aria-controls="site-nav">Menu</button>
      </div>
    </div>
  </header>

  <div class="utility-bar">
    <div class="container utility-inner">
      <span>Checked ${escapeHtml(VERIFIED_DATE_HUMAN)} · No cookies, no tracking, no sign-up · Independent: nothing is ranked by commission</span>
      <span>Questions or corrections: <a href="mailto:${escapeHtml(CONTACT_EMAIL)}">${escapeHtml(CONTACT_EMAIL)}</a></span>
    </div>
  </div>

  <main id="main">
    <div class="container">
      ${breadcrumbHtml}
      ${disclosureHtml}
      ${bodyHtml}
    </div>
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <p class="footer-heading">${escapeHtml(SITE_NAME)}</p>
          <p>${escapeHtml(SITE_TAGLINE)}</p>
          <p>Contact: <a href="mailto:${escapeHtml(CONTACT_EMAIL)}">${escapeHtml(CONTACT_EMAIL)}</a></p>
        </div>
        <div>
          <p class="footer-heading">Interactive Tools</p>
          <ul class="footer-links">
            <li><a href="/tools/cyber-essentials-calculator/">Cyber Essentials cost calculator</a></li>
            <li><a href="/tools/security-triage/">90-second security plan</a></li>
            <li><a href="/tools/breach-checklist/">Scammed or hacked checklist</a></li>
            <li><a href="/embed/">Free widget for advisers</a></li>
          </ul>
        </div>
        <div>
          <p class="footer-heading">UK Business Guides</p>
          <ul class="footer-links">
            <li><a href="/guides/cyber-essentials-cost-uk/">Cyber Essentials fees 2026–2027</a></li>
            <li><a href="/guides/first-step-fund-75-discount/">75% First Step Fund (to Mar 2027)</a></li>
            <li><a href="/guides/cyber-resilience-pledge-suppliers-grant/">Suppliers Grant (to Mar 2029)</a></li>
            <li><a href="/guides/cyber-essentials-v3-3-danzell/">v3.3 Danzell readiness checks</a></li>
            <li><a href="/guides/cyber-essentials-vs-plus/">Cyber Essentials vs Plus</a></li>
          </ul>
        </div>
        <div>
          <p class="footer-heading">Comparisons &amp; Trust</p>
          <ul class="footer-links">
            <li><a href="/compare/password-managers-uk/">Password managers</a></li>
            <li><a href="/compare/antivirus-endpoint-uk/">Antivirus &amp; endpoint security</a></li>
            <li><a href="/compare/dns-phishing-blocking-uk/">Scam-site blocking (DNS)</a></li>
            <li><a href="/compare/why-no-vpns-or-data-brokers/">What we never recommend</a></li>
            <li><a href="/methodology/">How we choose &amp; lab sources</a></li>
            <li><a href="/disclosure/">Disclosure &amp; privacy</a></li>
            <li><a href="/open-data/">Open lab data (JSON)</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-legal">
        <div><strong>${escapeHtml(NON_ENDORSEMENT)}</strong></div>
        <div>All prices verified in GBP (£) ex-VAT &amp; inc. 20% VAT as of ${escapeHtml(VERIFIED_DATE_HUMAN)}. Zero cookies, zero PII collected, zero third-party ad trackers.</div>
        <div>Editorial independence: every tool is ranked on independent lab tests and plain-English value, never commission. <a href="/disclosure/">Read our full disclosure</a>.</div>
      </div>
    </div>
  </footer>
  ${scriptTags}
</body>
</html>`;
}
