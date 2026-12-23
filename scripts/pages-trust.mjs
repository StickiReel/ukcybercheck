import { renderPage, renderCeCalculatorMarkup, partnerLink, labIndexData } from "./templates.mjs";
import { SITE_URL, SITE_NAME, VERIFIED_DATE, VERIFIED_DATE_HUMAN, NON_ENDORSEMENT } from "../config.mjs";

export function buildCoreAndTrustPages() {
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "UK Cyber Essentials Cost, Funding & v3.3 Danzell Calculator",
    url: SITE_URL + "/tools/cyber-essentials-calculator/",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any (Client-side Web)",
    offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
  };

  const datasetSchema = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "UK Cyber Lab Index (uk-cyber-lab-index.json)",
    description: "Structured UK Cyber Essentials GBP+VAT fees, GOV.UK funding deadlines, v3.3 Danzell checks, and primary independent security lab rankings.",
    url: SITE_URL + "/data/uk-cyber-lab-index.json",
    license: "https://creativecommons.org/licenses/by/4.0/",
    dateModified: VERIFIED_DATE,
  };

  const homeHtml = renderPage({
    title: "Independent UK Cyber Essentials Calculator & Lab-Verified Security Guide",
    description: "Zero-fluff UK cyber security guide (80% UK SME, 20% UK Household). Calculate exact 2026–2027 Cyber Essentials GBP+VAT fees, 75% First Step Fund eligibility, and lab-verified Best-in-Class to Free security stacks.",
    path: "/",
    section: "home",
    showDisclosure: false,
    scripts: ["/assets/js/ce-calculator.js"],
    jsonLd: [webAppSchema, datasetSchema],
    body: `
    <section class="hero">
      <div class="container">
        <span class="hero-kicker">80% UK SME Compliance &amp; Tooling &middot; 20% UK Household Essentials</span>
        <h1>Straight UK cyber security &mdash; lab-verified, zero sponsor slop.</h1>
        <p class="lead">Check exact 2026–2027 <strong>Cyber Essentials GBP + VAT fees</strong>, test your <strong>NCSC v3.3 / IASME Danzell</strong> readiness, and build a <strong>Best-in-Class &rarr; Best-Value &rarr; Free</strong> stack backed by SE Labs, AV-TEST, Cure53, and GOV.UK data. No email gate. No VPN fluff.</p>

        ${renderCeCalculatorMarkup()}
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2>3 Free Client-Side UK Tools (Zero PII, Zero Login)</h2>
        <div class="grid-3">
          <a class="card card-link" href="/tools/cyber-essentials-calculator/">
            <span class="badge badge-best">UK SMEs</span>
            <h3 style="margin-top:8px;">Cyber Essentials Cost &amp; v3.3 Calculator</h3>
            <p style="font-size:0.9rem;color:var(--text-muted);margin:0;">Models all 4 IASME bands, 75% First Step Fund (to 31 Mar 2027), Suppliers Grant (to Mar 2029), CE Plus audits, and 10 Danzell auto-fail checks.</p>
          </a>
          <a class="card card-link" href="/tools/security-triage/">
            <span class="badge badge-value">SMEs &amp; Households</span>
            <h3 style="margin-top:8px;">90-Second UK Security Stack Triage</h3>
            <p style="font-size:0.9rem;color:var(--text-muted);margin:0;">Pick your profile, devices, and budget to get a printable Best-in-Class &rarr; Best-Value &rarr; Free UK security stack with exact lab citations.</p>
          </a>
          <a class="card card-link" href="/tools/breach-checklist/">
            <span class="badge badge-danger">Emergency Action</span>
            <h3 style="margin-top:8px;">10-Minute UK Breach &amp; Scam Checklist</h3>
            <p style="font-size:0.9rem;color:var(--text-muted);margin:0;">Step-by-step UK triage covering 159, 7726, report@phishing.gov.uk, Report Fraud, CIFAS, HIBP, and the ICO 72-hour UK GDPR rule.</p>
          </a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid-2">
          <div>
            <h2>UK SME Cyber Essentials Guides</h2>
            <ul>
              <li><a href="/guides/cyber-essentials-cost-uk/">UK Cyber Essentials Cost 2026–2027 (All 4 Bands + VAT)</a></li>
              <li><a href="/guides/first-step-fund-75-discount/">First Step Fund (75% Off) Eligibility &amp; 31 March 2027 Deadline</a></li>
              <li><a href="/guides/cyber-resilience-pledge-suppliers-grant/">Cyber Resilience Pledge Suppliers Grant (Open to March 2029)</a></li>
              <li><a href="/guides/cyber-essentials-v3-3-danzell/">Cyber Essentials v3.3 &amp; IASME Danzell: 12 Automatic-Fail Traps</a></li>
              <li><a href="/guides/cyber-essentials-vs-plus/">Cyber Essentials vs Cyber Essentials Plus: When You Need the Audit</a></li>
              <li><a href="/guides/micro-business-cyber-essentials-checklist/">Micro-Business (1–9 Staff) Cyber Essentials Checklist</a></li>
              <li><a href="/guides/uk-supply-chain-security-questionnaire/">UK Supply-Chain Security Questionnaire &amp; MoD DCC Guide</a></li>
              <li><a href="/guides/iasme-direct-vs-cybersmart-vs-certification-body/">IASME Direct vs UK Certification Body vs CyberSmart</a></li>
            </ul>
          </div>
          <div>
            <h2>Lab-Verified Tool Comparisons</h2>
            <ul>
              <li><a href="/compare/password-managers-uk/">Best Password Managers UK (Cure53 &amp; ETH Zurich Feb 2026)</a></li>
              <li><a href="/compare/antivirus-endpoint-uk/">Best Antivirus &amp; Endpoint UK (SE Labs Q3 2026 vs Hype)</a></li>
              <li><a href="/compare/dns-phishing-blocking-uk/">Best DNS &amp; Phishing Blocking UK (OpenPhish &amp; CERT Polska)</a></li>
              <li><a href="/compare/hardware-2fa-passkeys-uk/">Best Hardware 2FA Keys &amp; Passkeys UK (YubiKey, Nitrokey, Token2)</a></li>
              <li><a href="/compare/encrypted-backup-uk/">Best Encrypted Cloud Backup UK (Backblaze, Tresorit, Proton, USB)</a></li>
              <li><a href="/compare/uk-sme-email-workspace-security/">UK SME Email &amp; Workspace Security (M365 vs Google vs Proton)</a></li>
              <li><a href="/compare/why-no-vpns-or-data-brokers/">Why We Don't Recommend Consumer VPNs, Incogni, or TotalAV</a></li>
              <li><a href="/compare/dashlane-review-uk/">Honest Dashlane UK Review (Dec 2026)</a></li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="callout">
          <strong>Our Zero-Slop Pledge:</strong> Every recommendation follows a strict <code>Best-in-Class &rarr; Best-Value &rarr; Free / Built-In</code> ladder backed by named primary labs (SE Labs, AV-TEST, AV-Comparatives, Cure53, ETH Zurich, OpenPhish/CERT Polska, NCSC/IASME). We never rank by commission, never push consumer VPNs or data-broker removers, and collect zero personal data. <a href="/methodology/">Read our methodology</a> &middot; <a href="/disclosure/">ASA / CMA disclosure</a>.
        </div>
      </div>
    </section>`,
  });

  const ceToolHtml = renderPage({
    title: "UK Cyber Essentials Cost, Funding & v3.3 Danzell Readiness Calculator",
    description: "Interactive UK Cyber Essentials calculator: exact 2026–2027 GBP ex-VAT & inc-VAT fees, 75% First Step Fund (to 31 Mar 2027), Suppliers Grant (to Mar 2029), CE Plus audits, and 10 v3.3 Danzell checks.",
    path: "/tools/cyber-essentials-calculator/",
    section: "ce-calc",
    showDisclosure: true,
    scripts: ["/assets/js/ce-calculator.js"],
    jsonLd: [webAppSchema],
    breadcrumbs: [{ label: "Interactive Tools" }, { label: "Cyber Essentials Calculator" }],
    body: `
    <div class="container">
      <h1>UK Cyber Essentials Cost, Funding &amp; v3.3 Readiness Calculator</h1>
      <p class="lead">Model your exact official IASME self-assessment fee in GBP ex-VAT and inc. 20% VAT, check automatic eligibility for the 75% First Step Fund or 100% Suppliers Grant, and spot NCSC v3.3 / IASME Danzell automatic-fail traps before paying.</p>
      ${renderCeCalculatorMarkup()}
    </div>`,
  });

  const triageToolHtml = renderPage({
    title: "90-Second UK Security Stack Triage (Best-in-Class → Best-Value → Free)",
    description: "Build a tailored, printable UK security stack for your SME or household in 90 seconds — with primary lab citations and GBP monthly/annual estimates.",
    path: "/tools/security-triage/",
    section: "triage",
    showDisclosure: true,
    scripts: ["/assets/js/security-triage.js"],
    breadcrumbs: [{ label: "Interactive Tools" }, { label: "90-Second UK Security Stack Triage" }],
    body: `
    <div class="container" data-security-triage>
      <h1 style="margin-bottom:6px;">90-Second UK Security Stack Triage</h1>
      <p class="lead" style="margin-bottom:12px;font-size:0.98rem;">Select your profile, devices, and budget. Every layer shows the full <strong>Best-in-Class &rarr; Best-Value &rarr; Free / Built-In</strong> ladder with primary lab citations and GBP estimates.</p>

      <section class="tool-shell" style="margin:12px 0 16px;">
        <div class="tool-header" style="padding:11px 18px;">
          <h2>Configure Your UK Profile</h2>
          <span class="badge badge-best">100% Client-Side &middot; Zero PII</span>
        </div>
        <div class="tool-body" style="padding:14px 18px;">
          <div class="grid-3">
            <div class="field-group">
              <span class="field-label">1. Who is this for?</span>
              <div class="btn-group">
                <button type="button" class="seg-btn" data-tr-key="profile" data-val="household">UK Household</button>
                <button type="button" class="seg-btn" data-tr-key="profile" data-val="sole-trader">Sole Trader</button>
                <button type="button" class="seg-btn active" data-tr-key="profile" data-val="sme-micro">UK SME (2–9)</button>
                <button type="button" class="seg-btn" data-tr-key="profile" data-val="sme-small">UK SME (10–49)</button>
              </div>
            </div>
            <div class="field-group">
              <span class="field-label">2. Main devices</span>
              <div class="btn-group">
                <button type="button" class="seg-btn" data-tr-key="devices" data-val="windows">Windows</button>
                <button type="button" class="seg-btn" data-tr-key="devices" data-val="mac">macOS</button>
                <button type="button" class="seg-btn active" data-tr-key="devices" data-val="mixed">Mixed + Mobile</button>
              </div>
            </div>
            <div class="field-group">
              <span class="field-label">3. Budget sensitivity</span>
              <div class="btn-group">
                <button type="button" class="seg-btn" data-tr-key="budget" data-val="free">Free / Built-In First</button>
                <button type="button" class="seg-btn active" data-tr-key="budget" data-val="value">Best-Value Balance</button>
                <button type="button" class="seg-btn" data-tr-key="budget" data-val="best">Best-in-Class</button>
              </div>
            </div>
          </div>

          <div class="result-box" style="margin-top:12px;">
            <div data-tr-summary></div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;" class="no-print">
              <button type="button" class="btn-primary" data-tr-share>Copy shareable plan link</button>
              <button type="button" class="btn-secondary" data-tr-print>Print 1-page plan</button>
            </div>
          </div>
        </div>
      </section>

      <div data-tr-output></div>
    </div>`,
  });

  const breachToolHtml = renderPage({
    title: "10-Minute UK Breach & Scam Action Checklist (159, 7726, NCSC, CIFAS, ICO)",
    description: "Interactive UK incident response checklist for phishing clicks, bank scams, leaked passwords, lost phones, and UK SME ransomware / UK GDPR 72-hour ICO reporting.",
    path: "/tools/breach-checklist/",
    section: "breach",
    showDisclosure: false,
    scripts: ["/assets/js/breach-checklist.js"],
    breadcrumbs: [{ label: "Interactive Tools" }, { label: "10-Minute UK Breach & Scam Checklist" }],
    body: `
    <div class="container-narrow" data-breach-checklist>
      <h1>10-Minute UK Breach &amp; Scam Action Checklist</h1>
      <p class="lead">Stay calm and work in priority order. Everything runs locally in your browser — nothing you tick is sent anywhere.</p>

      <div class="btn-group" style="margin-bottom:18px;" role="tablist" aria-label="Incident scenario">
        <button type="button" class="seg-btn active" data-br-tab="bank" aria-pressed="true">Gave Bank / Card Details</button>
        <button type="button" class="seg-btn" data-br-tab="phishing" aria-pressed="false">Clicked Phishing Link</button>
        <button type="button" class="seg-btn" data-br-tab="breach" aria-pressed="false">Password / Data Breach</button>
        <button type="button" class="seg-btn" data-br-tab="phone" aria-pressed="false">Lost / Stolen Phone</button>
        <button type="button" class="seg-btn" data-br-tab="sme" aria-pressed="false">UK SME Ransomware / GDPR</button>
      </div>

      <section class="card" data-br-content></section>

      <div class="card" style="margin-top:20px;">
        <h2 style="margin-top:0;">Official UK Emergency Contacts (Bookmark These)</h2>
        <ul>
          <li><strong>159 (Stop Scams UK):</strong> Short-code hotline connecting straight to participating UK banks' genuine fraud teams.</li>
          <li><strong>7726 (NCSC / UK Networks):</strong> Forward suspicious SMS texts for free (spells SPAM on a keypad).</li>
          <li><strong>report@phishing.gov.uk:</strong> Forward suspicious emails to the NCSC Suspicious Email Reporting Service.</li>
          <li><strong>Report Fraud / Action Fraud:</strong> <a href="https://www.actionfraud.police.uk/" target="_blank" rel="noopener noreferrer">actionfraud.police.uk</a> or <strong>0300 123 2040</strong>.</li>
          <li><strong>ICO (UK SME 72-hour UK GDPR breach rule):</strong> <a href="https://ico.org.uk/for-organisations/report-a-breach/" target="_blank" rel="noopener noreferrer">ico.org.uk</a> or <strong>0303 123 1113</strong>.</li>
          <li><strong>CIFAS Protective Registration:</strong> <a href="https://www.cifas.org.uk/pr" target="_blank" rel="noopener noreferrer">cifas.org.uk/pr</a> (~£30 for 2 years identity-theft alert).</li>
          <li><strong>Have I Been Pwned:</strong> <a href="https://haveibeenpwned.com/" target="_blank" rel="noopener noreferrer">haveibeenpwned.com</a> (free breach lookup).</li>
        </ul>
      </div>
    </div>`,
  });

  const methodologyHtml = renderPage({
    title: "Methodology, Primary Lab Sources & Editorial Independence Charter",
    description: "Exactly how UK Cyber Check evaluates tools using SE Labs, AV-TEST, AV-Comparatives, Cure53, ETH Zurich, OpenPhish/CERT Polska, and GOV.UK/IASME primary data.",
    path: "/methodology/",
    section: "trust",
    showDisclosure: false,
    breadcrumbs: [{ label: "Methodology & Primary Labs" }],
    body: `
    <article class="container-narrow">
      <span class="hero-kicker">Editorial Charter &middot; Verified ${VERIFIED_DATE_HUMAN}</span>
      <h1>Methodology &amp; Primary Lab Sources</h1>
      <p class="lead">Every tool on ${SITE_NAME} is ranked on a strict <strong>Best-in-Class &rarr; Best-Value &rarr; Free / Built-In</strong> ladder. Affiliate commission never influences rank, and £0 tools sit proudly on every page.</p>

      <h2>1. Primary Independent Sources We Cite</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Primary Source</th><th>Published</th><th>What We Verify</th></tr></thead>
          <tbody>
            ${labIndexData.editorialPolicy.primarySources
              .map(
                (s) => `<tr><td><a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.name}</a></td><td class="mono">${s.published}</td><td>Direct primary report / specification</td></tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>

      <h2>2. Four Permanent Editorial Bans</h2>
      <ul>
        ${labIndexData.editorialPolicy.zeroSlopBan.map((b) => `<li>${b}</li>`).join("")}
      </ul>

      <h2>3. Freshness &amp; Open Data Verification</h2>
      <p>All pricing, GOV.UK funding deadlines, and lab citations live in one machine-readable file (<a href="/data/uk-cyber-lab-index.json"><code>/data/uk-cyber-lab-index.json</code></a>) checked weekly against primary sources.</p>
    </article>`,
  });

  const disclosureHtml = renderPage({
    title: "ASA / CMA Affiliate Disclosure, Zero-PII Privacy & NCSC Non-Endorsement",
    description: "Full UK ASA CAP Code & CMA affiliate disclosure, zero-PII cookieless privacy statement, and NCSC/IASME/HM Government non-endorsement notice.",
    path: "/disclosure/",
    section: "trust",
    showDisclosure: false,
    breadcrumbs: [{ label: "Disclosure & Privacy" }],
    body: `
    <article class="container-narrow">
      <h1>ASA / CMA Affiliate Disclosure, Privacy &amp; Non-Endorsement</h1>

      <h2>1. UK ASA CAP Code &amp; CMA Affiliate Transparency</h2>
      <p>In compliance with the UK Advertising Standards Authority (ASA) CAP Code Rule 2.1 and Competition and Markets Authority (CMA) / Digital Markets, Competition and Consumers (DMCC) Act guidance:</p>
      <ul>
        <li>Some outbound links to commercial security vendors may become partner/affiliate links once approved. All active partner links are centrally managed in our partner registry, carry <code>rel="sponsored noopener noreferrer"</code>, and are visibly labelled before you click.</li>
        <li><strong>Editorial firewall:</strong> Commission rates never influence ranking or inclusion. Free and £0-commission tools (Microsoft Defender, Bitwarden Free, KeePassXC, Cloudflare 1.1.1.2, Quad9, Device Passkeys, and IASME Direct) are recommended wherever they are the honest best fit.</li>
      </ul>

      <h2>2. Zero-PII Privacy Statement (£0 ICO Fee Architecture)</h2>
      <p>${SITE_NAME} is a 100% static, client-side website:</p>
      <ul>
        <li>We do <strong>not</strong> run user accounts, contact forms, newsletter signups, personal-data cookies, or third-party ad/analytics scripts.</li>
        <li>All 3 interactive calculators execute strictly inside your own browser; nothing you enter or tick is transmitted to any server.</li>
      </ul>

      <h2>3. NCSC, IASME &amp; HM Government Non-Endorsement</h2>
      <div class="callout callout-blue"><strong>${NON_ENDORSEMENT}</strong></div>
      <p>Official Cyber Essentials and NCSC logos are restricted trademarks of HM Government / IASME and are intentionally never used on this site.</p>

      <h2>4. FCA / Insurance Boundary</h2>
      <p>We do not sell, broker, or advise on cyber insurance policies. Any mention of the basic £25,000 cover bundled with standard Cyber Essentials is purely factual scheme information from GOV.UK / IASME.</p>
    </article>`,
  });

  const embedCode = `<iframe src="${SITE_URL}/embed/widget.html" title="UK Cyber Essentials Cost &amp; Funding Calculator" style="width:100%;max-width:760px;height:560px;border:1px solid #dbe3ec;border-radius:10px;" loading="lazy"></iframe>
<p style="font-size:12px;color:#475569;">Powered by <a href="${SITE_URL}/tools/cyber-essentials-calculator/">${SITE_NAME} — Independent UK Cyber Essentials Calculator</a></p>`;

  const embedHtml = renderPage({
    title: "Free Embeddable UK Cyber Essentials Cost & Readiness Widget",
    description: "Zero-tracking copy-paste UK Cyber Essentials GBP+VAT & First Step Fund calculator widget for UK accountants, bookkeepers, Chambers of Commerce, and IT advisors.",
    path: "/embed/",
    section: "trust",
    showDisclosure: false,
    breadcrumbs: [{ label: "Free Embeddable SME Widget" }],
    body: `
    <article class="container-narrow">
      <span class="hero-kicker">For UK Accountants, Bookkeepers, Chambers &amp; Advisors</span>
      <h1>Free Embeddable UK Cyber Essentials Cost Widget</h1>
      <p class="lead">Add an always-up-to-date, zero-tracking <strong>UK Cyber Essentials GBP + VAT &amp; Funding Calculator</strong> to your client portal or website in 10 seconds. Zero cookies, zero lead-capture pop-ups, and automatically updated when GOV.UK funding or IASME fees change.</p>

      <h2>Copy-Paste Embed Snippet</h2>
      <pre class="code-box">${embedCode.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")}</pre>

      <h2>Live Preview</h2>
      <iframe src="/embed/widget.html" title="UK Cyber Essentials Calculator Widget Preview" style="width:100%;height:560px;border:1px solid var(--border);border-radius:10px;background:var(--surface);"></iframe>
    </article>`,
  });

  const widgetHtml = `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>UK Cyber Essentials Cost Widget — ${SITE_NAME}</title>
  <link rel="stylesheet" href="/assets/styles.css" />
  <style>
    body { padding: 10px; background: transparent; }
    .tool-shell { margin: 0; }
    .widget-foot { font-size: 0.78rem; color: var(--text-muted); margin-top: 8px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; }
  </style>
</head>
<body>
  ${renderCeCalculatorMarkup({ compact: true })}
  <div class="widget-foot">
    <span>${NON_ENDORSEMENT}</span>
    <span>Powered by <a href="${SITE_URL}/tools/cyber-essentials-calculator/" target="_top">${SITE_NAME}</a></span>
  </div>
  <script type="module" src="/assets/js/ce-calculator.js"></script>
</body>
</html>`;

  const openDataHtml = renderPage({
    title: "Open UK Cyber Lab Data (/data/uk-cyber-lab-index.json & /llms.txt)",
    description: "Download our open, CC-BY-4.0 machine-readable JSON index of UK Cyber Essentials fees, GOV.UK funding schemes, and primary independent security lab results.",
    path: "/open-data/",
    section: "trust",
    showDisclosure: false,
    jsonLd: [datasetSchema],
    breadcrumbs: [{ label: "Open Lab Data" }],
    body: `
    <article class="container-narrow">
      <span class="hero-kicker">CC-BY-4.0 Open Dataset &middot; Machine-Readable</span>
      <h1>Open UK Cyber Lab Data &amp; <code>/llms.txt</code></h1>
      <p class="lead">Journalists, UK accountants, IT teams, and AI assistants can consume our verified UK pricing and primary lab data directly without scraping.</p>

      <div class="grid-2">
        <div class="card">
          <h3>Structured Lab Index JSON</h3>
          <p style="font-size:0.9rem;color:var(--text-muted);">IASME 2026–2027 GBP+VAT bands, First Step Fund &amp; Suppliers Grant rules, 10 v3.3 Danzell checks, and all 6 lab-verified tool ladders.</p>
          <a class="btn-primary" href="/data/uk-cyber-lab-index.json">Open uk-cyber-lab-index.json</a>
        </div>
        <div class="card">
          <h3>AI &amp; Crawler Summary (<code>/llms.txt</code>)</h3>
          <p style="font-size:0.9rem;color:var(--text-muted);">Concise Markdown index of every UK Cyber Essentials guide, calculator, and lab-verified comparison page.</p>
          <a class="btn-secondary" href="/llms.txt">Open /llms.txt</a>
        </div>
      </div>
    </article>`,
  });

  return [
    { path: "/", html: homeHtml },
    { path: "/tools/cyber-essentials-calculator/", html: ceToolHtml },
    { path: "/tools/security-triage/", html: triageToolHtml },
    { path: "/tools/breach-checklist/", html: breachToolHtml },
    { path: "/methodology/", html: methodologyHtml },
    { path: "/disclosure/", html: disclosureHtml },
    { path: "/embed/", html: embedHtml },
    { path: "/embed/widget.html", html: widgetHtml, rawFile: true },
    { path: "/open-data/", html: openDataHtml },
  ];
}
