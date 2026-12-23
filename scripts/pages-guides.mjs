import {
  renderPage,
  renderInShort,
  renderLabProof,
  partnerLink,
  labIndexData,
  escapeHtml,
} from "./templates.mjs";

export function buildGuidePages() {
  const pages = [];

  const feeRows = labIndexData.iasmeFees2026.bands
    .map((b) => {
      const stdInc = Math.round(b.standardExVat * 1.2);
      const fs = b.firstStepExVat !== null ? `£${b.firstStepExVat} + VAT (£${Math.round(b.firstStepExVat * 1.2)})` : "Not eligible";
      return `<tr>
        <td><strong>${escapeHtml(b.label)}</strong></td>
        <td class="num">£${b.standardExVat} + VAT (£${stdInc})</td>
        <td class="num">${fs}</td>
        <td class="num">£${b.cePlusTypicalExVatRange[0].toLocaleString("en-GB")}–£${b.cePlusTypicalExVatRange[1].toLocaleString("en-GB")} + VAT</td>
      </tr>`;
    })
    .join("");

  // 1. /guides/cyber-essentials-cost-uk/
  pages.push({
    path: "/guides/cyber-essentials-cost-uk/",
    html: renderPage({
      path: "/guides/cyber-essentials-cost-uk/",
      title: "UK Cyber Essentials Cost 2026–2027 (All 4 Bands, GBP + VAT & Renewals) | UK Cyber Check",
      description:
        "Exact 2026–2027 official IASME Cyber Essentials fees in GBP with and without 20% VAT, 75% First Step Fund prices, Year 2 renewals, and Cyber Essentials Plus audit ranges.",
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Business guides", href: "/guides/cyber-essentials-cost-uk/" },
        { label: "Cyber Essentials cost 2026–2027" },
      ],
      bodyHtml: `
        <h1>How much does Cyber Essentials cost in the UK (2026–2027)?</h1>
        ${renderInShort(
          "Cyber Essentials is the UK Government-backed certificate showing a business has five basic security controls in place. Official IASME fees (set by headcount) run from £320 to £600 + VAT. First-time SMEs under 250 staff applying before 31 March 2027 pay 75% less (£80–£125 + VAT) via the GOV.UK First Step Fund.",
          "UK business owners, office managers and finance leads budgeting for Cyber Essentials or a client tender."
        )}

        <h2>Official 2026–2027 IASME fee bands (GBP + 20% VAT)</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Organisation Size</th><th class="num">Standard IASME Fee</th><th class="num">First Step Fund (75% Off)</th><th class="num">Typical CE Plus Audit</th></tr>
            </thead>
            <tbody>${feeRows}</tbody>
          </table>
        </div>

        <h2>Hidden costs to budget for (and avoid)</h2>
        <ul>
          <li><strong>Year 2 renewal reverts to full price:</strong> The 75% First Step Fund discount applies to Year 1 only. Budget £320–£500 + VAT for your annual renewal 12 months later.</li>
          <li><strong>Fixing IT gaps first:</strong> If you still run unsupported Windows 10 PCs without Extended Security Updates (ESU) or lack MFA on cloud apps, fix those before paying — otherwise you risk failing and paying for rework after the 2-working-day free resubmission window.</li>
          <li><strong>Optional consultant prep:</strong> Many UK micro businesses pass directly via IASME or an independent Certification Body without paying £1,500+ for generic consultancy.</li>
        </ul>

        <h2>Official primary sources</h2>
        ${renderLabProof({
          title: "GOV.UK & IASME fee references",
          bodyHtml: `<ul>
            <li><a href="https://www.gov.uk/government/publications/cyber-essentials-funding-package/cyber-essentials-funding-package" target="_blank" rel="noopener noreferrer">GOV.UK Cyber Essentials Funding Package (3 November 2026)</a></li>
            <li><a href="https://iasme.co.uk/cyber-essentials/" target="_blank" rel="noopener noreferrer">IASME Cyber Essentials official fee bands</a></li>
          </ul>`,
        })}

        <h2>Next step</h2>
        <p><a class="btn btn-primary" href="/tools/cyber-essentials-calculator/">Calculate your exact Year 1 &amp; Year 2 fee →</a></p>
      `,
    }),
  });

  // 2. /guides/first-step-fund-75-discount/
  pages.push({
    path: "/guides/first-step-fund-75-discount/",
    html: renderPage({
      path: "/guides/first-step-fund-75-discount/",
      title: "Cyber Essentials First Step Fund (75% Off): Eligibility & 31 March 2027 Deadline | UK Cyber Check",
      description:
        "Plain-English guide to the GOV.UK £2.4m Cyber Essentials First Step Fund: exact 75% discounted fees (£80–£125 + VAT), eligibility rules, and the 31 March 2027 deadline.",
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Business guides", href: "/guides/cyber-essentials-cost-uk/" },
        { label: "75% First Step Fund" },
      ],
      bodyHtml: `
        <h1>Cyber Essentials First Step Fund: how to claim 75% off before 31 March 2027</h1>
        ${renderInShort(
          "The UK Government's Cyber Essentials First Step Fund cuts 75% off the official assessment fee for eligible UK SMEs (under 250 staff) applying for their first certificate (not held in the last 4 years). That drops a Micro business fee from £320 + VAT to £80 + VAT (£96 inc. VAT). The scheme closes on 31 March 2027 or earlier if the £2.4m pot runs out.",
          "First-time UK micro, small and medium businesses (1–249 staff)."
        )}

        <h2>Who qualifies</h2>
        <div class="card">
          <ul>
            <li><strong>UK SME headcount:</strong> Fewer than 250 employees (Micro 0–9, Small 10–49, or Medium 50–249).</li>
            <li><strong>First-time applicant:</strong> Has not held Cyber Essentials within the last 4 years.</li>
            <li><strong>Works with any Certification Body:</strong> GOV.UK confirms the 75% discount applies whether you apply directly via IASME or through an accredited UK Certification Body.</li>
            <li><strong>Covers assessment, not a guaranteed pass:</strong> You still have to meet the five v3.3 technical controls.</li>
          </ul>
        </div>

        <h2>Exact discounted fees (GBP + 20% VAT)</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Band</th><th class="num">Standard Fee</th><th class="num">With 75% First Step Fund</th><th class="num">You Save</th></tr></thead>
            <tbody>
              <tr><td>Micro (0–9 staff)</td><td class="num">£320 + VAT (£384)</td><td class="num"><strong>£80 + VAT (£96)</strong></td><td class="num">£240 + VAT</td></tr>
              <tr><td>Small (10–49 staff)</td><td class="num">£440 + VAT (£528)</td><td class="num"><strong>£110 + VAT (£132)</strong></td><td class="num">£330 + VAT</td></tr>
              <tr><td>Medium (50–249 staff)</td><td class="num">£500 + VAT (£600)</td><td class="num"><strong>£125 + VAT (£150)</strong></td><td class="num">£375 + VAT</td></tr>
            </tbody>
          </table>
        </div>

        <h2>Primary source</h2>
        ${renderLabProof({
          title: "GOV.UK official publication (3 November 2026)",
          bodyHtml: `<p>Verified directly against <a href="https://www.gov.uk/government/publications/cyber-essentials-funding-package/cyber-essentials-funding-package" target="_blank" rel="noopener noreferrer">GOV.UK: Cyber Essentials funding package (published 3 November 2026)</a>.</p>`,
        })}

        <h2>Next step</h2>
        <p><a class="btn btn-primary" href="/tools/cyber-essentials-calculator/">Check your readiness before applying →</a></p>
      `,
    }),
  });

  // 3. /guides/cyber-resilience-pledge-suppliers-grant/
  pages.push({
    path: "/guides/cyber-resilience-pledge-suppliers-grant/",
    html: renderPage({
      path: "/guides/cyber-resilience-pledge-suppliers-grant/",
      title: "Cyber Resilience Pledge Suppliers Grant (100% Funded to March 2029) | UK Cyber Check",
      description:
        "How UK SME suppliers nominated by a Cyber Resilience Pledge signatory get a 100% funded Cyber Essentials voucher plus an NCSC-assured Cyber Advisor until March 2029.",
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Business guides", href: "/guides/cyber-essentials-cost-uk/" },
        { label: "Suppliers Grant (to Mar 2029)" },
      ],
      bodyHtml: `
        <h1>Cyber Resilience Pledge Suppliers Grant: 100% funded Cyber Essentials to March 2029</h1>
        ${renderInShort(
          "If a major UK client that signed the government's Cyber Resilience Pledge nominates your business, you can receive a 100% funded Cyber Essentials voucher (£0 fee) plus tailored hands-on support from an NCSC-assured Cyber Advisor. The scheme runs until the end of March 2029.",
          "UK SMEs (<250 staff) working in the supply chain of large UK enterprises, defence primes or public-sector buyers."
        )}

        <h2>How the grant works</h2>
        <ul>
          <li><strong>Nomination-led:</strong> You cannot self-nominate — a Cyber Resilience Pledge signatory identifies and nominates eligible suppliers in its supply chain through IASME.</li>
          <li><strong>What is included:</strong> A fully funded Cyber Essentials assessment voucher plus practical help from an NCSC-assured Cyber Advisor to close technical gaps before you submit.</li>
          <li><strong>What to ask your buyer:</strong> If a large client asks you to get Cyber Essentials, reply politely: <em>"Have you signed the UK Cyber Resilience Pledge, and can you nominate us for the funded Suppliers Grant via IASME?"</em></li>
        </ul>

        <h2>If your client is not a Pledge signatory</h2>
        <p>Do not wait — check whether you qualify for the open <a href="/guides/first-step-fund-75-discount/">75% First Step Fund</a> (closes 31 March 2027), which needs no client nomination.</p>

        <h2>Primary source</h2>
        ${renderLabProof({
          title: "GOV.UK official publication (3 November 2026)",
          bodyHtml: `<p>Details verified in Section 5 of <a href="https://www.gov.uk/government/publications/cyber-essentials-funding-package/cyber-essentials-funding-package" target="_blank" rel="noopener noreferrer">GOV.UK: Cyber Essentials funding package</a>.</p>`,
        })}
      `,
    }),
  });

  // 4. /guides/cyber-essentials-v3-3-danzell/ — aligned to EXACTLY 10 checks (7 auto-fail + 3 recommended)
  const checkRows = labIndexData.v33DanzellChecks
    .map(
      (c, i) => `<tr>
        <td class="num">${i + 1}</td>
        <td><strong>${escapeHtml(c.label)}</strong></td>
        <td>${c.autoFail ? '<span class="check-tag">Auto-fail</span>' : "Recommended"}</td>
      </tr>`
    )
    .join("");

  pages.push({
    path: "/guides/cyber-essentials-v3-3-danzell/",
    html: renderPage({
      path: "/guides/cyber-essentials-v3-3-danzell/",
      title: "Cyber Essentials v3.3 & IASME Danzell: 10 Readiness Checks (7 Auto-Fail Rules) | UK Cyber Check",
      description:
        "Plain-English guide to the 10 Cyber Essentials v3.3 (IASME Danzell) readiness checks — including the 7 automatic-fail traps UK SMEs must fix before paying.",
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Business guides", href: "/guides/cyber-essentials-cost-uk/" },
        { label: "v3.3 Danzell readiness checks" },
      ],
      bodyHtml: `
        <h1>Cyber Essentials v3.3 (IASME Danzell): the 10 readiness checks to clear first</h1>
        ${renderInShort(
          "Cyber Essentials version 3.3 (assessed using the IASME Danzell question set, effective 27 April 2026) tightened rules on cloud services, MFA and unsupported operating systems. Below are the 10 checks in our calculator — 7 are automatic-fail rules that you should fix before submitting.",
          "UK business owners and IT leads preparing to complete the IASME Danzell self-assessment."
        )}

        <h2>All 10 readiness checks (7 auto-fail + 3 recommended)</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th class="num">#</th><th>Control</th><th>Status</th></tr></thead>
            <tbody>${checkRows}</tbody>
          </table>
        </div>

        <h2>The three traps that catch small UK firms out most often</h2>
        <div class="grid-3">
          <article class="card">
            <h3>1. One cloud app left without MFA</h3>
            <p class="small-note">Turning on MFA for Microsoft 365 is great — until the assessor asks about Xero, Sage, Mailchimp or Dropbox. Every in-scope cloud service needs a second sign-in check.</p>
          </article>
          <article class="card">
            <h3>2. Forgotten Windows 10 PCs or old routers</h3>
            <p class="small-note">A single reception PC still running unsupported Windows 10 (without Microsoft Extended Security Updates) or an ancient BT/Virgin router that no longer gets firmware fixes causes an automatic fail.</p>
          </article>
          <article class="card">
            <h3>3. Working daily in an Admin account</h3>
            <p class="small-note">Many sole traders and small-office owners log into Windows as Administrator all day. Create a standard day-to-day user account and keep the admin account strictly for installs.</p>
          </article>
        </div>

        <h2>Next step</h2>
        <p><a class="btn btn-primary" href="/tools/cyber-essentials-calculator/">Tick off all 10 checks in our interactive calculator →</a></p>
      `,
    }),
  });

  // 5. /guides/cyber-essentials-vs-plus/
  pages.push({
    path: "/guides/cyber-essentials-vs-plus/",
    html: renderPage({
      path: "/guides/cyber-essentials-vs-plus/",
      title: "Cyber Essentials vs Cyber Essentials Plus: When You Actually Need the Audit | UK Cyber Check",
      description:
        "Plain-English comparison of Cyber Essentials (verified self-assessment) vs Cyber Essentials Plus (hands-on technical audit): costs, timelines, and when to skip Plus.",
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Business guides", href: "/guides/cyber-essentials-cost-uk/" },
        { label: "Cyber Essentials vs Plus" },
      ],
      bodyHtml: `
        <h1>Cyber Essentials vs Cyber Essentials Plus: when do you actually need Plus?</h1>
        ${renderInShort(
          "Both certificates test the exact same five NCSC technical controls. Standard Cyber Essentials is an assessor-verified self-assessment (£320–£600 + VAT, or £80–£125 + VAT with First Step Fund). Cyber Essentials Plus adds a hands-on technical audit by an independent assessor (typically £1,200–£5,000 + VAT). Only pay for Plus if a contract, NHS/central-government tender or insurer specifically requires it.",
          "UK SMEs deciding whether Standard Cyber Essentials is enough or whether to budget for Plus."
        )}

        <h2>Side-by-side comparison</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Feature</th><th>Cyber Essentials (Standard)</th><th>Cyber Essentials Plus</th></tr></thead>
            <tbody>
              <tr><td><strong>Technical controls</strong></td><td>Same 5 NCSC v3.3 controls</td><td>Same 5 NCSC v3.3 controls</td></tr>
              <tr><td><strong>How it is checked</strong></td><td>Verified self-assessment (IASME Danzell)</td><td>Hands-on vulnerability scan &amp; device sampling within 3 months of passing Standard</td></tr>
              <tr><td><strong>Official fee / typical cost</strong></td><td class="num">£320–£600 + VAT (£80–£125 First Step)</td><td class="num">Typically £1,200–£5,000 + VAT (varies by sample size)</td></tr>
              <tr><td><strong>When you need it</strong></td><td>Most commercial clients, local councils, basic cyber insurance</td><td>Central UK government, NHS/DSPT tenders, MoD DCC contracts, larger enterprise buyers</td></tr>
            </tbody>
          </table>
        </div>

        <h2>Who should skip Cyber Essentials Plus</h2>
        <p>If no client or insurer has asked for Plus by name, start with Standard Cyber Essentials. You can always upgrade to Plus within 3 months of passing Standard if a bigger tender comes up.</p>

        <h2>Next step</h2>
        <p><a class="btn btn-primary" href="/tools/cyber-essentials-calculator/">Estimate Standard vs Plus for your headcount →</a></p>
      `,
    }),
  });

  // 6. /guides/micro-business-cyber-essentials-checklist/
  pages.push({
    path: "/guides/micro-business-cyber-essentials-checklist/",
    html: renderPage({
      path: "/guides/micro-business-cyber-essentials-checklist/",
      title: "Micro-Business (1–9 Staff) Cyber Essentials Checklist (UK 2026–2027) | UK Cyber Check",
      description:
        "Practical weekend checklist for UK micro businesses (1–9 staff) to pass Cyber Essentials v3.3 Danzell for £80 + VAT via the First Step Fund.",
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Business guides", href: "/guides/cyber-essentials-cost-uk/" },
        { label: "Micro-business checklist" },
      ],
      bodyHtml: `
        <h1>Micro-business (1–9 staff) Cyber Essentials checklist</h1>
        ${renderInShort(
          "A 1–9 person UK business does not need an expensive consultancy to pass Cyber Essentials. With a clean Saturday morning checklist — MFA everywhere, automatic updates, standard non-admin user accounts, built-in firewalls and supported devices — most micro firms can pass cleanly for £80 + VAT under the First Step Fund (to 31 March 2027).",
          "UK sole traders, trades, studios, clinics and small offices with 1–9 staff."
        )}

        <h2>Your 6-step weekend preparation plan</h2>
        <ol>
          <li><strong>Write a 1-page device &amp; app list:</strong> Count every laptop, desktop, work phone and staff-owned (BYOD) device that accesses work email or files, plus every cloud service (Microsoft 365/Google, Xero/QuickBooks, CRM).</li>
          <li><strong>Turn on MFA everywhere:</strong> Require an authenticator app or passkey on every single cloud login in your list.</li>
          <li><strong>Check operating systems &amp; routers:</strong> Confirm every laptop runs Windows 11, supported macOS, or Windows 10 with paid Extended Security Updates (ESU), and that office routers still receive manufacturer updates.</li>
          <li><strong>Split admin from daily work:</strong> Create a separate administrator login on every Windows/Mac computer so daily email and web browsing run under a standard user account.</li>
          <li><strong>Confirm firewalls &amp; Defender:</strong> Ensure Windows Defender (or ESET/Bitdefender) and software firewalls are switched on — including on home-working laptops.</li>
          <li><strong>Check auto-updates:</strong> Enable automatic updates for Windows/macOS, Chrome/Edge/Safari and Microsoft Office so critical patches install well inside the 14-day rule.</li>
        </ol>

        <h2>Next step</h2>
        <p><a class="btn btn-primary" href="/tools/cyber-essentials-calculator/">Run your micro-business readiness check →</a></p>
      `,
    }),
  });

  // 7. /guides/uk-supply-chain-security-questionnaire/
  pages.push({
    path: "/guides/uk-supply-chain-security-questionnaire/",
    html: renderPage({
      path: "/guides/uk-supply-chain-security-questionnaire/",
      title: "UK Supply-Chain Security Questionnaire & MoD DCC Cheat Sheet | UK Cyber Check",
      description:
        "How UK small businesses answer enterprise supplier security questionnaires and MoD Defence Cyber Certification (DCC) without getting stuck in jargon.",
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Business guides", href: "/guides/cyber-essentials-cost-uk/" },
        { label: "Supply-chain questionnaires" },
      ],
      bodyHtml: `
        <h1>Answering UK supplier security questionnaires (and MoD DCC) in plain English</h1>
        ${renderInShort(
          "When a larger UK customer, council or defence prime sends you a 60-question security spreadsheet, they are almost always checking the same fundamentals: do you hold Cyber Essentials, do you use MFA, how fast do you patch devices, how are backups protected, and who handles a breach? Holding Cyber Essentials answers a large share of those baseline questions with one certificate.",
          "UK B2B suppliers, agencies, manufacturers and contractors filling in client procurement forms."
        )}

        <h2>What UK procurement questionnaires actually ask</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Questionnaire Jargon</th><th>Plain-English Meaning</th><th>Honest SME Answer</th></tr></thead>
            <tbody>
              <tr><td><strong>"Baseline certification / MoD DCC Level 0"</strong></td><td>Do you hold UK Government-backed basic cyber certification?</td><td>Attach your Cyber Essentials certificate (and check if the buyer requires Plus or higher MoD Defence Cyber Certification levels).</td></tr>
              <tr><td><strong>"Access control &amp; MFA"</strong></td><td>Do staff use unique passwords + a second sign-in check?</td><td>Yes — team password manager + enforced app/passkey MFA on all cloud accounts + separate admin accounts.</td></tr>
              <tr><td><strong>"Vulnerability &amp; patch management"</strong></td><td>How quickly do you install security fixes?</td><td>Automatic OS, browser and app patching enabled; critical updates applied within 14 days.</td></tr>
              <tr><td><strong>"Business continuity / RPO"</strong></td><td>Can you recover from ransomware?</td><td>3-2-1 encrypted backups (versioned cloud + offline encrypted USB), restore-tested quarterly.</td></tr>
              <tr><td><strong>"Incident response &amp; UK GDPR"</strong></td><td>What happens if data leaks?</td><td>Documented checklist covering network isolation, ICO 72-hour assessment and Report Fraud (0300 123 2040).</td></tr>
            </tbody>
          </table>
        </div>

        <h2>Next step</h2>
        <p><a class="btn btn-primary" href="/guides/cyber-resilience-pledge-suppliers-grant/">Check if your buyer can fund your certificate via the Suppliers Grant →</a></p>
      `,
    }),
  });

  // 8. /guides/iasme-direct-vs-cybersmart-vs-certification-body/
  pages.push({
    path: "/guides/iasme-direct-vs-cybersmart-vs-certification-body/",
    html: renderPage({
      path: "/guides/iasme-direct-vs-cybersmart-vs-certification-body/",
      title: "IASME Direct vs Independent UK Certification Body vs CyberSmart | UK Cyber Check",
      description:
        "Honest UK comparison of the three ways to get Cyber Essentials: IASME Direct, an independent UK Certification Body, or CyberSmart / Naq Cyber.",
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Business guides", href: "/guides/cyber-essentials-cost-uk/" },
        { label: "IASME Direct vs CB vs CyberSmart" },
      ],
      bodyHtml: `
        <h1>IASME Direct vs Independent Certification Body vs CyberSmart</h1>
        ${renderInShort(
          "Every route issues the exact same official NCSC/IASME Cyber Essentials certificate. The only difference is how much hand-holding and ongoing monitoring you want to pay for. Confident micro firms can apply via IASME Direct for £80 + VAT (First Step Fund); most 10–49 staff firms get the best value from an independent UK Certification Body; time-poor teams wanting automated endpoint checks choose CyberSmart.",
          "UK SMEs ready to book their Cyber Essentials assessment and comparing providers."
        )}

        <h2>Three ways to get certified</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Route</th><th>Typical Cost</th><th>Best For</th><th>Who Should Skip It</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>${partnerLink("cybersmart", "CyberSmart")} (or ${partnerLink("naq-cyber", "Naq Cyber")})</strong><br /><span class="tier-tag tier-best">Best-in-Class</span></td>
                <td class="num">~£500–£1,500+/yr</td>
                <td>Time-poor 10–50 staff UK SMEs wanting continuous compliance dashboards and bundled insurance.</td>
                <td>Micro firms (1–9 staff) with simple setups that only need the certificate once a year.</td>
              </tr>
              <tr>
                <td><strong>Independent UK IASME Certification Body</strong><br /><span class="tier-tag tier-value">Best-Value</span></td>
                <td class="num">£320–£600 + VAT (or 75% off First Step) + optional prep</td>
                <td>Businesses wanting a human UK assessor to pre-check Danzell answers and handle Cyber Essentials Plus cleanly.</td>
                <td>Very confident technical founders happy to fill out the portal unassisted.</td>
              </tr>
              <tr>
                <td><strong>${partnerLink("iasme-direct", "IASME Direct")}</strong><br /><span class="tier-tag tier-free">Lowest Official Fee</span></td>
                <td class="num">£0 (Suppliers Grant) or £80–£125 + VAT (First Step)</td>
                <td>Small UK firms with clean IT basics who want the lowest official price directly from the NCSC delivery partner.</td>
                <td>Complex hybrid networks that benefit from a pre-submission human review.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Next step</h2>
        <p><a class="btn btn-primary" href="/tools/cyber-essentials-calculator/">Check your exact official fee and 10 readiness checks →</a></p>
      `,
    }),
  });

  return pages;
}
