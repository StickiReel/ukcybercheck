import { renderPage, partnerLink } from "./templates.mjs";
import { SITE_URL, VERIFIED_DATE } from "../config.mjs";

function faqSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

export function buildGuidePages() {
  return [
    {
      path: "/guides/cyber-essentials-cost-uk/",
      html: renderPage({
        title: "UK Cyber Essentials Cost 2026–2027 (All 4 Bands, GBP + VAT & Renewals)",
        description: "Exact 2026–2027 UK Cyber Essentials fees across all 4 IASME organisation size bands in GBP ex-VAT and inc-VAT, plus 75% First Step Fund discounts and Year 2 renewal costs.",
        path: "/guides/cyber-essentials-cost-uk/",
        section: "guides",
        showDisclosure: true,
        breadcrumbs: [{ label: "UK SME Guides" }, { label: "Cyber Essentials Cost 2026–2027" }],
        jsonLd: [
          faqSchema([
            ["How much does Cyber Essentials cost for a micro business in 2026–2027?", "The standard IASME fee for a micro organisation (0–9 staff) is £320 + VAT (£384 inc. VAT). Eligible first-time SMEs can pay £80 + VAT (£96 inc. VAT) under the 75% First Step Fund until 31 March 2027 or until the £2.4m pot is exhausted."],
            ["Does the First Step Fund discount apply to Cyber Essentials renewals?", "No. The 75% First Step Fund applies only to UK SMEs under 250 staff that have not held Cyber Essentials in the last 4 years. Year 2 renewal reverts to the full standard IASME fee."],
          ]),
        ],
        body: `
        <article class="container-narrow">
          <span class="hero-kicker">UK SME Compliance Guide &middot; Verified ${VERIFIED_DATE}</span>
          <h1>UK Cyber Essentials Cost 2026–2027 (GBP + VAT)</h1>
          <p class="lead">Most UK IT websites hide official IASME fees behind a "book a call" lead form. Here are the exact published 2026–2027 UK Cyber Essentials self-assessment prices across all four headcount bands, including 20% VAT, the 75% First Step Fund discount, and realistic Cyber Essentials Plus audit costs.</p>

          <div class="callout callout-warn">
            <strong>Live GOV.UK funding deadline:</strong> The <strong>75% First Step Fund</strong> (£2.4m pot, ~6,000 SMEs) closes on <strong>31 March 2027</strong> or earlier if funds run out. If you are nominated by a Cyber Resilience Pledge signatory, the <strong>Suppliers Grant</strong> (100% funded voucher + Cyber Advisor) remains open until <strong>31 March 2029</strong>.
          </div>

          <h2>Official IASME Self-Assessment Fee Table (2026–2027)</h2>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Organisation Band</th>
                  <th>Standard Fee (ex-VAT)</th>
                  <th>Standard Fee (inc. 20% VAT)</th>
                  <th>First Step Fund 75% Off (ex-VAT)</th>
                  <th>First Step Fund (inc. VAT)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>Micro (0–9 staff)</strong></td><td class="mono">£320</td><td class="mono">£384</td><td class="mono"><strong>£80</strong></td><td class="mono">£96</td></tr>
                <tr><td><strong>Small (10–49 staff)</strong></td><td class="mono">£440</td><td class="mono">£528</td><td class="mono"><strong>£110</strong></td><td class="mono">£132</td></tr>
                <tr><td><strong>Medium (50–249 staff)</strong></td><td class="mono">£500</td><td class="mono">£600</td><td class="mono"><strong>£125</strong></td><td class="mono">£150</td></tr>
                <tr><td><strong>Large (250+ staff)</strong></td><td class="mono">£600</td><td class="mono">£720</td><td class="mono">Not eligible</td><td class="mono">—</td></tr>
              </tbody>
            </table>
          </div>

          <h2>Hidden Costs to Budget For</h2>
          <ul>
            <li><strong>Year 2 renewal:</strong> Cyber Essentials is valid for 12 months. First Step Fund discounts do not carry over — budget the full standard band rate (£320–£500 + VAT) for Year 2.</li>
            <li><strong>Cyber Essentials Plus audit:</strong> If a tender or insurer demands CE Plus (independent technical verification within 3 months of passing standard CE), typical UK Certification Body audit fees run <strong>£1,200–£1,600 + VAT</strong> (Micro), <strong>£1,500–£2,200 + VAT</strong> (Small), and <strong>£2,000–£3,200 + VAT</strong> (Medium).</li>
            <li><strong>Remediation &amp; tooling:</strong> Replacing an end-of-life Windows 10 PC, rolling out a business password manager, or adding guided support via ${partnerLink("cybersmart", "CyberSmart")} (~£500–£1,500+/yr) can cost more than the certificate itself.</li>
          </ul>

          <p><a class="btn-primary" href="/tools/cyber-essentials-calculator/">Run the Interactive Cost &amp; v3.3 Readiness Calculator &rarr;</a></p>
        </article>`,
      }),
    },

    {
      path: "/guides/first-step-fund-75-discount/",
      html: renderPage({
        title: "Cyber Essentials First Step Fund (75% Off) Eligibility & 31 March 2027 Deadline",
        description: "Plain-English guide to the GOV.UK £2.4m Cyber Essentials First Step Fund: exact 75% discount fees (£80–£125 + VAT), eligibility criteria, and the 31 March 2027 hard deadline.",
        path: "/guides/first-step-fund-75-discount/",
        section: "guides",
        showDisclosure: true,
        breadcrumbs: [{ label: "UK SME Guides", href: "/guides/cyber-essentials-cost-uk/" }, { label: "First Step Fund (75% Off)" }],
        jsonLd: [
          faqSchema([
            ["Who is eligible for the Cyber Essentials First Step Fund?", "UK-registered SMEs with fewer than 250 employees that have not held a Cyber Essentials certificate within the previous 4 years."],
            ["When does the First Step Fund close?", "It closes on 31 March 2027 or earlier if the £2.4m funding pot (~6,000 SMEs) is exhausted."],
          ]),
        ],
        body: `
        <article class="container-narrow">
          <span class="hero-kicker">GOV.UK Funding Guide &middot; Verified ${VERIFIED_DATE}</span>
          <h1>Cyber Essentials First Step Fund: 75% Off Explained</h1>
          <p class="lead">Published by GOV.UK on 3 November 2026, the £2.4m Cyber Essentials First Step Fund cuts the official assessment fee by 75% for roughly 6,000 UK small and medium businesses — dropping a Micro business certificate from £320 + VAT to <strong>£80 + VAT (£96 inc. VAT)</strong>.</p>

          <div class="callout callout-warn">
            <strong>Do not treat this as permanent:</strong> The scheme closes on <strong>31 March 2027</strong> (or sooner if the £2.4m pot is fully claimed). Treat Q1 2027 as your window to certify.
          </div>

          <h2>Strict Eligibility Rules</h2>
          <ul>
            <li><strong>UK SME status:</strong> Fewer than 250 staff (Micro 0–9, Small 10–49, or Medium 50–249).</li>
            <li><strong>4-year clean slate:</strong> Your organisation must <strong>not</strong> have held Cyber Essentials in the last 4 years.</li>
            <li><strong>Scope &amp; delivery:</strong> Applied through official NCSC delivery partner ${partnerLink("iasme-direct", "IASME")} or participating UK Certification Bodies.</li>
            <li><strong>Note on bundled insurance:</strong> Standard Cyber Essentials includes £25,000 of basic cyber liability insurance for eligible UK-domiciled organisations under £20m turnover (check IASME's current policy terms directly; we do not sell or advise on insurance).</li>
          </ul>

          <h2>Exact Discounted Fees</h2>
          <ul>
            <li><strong>Micro (0–9 staff):</strong> £80 + VAT (£96 inc. VAT) — saves £240 + VAT</li>
            <li><strong>Small (10–49 staff):</strong> £110 + VAT (£132 inc. VAT) — saves £330 + VAT</li>
            <li><strong>Medium (50–249 staff):</strong> £125 + VAT (£150 inc. VAT) — saves £375 + VAT</li>
          </ul>

          <p><a class="btn-primary" href="/tools/cyber-essentials-calculator/">Check Your Eligibility &amp; v3.3 Readiness &rarr;</a></p>
        </article>`,
      }),
    },

    {
      path: "/guides/cyber-resilience-pledge-suppliers-grant/",
      html: renderPage({
        title: "Cyber Resilience Pledge Suppliers Grant (Fully Funded Voucher to March 2029)",
        description: "How UK SME suppliers nominated by Cyber Resilience Pledge signatories can claim a 100% funded Cyber Essentials voucher plus tailored NCSC-assured Cyber Advisor support until March 2029.",
        path: "/guides/cyber-resilience-pledge-suppliers-grant/",
        section: "guides",
        showDisclosure: true,
        breadcrumbs: [{ label: "UK SME Guides", href: "/guides/cyber-essentials-cost-uk/" }, { label: "Suppliers Grant (to Mar 2029)" }],
        body: `
        <article class="container-narrow">
          <span class="hero-kicker">Evergreen UK Funding &middot; Open to March 2029</span>
          <h1>Cyber Resilience Pledge: Cyber Essentials for Suppliers Grant</h1>
          <p class="lead">While the 75% First Step Fund closes on 31 March 2027, the second pillar of GOV.UK's Cyber Essentials Funding Package — the <strong>Suppliers Grant</strong> — runs until the <strong>end of March 2029</strong> and covers 100% of the certification fee plus hands-on Cyber Advisor support.</p>

          <h2>How the Suppliers Grant Works</h2>
          <ul>
            <li><strong>Who qualifies:</strong> UK SMEs (&lt;250 staff) nominated by one of the <strong>230+ Cyber Resilience Pledge signatories</strong> (large UK enterprises, primes, and public-sector supply-chain anchors).</li>
            <li><strong>What you receive:</strong> A <strong>100% funded Cyber Essentials voucher (£0 fee)</strong> plus tailored support from an <strong>NCSC-assured Cyber Advisor</strong> to get your controls across the line.</li>
            <li><strong>How to unlock it:</strong> If a large UK client emails you asking for Cyber Essentials as a condition of doing business, ask their procurement or information security team one direct question: <em>"Are you a Cyber Resilience Pledge signatory, and can you nominate us for the GOV.UK Suppliers Grant voucher?"</em></li>
          </ul>

          <div class="callout">
            <strong>Best-value fallback:</strong> If your client is not a Pledge signatory, check whether you qualify for the <a href="/guides/first-step-fund-75-discount/">75% First Step Fund</a> before 31 March 2027, or compare <a href="/guides/iasme-direct-vs-cybersmart-vs-certification-body/">IASME Direct vs guided UK Certification Bodies</a>.
          </div>

          <p><a class="btn-primary" href="/tools/cyber-essentials-calculator/?pledge=yes">Model the Suppliers Grant in the Calculator &rarr;</a></p>
        </article>`,
      }),
    },

    {
      path: "/guides/cyber-essentials-v3-3-danzell/",
      html: renderPage({
        title: "Cyber Essentials v3.3 & IASME Danzell: 12 Automatic-Fail Traps for UK SMEs",
        description: "What changed in NCSC Requirements for IT Infrastructure v3.3 and the IASME Danzell question set (live since 27 April 2026) — and the exact automatic-fail traps that catch UK SMEs out.",
        path: "/guides/cyber-essentials-v3-3-danzell/",
        section: "guides",
        showDisclosure: true,
        breadcrumbs: [{ label: "UK SME Guides", href: "/guides/cyber-essentials-cost-uk/" }, { label: "v3.3 & IASME Danzell Traps" }],
        body: `
        <article class="container-narrow">
          <span class="hero-kicker">NCSC v3.3 &middot; IASME Danzell (Live 27 April 2026)</span>
          <h1>Cyber Essentials v3.3 &amp; IASME Danzell: 12 Automatic-Fail Traps</h1>
          <p class="lead">IASME's <strong>Danzell</strong> question set (aligned to NCSC <em>Requirements for IT Infrastructure v3.3</em>, live since 27 April 2026) tightened cloud scoping, home-working boundaries, patching deadlines, and MFA enforcement. Paying the fee before fixing these traps wastes time and re-submission charges.</p>

          <h2>The Top Automatic-Fail Traps</h2>
          <ol style="display:flex;flex-direction:column;gap:10px;">
            <li><strong>Missing MFA on any cloud service:</strong> Every in-scope cloud service (Microsoft 365, Google Workspace, Xero, CRM, payroll) must enforce multi-factor authentication — not just email.</li>
            <li><strong>One forgotten end-of-life device:</strong> A single unsupported Windows 10 PC (without Extended Security Updates), old iPad, or unpatched office router in scope triggers an automatic fail.</li>
            <li><strong>Slow security patching (&gt;14 days):</strong> High and critical security updates for operating systems, browsers, and applications must be applied within <strong>14 days</strong>.</li>
            <li><strong>Directors using admin accounts for email:</strong> Everyday email and web browsing must run under standard non-admin accounts; admin accounts are strictly separate.</li>
            <li><strong>Home-working laptops left out of scope:</strong> Hybrid and home-worker laptops accessing company cloud data are in scope and must run active software firewalls.</li>
            <li><strong>Ignoring third-party SaaS in cloud scoping:</strong> Danzell explicitly brings cloud services storing organisational data into scope, even when you have zero on-premise servers.</li>
            <li><strong>Shared generic logins:</strong> Shared accounts like <code>accounts@company.co.uk</code> without individual accountability and MFA fail access control checks.</li>
            <li><strong>Default router/firewall passwords:</strong> Leaving ISP-supplied router admin passwords unchanged or exposing remote admin interfaces to the internet.</li>
            <li><strong>No malware protection on Macs or BYOD:</strong> Declaring "Macs don't get viruses" without verifying built-in XProtect/Gatekeeper or approved endpoint protection.</li>
            <li><strong>Weak password policy without lockout:</strong> Allowing short reused passwords without brute-force throttling or MFA.</li>
            <li><strong>Inaccurate device inventory:</strong> Under-counting staff mobiles accessing work email/Teams when completing the Danzell declaration.</li>
            <li><strong>Assuming "we use Microsoft 365" means automatic compliance:</strong> Microsoft provides the switches (MFA, Defender, Intune), but your organisation is responsible for turning them on.</li>
          </ol>

          <p><a class="btn-primary" href="/tools/cyber-essentials-calculator/">Test Your Organisation Against the v3.3 Checklist &rarr;</a></p>
        </article>`,
      }),
    },

    {
      path: "/guides/cyber-essentials-vs-plus/",
      html: renderPage({
        title: "Cyber Essentials vs Cyber Essentials Plus: When You Actually Need the Audit",
        description: "Honest UK SME comparison of standard Cyber Essentials vs Cyber Essentials Plus: what gets tested, typical 2026–2027 UK audit costs, and when not to overpay.",
        path: "/guides/cyber-essentials-vs-plus/",
        section: "guides",
        showDisclosure: true,
        breadcrumbs: [{ label: "UK SME Guides", href: "/guides/cyber-essentials-cost-uk/" }, { label: "CE vs CE Plus" }],
        body: `
        <article class="container-narrow">
          <span class="hero-kicker">UK SME Decision Guide</span>
          <h1>Cyber Essentials vs Cyber Essentials Plus: Do You Actually Need Plus?</h1>
          <p class="lead">Both certificates test the <strong>exact same five technical controls</strong>. The difference is verification: Standard Cyber Essentials is a verified self-assessment questionnaire, while <strong>Cyber Essentials Plus</strong> adds a hands-on technical audit by an independent assessor within 3 months of passing Standard CE.</p>

          <div class="table-wrap">
            <table>
              <thead><tr><th>Feature</th><th>Cyber Essentials (Standard)</th><th>Cyber Essentials Plus</th></tr></thead>
              <tbody>
                <tr><td><strong>Verification</strong></td><td>Online Danzell self-assessment reviewed by assessor</td><td>Hands-on external/internal vulnerability scan + sample device audit</td></tr>
                <tr><td><strong>Typical UK Cost (Micro/Small)</strong></td><td class="mono">£80–£110 + VAT (First Step) or £320–£440 + VAT</td><td class="mono">£1,200–£2,200 + VAT (on top of Standard CE)</td></tr>
                <tr><td><strong>When you need it</strong></td><td>Most UK supply chains, cyber insurance, general SME trust</td><td>Central UK government tenders, NHS/MOD higher tiers, enterprise contracts explicitly mandating "Plus"</td></tr>
                <tr><td><strong>Timeframe</strong></td><td>1–2 weeks once controls are ready</td><td>Must complete within 3 months of passing Standard CE</td></tr>
              </tbody>
            </table>
          </div>

          <div class="callout">
            <strong>Plain-English rule:</strong> Do <em>not</em> pay for Cyber Essentials Plus "just in case". Pass Standard Cyber Essentials first, fix any v3.3 gaps, and upgrade to Plus only when a specific client contract or public-sector framework requires it.
          </div>
          <p><a class="btn-primary" href="/tools/cyber-essentials-calculator/?plus=yes">Estimate CE + CE Plus Combined Cost &rarr;</a></p>
        </article>`,
      }),
    },

    {
      path: "/guides/micro-business-cyber-essentials-checklist/",
      html: renderPage({
        title: "Micro-Business (1–9 Staff) Cyber Essentials Checklist (UK 2026–2027)",
        description: "Practical weekend checklist for UK micro-businesses (1–9 staff) to pass Cyber Essentials v3.3 Danzell cleanly on the £80 + VAT First Step Fund.",
        path: "/guides/micro-business-cyber-essentials-checklist/",
        section: "guides",
        showDisclosure: true,
        breadcrumbs: [{ label: "UK SME Guides", href: "/guides/cyber-essentials-cost-uk/" }, { label: "Micro-Business Checklist" }],
        body: `
        <article class="container-narrow">
          <span class="hero-kicker">1–9 Staff UK Playbook</span>
          <h1>Micro-Business (1–9 Staff) Cyber Essentials Checklist</h1>
          <p class="lead">If you run a 1–9 person UK company using Microsoft 365 or Google Workspace and modern laptops, you do <strong>not</strong> need a £3,000 consultancy package to pass Cyber Essentials. Follow this weekend checklist, then apply via ${partnerLink("iasme-direct", "IASME Direct")} (£80 + VAT under First Step Fund).</p>

          <h2>6 Steps Before You Submit</h2>
          <ol style="display:flex;flex-direction:column;gap:10px;">
            <li><strong>List every device:</strong> Write down every laptop, desktop, tablet, and smartphone (including directors' personal phones) that opens work email or files.</li>
            <li><strong>Retire unsupported OS:</strong> Confirm Windows 11, supported macOS, and current iOS/Android across every device.</li>
            <li><strong>Turn on automatic updates:</strong> Enable Windows Update / macOS automatic security updates and auto-updates in Chrome/Edge/Office so patches land well inside 14 days.</li>
            <li><strong>Enforce MFA everywhere:</strong> Turn on app-based MFA or Passkeys across Microsoft 365/Google Workspace, Xero/QuickBooks, CRM, and cloud storage.</li>
            <li><strong>Split admin accounts:</strong> Create one dedicated local/cloud admin account used only for software installs and settings; use standard user accounts for daily work.</li>
            <li><strong>Verify firewall &amp; anti-malware:</strong> Confirm Windows Defender (or ${partnerLink("eset", "ESET")} / ${partnerLink("bitdefender", "Bitdefender")}) and OS software firewalls are active on every machine, and change default office router passwords.</li>
          </ol>

          <p><a class="btn-primary" href="/tools/security-triage/?profile=sme-micro">Build Your Micro-Business Tool Stack &rarr;</a></p>
        </article>`,
      }),
    },

    {
      path: "/guides/uk-supply-chain-security-questionnaire/",
      html: renderPage({
        title: "UK Supply-Chain Security Questionnaire & MoD DCC Level 0 Cheat Sheet",
        description: "How UK small businesses answer enterprise supplier security questionnaires and MoD Defence Cyber Certification (DCC Level 0) without getting stuck in jargon.",
        path: "/guides/uk-supply-chain-security-questionnaire/",
        section: "guides",
        showDisclosure: true,
        breadcrumbs: [{ label: "UK SME Guides", href: "/guides/cyber-essentials-cost-uk/" }, { label: "Supply-Chain Questionnaire Guide" }],
        body: `
        <article class="container-narrow">
          <span class="hero-kicker">UK B2B Procurement &amp; MoD DCC</span>
          <h1>UK Supply-Chain Security Questionnaire &amp; MoD DCC Cheat Sheet</h1>
          <p class="lead">Increasingly, UK councils, FTSE primes, insurers, and MoD defence contractors (with Defence Cyber Certification Level 0 deadlines hitting at the end of 2026) send 40-question security spreadsheets to small suppliers. Passing Cyber Essentials answers 70%+ of them in one stroke.</p>

          <h2>The 6 Questions Every UK Buyer Asks</h2>
          <ul>
            <li><strong>"Do you hold Cyber Essentials?"</strong> — Quote your IASME certificate number and expiry date (or apply under the <a href="/guides/cyber-resilience-pledge-suppliers-grant/">Suppliers Grant</a> if the buyer is a Pledge signatory).</li>
            <li><strong>"How do you manage passwords &amp; MFA?"</strong> — Cite your team password manager (${partnerLink("1password", "1Password")} or ${partnerLink("bitwarden", "Bitwarden")}) plus enforced MFA/FIDO2 on all cloud accounts.</li>
            <li><strong>"What endpoint protection do you run?"</strong> — State your active, centrally monitored endpoint security (${partnerLink("eset", "ESET")}, ${partnerLink("bitdefender", "Bitdefender")}, Defender for Business, or ${partnerLink("huntress", "Huntress MDR")}).</li>
            <li><strong>"How are backups protected from ransomware?"</strong> — Describe your 3-2-1 encrypted backup (${partnerLink("tresorit", "Tresorit")}, ${partnerLink("backblaze", "Backblaze")}, or immutable cloud + offline copy) and last restore test date.</li>
            <li><strong>"What is your UK GDPR breach response process?"</strong> — Confirm your documented incident playbook covering the <strong>ICO 72-hour notification rule</strong> (see our <a href="/tools/breach-checklist/">UK Breach Checklist</a>).</li>
            <li><strong>"How quickly do you patch vulnerabilities?"</strong> — State your NCSC v3.3 14-day SLA for critical and high security updates.</li>
          </ul>
        </article>`,
      }),
    },

    {
      path: "/guides/iasme-direct-vs-cybersmart-vs-certification-body/",
      html: renderPage({
        title: "IASME Direct vs Independent UK Certification Body vs CyberSmart (Honest Comparison)",
        description: "Honest GBP cost and effort comparison of the 3 routes to UK Cyber Essentials: DIY via IASME Direct, guided Independent UK Certification Body, and CyberSmart.",
        path: "/guides/iasme-direct-vs-cybersmart-vs-certification-body/",
        section: "guides",
        showDisclosure: true,
        breadcrumbs: [{ label: "UK SME Guides", href: "/guides/cyber-essentials-cost-uk/" }, { label: "IASME Direct vs CyberSmart vs CB" }],
        body: `
        <article class="container-narrow">
          <span class="hero-kicker">Best-in-Class &rarr; Best-Value &rarr; Lowest Cost</span>
          <h1>IASME Direct vs UK Certification Body vs CyberSmart</h1>
          <p class="lead">Every route leads to the exact same NCSC-backed Cyber Essentials certificate. The only difference is how much hand-holding and ongoing compliance monitoring you pay for.</p>

          <div class="ladder-grid">
            <div class="ladder-card">
              <span class="badge badge-best">Best-in-Class (Guided + Monitoring)</span>
              <h3>${partnerLink("cybersmart", "CyberSmart")}</h3>
              <div class="ladder-price">~£500–£1,500+ / year</div>
              <p style="font-size:0.88rem;color:var(--text-muted);">UK-built guided questionnaire plus continuous Active Protect endpoint compliance checks. Best for 10–50 staff SMEs with no internal IT manager who want year-round proof.</p>
            </div>
            <div class="ladder-card">
              <span class="badge badge-value">Best-Value (Human Pre-Check)</span>
              <h3>Independent UK Certification Body</h3>
              <div class="ladder-price">£320–£600 + VAT (+ optional prep)</div>
              <p style="font-size:0.88rem;color:var(--text-muted);">A licensed UK assessor reviews your Danzell answers before formal marking and handles Cyber Essentials Plus audits cleanly without locking you into annual software.</p>
            </div>
            <div class="ladder-card">
              <span class="badge badge-free">Lowest Cost (Official DIY)</span>
              <h3>${partnerLink("iasme-direct", "IASME Direct")}</h3>
              <div class="ladder-price">£0 (Suppliers Grant) or £80–£125 + VAT (First Step)</div>
              <p style="font-size:0.88rem;color:var(--text-muted);">Official NCSC delivery partner. We earn £0 on direct IASME referrals — and for technically confident 1–9 person firms, it is genuinely the smartest route.</p>
            </div>
          </div>

          <p>Need multi-framework automation (Cyber Essentials + ISO 27001 or NHS DSPT)? ${partnerLink("naq-cyber", "Naq Cyber")} is a credible UK/EU SME alternative worth quoting alongside CyberSmart.</p>
          <p><a class="btn-primary" href="/tools/cyber-essentials-calculator/">Calculate Your Exact Route Cost &rarr;</a></p>
        </article>`,
      }),
    },
  ];
}
