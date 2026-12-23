import {
  renderPage,
  renderInShort,
  renderLadderCards,
  renderLabProof,
  partnerLink,
} from "./templates.mjs";

export function buildComparePages() {
  const pages = [];

  // 1. /compare/password-managers-uk/
  pages.push({
    path: "/compare/password-managers-uk/",
    html: renderPage({
      path: "/compare/password-managers-uk/",
      title: "Best Password Managers UK (2026–2027) | UK Cyber Check",
      description:
        "Independent UK password manager comparison: 1Password vs Bitwarden vs KeePassXC & Proton Pass, citing Cure53 audits and the Feb 2026 ETH Zurich & USI study (zkae.io).",
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Compare tools", href: "/compare/password-managers-uk/" },
        { label: "Password managers" },
      ],
      bodyHtml: `
        <h1>Best password managers for UK businesses and families</h1>
        ${renderInShort(
          "A password manager creates and remembers a different strong password for every account, so one stolen password cannot unlock your email, banking or accounting software. Our top picks are 1Password (Best-in-Class), Bitwarden (Best-Value), and KeePassXC or Bitwarden Free (Free / Built-In).",
          "Anyone juggling logins — especially UK small teams sharing supplier or social accounts and families who want something straightforward."
        )}

        <h2>Our three-tier ladder</h2>
        ${renderLadderCards([
          {
            tier: "Best-in-Class",
            titleHtml: partnerLink("1password", "1Password"),
            price: "~£2.40–£3/mo personal · ~£6.40/user/mo Business",
            plain: "Easiest to set up for families and non-technical staff. Combines your master password with a 128-bit Secret Key stored only on your own devices.",
            skip: "People happy to run an open-source tool themselves, or anyone who wants £0 ongoing cost.",
          },
          {
            tier: "Best-Value",
            titleHtml: partnerLink("bitwarden", "Bitwarden"),
            price: "£0 Free · ~£10–£16/yr Personal · Teams billed in USD (~$4/user/mo)",
            plain: "Fully open-source, regularly audited by Cure53, with an EU data-residency option and a very generous Free tier.",
            skip: "Teams or households that want the most polished, guided onboarding out of the box.",
          },
          {
            tier: "Free / Built-In",
            titleHtml: partnerLink("keepassxc", "KeePassXC") + " (or Bitwarden Free)",
            price: "£0 forever",
            plain: "KeePassXC stores your encrypted vault strictly offline on your own device with zero subscription. Bitwarden Free syncs unlimited passwords across devices.",
            skip: "UK small businesses that need to share logins cleanly across staff — that requires a paid team plan.",
          },
        ])}

        <h2>Swiss alternative &amp; where Dashlane sits</h2>
        <div class="card">
          <ul>
            <li><strong>${partnerLink("proton-pass", "Proton Pass")} (£0 Free / ~£2–£4/mo Plus):</strong> Open-source, Cure53-audited, Swiss-based, with built-in email aliases that hide your real email address on shopping sites.</li>
            <li><strong>Where is Dashlane?</strong> Safe for existing users to keep, but it misses our top three for new UK buyers because it is closed-source, dropped its Free tier, and costs more due to bundled VPN extras. <a href="/compare/dashlane-review-uk/">Read our full Dashlane UK review →</a></li>
          </ul>
        </div>

        <h2>Lab proof, methodology &amp; primary sources</h2>
        ${renderLabProof({
          title: "ETH Zurich & USI (Feb 2026) and Cure53 audit details",
          open: true,
          bodyHtml: `
            <div class="table-wrap">
              <table>
                <thead>
                  <tr><th>Study / Audit</th><th>Date</th><th>Scope &amp; Findings</th><th>Primary Link</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>ETH Zurich &amp; USI — Zero Knowledge (About) Encryption</strong></td>
                    <td class="num">16 Feb 2026</td>
                    <td>Analysed <strong>4 cloud password managers</strong> (Bitwarden, LastPass, Dashlane, 1Password) and demonstrated <strong>31 distinct attacks</strong> under a <em>malicious or compromised server</em> threat model. Crucially, the authors state: <em>"Don't stop using password managers"</em> — all attacks presume a malicious server, and vendor remediation advisories are tracked directly on the study site.</td>
                    <td><a href="https://zkae.io/" target="_blank" rel="noopener noreferrer">zkae.io →</a></td>
                  </tr>
                  <tr>
                    <td><strong>Cure53 Public Security Audits</strong></td>
                    <td class="num">2024–2026</td>
                    <td>Independent cryptographic and source-code audits published openly for Bitwarden and Proton Pass, verifying AES-256 / Argon2id client-side vault encryption.</td>
                    <td><a href="https://cure53.de/" target="_blank" rel="noopener noreferrer">cure53.de →</a></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p class="small-note"><strong>Technical takeaway:</strong> Even after the ETH Zurich malicious-server findings, a modern password manager paired with phishing-resistant MFA (passkeys or FIDO2 keys) eliminates password reuse — which causes far more real-world UK account takeovers than server-side cryptographic attacks. If you want zero cloud server exposure, use offline KeePassXC.</p>
          `,
        })}

        <h2>A real UK example</h2>
        <div class="card card-alt">
          <p><strong>8-person Bristol accounting practice:</strong> Staff previously shared HMRC portal, courier and software logins in a spreadsheet. Moving to 1Password Business (~£51/mo total) gave every staff member unique 20-character passwords, instant offboarding when someone leaves, and clean compliance with the Cyber Essentials v3.3 password control.</p>
        </div>

        <h2>Next step</h2>
        <p><a class="btn btn-primary" href="/tools/security-triage/">Add a password manager to your 90-second UK plan →</a></p>
      `,
    }),
  });

  // 2. /compare/antivirus-endpoint-uk/
  pages.push({
    path: "/compare/antivirus-endpoint-uk/",
    html: renderPage({
      path: "/compare/antivirus-endpoint-uk/",
      title: "Best Antivirus & Endpoint Security UK (2026–2027) | UK Cyber Check",
      description:
        "Do you actually need to pay for antivirus in the UK? Lab-verified comparison of ESET, Huntress, Bitdefender, F-Secure, and free Microsoft Defender using SE Labs Q3 2026, AV-TEST Oct 2026, and AV-Comparatives Dec 2026.",
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Compare tools", href: "/compare/antivirus-endpoint-uk/" },
        { label: "Antivirus & endpoint security" },
      ],
      bodyHtml: `
        <h1>Best antivirus and endpoint security for UK homes and small businesses</h1>
        ${renderInShort(
          "Most careful UK home Windows 11 users do not need to pay for third-party antivirus — built-in Microsoft Defender scored 99% Total Accuracy (AAA) in SE Labs Home Q3 2026 and 6/6/6 in AV-TEST October 2026. If you want a lighter paid suite or manage a UK business fleet, choose ESET (+ Huntress MDR for teams) or Bitdefender.",
          "UK households wondering whether to renew a £60/yr antivirus subscription, and UK SMEs needing central endpoint management for Cyber Essentials."
        )}

        <h2>Our three-tier ladder</h2>
        ${renderLadderCards([
          {
            tier: "Best-in-Class",
            titleHtml: partnerLink("eset", "ESET UK") + " &amp; " + partnerLink("huntress", "Huntress MDR"),
            price: "ESET ~£35–£50/yr · Huntress ~£3–£5/endpoint/mo",
            plain: "ESET scored 6/6/6 (18/18 Top Product) in AV-TEST Oct 2026 and is evaluated in SE Labs Enterprise Q3 2026 with minimal slowdown and zero scareware pop-ups. Huntress adds 24/7 human-backed managed detection and response (MDR) for UK SMEs.",
            skip: "Careful home Windows 11 users — built-in Microsoft Defender already protects you for £0.",
          },
          {
            tier: "Best-Value",
            titleHtml: partnerLink("bitdefender", "Bitdefender") + " (or " + partnerLink("f-secure", "F-Secure Total") + ")",
            price: "~£25–£60/yr",
            plain: "Both Bitdefender Total Security 27.0 and F-Secure Total scored 6/6/6 (18/18 Top Product) in AV-TEST Oct 2026; Bitdefender is also an Approved Business Product in AV-Comparatives Dec 2026.",
            skip: "Anyone who dislikes renewal price jumps — turn off auto-renew after buying.",
          },
          {
            tier: "Free / Built-In",
            titleHtml: partnerLink("microsoft-defender", "Microsoft Defender (Windows 11 Built-In)"),
            price: "£0 (built into Windows 11)",
            plain: "Scored 99% Total Accuracy (AAA: 97% Protection, 100% Legitimate) in SE Labs Home Q3 2026 and 6/6/6 in AV-TEST Oct 2026. Satisfies Cyber Essentials anti-malware rules when kept updated.",
            skip: "Growing UK businesses (10+ staff) that need central reporting dashboards across laptops — use Microsoft 365 Business Premium (Defender for Business) or ESET PROTECT.",
          },
        ])}

        <h2>Lab proof, methodology &amp; primary sources</h2>
        ${renderLabProof({
          title: "SE Labs Q3 2026 (Home & Enterprise), AV-TEST Oct 2026 & AV-Comparatives Dec 2026",
          open: true,
          bodyHtml: `
            <div class="table-wrap">
              <table>
                <thead>
                  <tr><th>Product</th><th>SE Labs Home Q3 2026</th><th>AV-TEST Win11 Home (Oct 2026)</th><th>Notes</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Microsoft Defender (Windows 11)</strong></td>
                    <td class="num">99% AAA (97% Prot / 100% Legit)</td>
                    <td class="num">6 / 6 / 6 (18/18)</td>
                    <td>Built into Windows 11 at £0.</td>
                  </tr>
                  <tr>
                    <td><strong>ESET (Home / Enterprise)</strong></td>
                    <td class="num">Not in Home run (Enterprise Q3 2026)</td>
                    <td class="num">6 / 6 / 6 (18/18)</td>
                    <td>ESET Endpoint Security tested in SE Labs Enterprise Q3 2026 (7 enterprise products).</td>
                  </tr>
                  <tr>
                    <td><strong>Bitdefender Total Security 27.0</strong></td>
                    <td class="num">Not in Home Q3 run</td>
                    <td class="num">6 / 6 / 6 (18/18)</td>
                    <td>Approved Business Product in AV-Comparatives Business (Aug–Nov 2026, pub 15 Dec 2026).</td>
                  </tr>
                  <tr>
                    <td><strong>F-Secure Total 26.8 / 26.9</strong></td>
                    <td class="num">Not in Home Q3 run</td>
                    <td class="num">6 / 6 / 6 (18/18)</td>
                    <td>Finnish engineering, clean UK banking mode.</td>
                  </tr>
                  <tr>
                    <td><strong>Malwarebytes</strong></td>
                    <td class="num">94% AA (98% Prot / 92% Legit)</td>
                    <td class="num">6 / 6 / 6 (18/18)</td>
                    <td>Dipped to AA in SE Labs due to false alarms (92% legitimate accuracy), not weak detection.</td>
                  </tr>
                  <tr>
                    <td><strong>Scanguard Premium</strong></td>
                    <td class="num">94% AA (83% Prot / 100% Legit)</td>
                    <td class="num">Not tested</td>
                    <td>Excluded: weak 83% SE Labs protection + aggressive upsell practices.</td>
                  </tr>
                  <tr>
                    <td><strong>TotalAV Antivirus Plus</strong></td>
                    <td class="num">93% AA (81% Prot / 100% Legit)</td>
                    <td class="num">6 / 6 / 6 (18/18)</td>
                    <td>Excluded transparently: despite 6/6/6 in AV-TEST, SE Labs measured 81% protection alongside aggressive renewal/upsell billing.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <ul>
              <li><a href="https://selabs.uk/reports/endpoint-security-eps-enterprise-2026-q3/" target="_blank" rel="noopener noreferrer">SE Labs Enterprise Endpoint Security Q3 2026 (07/2026–09/2026)</a></li>
              <li><a href="https://www.amtso.org/tests/se-labs-q3-2026-endpoint-protection-consumer/" target="_blank" rel="noopener noreferrer">SE Labs Home Anti-Malware Protection Q3 2026 (11 products)</a></li>
              <li><a href="https://www.av-test.org/en/antivirus/home-windows/" target="_blank" rel="noopener noreferrer">AV-TEST Windows 11 Home (Sept–Oct 2026, 16 products)</a></li>
              <li><a href="https://av-comparatives.org/business-security-test-august-november-2026/" target="_blank" rel="noopener noreferrer">AV-Comparatives Business Security Test (Aug–Nov 2026, pub 15 Dec 2026: 16 products, 400 real-world URLs, 1,000 malware samples)</a></li>
            </ul>
          `,
        })}

        <h2>A real UK example</h2>
        <div class="card card-alt">
          <p><strong>Retired couple in Kent paying £89/yr for a renewal pop-up antivirus:</strong> Cancelling the auto-renewal and leaving built-in Windows 11 Defender turned on saved £89 a year while moving to a 99% AAA SE Labs Home performer with zero pop-up ads.</p>
        </div>

        <h2>Next step</h2>
        <p><a class="btn btn-primary" href="/tools/security-triage/">Check your full UK security plan →</a></p>
      `,
    }),
  });

  // 3. /compare/dns-phishing-blocking-uk/
  pages.push({
    path: "/compare/dns-phishing-blocking-uk/",
    html: renderPage({
      path: "/compare/dns-phishing-blocking-uk/",
      title: "Best Scam-Site Blocking (Protective DNS) UK (2026–2027) | UK Cyber Check",
      description:
        "Stop fake Royal Mail, HMRC and UK bank websites before they load. Independent benchmark (arXiv:2612.34034, 9,646 domains) comparing NextDNS, Control D, Cloudflare 1.1.1.2 and Quad9.",
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Compare tools", href: "/compare/dns-phishing-blocking-uk/" },
        { label: "Scam-site blocking (DNS)" },
      ],
      bodyHtml: `
        <h1>Best scam-site blocking (protective DNS) for UK homes and offices</h1>
        ${renderInShort(
          "DNS is the internet's address book: every time you tap a link in a text or email, your device looks up where that website lives. Protective DNS checks that address against live scam lists and refuses to load known fake Royal Mail, HMRC or bank pages. For £0 in two minutes, use Cloudflare 1.1.1.2; for custom lists and team analytics, choose NextDNS.",
          "UK families worried about scam texts on phones and UK small offices wanting network-wide phishing protection."
        )}

        <h2>Our three-tier ladder</h2>
        ${renderLadderCards([
          {
            tier: "Best-in-Class",
            titleHtml: partnerLink("nextdns", "NextDNS"),
            price: "£0 Free (300k queries/mo) · £17.90/yr Personal Pro · $19.90/mo (~£16/mo) Business per 50 staff",
            plain: "Switch on the Hagezi Threat Intelligence Feeds (TIF) list plus newly-registered-domain blocking across routers, laptops and phones.",
            skip: "Anyone who wants zero account sign-up — use free Cloudflare 1.1.1.2 instead.",
          },
          {
            tier: "Best-Value",
            titleHtml: partnerLink("control-d", "Control D"),
            price: "Personal: $30–$60/yr (~£24–£48/yr) · Business SMB: $2/endpoint/mo (~£1.60/endpoint/mo)",
            plain: "Engineering-led protective DNS with Hagezi lists, clean per-device profiles and simple per-endpoint SMB billing.",
            skip: "Teams of 15–50 staff where NextDNS Business's flat $19.90/mo (~£16/mo) per 50 employees works out cheaper.",
          },
          {
            tier: "Free / Built-In",
            titleHtml: partnerLink("cloudflare-1112", "Cloudflare 1.1.1.2") + " (or " + partnerLink("quad9", "Quad9 9.9.9.9") + ")",
            price: "£0 forever (no account required)",
            plain: "Two-minute setup on a home router or phone. Cloudflare 1.1.1.2 led independent OpenPhish fresh phishing tests by a wide margin; Swiss non-profit Quad9 led the CERT Polska-heavy pooled test at 6 hours.",
            skip: "Businesses needing custom allow-lists or per-device logs.",
          },
        ])}

        <h2>Lab proof, methodology &amp; primary sources</h2>
        ${renderLabProof({
          title: "arXiv:2612.34034 — Fresh Phishing DNS Benchmark (21 Dec 2026, 9,646 domains)",
          open: true,
          bodyHtml: `
            <div class="table-wrap">
              <table>
                <thead>
                  <tr><th>Filter / Feed</th><th>Pooled Test (82% CERT Polska)</th><th>Independent OpenPhish Feed</th><th>Shared-Hosting Phishing</th><th>False Positives (Popular Domains)</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Cloudflare 1.1.1.2</strong></td>
                    <td class="num">19% (6h) · 94% (24h) · 95% (168h)</td>
                    <td class="num"><strong>70% (1h) · 69% (168h)</strong></td>
                    <td class="num"><strong>97%</strong></td>
                    <td class="num">0.2–0.9%</td>
                  </tr>
                  <tr>
                    <td><strong>Quad9 (9.9.9.9)</strong></td>
                    <td class="num"><strong>88% (6h)</strong> · 93% (24h) · 86% (168h)</td>
                    <td class="num">12% (1h) · 18% (168h)</td>
                    <td class="num">8%</td>
                    <td class="num">0.2–0.9%</td>
                  </tr>
                  <tr>
                    <td><strong>Hagezi TIF (via NextDNS / Control D)</strong></td>
                    <td class="num">Ingested within ~12h</td>
                    <td class="num"><strong>81% (24h)</strong></td>
                    <td class="num">Depends on upstream</td>
                    <td class="num">0.2–0.9% (4.6% for ad-oriented PRO++)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p class="small-note">Source: <a href="https://arxiv.org/abs/2612.34034" target="_blank" rel="noopener noreferrer">Abhijeet Apsunde, arXiv:2612.34034 (21 December 2026)</a> — pre-registered three-vantage re-measurement (Atlanta, Frankfurt, Singapore) of 9,646 live newly listed phishing domains sampled 27 November–4 December 2026 across 13 checkpoints over 168 hours.</p>
          `,
        })}

        <h2>A real UK example</h2>
        <div class="card card-alt">
          <p><strong>Family in Manchester receiving fake "Evri / Royal Mail redelivery" texts:</strong> Setting Cloudflare 1.1.1.2 on the broadband router (2 minutes) and NextDNS Free on two teenagers' phones stopped newly registered delivery-scam links from loading before anyone could type a card number.</p>
        </div>

        <h2>Next step</h2>
        <p><a class="btn btn-primary" href="/tools/security-triage/">Build your 90-second UK security plan →</a></p>
      `,
    }),
  });

  // 4. /compare/hardware-2fa-passkeys-uk/
  pages.push({
    path: "/compare/hardware-2fa-passkeys-uk/",
    html: renderPage({
      path: "/compare/hardware-2fa-passkeys-uk/",
      title: "Best Hardware 2FA Keys & Passkeys UK (2026–2027) | UK Cyber Check",
      description:
        "Phishing-resistant sign-in protection for UK businesses and households: YubiKey vs open-source Nitrokey vs Token2 vs free built-in Passkeys.",
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Compare tools", href: "/compare/hardware-2fa-passkeys-uk/" },
        { label: "Hardware 2FA & passkeys" },
      ],
      bodyHtml: `
        <h1>Best sign-in protection (hardware 2FA keys and passkeys) in the UK</h1>
        ${renderInShort(
          "A six-digit text message code can still be tricked out of you on a fake login page. Passkeys and FIDO2 hardware security keys check the real web address cryptographically — so they physically refuse to work on a scam site. Turn on free built-in device passkeys today, and buy two hardware keys for business admin accounts.",
          "UK business directors, finance staff and anyone protecting a main email or banking account."
        )}

        <h2>Our three-tier ladder</h2>
        ${renderLadderCards([
          {
            tier: "Best-in-Class",
            titleHtml: partnerLink("yubikey", "YubiKey (Yubico)") + " &amp; " + partnerLink("nitrokey", "Nitrokey"),
            price: "~£25–£60 per key (always buy two: primary + backup)",
            plain: "YubiKey 5 Series is the universal USB-C/NFC standard across Microsoft 365, Google Workspace and Xero. Nitrokey (made in Germany) offers audited open-source hardware and firmware.",
            skip: "Home users who only need protection on modern iPhones, Androids, Macs or Windows 11 PCs — free passkeys already do the job.",
          },
          {
            tier: "Best-Value",
            titleHtml: partnerLink("token2", "Token2 FIDO2 Keys"),
            price: "~£12–£20 per key",
            plain: "Swiss-engineered FIDO2 and authenticator keys at roughly half the cost of YubiKey — ideal when issuing two keys per person across a 10–50 staff UK SME.",
            skip: "Users needing YubiKey's broad enterprise smart-card (PIV) ecosystem.",
          },
          {
            tier: "Free / Built-In",
            titleHtml: "Built-In Device Passkeys (Apple / Google / Windows Hello)",
            price: "£0 forever",
            plain: "Fingerprint, Face ID or Windows Hello PIN sign-in already built into modern phones and laptops — phishing-resistant out of the box.",
            skip: "Shared office computers or Cyber Essentials admin accounts where a separate physical key kept off the laptop is cleaner.",
          },
        ])}

        <h2>Lab proof, methodology &amp; primary sources</h2>
        ${renderLabProof({
          title: "Why FIDO2 / WebAuthn stops real-world phishing",
          open: true,
          bodyHtml: `
            <ul>
              <li><strong>Domain-bound cryptography:</strong> Under the W3C WebAuthn / FIDO2 standard, the cryptographic signature includes the exact origin domain (e.g. <code>login.microsoftonline.com</code>). A lookalike scam site (<code>login-microsoft-uk.co</code>) cannot replay or relay the sign-in.</li>
              <li><strong>Cyber Essentials v3.3 alignment:</strong> NCSC Requirements v3.3 (Danzell) mandate MFA on all in-scope cloud services and explicitly recognise phishing-resistant passwordless / passkey authentication. See <a href="https://www.ncsc.gov.uk/cyberessentials/overview" target="_blank" rel="noopener noreferrer">NCSC Cyber Essentials Overview</a>.</li>
            </ul>
          `,
        })}

        <h2>A real UK example</h2>
        <div class="card card-alt">
          <p><strong>Finance manager at a 14-person Leeds distributor:</strong> Clicked a convincing Microsoft 365 "shared invoice" phishing link and typed her password. Because her Microsoft account required a FIDO2 hardware key (which refused to sign for the fake domain), the attacker could not log in or set up hidden invoice-forwarding rules.</p>
        </div>

        <h2>Next step</h2>
        <p><a class="btn btn-primary" href="/guides/cyber-essentials-v3-3-danzell/">Check all 10 Cyber Essentials v3.3 readiness rules →</a></p>
      `,
    }),
  });

  // 5. /compare/encrypted-backup-uk/
  pages.push({
    path: "/compare/encrypted-backup-uk/",
    html: renderPage({
      path: "/compare/encrypted-backup-uk/",
      title: "Best Encrypted Cloud & Offline Backup UK (2026–2027) | UK Cyber Check",
      description:
        "Follow the 3-2-1 backup rule to survive ransomware and laptop theft: Backblaze vs Tresorit vs Proton Drive vs an encrypted USB drive.",
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Compare tools", href: "/compare/encrypted-backup-uk/" },
        { label: "Encrypted backups" },
      ],
      bodyHtml: `
        <h1>Best encrypted backups for UK homes and small businesses</h1>
        ${renderInShort(
          "OneDrive, iCloud and Google Drive sync your files — which means if ransomware scrambles a file on your laptop, the scrambled version syncs to the cloud too. Real backup means the 3-2-1 rule: three copies of your data, on two types of storage, with at least one copy kept offline or versioned away from your computer.",
          "UK families protecting irreplaceable photos and UK small businesses that cannot afford to lose accounts, quotes or client files."
        )}

        <h2>Our three-tier ladder</h2>
        ${renderLadderCards([
          {
            tier: "Best-in-Class",
            titleHtml: partnerLink("backblaze", "Backblaze") + " (Home) &amp; " + partnerLink("tresorit", "Tresorit") + " (SME)",
            price: "Backblaze ~£75–£80/yr · Tresorit ~£10–£16/user/mo",
            plain: "Backblaze runs quietly in the background backing up unlimited PC/Mac files with 1-year version history. Tresorit provides Swiss zero-knowledge end-to-end encrypted cloud storage for regulated UK firms.",
            skip: "People whose files fit cleanly inside a smaller plan or who prefer a one-off encrypted USB drive.",
          },
          {
            tier: "Best-Value",
            titleHtml: partnerLink("proton-drive", "Proton Drive") + " (or " + partnerLink("borgbase", "BorgBase") + ")",
            price: "£0 Free tier · ~£2–£8/mo",
            plain: "Proton Drive gives Swiss end-to-end encrypted cloud storage that pairs neatly with Proton Pass. BorgBase offers rock-bottom £/TB encrypted Borg/Restic repositories for technical teams.",
            skip: "Non-technical users who want fully automatic whole-computer backup without picking folders (use Backblaze).",
          },
          {
            tier: "Free / Built-In",
            titleHtml: "Encrypted External USB Drive (BitLocker / FileVault)",
            price: "~£40 one-off hardware (£0/mo subscription)",
            plain: "Copy key folders to a USB drive encrypted with built-in Windows BitLocker or macOS FileVault, then unplug it. An unplugged drive cannot be touched by ransomware.",
            skip: "Anyone who knows they will forget to plug the drive in once a month — pair it with automatic cloud backup.",
          },
        ])}

        <h2>Lab proof, methodology &amp; primary sources</h2>
        ${renderLabProof({
          title: "3-2-1 backup architecture & zero-knowledge encryption checks",
          open: true,
          bodyHtml: `
            <ul>
              <li><strong>Zero-knowledge / end-to-end encryption:</strong> Your files are scrambled on your own computer before upload so the storage provider cannot read them. (In Backblaze Personal, set a Private Encryption Key in Settings; Tresorit and Proton Drive encrypt end-to-end by default.)</li>
              <li><strong>Version history &amp; offline air-gap:</strong> Ransomware encrypts live synced folders within minutes. Recovery requires either immutable/versioned cloud snapshots (30 days to 1 year) or a physically disconnected encrypted USB drive.</li>
              <li><strong>Quarterly restore test:</strong> A backup you have never restored is a guess. Once a quarter, restore one random file to confirm your password and recovery key work.</li>
            </ul>
          `,
        })}

        <h2>A real UK example</h2>
        <div class="card card-alt">
          <p><strong>Self-employed photographer in Edinburgh:</strong> Laptop stolen from a train. Because Backblaze held a 1-year versioned backup and an encrypted £45 USB drive sat in a drawer at home, every client gallery was restored onto a replacement laptop the same evening with zero lost work.</p>
        </div>

        <h2>Next step</h2>
        <p><a class="btn btn-primary" href="/tools/security-triage/">See your complete 5-layer UK security plan →</a></p>
      `,
    }),
  });

  // 6. /compare/uk-sme-email-workspace-security/
  pages.push({
    path: "/compare/uk-sme-email-workspace-security/",
    html: renderPage({
      path: "/compare/uk-sme-email-workspace-security/",
      title: "UK SME Email & Workspace Security: Microsoft 365 vs Google Workspace vs Proton | UK Cyber Check",
      description:
        "Honest UK small-business comparison of Microsoft 365 Business Premium, Google Workspace, and Proton Business Suite for Cyber Essentials compliance and phishing defence.",
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Compare tools", href: "/compare/uk-sme-email-workspace-security/" },
        { label: "SME email & workspace" },
      ],
      bodyHtml: `
        <h1>UK SME email and workspace security: Microsoft 365 vs Google Workspace vs Proton</h1>
        ${renderInShort(
          "Your business email suite is the front door to invoice fraud and Cyber Essentials compliance. If you run Windows laptops and want device management plus anti-malware bundled cleanly, Microsoft 365 Business Premium is the strongest all-in-one. For browser-first teams on a tighter budget, Google Workspace Business Standard or Plus is excellent value.",
          "UK small businesses (2–50 staff) choosing or upgrading their work email and file suite."
        )}

        <h2>Our three-tier ladder</h2>
        ${renderLadderCards([
          {
            tier: "Best-in-Class",
            titleHtml: partnerLink("microsoft-365", "Microsoft 365 Business Premium"),
            price: "~£18.10/user/mo + VAT",
            plain: "Bundles Defender for Business endpoint protection, Intune device management, Conditional Access MFA and Safe Links phishing checks — covers most Cyber Essentials v3.3 technical controls in one licence.",
            skip: "Small Mac/Chromebook teams that do not use desktop Office apps — Google Workspace is simpler and cheaper.",
          },
          {
            tier: "Best-Value",
            titleHtml: partnerLink("google-workspace", "Google Workspace UK"),
            price: "From ~£5.90–£11.80/user/mo + VAT",
            plain: "Strong built-in Gmail phishing filtering, simple admin console, passkey/hardware-key enforcement and easy UK setup.",
            skip: "Teams that rely heavily on desktop Excel macros and Windows Intune device policies.",
          },
          {
            tier: "Privacy Alternative (No £0 business tier)",
            titleHtml: partnerLink("proton-business", "Proton Business Suite"),
            price: "From ~£6–£11/user/mo",
            plain: "Swiss end-to-end encrypted email, Drive and Pass for privacy-sensitive UK consultancies, therapists and legal advisers. (No true £0 custom-domain business workspace meets Cyber Essentials cleanly.)",
            skip: "Teams needing real-time Word/Excel/Sheets collaboration with external UK clients.",
          },
        ])}

        <h2>Lab proof, methodology &amp; primary sources</h2>
        ${renderLabProof({
          title: "Email authentication & Cyber Essentials v3.3 cloud scoping",
          open: true,
          bodyHtml: `
            <ul>
              <li><strong>Stop domain spoofing:</strong> Whichever suite you pick, configure <strong>SPF, DKIM and DMARC</strong> on your UK domain so scammers cannot send fake invoices pretending to be <code>accounts@yourcompany.co.uk</code>.</li>
              <li><strong>Mandatory MFA:</strong> Under <a href="https://www.ncsc.gov.uk/cyberessentials/overview" target="_blank" rel="noopener noreferrer">NCSC Cyber Essentials v3.3 (Danzell)</a>, cloud email without enforced MFA is an automatic fail.</li>
              <li><strong>Disable auto-forwarding:</strong> Block external inbox auto-forwarding in your admin console — scammers routinely add hidden forwarding rules during invoice-fraud attacks.</li>
            </ul>
          `,
        })}

        <h2>A real UK example</h2>
        <div class="card card-alt">
          <p><strong>12-person Surrey engineering consultancy:</strong> Upgraded from Basic email licences + three separate third-party security tools to Microsoft 365 Business Premium (~£217/mo + VAT). Switching on Intune, Defender for Business and enforced MFA cleared 6 of the 7 Cyber Essentials v3.3 auto-fail checks in one weekend.</p>
        </div>

        <h2>Next step</h2>
        <p><a class="btn btn-primary" href="/tools/cyber-essentials-calculator/">Check your Cyber Essentials cost &amp; readiness →</a></p>
      `,
    }),
  });

  // 7. /compare/why-no-vpns-or-data-brokers/
  pages.push({
    path: "/compare/why-no-vpns-or-data-brokers/",
    html: renderPage({
      path: "/compare/why-no-vpns-or-data-brokers/",
      title: "Why We Never Recommend Consumer VPNs, Incogni, DeleteMe, TotalAV or Scanguard | UK Cyber Check",
      description:
        "Plain-English explanation of why UK Cyber Check excludes consumer VPN fear-marketing, US-centric data-broker removal subscriptions, and aggressive upsell antivirus.",
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Compare tools", href: "/compare/why-no-vpns-or-data-brokers/" },
        { label: "What we never recommend" },
      ],
      bodyHtml: `
        <h1>Why we never recommend consumer VPNs, data-broker removers or scareware antivirus</h1>
        ${renderInShort(
          "Comparison sites push consumer VPNs, data-broker removal plans and aggressive antivirus bundles because they pay high referral commissions — not because they stop the scams hitting UK households and small businesses. Here is the plain-English evidence behind our ban list.",
          "UK buyers tired of seeing the same sponsored VPN and antivirus ads on every review site."
        )}

        <h2>1. Consumer VPNs (NordVPN, Surfshark, ExpressVPN)</h2>
        <p><strong>What the ads imply:</strong> That switching on a VPN makes you invisible to hackers, stops phishing and protects your bank account on café Wi-Fi.</p>
        <p><strong>The reality:</strong> Modern websites — including every UK bank, HMRC and Microsoft 365 — already encrypt your traffic end-to-end using HTTPS. A consumer VPN does <strong>not</strong> stop phishing links, does <strong>not</strong> stop reused passwords being breached, and does <strong>not</strong> stop ransomware. VPNs have legitimate niche uses (streaming abroad or a business remote-access VPN into an office server), which is why we do not sell them as a core security layer.</p>

        <h2>2. Data-broker removal subscriptions (Incogni, DeleteMe, Aura)</h2>
        <p><strong>The reality:</strong> These £60–£120/yr subscriptions were built primarily for the US market, where commercial people-search sites openly resell home addresses and phone numbers. In the UK, the <strong>UK GDPR and Data Protection Act 2018</strong> already prohibit that US-style people-search model, and you can exercise free UK rights directly (electoral roll opt-out, TPS for nuisance calls, ICO complaints, and CIFAS Protective Registration at £30 for 2 years if your ID is stolen).</p>

        <h2>3. Aggressive upsell antivirus (TotalAV, Scanguard)</h2>
        <p><strong>The lab evidence:</strong> In <strong>SE Labs Home Anti-Malware Q3 2026</strong> (11 products tested), <strong>TotalAV Antivirus Plus</strong> scored <strong>93% AA (81% Protection, 100% Legitimate)</strong> and <strong>Scanguard Premium</strong> scored <strong>94% AA (83% Protection, 100% Legitimate)</strong> — while free built-in <strong>Windows Defender</strong> scored <strong>99% AAA (97% Protection, 100% Legitimate)</strong>.</p>
        <p>We note transparently that TotalAV 6.8/6.7 scored 6/6/6 in AV-TEST October 2026. Even with that AV-TEST result, we exclude TotalAV and Scanguard because of their lower SE Labs real-world protection accuracy (81%–83%) combined with steep renewal jumps and relentless in-app upsell prompts.</p>

        <h2>What to spend your time (and £0) on instead</h2>
        <div class="card card-alt">
          <ol>
            <li>Turn on automatic updates and built-in Microsoft Defender (Windows 11) or macOS XProtect (£0).</li>
            <li>Set up a password manager — Bitwarden Free, KeePassXC or 1Password.</li>
            <li>Turn on passkeys or an authenticator app on your email and bank (£0).</li>
            <li>Add free Cloudflare 1.1.1.2 scam-site blocking on your router or phone (2 minutes, £0).</li>
            <li>Keep an unplugged encrypted USB backup of important files (~£40 one-off).</li>
          </ol>
        </div>

        <h2>Next step</h2>
        <p><a class="btn btn-primary" href="/tools/security-triage/">Build your £0-baseline UK security plan →</a></p>
      `,
    }),
  });

  // 8. /compare/dashlane-review-uk/
  pages.push({
    path: "/compare/dashlane-review-uk/",
    html: renderPage({
      path: "/compare/dashlane-review-uk/",
      title: "Honest Dashlane UK Review (Dec 2026): Safe to Keep, Why It Misses Our Top 3 | UK Cyber Check",
      description:
        "Independent UK review of Dashlane: solid encryption and ETH Zurich remediation, but closed-source, no Free plan, and pricier with bundled VPN extras.",
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Compare tools", href: "/compare/password-managers-uk/" },
        { label: "Dashlane UK review" },
      ],
      bodyHtml: `
        <h1>Honest Dashlane UK review: safe to keep, why it misses our top three</h1>
        ${renderInShort(
          "If you already pay for Dashlane and like it, you do not need to panic or rip it out today — its core encryption is solid and it responded to the February 2026 ETH Zurich study. However, for new UK buyers, 1Password and Bitwarden offer better value, cleaner security models and no bundled VPN bloat.",
          "Existing UK Dashlane subscribers wondering whether to renew, and new buyers comparing password managers."
        )}

        <h2>Why Dashlane misses our top three for new UK buyers</h2>
        <div class="card">
          <ul>
            <li><strong>Closed-source apps:</strong> Unlike Bitwarden, KeePassXC and Proton Pass, independent researchers cannot inspect Dashlane's client source code freely.</li>
            <li><strong>No Free tier:</strong> Dashlane retired its free plan, whereas Bitwarden Free and KeePassXC give UK households unlimited passwords for £0.</li>
            <li><strong>Higher UK price padded with a bundled VPN:</strong> You end up paying for a consumer VPN bundle you do not need for password security.</li>
          </ul>
        </div>

        <h2>Lab proof &amp; ETH Zurich context</h2>
        ${renderLabProof({
          title: "ETH Zurich & USI Feb 2026 study (zkae.io)",
          open: true,
          bodyHtml: `<p>Dashlane was one of the four cloud password managers analysed in the February 2026 ETH Zurich &amp; USI study (<a href="https://zkae.io/" target="_blank" rel="noopener noreferrer">zkae.io</a>), alongside Bitwarden, LastPass and 1Password. All 31 demonstrated attacks required a malicious or compromised server; Dashlane published a formal security advisory and remediation timeline linked directly from <code>zkae.io</code>.</p>`,
        })}

        <h2>Who should keep it vs who should switch</h2>
        <div class="grid-2">
          <article class="card">
            <h3>Stay put if…</h3>
            <p class="small-note">You already have a working Dashlane subscription with strong unique passwords and MFA turned on, and migrating feels like unnecessary friction right now.</p>
          </article>
          <article class="card">
            <h3>Switch at renewal if…</h3>
            <p class="small-note">You want to cut annual cost (Bitwarden Premium ~£10–£16/yr or Free) or want dual-key Secret Key protection and cleaner family/SME sharing (1Password).</p>
          </article>
        </div>

        <h2>Next step</h2>
        <p><a class="btn btn-primary" href="/compare/password-managers-uk/">See our full UK password manager ladder →</a></p>
      `,
    }),
  });

  return pages;
}
