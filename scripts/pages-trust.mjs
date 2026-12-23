import {
  SITE_URL,
  SITE_NAME,
  VERIFIED_DATE_HUMAN,
  CONTACT_EMAIL,
  NON_ENDORSEMENT,
  ASA_DISCLOSURE_SHORT,
} from "../config.mjs";
import {
  renderPage,
  renderCeCalculatorMarkup,
  renderInShort,
  renderLabProof,
  labIndexData,
  escapeHtml,
} from "./templates.mjs";

export function buildCoreAndTrustPages() {
  const pages = [];

  // 1. Homepage (/) — built directly around the positioning & conversion copy spec
  const homeBody = `
    <section class="hero">
      <span class="eyebrow">Independent UK cyber security advice for small businesses and households</span>
      <h1>Know what security you need, what it really costs, and when free is good enough.</h1>
      <p class="lead">Straight answers for UK small businesses and families. Check the real Cyber Essentials price for your size, see whether you qualify for the 75% government discount, and get a short, lab-checked list of security tools — from the best available down to the free ones built into your devices. No sign-up, no sales calls.</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="/tools/cyber-essentials-calculator/">Check my Cyber Essentials cost</a>
        <a class="btn btn-outline" href="/tools/security-triage/">Find my security plan in 90 seconds</a>
      </div>
      <a class="hero-urgent-link" href="/tools/breach-checklist/">Been scammed or hacked? Start here →</a>
      <ul class="trust-points">
        <li>Ranked on named independent lab tests, never commission</li>
        <li>Prices in pounds, with and without VAT, checked ${escapeHtml(VERIFIED_DATE_HUMAN)}</li>
        <li>No cookies, no tracking, no email required</li>
      </ul>
    </section>

    <section class="section" aria-label="What UK Cyber Check does in 10 seconds">
      <h2>What this does for you in 10 seconds</h2>
      <div class="grid-3">
        <article class="card">
          <h3>See your real Cyber Essentials price</h3>
          <p class="small-note">Pick your staff numbers and see the official fee with and without VAT — plus whether the 75% First Step Fund or the fully funded Suppliers Grant applies.</p>
        </article>
        <article class="card">
          <h3>Get a short list, not a sales pitch</h3>
          <p class="small-note">For passwords, antivirus, scam-site blocking, sign-in keys and backups, we show three options: Best-in-Class, Best-Value and Free / Built-In — each with the lab result behind it.</p>
        </article>
        <article class="card">
          <h3>Know when not to spend</h3>
          <p class="small-note">If the free protection already built into your computer or phone is enough for you, we say so plainly.</p>
        </article>
      </div>
    </section>

    <section class="section">
      <h2>Who is UK Cyber Check for?</h2>
      <p class="lead">Two kinds of visitor use this site most. Pick the one that sounds like you.</p>
      <div class="path-grid">
        <article class="card card-featured">
          <h3>I run a UK business</h3>
          <p><strong>For sole traders, trades, shops, clinics, accountancies and offices of up to 50 people.</strong></p>
          <p class="small-note">Maybe a client, council or insurer has asked for Cyber Essentials. Maybe a supplier's "new bank details" email looked odd. Or maybe you just want to stop paying for software you do not need. We show you the official certificate cost for your size, any government funding you qualify for, the checks that most often cause a fail, and the tools that fit a small team.</p>
          <p><a class="btn btn-primary" href="/tools/cyber-essentials-calculator/">Start with my business →</a></p>
          <p class="small-note">Sole trader? <a href="/tools/security-triage/?profile=sole-trader">Start with the security plan instead →</a></p>
        </article>
        <article class="card">
          <h3>I'm protecting my home and family</h3>
          <p><strong>For parents, families and anyone looking after the household's devices.</strong></p>
          <p class="small-note">We help you decide whether you need to pay for antivirus, how to stop scam texts and fake HMRC or Royal Mail websites reaching your family's phones, and how to keep photos and files safe if a device is lost or locked by ransomware.</p>
          <p><a class="btn btn-outline" href="/tools/security-triage/?profile=household">Build my home plan →</a></p>
          <p class="small-note">Already clicked something suspicious? <a href="/tools/breach-checklist/">Open the calm step-by-step checklist →</a></p>
        </article>
      </div>
    </section>

    <section class="section" id="calculator">
      <h2>Check your Cyber Essentials cost and readiness</h2>
      <p class="lead">Cyber Essentials is the UK Government-backed certificate showing your business has five basic security controls in place. Pick your staff numbers below to see the official IASME fee in pounds, with and without VAT.</p>
      ${renderCeCalculatorMarkup({ compact: true })}
    </section>

    <section class="section">
      <h2>Why most cyber security advice fails ordinary UK buyers</h2>
      <div class="grid-3">
        <article class="card">
          <h3>Commission-first "top 10" lists</h3>
          <p class="small-note">Many comparison sites push consumer VPNs, data-broker removal subscriptions and aggressive antivirus bundles simply because they pay high referral fees.</p>
        </article>
        <article class="card">
          <h3>Fear instead of facts</h3>
          <p class="small-note">Scare stories leave people buying three overlapping tools while still reusing the same password across email and online banking.</p>
        </article>
        <article class="card">
          <h3>Guidance written for big IT teams</h3>
          <p class="small-note">Pages full of unexplained acronyms leave a busy business owner or parent unsure what to actually do on Monday morning.</p>
        </article>
      </div>
      <div class="callout callout-accent">
        <h3>What actually protects a small UK business or household</h3>
        <p>Most real trouble starts in one of four ways: a fake message that steals a password or payment (phishing), a password that has been reused, a computer or phone that has not been updated, or files lost to ransomware or a stolen device. The defences are simple and often free: a password manager, a second check when you sign in, automatic updates, scam-site blocking, and a backup kept away from your computer.</p>
      </div>
    </section>

    <section class="section">
      <h2>How it works</h2>
      <div class="grid-3">
        <article class="card">
          <h3>1. Tell us who you are</h3>
          <p class="small-note">Choose business or home, and roughly how many people and devices. It takes seconds and nothing is saved or sent anywhere.</p>
        </article>
        <article class="card">
          <h3>2. See three honest options per job</h3>
          <p class="small-note">Every job — passwords, antivirus, scam-site blocking, sign-in and backups — gets three choices in the same order: <strong>Best-in-Class</strong>, <strong>Best-Value</strong>, and <strong>Free / Built-In</strong>.</p>
        </article>
        <article class="card">
          <h3>3. Check the lab proof yourself</h3>
          <p class="small-note">Every recommendation links directly to the named independent lab test, cryptographic audit or GOV.UK page behind it.</p>
        </article>
      </div>
    </section>

    <section class="section">
      <h2>Worked UK examples</h2>
      <div class="grid-3">
        <article class="card">
          <h3>6-person UK trades firm asked for Cyber Essentials</h3>
          <p class="small-note">Micro band (0–9 staff): standard IASME fee is <strong>£320 + VAT (£384)</strong>. First time applying before 31 March 2027? The 75% First Step Fund drops Year 1 to <strong>£80 + VAT (£96)</strong>. Built-in Windows 11 Defender + free passkeys keep extra tool spend at £0 while fixing the 7 auto-fail checks.</p>
          <a href="/guides/first-step-fund-75-discount/" class="small-note">Read the 75% First Step Fund guide →</a>
        </article>
        <article class="card">
          <h3>18-person UK agency bidding for a council tender</h3>
          <p class="small-note">Small band (10–49 staff): <strong>£110 + VAT</strong> Year 1 with First Step Fund (<strong>£440 + VAT</strong> renewal), or <strong>£0</strong> if nominated via the Cyber Resilience Pledge Suppliers Grant (to March 2029). Pair Bitwarden or 1Password Business with NextDNS Business ($19.90/mo ≈ £16/mo for up to 50 staff).</p>
          <a href="/guides/uk-supply-chain-security-questionnaire/" class="small-note">Read the supply-chain guide →</a>
        </article>
        <article class="card">
          <h3>UK household worried about scam texts &amp; antivirus</h3>
          <p class="small-note">Skip £60/yr consumer antivirus pop-ups: built-in Windows Defender scored <strong>99% AAA</strong> in SE Labs Home Q3 2026 and <strong>6/6/6</strong> in AV-TEST Oct 2026. Add free Cloudflare 1.1.1.2 (2-minute setup), free Bitwarden or KeePassXC, and a £40 encrypted USB drive for family photos.</p>
          <a href="/compare/antivirus-endpoint-uk/" class="small-note">See the antivirus lab table →</a>
        </article>
      </div>
    </section>

    <section class="section">
      <h2>Why trust us — and what we never recommend</h2>
      <div class="disclosure-bar"><strong>ASA / CMA Disclosure:</strong> ${escapeHtml(ASA_DISCLOSURE_SHORT)} <a href="/disclosure/">Full disclosure</a>.</div>
      <div class="grid-2">
        <article class="card">
          <h3>Named independent primary sources only</h3>
          <ul>
            <li><strong>SE Labs</strong> (Home &amp; Enterprise Q3 2026, published 12 Nov 2026)</li>
            <li><strong>AV-TEST</strong> (Windows 11 Home, Oct 2026) &amp; <strong>AV-Comparatives</strong> (Business, 15 Dec 2026)</li>
            <li><strong>ETH Zurich &amp; USI</strong> password manager study (<a href="https://zkae.io/" target="_blank" rel="noopener noreferrer">zkae.io</a>, Feb 2026) &amp; <strong>Cure53</strong> audits</li>
            <li><strong>arXiv:2612.34034</strong> fresh phishing DNS benchmark (9,646 domains, 21 Dec 2026)</li>
            <li><strong>GOV.UK, NCSC &amp; IASME</strong> official Cyber Essentials fees and funding publications</li>
          </ul>
          <a href="/methodology/" class="small-note">Inspect every source and date →</a>
        </article>
        <article class="card">
          <h3>What we never recommend</h3>
          <ul>
            <li><strong>Consumer VPN subscriptions</strong> sold as "total protection" against phishing or hackers.</li>
            <li><strong>Data-broker removal subscriptions</strong> (Incogni, DeleteMe, Aura) — built mainly for US data brokers, not UK GDPR rights.</li>
            <li><strong>Aggressive upsell antivirus</strong> (TotalAV, Scanguard) that rely on scareware pop-ups and steep auto-renewals.</li>
          </ul>
          <a href="/compare/why-no-vpns-or-data-brokers/" class="small-note">Read why we exclude them →</a>
        </article>
      </div>
    </section>

    <section class="section" id="promise">
      <h2>Our Promise</h2>
      <p class="lead">Plain standards we hold ourselves to on every page.</p>
      <div class="promise-grid">
        <div class="promise-item">
          <strong>We will tell you when free is enough.</strong>
          <p>Free and built-in tools sit on every ladder with equal billing. If you do not need to spend money, we say so first.</p>
        </div>
        <div class="promise-item">
          <strong>Nothing is ranked by commission.</strong>
          <p>No partner links are active today; if any are added later, they will be clearly labelled Partner (rel=sponsored) and will never move a product up the ladder.</p>
        </div>
        <div class="promise-item">
          <strong>No cookies, no tracking, no email gates.</strong>
          <p>Every calculator and checklist runs inside your browser. We never ask for your email address or sell leads to IT vendors.</p>
        </div>
        <div class="promise-item">
          <strong>Spot a stale price or error? Tell us.</strong>
          <p>Email <a href="mailto:${escapeHtml(CONTACT_EMAIL)}">${escapeHtml(CONTACT_EMAIL)}</a> with the page and source. We check every correction and log updates with the verification date.</p>
        </div>
      </div>
    </section>

    <section class="section">
      <h2>Common questions</h2>
      <details class="faq-item">
        <summary>How much does Cyber Essentials cost for a small UK business in 2026–2027?</summary>
        <div class="details-body">
          <p>Official IASME fees (excluding 20% VAT) are £320 for Micro (0–9 staff), £440 for Small (10–49 staff), £500 for Medium (50–249 staff), and £600 for Large (250+). First-time SMEs under 250 staff applying before 31 March 2027 (or until the £2.4m pot runs out) pay 75% less via the GOV.UK First Step Fund: £80, £110 or £125 + VAT.</p>
        </div>
      </details>
      <details class="faq-item">
        <summary>Do I need to pay for antivirus on a Windows 11 home PC?</summary>
        <div class="details-body">
          <p>Most careful UK home Windows 11 users do not need paid antivirus. Built-in Microsoft Defender scored 99% Total Accuracy (AAA: 97% Protection, 100% Legitimate) in SE Labs Home Q3 2026 and 6/6/6 (18/18 Top Product) in AV-TEST October 2026.</p>
        </div>
      </details>
      <details class="faq-item">
        <summary>Where do I report a scam or cyber crime in the UK now?</summary>
        <div class="details-body">
          <p>Report to <strong>Report Fraud</strong> at <a href="https://www.reportfraud.police.uk/" target="_blank" rel="noopener noreferrer">reportfraud.police.uk</a> or on <strong>0300 123 2040</strong>. City of London Police launched Report Fraud on 4 December 2025 to replace Action Fraud. For urgent bank fraud, dial <strong>159</strong> first.</p>
        </div>
      </details>
      <details class="faq-item">
        <summary>Are you part of the NCSC, IASME or HM Government?</summary>
        <div class="details-body">
          <p>No. ${escapeHtml(NON_ENDORSEMENT)} We link directly to official GOV.UK, NCSC and IASME pages so you can verify every figure yourself.</p>
        </div>
      </details>
    </section>

    <section class="card card-alt">
      <h2>Ready to take one calm step?</h2>
      <p>Start with the official Cyber Essentials fee calculator for your business, or build a 90-second security plan for your team or household.</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="/tools/cyber-essentials-calculator/">Check my Cyber Essentials cost</a>
        <a class="btn btn-outline" href="/tools/security-triage/">Find my security plan in 90 seconds</a>
      </div>
    </section>
  `;

  pages.push({
    path: "/",
    html: renderPage({
      path: "/",
      title: "UK Cyber Check: Cyber Essentials Costs and Lab-Checked Security Advice for UK Businesses and Homes",
      description:
        "Find out what Cyber Essentials costs your business, with and without VAT, whether you qualify for 75% off, and which security tools are worth paying for — and when free is enough.",
      bodyHtml: homeBody,
      showDisclosure: false,
      scripts: ["/assets/js/ce-calculator.js"],
      schema: {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: SITE_NAME,
        url: SITE_URL,
      },
    }),
  });

  // 2. /tools/cyber-essentials-calculator/
  pages.push({
    path: "/tools/cyber-essentials-calculator/",
    html: renderPage({
      path: "/tools/cyber-essentials-calculator/",
      title: "Cyber Essentials Cost Calculator UK 2026–2027: Fees, VAT and 75% Discount | UK Cyber Check",
      description:
        "See the official Cyber Essentials fee for your business size, with and without VAT, check the 75% First Step Fund and Suppliers Grant, and find the checks that cause an automatic fail.",
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Tools", href: "/tools/cyber-essentials-calculator/" },
        { label: "Cyber Essentials cost calculator" },
      ],
      scripts: ["/assets/js/ce-calculator.js"],
      bodyHtml: `
        <h1>What will Cyber Essentials cost your business?</h1>
        <p class="lead">Cyber Essentials is the UK Government-backed certificate showing your business has five basic security controls in place. Pick your staff numbers and answer three quick questions to see the official IASME fee in pounds, with and without VAT, and whether government funding applies.</p>
        ${renderInShort(
          "Official 2026–2027 Cyber Essentials fees run from £320 to £600 + VAT depending on headcount. Eligible first-time SMEs under 250 staff pay 75% less (£80–£125 + VAT) via the GOV.UK First Step Fund until 31 March 2027, or £0 if nominated under the Suppliers Grant (to March 2029).",
          "UK businesses of any size — especially those asked for Cyber Essentials by a client, council, NHS buyer or insurer."
        )}
        ${renderCeCalculatorMarkup({ compact: false })}
        <h2>Three ways to get certified</h2>
        <div class="grid-3">
          <article class="card">
            <span class="tier-tag tier-best">Best-in-Class</span>
            <h3>CyberSmart (or Naq Cyber)</h3>
            <p class="small-note">Guided UK platform with continuous device compliance checks and bundled insurance — suits time-poor 10–50 staff teams (~£500–£1,500+/yr).</p>
            <a href="/guides/iasme-direct-vs-cybersmart-vs-certification-body/" class="small-note">Compare routes →</a>
          </article>
          <article class="card">
            <span class="tier-tag tier-value">Best-Value</span>
            <h3>Independent UK IASME Certification Body</h3>
            <p class="small-note">A human UK assessor pre-checks your Danzell answers before submission and handles Cyber Essentials Plus audits cleanly.</p>
            <a href="/guides/iasme-direct-vs-cybersmart-vs-certification-body/" class="small-note">Compare routes →</a>
          </article>
          <article class="card">
            <span class="tier-tag tier-free">Lowest Official Fee</span>
            <h3>IASME Direct (with Funding)</h3>
            <p class="small-note">Direct through the official NCSC delivery partner: £80–£125 + VAT under the First Step Fund, or £0 via the Suppliers Grant.</p>
            <a href="/guides/first-step-fund-75-discount/" class="small-note">Check eligibility →</a>
          </article>
        </div>
        ${renderLabProof({
          title: "Official fee & funding primary sources",
          bodyHtml: `<ul>
            <li><a href="https://www.gov.uk/government/publications/cyber-essentials-funding-package/cyber-essentials-funding-package" target="_blank" rel="noopener noreferrer">GOV.UK Cyber Essentials Funding Package (published 3 November 2026)</a> — First Step Fund (75% off to end of March 2027) and Suppliers Grant (100% funded voucher + Cyber Advisor to end of March 2029).</li>
            <li><a href="https://www.ncsc.gov.uk/cyberessentials/overview" target="_blank" rel="noopener noreferrer">NCSC Cyber Essentials Overview</a> — five technical controls and Requirements for IT Infrastructure v3.3.</li>
            <li><a href="https://iasme.co.uk/cyber-essentials/" target="_blank" rel="noopener noreferrer">IASME Cyber Essentials</a> — official UK delivery partner and Danzell question set.</li>
          </ul>`,
        })}
      `,
    }),
  });

  // 3. /tools/security-triage/
  pages.push({
    path: "/tools/security-triage/",
    html: renderPage({
      path: "/tools/security-triage/",
      title: "Find My UK Security Plan in 90 Seconds | UK Cyber Check",
      description:
        "Choose business or home, your devices, and your budget to get a lab-checked UK security plan showing Best-in-Class, Best-Value, and Free / Built-In options in pounds.",
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Tools", href: "/tools/security-triage/" },
        { label: "90-second security plan" },
      ],
      scripts: ["/assets/js/security-triage.js"],
      bodyHtml: `
        <h1>Find your UK security plan in 90 seconds</h1>
        <p class="lead">Choose whether you are protecting a household or a UK business, what devices you use, and how much you want to spend. Every layer shows three honest options — Best-in-Class, Best-Value, and Free / Built-In — with the independent lab evidence behind them.</p>
        <section class="tool-shell" data-security-triage aria-label="90-Second UK Security Plan">
          <div class="tool-header">
            <h2>Configure your UK profile</h2>
            <span class="tool-header-meta">100% in your browser · Zero tracking</span>
          </div>
          <div class="tool-body">
            <div class="preset-bar" aria-label="Quick UK presets">
              <span class="preset-label">Quick examples:</span>
              <button type="button" class="preset-btn" data-tr-preset="retired_home">Retired couple (Windows + iPad)</button>
              <button type="button" class="preset-btn" data-tr-preset="uk_trades_sme">5-person UK trades / agency SME</button>
              <button type="button" class="preset-btn" data-tr-preset="b2b_supplier">20-person B2B / NHS supplier</button>
            </div>
            <div class="grid-3">
              <div class="field-group">
                <span class="field-label">1. Who is this for?</span>
                <div class="btn-group" role="group" aria-label="Profile">
                  <button type="button" class="seg-btn" data-tr-key="profile" data-val="household" aria-pressed="false">UK Household</button>
                  <button type="button" class="seg-btn" data-tr-key="profile" data-val="sole-trader" aria-pressed="false">Sole Trader</button>
                  <button type="button" class="seg-btn active" data-tr-key="profile" data-val="sme-micro" aria-pressed="true">UK Business (2–9)</button>
                  <button type="button" class="seg-btn" data-tr-key="profile" data-val="sme-small" aria-pressed="false">UK Business (10–49)</button>
                </div>
              </div>
              <div class="field-group">
                <span class="field-label">2. Main devices</span>
                <div class="btn-group" role="group" aria-label="Devices">
                  <button type="button" class="seg-btn" data-tr-key="devices" data-val="windows" aria-pressed="false">Windows</button>
                  <button type="button" class="seg-btn" data-tr-key="devices" data-val="mac" aria-pressed="false">macOS</button>
                  <button type="button" class="seg-btn active" data-tr-key="devices" data-val="mixed" aria-pressed="true">Mixed + Mobile</button>
                </div>
              </div>
              <div class="field-group">
                <span class="field-label">3. How much do you want to spend?</span>
                <div class="btn-group" role="group" aria-label="Budget">
                  <button type="button" class="seg-btn" data-tr-key="budget" data-val="free" aria-pressed="false">Free first</button>
                  <button type="button" class="seg-btn active" data-tr-key="budget" data-val="value" aria-pressed="true">Best value</button>
                  <button type="button" class="seg-btn" data-tr-key="budget" data-val="best" aria-pressed="false">Best available</button>
                </div>
              </div>
            </div>

            <div class="triage-summary-box">
              <div data-tr-summary aria-live="polite"></div>
              <div class="triage-actions">
                <button type="button" class="btn btn-primary btn-sm" data-tr-share>Copy link to this plan</button>
                <button type="button" class="btn btn-outline btn-sm" data-tr-print>Print this plan</button>
              </div>
            </div>

            <div data-tr-output aria-live="polite"></div>
          </div>
        </section>

        <h2>Compare the tools in detail</h2>
        <p>Want the full lab scores, false-positive rates and "who should skip this" notes for any layer? Jump straight to our side-by-side comparisons:</p>
        <ul>
          <li><a href="/compare/password-managers-uk/">Best password managers UK</a></li>
          <li><a href="/compare/antivirus-endpoint-uk/">Best antivirus &amp; endpoint security UK</a></li>
          <li><a href="/compare/dns-phishing-blocking-uk/">Best scam-site blocking (DNS) UK</a></li>
          <li><a href="/compare/hardware-2fa-passkeys-uk/">Best sign-in keys &amp; passkeys UK</a></li>
          <li><a href="/compare/encrypted-backup-uk/">Best encrypted cloud &amp; offline backup UK</a></li>
        </ul>
      `,
    }),
  });

  // 4. /tools/breach-checklist/
  pages.push({
    path: "/tools/breach-checklist/",
    html: renderPage({
      path: "/tools/breach-checklist/",
      title: "Scammed or Hacked? Calm UK Step-by-Step Checklist | UK Cyber Check",
      description:
        "Calm, step-by-step UK response checklist for bank scams, clicked phishing links, leaked passwords, stolen phones, and SME ransomware or invoice fraud (159, 7726, Report Fraud, NCSC, ICO).",
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Tools", href: "/tools/breach-checklist/" },
        { label: "Scammed or hacked checklist" },
      ],
      scripts: ["/assets/js/breach-checklist.js"],
      bodyHtml: `
        <h1>Been scammed, hacked or lost a phone? Here's what to do, step by step.</h1>
        <p class="lead">Take a breath. Choose what happened below and work through the steps in order. The most urgent action is shown first. Nothing you tick is saved or sent anywhere.</p>

        <section class="tool-shell" data-breach-checklist aria-label="UK Scam and Breach Response Checklist">
          <div class="tool-header">
            <h2>Choose what happened</h2>
            <span class="tool-header-meta">UK emergency numbers · 100% private</span>
          </div>
          <div class="tool-body">
            <div class="btn-group" role="group" aria-label="Incident scenario">
              <button type="button" class="seg-btn active" data-br-tab="bank" aria-pressed="true">I gave bank/card details or paid a scammer</button>
              <button type="button" class="seg-btn" data-br-tab="phishing" aria-pressed="false">I clicked a suspicious link or entered a password</button>
              <button type="button" class="seg-btn" data-br-tab="breach" aria-pressed="false">I got a data breach alert</button>
              <button type="button" class="seg-btn" data-br-tab="phone" aria-pressed="false">My phone was lost or stolen</button>
              <button type="button" class="seg-btn" data-br-tab="sme" aria-pressed="false">My business has ransomware, invoice fraud or a breach</button>
            </div>
            <hr class="rule" />
            <div data-br-content aria-live="polite"></div>
          </div>
        </section>

        <h2>UK numbers and services worth saving</h2>
        <div class="card">
          <ul>
            <li><strong>159 (Stop Scams UK):</strong> Calls your UK bank's genuine fraud team (for banks signed up to the 159 service).</li>
            <li><strong>7726:</strong> Forward suspicious scam texts for free across UK mobile networks.</li>
            <li><strong>report@phishing.gov.uk:</strong> Forward suspicious emails to the National Cyber Security Centre (NCSC).</li>
            <li><strong>Report Fraud (replaced Action Fraud on 4 December 2025):</strong> <a href="https://www.reportfraud.police.uk/" target="_blank" rel="noopener noreferrer">reportfraud.police.uk</a> or <strong>0300 123 2040</strong> (24/7 telephony; 8am–8pm webchat).</li>
            <li><strong>ICO (Information Commissioner's Office):</strong> <a href="https://ico.org.uk/for-organisations/report-a-breach/" target="_blank" rel="noopener noreferrer">ico.org.uk</a> or <strong>0303 123 1113</strong> — for UK organisations reporting a personal data breach within 72 hours.</li>
            <li><strong>CIFAS Protective Registration:</strong> <a href="https://www.cifas.org.uk/pr" target="_blank" rel="noopener noreferrer">cifas.org.uk/pr</a> — £30 for 2 years (individuals only, online application) so lenders run extra identity checks.</li>
            <li><strong>Have I Been Pwned:</strong> <a href="https://haveibeenpwned.com/" target="_blank" rel="noopener noreferrer">haveibeenpwned.com</a> — free, independent check of whether your email appears in known data breaches.</li>
          </ul>
        </div>
      `,
    }),
  });

  // 5. /methodology/
  const sourcesRows = labIndexData.editorialPolicy.primarySources
    .map(
      (s) => `<tr>
        <td><strong>${escapeHtml(s.name)}</strong></td>
        <td class="num">${escapeHtml(s.published)}</td>
        <td><a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">Primary source →</a></td>
      </tr>`
    )
    .join("");

  pages.push({
    path: "/methodology/",
    html: renderPage({
      path: "/methodology/",
      title: "How We Choose: Methodology & Primary Lab Sources | UK Cyber Check",
      description:
        "How UK Cyber Check ranks security tools strictly on independent lab tests, cryptographic audits, and plain-English value — never commission.",
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "How we choose" },
      ],
      bodyHtml: `
        <h1>How we choose security tools</h1>
        <p class="lead">Every recommendation on UK Cyber Check follows one fixed rule: independent lab proof first, plain British English second, and free or built-in options shown with equal prominence.</p>
        ${renderInShort(
          "We rank every category in the same three-step ladder — Best-in-Class, Best-Value, and Free / Built-In — using named independent labs and official UK government publications. Nothing can pay to appear on the ladder.",
          "Anyone who wants to check how we test our claims before trusting a recommendation."
        )}

        <h2>Our three-tier ladder</h2>
        <div class="grid-3">
          <article class="card">
            <span class="tier-tag tier-best">Best-in-Class</span>
            <h3>Strongest audited protection</h3>
            <p class="small-note">The top lab-tested or cryptographically audited option when budget allows or business risk is higher.</p>
          </article>
          <article class="card">
            <span class="tier-tag tier-value">Best-Value</span>
            <h3>High protection per pound</h3>
            <p class="small-note">Independent lab performers that deliver the vast majority of the benefit at a fair, predictable UK price.</p>
          </article>
          <article class="card">
            <span class="tier-tag tier-free">Free / Built-In</span>
            <h3>£0 baseline that actually works</h3>
            <p class="small-note">Built-in OS tools and audited free services. Where £0 is enough for most people, we say so plainly.</p>
          </article>
        </div>

        <h2>Primary lab &amp; UK government sources (verified ${escapeHtml(VERIFIED_DATE_HUMAN)})</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Source</th><th class="num">Published</th><th>Link</th></tr>
            </thead>
            <tbody>${sourcesRows}</tbody>
          </table>
        </div>

        <h2>Corrections &amp; refresh schedule</h2>
        <p>We review UK Cyber Essentials fees and government funding schemes weekly (watching the 31 March 2027 First Step Fund deadline and the March 2029 Suppliers Grant) and refresh lab scores whenever SE Labs, AV-TEST or AV-Comparatives publish new UK-relevant runs. Spotted an outdated price or broken link? Email <a href="mailto:${escapeHtml(CONTACT_EMAIL)}">${escapeHtml(CONTACT_EMAIL)}</a>.</p>
      `,
    }),
  });

  // 6. /disclosure/
  pages.push({
    path: "/disclosure/",
    html: renderPage({
      path: "/disclosure/",
      title: "ASA / CMA Disclosure, Privacy & Non-Endorsement | UK Cyber Check",
      description:
        "How UK Cyber Check stays independent, our zero-cookie zero-tracking privacy architecture, and our NCSC/IASME non-endorsement notice.",
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Disclosure & privacy" },
      ],
      showDisclosure: false,
      bodyHtml: `
        <h1>Editorial disclosure, privacy &amp; non-endorsement</h1>
        <p class="lead">Plain-English statement of how this site is funded, what data it collects (none), and our relationship with UK government bodies (none).</p>

        <h2>1. ASA / CMA Partner Disclosure</h2>
        <div class="callout callout-accent">
          <p>${escapeHtml(ASA_DISCLOSURE_SHORT)}</p>
          <p><strong>Current status (as of ${escapeHtml(VERIFIED_DATE_HUMAN)}):</strong> No partner or affiliate links are currently active on UK Cyber Check. Every outbound link is a direct, non-commission link. If a partner link is enabled in future, it will always carry a visible <strong>Partner</strong> label and <code>rel="sponsored noopener noreferrer"</code>, and will never affect a product's position on our ladder.</p>
        </div>

        <h2>2. Zero-Cookie, Zero-Tracking Privacy Architecture</h2>
        <p>UK Cyber Check is a 100% static website. All three interactive tools run entirely inside your web browser with a strict Content Security Policy (<code>connect-src 'none'</code>). We set no cookies, load no third-party analytics or ad scripts, load no external fonts, and collect zero personal data (PII). Theme preference (light or dark mode) is stored only in your browser's local storage if you click the toggle.</p>

        <h2>3. NCSC, IASME &amp; HM Government Non-Endorsement</h2>
        <p><strong>${escapeHtml(NON_ENDORSEMENT)}</strong></p>
        <p>Official Cyber Essentials fees, funding schemes and v3.3 requirements are cited directly from GOV.UK, NCSC and IASME publications so you can verify every figure at the source.</p>

        <h2>4. Contact &amp; Corrections</h2>
        <p>If you spot an out-of-date price, a policy change or a factual error, email <a href="mailto:${escapeHtml(CONTACT_EMAIL)}">${escapeHtml(CONTACT_EMAIL)}</a>.</p>
      `,
    }),
  });

  // 7. /embed/
  const embedSnippet = `<iframe src="${SITE_URL}/embed/widget.html" title="UK Cyber Essentials Cost Calculator" width="100%" height="520" style="border:1px solid #DFDCD5;border-radius:8px;" loading="lazy"></iframe>`;
  pages.push({
    path: "/embed/",
    html: renderPage({
      path: "/embed/",
      title: "Free Embeddable UK Cyber Essentials Cost Widget | UK Cyber Check",
      description:
        "Embed our zero-tracking 2026–2027 UK Cyber Essentials fee and 75% First Step Fund calculator on your accountancy, MSP, or chamber of commerce website for free.",
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Free widget for advisers" },
      ],
      bodyHtml: `
        <h1>Free Cyber Essentials cost widget for UK advisers</h1>
        <p class="lead">Accountants, IT support firms, chambers of commerce and trade associations can embed our 2026–2027 Cyber Essentials fee calculator for free. Zero cookies, zero tracking, zero sign-up.</p>

        <h2>Copy the embed code</h2>
        <pre class="code-box">${escapeHtml(embedSnippet)}</pre>

        <h2>What the widget shows</h2>
        <ul>
          <li>All four official 2026–2027 IASME headcount bands in GBP (£) ex-VAT and inc. 20% VAT.</li>
          <li>75% First Step Fund eligibility (open to 31 March 2027) and Cyber Resilience Pledge Suppliers Grant (to March 2029).</li>
          <li>Clear NCSC/IASME non-endorsement notice and link back to full v3.3 readiness checks.</li>
        </ul>
      `,
    }),
  });

  // 8. /embed/widget.html (raw iframe file)
  pages.push({
    path: "/embed/widget.html",
    rawFile: true,
    html: `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>UK Cyber Essentials Cost Calculator Widget | UK Cyber Check</title>
  <link rel="canonical" href="${SITE_URL}/tools/cyber-essentials-calculator/" />
  <link rel="stylesheet" href="/assets/styles.css" />
</head>
<body>
  <main class="container">
    <h1 class="sr-only">UK Cyber Essentials Cost Calculator</h1>
    ${renderCeCalculatorMarkup({ compact: true })}
    <p class="small-note"><strong>${escapeHtml(NON_ENDORSEMENT)}</strong> Powered by <a href="${SITE_URL}/tools/cyber-essentials-calculator/" target="_blank" rel="noopener noreferrer">${escapeHtml(SITE_NAME)}</a>.</p>
  </main>
  <script type="module" src="/assets/js/ce-calculator.js"></script>
</body>
</html>`,
  });

  // 9. /open-data/
  pages.push({
    path: "/open-data/",
    html: renderPage({
      path: "/open-data/",
      title: "Open UK Cyber Lab Data (JSON & CC BY 4.0) | UK Cyber Check",
      description:
        "Download the verified machine-readable UK Cyber Essentials fee, funding, and independent lab dataset (uk-cyber-lab-index.json) under CC BY 4.0.",
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Open lab data" },
      ],
      bodyHtml: `
        <h1>Open UK Cyber Lab Data</h1>
        <p class="lead">Every fee band, funding deadline, v3.3 Danzell check and lab citation powering UK Cyber Check is published openly as a single JSON file under Creative Commons Attribution 4.0 (CC BY 4.0).</p>

        <h2>Direct endpoints</h2>
        <div class="card">
          <ul>
            <li><strong>Dataset JSON (v${escapeHtml(labIndexData.schemaVersion)}):</strong> <a href="/data/uk-cyber-lab-index.json">/data/uk-cyber-lab-index.json</a></li>
            <li><strong>LLM &amp; research index:</strong> <a href="/llms.txt">/llms.txt</a></li>
            <li><strong>Licence:</strong> <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a> (attribution to ukcybercheck.co.uk).</li>
          </ul>
        </div>

        <h2>What is inside the JSON</h2>
        <ul>
          <li><strong>iasmeFees2026:</strong> All 4 official IASME headcount bands (ex-VAT, First Step 75% discounted fee, typical CE Plus audit ranges).</li>
          <li><strong>fundingSchemes:</strong> First Step Fund (31 March 2027 deadline, £2.4m pot) and Cyber Resilience Pledge Suppliers Grant (31 March 2029).</li>
          <li><strong>v33DanzellChecks:</strong> All 10 readiness checks with auto-fail flags.</li>
          <li><strong>categories:</strong> All 6 security ladders with verified primary-source URLs and structured <code>labNotes</code>.</li>
        </ul>
      `,
    }),
  });

  return pages;
}
