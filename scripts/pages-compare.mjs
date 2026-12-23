import { renderPage, partnerLink } from "./templates.mjs";
import { VERIFIED_DATE } from "../config.mjs";

function ladderCards(items) {
  return `<div class="ladder-grid">${items
    .map(
      (i) => `
    <div class="ladder-card">
      <span class="badge ${i.badge}">${i.tier}</span>
      <h3>${i.title}</h3>
      <div class="ladder-price">${i.price}</div>
      <p style="font-size:0.88rem;color:var(--text-muted);margin:0;">${i.why}</p>
      <div class="ladder-lab" style="margin-top:auto;"><strong>Lab/Audit basis:</strong> ${i.lab}</div>
    </div>`
    )
    .join("")}</div>`;
}

export function buildComparePages() {
  return [
    {
      path: "/compare/password-managers-uk/",
      html: renderPage({
        title: "Best Password Managers UK (2026–2027) — Cure53 & ETH Zurich Audit Ladder",
        description: "Lab-verified UK password manager comparison: 1Password vs Bitwarden vs Proton Pass vs KeePassXC, citing Cure53 audits and the Feb 2026 ETH Zurich zero-knowledge study.",
        path: "/compare/password-managers-uk/",
        section: "compare",
        showDisclosure: true,
        breadcrumbs: [{ label: "Lab Comparisons" }, { label: "Password Managers UK" }],
        body: `
        <article class="container-narrow">
          <span class="hero-kicker">Lab-Verified Ladder &middot; Verified ${VERIFIED_DATE}</span>
          <h1>Best Password Managers UK (2026–2027)</h1>
          <p class="lead">Ranked strictly on independent cryptographic audits (<strong>Cure53</strong>), the <strong>February 2026 ETH Zurich</strong> zero-knowledge password manager study, open-source transparency, and UK GBP value — never affiliate commission.</p>

          ${ladderCards([
            {
              tier: "Best-in-Class (UX & UK SME)",
              badge: "badge-best",
              title: partnerLink("1password", "1Password"),
              price: "~£2.40–£3/mo personal · ~£6.40/user/mo Business",
              why: "Adds a 128-bit device Secret Key alongside your master password (dual-key defence even if encrypted server vaults leak). Easiest onboarding for families and non-technical UK staff.",
              lab: "Independent audits, SOC 2 Type II, EU/CA/US hosting",
            },
            {
              tier: "Best-Value (Open-Source)",
              badge: "badge-value",
              title: partnerLink("bitwarden", "Bitwarden"),
              price: "£0 Free · ~£10–£16/yr Premium · ~$4/user/mo Teams",
              why: "Fully open-source, regularly audited by Cure53, offers EU server hosting, and delivers unbeatable value for UK SMEs and individuals.",
              lab: "Cure53 public audits, open-source code",
            },
            {
              tier: "Free / Offline Forever",
              badge: "badge-free",
              title: partnerLink("keepassxc", "KeePassXC") + " (or Bitwarden Free)",
              price: "£0 Forever",
              why: "KeePassXC stores an encrypted vault strictly on your own device with zero cloud servers and zero subscription. Bitwarden Free gives unlimited cloud-synced passwords at £0.",
              lab: "Open-source audited cryptography",
            },
          ])}

          <h2>Swiss Privacy Alternative &amp; Dashlane Verdict</h2>
          <ul>
            <li><strong>${partnerLink("proton-pass", "Proton Pass")} (£0 Free / ~£2–£4/mo Plus):</strong> Open-source, Cure53-audited, Swiss jurisdiction, with built-in hide-my-email aliases — strong if you already use Proton Mail/Drive.</li>
            <li><strong>Where is Dashlane?</strong> Safe for existing users to keep, but misses our Top 3 for new UK users (closed-source, dropped its Free tier, pricier with bundled VPN bloat). Read our <a href="/compare/dashlane-review-uk/">honest Dashlane UK review</a>.</li>
          </ul>
        </article>`,
      }),
    },

    {
      path: "/compare/antivirus-endpoint-uk/",
      html: renderPage({
        title: "Best Antivirus & Endpoint Security UK — SE Labs Q3 2026 vs Marketing Hype",
        description: "Do you actually need paid antivirus in the UK? Lab-verified comparison of ESET, Huntress, Bitdefender, F-Secure, and free Microsoft Defender using SE Labs Q3 2026, AV-TEST Oct 2026, and AV-Comparatives Dec 2026.",
        path: "/compare/antivirus-endpoint-uk/",
        section: "compare",
        showDisclosure: true,
        breadcrumbs: [{ label: "Lab Comparisons", href: "/compare/password-managers-uk/" }, { label: "Antivirus & Endpoint UK" }],
        body: `
        <article class="container-narrow">
          <span class="hero-kicker">SE Labs Q3 2026 &middot; AV-TEST Oct 2026 &middot; AV-Comparatives Dec 2026</span>
          <h1>Best Antivirus &amp; Endpoint Security UK (Lab Data vs Hype)</h1>
          <p class="lead">Most UK "Best Antivirus" pages rank whichever vendor pays the highest bounty. Our ladder follows primary UK and European lab results — and tells most careful Windows 11 home users to keep their money.</p>

          <div class="callout callout-warn">
            <strong>SE Labs Q3 2026 reality check (published 12 Nov 2026):</strong> Heavily advertised consumer brands <strong>TotalAV Premium, Scanguard, and Malwarebytes Premium</strong> all dropped to <strong>AA</strong>, while engineering-first <strong>ESET</strong> and <strong>Sophos</strong> achieved <strong>100% Total Accuracy Rating (AAA)</strong>.
          </div>

          ${ladderCards([
            {
              tier: "Best-in-Class (Low-Hype AV & SME MDR)",
              badge: "badge-best",
              title: partnerLink("eset", "ESET UK") + " &amp; " + partnerLink("huntress", "Huntress MDR"),
              price: "ESET ~£35–£50/yr · Huntress ~£3–£5/endpoint/mo",
              why: "ESET topped SE Labs Q3 2026 (100% AAA), AV-TEST Oct 2026, and AV-Comparatives Business Dec 2026 with tiny CPU impact and zero scareware upsells. For UK SMEs, Huntress adds 24/7 human-backed ransomware threat hunting.",
              lab: "SE Labs 100% AAA (Nov 2026), AV-TEST, AV-Comparatives",
            },
            {
              tier: "Best-Value (Consumer & SME)",
              badge: "badge-value",
              title: partnerLink("bitdefender", "Bitdefender") + " / " + partnerLink("f-secure", "F-Secure"),
              price: "Bitdefender ~£25–£40/yr · F-Secure ~£40–£60/yr",
              why: "Bitdefender delivers top AV-TEST and AV-Comparatives scores with strong ransomware remediation. F-Secure (Finnish engineering) offers a clean UI and solid UK banking/scam protection.",
              lab: "AV-TEST Oct 2026, AV-Comparatives Dec 2026",
            },
            {
              tier: "Free / Built-In (Most UK Homes)",
              badge: "badge-free",
              title: partnerLink("microsoft-defender", "Microsoft Defender"),
              price: "£0 (built into Windows 11)",
              why: "Consistently certified by AV-TEST and AV-Comparatives. Pair it with automatic updates and free DNS phishing blocking (Cloudflare 1.1.1.2 or Quad9) — most UK home users do not need paid AV.",
              lab: "AV-TEST & AV-Comparatives certified",
            },
          ])}
        </article>`,
      }),
    },

    {
      path: "/compare/dns-phishing-blocking-uk/",
      html: renderPage({
        title: "Best Free & Paid DNS Phishing Blocking UK (NextDNS vs Control D vs 1.1.1.2 vs Quad9)",
        description: "Independent Dec 2026 fresh-phishing DNS benchmark (arXiv:2612.34034 across OpenPhish & CERT Polska): why changing two DNS numbers beats consumer VPN hype.",
        path: "/compare/dns-phishing-blocking-uk/",
        section: "compare",
        showDisclosure: true,
        breadcrumbs: [{ label: "Lab Comparisons", href: "/compare/password-managers-uk/" }, { label: "DNS & Phishing Blocking UK" }],
        body: `
        <article class="container-narrow">
          <span class="hero-kicker">OpenPhish &amp; CERT Polska Benchmark (21 Dec 2026)</span>
          <h1>Best DNS &amp; Phishing Protection UK (Free &amp; Paid)</h1>
          <p class="lead">Protective DNS stops malicious domains <em>before</em> your browser or phone even connects — protecting every device on your UK home or office router for £0 to £17.90/year.</p>

          <div class="callout">
            <strong>Independent benchmark (arXiv:2612.34034, 21 Dec 2026 — 9,646 fresh phishing domains):</strong> <strong>Cloudflare 1.1.1.2</strong> led OpenPhish at 1 hour (<strong>70%</strong> blocked vs Quad9's 12%), while Swiss non-profit <strong>Quad9</strong> led CERT Polska at 6 hours (<strong>88%</strong> vs 19%). Adding the <strong>Hagezi TIF</strong> list in NextDNS or Control D hit <strong>81% at 24h</strong> with just 0.2–0.9% false positives.
          </div>

          ${ladderCards([
            {
              tier: "Best-in-Class (Customisable)",
              badge: "badge-best",
              title: partnerLink("nextdns", "NextDNS"),
              price: "£0 Free (300k queries/mo) · £17.90/yr Pro",
              why: "Toggle Hagezi TIF, threat-intelligence feeds, and newly-registered-domain blocking across phones, laptops, and routers in 5 minutes.",
              lab: "arXiv:2612.34034 (Hagezi TIF 81% at 24h)",
            },
            {
              tier: "Best-Value (Power Users)",
              badge: "badge-value",
              title: partnerLink("control-d", "Control D"),
              price: "~£16–£32/yr",
              why: "Engineering-led custom DNS with Hagezi lists and granular per-device routing profiles.",
              lab: "Supports Hagezi TIF & custom threat feeds",
            },
            {
              tier: "Free / Zero-Account",
              badge: "badge-free",
              title: partnerLink("cloudflare-1112", "Cloudflare 1.1.1.2") + " or " + partnerLink("quad9", "Quad9"),
              price: "£0 Forever",
              why: "Zero account required. Set 1.1.1.2 / 1.0.0.2 (fastest on fresh OpenPhish URLs) or 9.9.9.9 (Swiss non-profit, GDPR/zero-logging, strong CERT Polska blocking) on your router.",
              lab: "OpenPhish & CERT Polska Dec 2026 measurements",
            },
          ])}
        </article>`,
      }),
    },

    {
      path: "/compare/hardware-2fa-passkeys-uk/",
      html: renderPage({
        title: "Best Hardware 2FA Keys & Passkeys UK (YubiKey vs Nitrokey vs Token2)",
        description: "Phishing-resistant FIDO2/WebAuthn security keys compared for UK SMEs and households: YubiKey, open-source Nitrokey, budget Swiss Token2, and free Device Passkeys.",
        path: "/compare/hardware-2fa-passkeys-uk/",
        section: "compare",
        showDisclosure: true,
        breadcrumbs: [{ label: "Lab Comparisons", href: "/compare/password-managers-uk/" }, { label: "Hardware 2FA & Passkeys UK" }],
        body: `
        <article class="container-narrow">
          <span class="hero-kicker">FIDO2 / WebAuthn &middot; NCSC Phishing-Resistant MFA</span>
          <h1>Best Hardware 2FA Keys &amp; Passkeys UK</h1>
          <p class="lead">SMS codes and 6-digit authenticator codes can be stolen by modern real-time phishing proxies. FIDO2 hardware keys and Passkeys cryptographically bind your login to the genuine website domain — stopping phishing cold.</p>

          ${ladderCards([
            {
              tier: "Best-in-Class (Universal & Open-Source)",
              badge: "badge-best",
              title: partnerLink("yubikey", "YubiKey") + " &amp; " + partnerLink("nitrokey", "Nitrokey"),
              price: "~£25–£60/key (always buy 2: primary + backup)",
              why: "YubiKey is the universal FIDO2 gold standard across Microsoft 365, Google, Apple, and banks. Nitrokey (Made in Germany) offers audited open-source hardware and firmware for users who prefer inspectable code.",
              lab: "FIDO2 / WebAuthn certified; Nitrokey open-source audits",
            },
            {
              tier: "Best-Value (UK SME Rollouts)",
              badge: "badge-value",
              title: partnerLink("token2", "Token2"),
              price: "~£12–£20/key",
              why: "Swiss-engineered FIDO2/TOTP keys at roughly half YubiKey's unit price — ideal when equipping a 10–50 person UK SME admin team.",
              lab: "FIDO2 / WebAuthn compliant",
            },
            {
              tier: "Free / Built-In",
              badge: "badge-free",
              title: "Device Passkeys (Apple / Google / Windows Hello)",
              price: "£0 Forever",
              why: "Phishing-resistant FIDO2 sign-in already built into modern iPhones, Androids, Macs, and Windows 11 PCs. Turn them on for your primary email and Microsoft/Google accounts today.",
              lab: "W3C WebAuthn / FIDO2 standard",
            },
          ])}
        </article>`,
      }),
    },

    {
      path: "/compare/encrypted-backup-uk/",
      html: renderPage({
        title: "Best Encrypted Cloud Backup UK (Backblaze vs Tresorit vs Proton Drive vs USB)",
        description: "Ransomware-resilient 3-2-1 encrypted backup comparison for UK households and SMEs: Backblaze, Swiss E2E Tresorit, Proton Drive, BorgBase, and offline encrypted USB.",
        path: "/compare/encrypted-backup-uk/",
        section: "compare",
        showDisclosure: true,
        breadcrumbs: [{ label: "Lab Comparisons", href: "/compare/password-managers-uk/" }, { label: "Encrypted Backup UK" }],
        body: `
        <article class="container-narrow">
          <span class="hero-kicker">3-2-1 Ransomware &amp; Device-Loss Resilience</span>
          <h1>Best Encrypted Backup for UK Households &amp; SMEs</h1>
          <p class="lead">OneDrive and Google Drive are <em>sync</em> tools, not backups — if ransomware encrypts your laptop, sync faithfully copies encrypted files to the cloud. True backups keep immutable, versioned, encrypted copies.</p>

          ${ladderCards([
            {
              tier: "Best-in-Class (PC/Mac & Regulated SME)",
              badge: "badge-best",
              title: partnerLink("backblaze", "Backblaze") + " &amp; " + partnerLink("tresorit", "Tresorit"),
              price: "Backblaze ~£75–£80/yr · Tresorit ~£10–£16/user/mo",
              why: "Backblaze gives unlimited automatic PC/Mac backup with 1-year version history (effortless ransomware rollback). Tresorit (Swiss Post) gives zero-knowledge end-to-end encrypted cloud storage built for UK GDPR SMEs.",
              lab: "Client-side zero-knowledge encryption & versioned recovery",
            },
            {
              tier: "Best-Value (Swiss / Technical)",
              badge: "badge-value",
              title: partnerLink("proton-drive", "Proton Drive") + " / " + partnerLink("borgbase", "BorgBase"),
              price: "£0 Free tier · ~£2–£8/mo",
              why: "Proton Drive bundles audited Swiss E2E storage with Proton Pass. BorgBase provides rock-bottom £/TB encrypted Borg/Restic repositories for technical users and NAS owners.",
              lab: "Audited E2E cryptography (Proton / Borg)",
            },
            {
              tier: "Free / Low-Cost Offline Air-Gap",
              badge: "badge-free",
              title: "Encrypted External USB Drive (BitLocker / FileVault)",
              price: "~£40 one-off drive (£0/mo subscription)",
              why: "Encrypt a standard USB SSD with built-in BitLocker or FileVault, back up weekly, and unplug it. Ransomware cannot touch a drive sitting in a drawer.",
              lab: "Physical air-gap + AES-XTS full-disk encryption",
            },
          ])}
        </article>`,
      }),
    },

    {
      path: "/compare/uk-sme-email-workspace-security/",
      html: renderPage({
        title: "UK SME Email & Workspace Security: Microsoft 365 vs Google Workspace vs Proton Business",
        description: "Comparing Microsoft 365 Business Premium, Google Workspace UK, and Proton Business for UK SME Cyber Essentials v3.3 Danzell readiness.",
        path: "/compare/uk-sme-email-workspace-security/",
        section: "compare",
        showDisclosure: true,
        breadcrumbs: [{ label: "Lab Comparisons", href: "/compare/password-managers-uk/" }, { label: "UK SME Email & Workspace" }],
        body: `
        <article class="container-narrow">
          <span class="hero-kicker">UK SME Productivity &amp; v3.3 Danzell Readiness</span>
          <h1>UK SME Email &amp; Workspace Security Compared</h1>
          <p class="lead">Your email and cloud suite is the heart of your Cyber Essentials v3.3 Danzell scope. Choosing the right tier saves thousands in bolt-on tools.</p>

          ${ladderCards([
            {
              tier: "Best-in-Class (Windows-Heavy UK SMEs)",
              badge: "badge-best",
              title: partnerLink("microsoft-365", "Microsoft 365 Business Premium"),
              price: "~£18.10/user/mo + VAT",
              why: "Includes Intune device management, Defender for Business, Conditional Access MFA, and automated Windows patching — ticking almost every Cyber Essentials v3.3 box inside one licence.",
              lab: "NCSC v3.3 alignment & Defender AV-TEST/AV-Comparatives",
            },
            {
              tier: "Best-Value (Cloud-Native / Mac SMEs)",
              badge: "badge-value",
              title: partnerLink("google-workspace", "Google Workspace UK"),
              price: "~£5.90–£11.80/user/mo + VAT",
              why: "Best-in-class phishing filtering, built-in Passkey/FIDO2 enforcement, and simple admin controls for UK SMEs running Chrome/Mac/cloud-first workflows.",
              lab: "Native FIDO2/Passkey enforcement & DMARC/SPF/DKIM",
            },
            {
              tier: "Privacy-First Alternative",
              badge: "badge-free",
              title: partnerLink("proton-pass", "Proton Business Suite"),
              price: "~£6–£11/user/mo",
              why: "End-to-end encrypted Swiss email, calendar, drive, and password manager for small legal, advisory, or privacy-sensitive UK firms.",
              lab: "Cure53 audits & Swiss privacy law",
            },
          ])}
        </article>`,
      }),
    },

    {
      path: "/compare/why-no-vpns-or-data-brokers/",
      html: renderPage({
        title: "Why We Don't Recommend Consumer VPNs, Incogni, DeleteMe, TotalAV or Scanguard",
        description: "The lab evidence and plain-English engineering reasons why UK Cyber Check bans consumer VPN fear-mongering, data-broker removal subscriptions, and pay-to-rank antivirus.",
        path: "/compare/why-no-vpns-or-data-brokers/",
        section: "compare",
        showDisclosure: true,
        breadcrumbs: [{ label: "Lab Comparisons", href: "/compare/password-managers-uk/" }, { label: "Why No VPNs or Data Brokers" }],
        body: `
        <article class="container-narrow">
          <span class="hero-kicker">Zero-Slop Pledge &middot; The Evidence</span>
          <h1>Why We Don't Recommend Consumer VPNs, Incogni, or Scareware AV</h1>
          <p class="lead">Consumer VPNs and data-broker removers pay 40%–100% affiliate bounties — which is why YouTube and comparison sites push them relentlessly. Here is why they are permanently banned from our recommendations.</p>

          <h2>1. Consumer VPNs Do Not Stop Modern UK Threats</h2>
          <ul>
            <li><strong>HTTPS already encrypts your traffic:</strong> Modern banking, email, and shopping sites use TLS/HTTPS end-to-end — even on café Wi-Fi.</li>
            <li><strong>VPNs do not stop phishing, malware, or account takeovers:</strong> Clicking a fake Royal Mail or HMRC text over a VPN still hands your password or card to the scammer.</li>
            <li><strong>Better £0–£18 alternatives:</strong> Use a password manager, Passkeys/MFA, and protective DNS (<a href="/compare/dns-phishing-blocking-uk/">Cloudflare 1.1.1.2, Quad9, or NextDNS</a>).</li>
          </ul>

          <h2>2. Data-Broker Removers (Incogni, DeleteMe, Aura) Are Poor Value in the UK</h2>
          <ul>
            <li><strong>Built for US people-search laws:</strong> Most automated removal tools target US brokers that rarely hold UK residents' data, while UK GDPR already gives you direct, free Subject Access and erasure rights.</li>
            <li><strong>Zero protection against actual scams:</strong> Paying £80–£130/year to opt out of US marketing lists does nothing to stop bank fraud, credential stuffing, or ransomware.</li>
          </ul>

          <h2>3. Heavily Marketed Antivirus Dropped in Independent UK Lab Tests</h2>
          <ul>
            <li>In <strong>SE Labs Q3 2026 (published 12 Nov 2026)</strong>, heavily marketed <strong>TotalAV Premium, Scanguard, and Malwarebytes Premium</strong> dropped to <strong>AA</strong>, while engineering-led <strong>ESET</strong> and <strong>Sophos</strong> hit <strong>100% Total Accuracy (AAA)</strong> — and built-in <strong>Microsoft Defender</strong> is £0.</li>
          </ul>
        </article>`,
      }),
    },

    {
      path: "/compare/dashlane-review-uk/",
      html: renderPage({
        title: "Honest Dashlane UK Review (Dec 2026): Safe to Keep, Why It Misses Our Top 3",
        description: "Independent Dec 2026 audit of Dashlane for UK users: solid AES-256 + Argon2d encryption and prompt ETH Zurich patch, but closed-source, no Free plan, and pricier than 1Password or Bitwarden.",
        path: "/compare/dashlane-review-uk/",
        section: "compare",
        showDisclosure: true,
        breadcrumbs: [{ label: "Lab Comparisons", href: "/compare/password-managers-uk/" }, { label: "Honest Dashlane UK Review" }],
        body: `
        <article class="container-narrow">
          <span class="hero-kicker">Independent UK Audit &middot; Verified ${VERIFIED_DATE}</span>
          <h1>Honest Dashlane UK Review: Safe to Keep, Not Top 3 for Newcomers</h1>
          <p class="lead"><strong>Short verdict:</strong> If you already pay for Dashlane and like it, <strong>you do not need to panic-migrate</strong> — its security fundamentals are genuinely solid. However, for a brand-new UK user or SME choosing today, <strong>1Password</strong>, <strong>Bitwarden</strong>, <strong>Proton Pass</strong>, and <strong>KeePassXC</strong> beat it on transparency, architecture, or price.</p>

          <h2>What Dashlane Gets Right</h2>
          <ul>
            <li><strong>Strong zero-knowledge cryptography:</strong> AES-256 encryption with Argon2d key derivation, device-based trust verification, SOC 2 Type II and ISO 27001 certification, and <strong>zero vault breaches</strong> to date.</li>
            <li><strong>Prompt response to ETH Zurich (Feb 2026):</strong> Following the February 2026 ETH Zurich academic paper examining cloud password managers against a malicious server, Dashlane published a transparent technical response (16 Feb 2026) and shipped a fix promptly.</li>
          </ul>

          <h2>Why It Misses Our Top-3 Ladder for New UK Users</h2>
          <ol style="display:flex;flex-direction:column;gap:8px;">
            <li><strong>Closed-source:</strong> Unlike Bitwarden, Proton Pass, and KeePassXC, Dashlane's vault code cannot be publicly inspected.</li>
            <li><strong>Free plan discontinued:</strong> Dashlane retired its free tier; expired accounts drop into an export-only locked state (confirmed Nov 2026).</li>
            <li><strong>Higher cost &amp; bundled VPN bloat:</strong> Pricier than rivals and pads personal plans with a bundled Hotspot Shield VPN rather than keeping pricing lean.</li>
            <li><strong>No 128-bit device Secret Key:</strong> Lacks 1Password's dual-key defence against offline brute-force if encrypted server blobs ever leaked.</li>
          </ol>

          <p><a class="btn-primary" href="/compare/password-managers-uk/">Compare Our Top-3 Password Managers UK &rarr;</a></p>
        </article>`,
      }),
    },
  ];
}
