// Pure calculation engine shared by browser tools and Node automated test suite.

export const VAT_RATE = 0.2;

export const CE_BANDS = {
  micro:  { id: "micro",  label: "Micro (0–9 staff)",    standardExVat: 320, firstStepExVat: 80,   plusRangeExVat: [1200, 1600] },
  small:  { id: "small",  label: "Small (10–49 staff)",  standardExVat: 440, firstStepExVat: 110,  plusRangeExVat: [1500, 2200] },
  medium: { id: "medium", label: "Medium (50–249 staff)",standardExVat: 500, firstStepExVat: 125,  plusRangeExVat: [2000, 3200] },
  large:  { id: "large",  label: "Large (250+ staff)",   standardExVat: 600, firstStepExVat: null, plusRangeExVat: [2800, 5000] },
};

export const V33_CHECKS = [
  { id: "mfa_cloud", label: "MFA enforced on all cloud services (email, Microsoft 365, Google Workspace, finance)", autoFail: true, tip: "Missing MFA on any in-scope cloud service is an automatic fail under v3.3 Danzell." },
  { id: "supported_os", label: "All laptops, phones, servers & routers run vendor-supported OS versions (no EOL Windows 10 without ESU)", autoFail: true, tip: "Unsupported OS or firmware anywhere in scope causes an automatic fail." },
  { id: "auto_updates", label: "High/critical security updates applied within 14 days (auto-patching on)", autoFail: true, tip: "NCSC v3.3 requires critical and high-risk updates within 14 days across OS, browsers, and apps." },
  { id: "separate_admin", label: "Separate administrator accounts used only for admin tasks (never daily email/browsing)", autoFail: true, tip: "Daily work must use standard non-admin user accounts." },
  { id: "firewalls_home", label: "Office boundary firewalls & software firewalls enabled on all home-working laptops", autoFail: true, tip: "Home-worker laptops are in scope; software firewalls must be active." },
  { id: "malware_protection", label: "Approved anti-malware (Defender, ESET, Bitdefender) active & auto-updating on every endpoint", autoFail: true, tip: "Every in-scope laptop/desktop must run up-to-date anti-malware." },
  { id: "cloud_scope", label: "All third-party cloud SaaS holding company data declared in scope", autoFail: true, tip: "IASME Danzell tightened cloud scoping — accounting, CRM, and file-sharing SaaS count." },
  { id: "password_policy", label: "Unique passwords (8+ chars, ideally 12+ via password manager) + brute-force lockout", autoFail: false, tip: "Pair a team password manager with MFA and failed-login throttling." },
  { id: "asset_inventory", label: "Up-to-date inventory of every company & BYOD device accessing work data", autoFail: false, tip: "You must declare device counts accurately on the Danzell questionnaire." },
  { id: "backup_tested", label: "Encrypted offline or immutable backups tested for recovery", autoFail: false, tip: "Not mandatory for CE pass, but critical for ransomware resilience and client questionnaires." },
];

export function withVat(exVat) {
  return Math.round(exVat * (1 + VAT_RATE) * 100) / 100;
}

export function calculateCyberEssentials({
  size = "micro",
  heldCeLast4Years = false,
  pledgeNominee = false,
  needPlus = false,
  checkedIds = [],
} = {}) {
  const band = CE_BANDS[size] || CE_BANDS.micro;
  const standardExVat = band.standardExVat;
  const standardIncVat = withVat(standardExVat);

  let scheme = "standard";
  let schemeName = "Standard IASME Self-Assessment";
  let year1ExVat = standardExVat;
  let savingsExVat = 0;
  let fundingNote = "Standard official IASME self-assessment fee.";

  if (pledgeNominee && size !== "large") {
    scheme = "suppliers-grant";
    schemeName = "Cyber Resilience Pledge Suppliers Grant (100% Funded)";
    year1ExVat = 0;
    savingsExVat = standardExVat;
    fundingNote = "Nominated SME suppliers of Cyber Resilience Pledge signatories receive a fully funded Cyber Essentials voucher plus tailored NCSC-assured Cyber Advisor support. Open until 31 March 2029.";
  } else if (!heldCeLast4Years && band.firstStepExVat !== null) {
    scheme = "first-step-fund";
    schemeName = "First Step Fund (75% Government Discount)";
    year1ExVat = band.firstStepExVat;
    savingsExVat = standardExVat - band.firstStepExVat;
    fundingNote = "75% off via the £2.4m GOV.UK First Step Fund (for UK SMEs <250 staff who have not held Cyber Essentials in the last 4 years). Hard deadline: 31 March 2027 or earlier if the pot is exhausted.";
  } else if (size === "large") {
    fundingNote = "Organisations with 250+ staff are outside SME grant caps and pay the standard Large band rate.";
  } else if (heldCeLast4Years) {
    fundingNote = "Organisations that held Cyber Essentials within the last 4 years are ineligible for the First Step Fund and renew at standard IASME rates.";
  }

  const year1IncVat = withVat(year1ExVat);
  const plusMinExVat = needPlus ? band.plusRangeExVat[0] : 0;
  const plusMaxExVat = needPlus ? band.plusRangeExVat[1] : 0;
  const totalMinExVat = year1ExVat + plusMinExVat;
  const totalMaxExVat = year1ExVat + plusMaxExVat;

  const checkedSet = new Set(checkedIds);
  const passedCount = V33_CHECKS.filter((c) => checkedSet.has(c.id)).length;
  const missingAutoFails = V33_CHECKS.filter((c) => c.autoFail && !checkedSet.has(c.id));

  let readinessStatus = "Ready to Submit";
  if (missingAutoFails.length > 0) {
    readinessStatus = `${missingAutoFails.length} Automatic-Fail Risk${missingAutoFails.length === 1 ? "" : "s"} to Fix First`;
  } else if (passedCount < V33_CHECKS.length) {
    readinessStatus = "Core Controls Met (Good-Practice Items Remaining)";
  }

  return {
    band,
    scheme,
    schemeName,
    fundingNote,
    year1ExVat,
    year1IncVat,
    year2RenewalExVat: standardExVat,
    year2RenewalIncVat: standardIncVat,
    savingsExVat,
    needPlus,
    plusMinExVat,
    plusMaxExVat,
    plusMinIncVat: withVat(plusMinExVat),
    plusMaxIncVat: withVat(plusMaxExVat),
    totalMinExVat,
    totalMaxExVat,
    totalMinIncVat: withVat(totalMinExVat),
    totalMaxIncVat: withVat(totalMaxExVat),
    passedCount,
    totalChecks: V33_CHECKS.length,
    missingAutoFails,
    readinessStatus,
  };
}

export function buildSecurityTriage({
  profile = "sme-small", // household | sole-trader | sme-micro | sme-small
  devices = "mixed",     // windows | mac | mixed
  budget = "value",      // free | value | best
} = {}) {
  const isSme = profile === "sme-micro" || profile === "sme-small";
  const seats = profile === "sme-small" ? 15 : profile === "sme-micro" ? 5 : 1;

  const layers = [
    {
      category: "Password Manager",
      labSource: "Cure53 audits & ETH Zurich Feb 2026 zero-knowledge study",
      options: {
        best: {
          name: isSme ? "1Password Business" : "1Password",
          monthlyGbp: isSme ? 6.4 * seats : 2.9,
          why: "128-bit Secret Key dual-key protection plus the smoothest onboarding for non-technical family members or UK teams.",
          href: "/compare/password-managers-uk/",
        },
        value: {
          name: isSme ? "Bitwarden Teams" : "Bitwarden Premium (or Proton Pass)",
          monthlyGbp: isSme ? 3.2 * seats : 1.0,
          why: "Fully open-source, Cure53-audited, EU hosting option, and unbeatable per-seat value.",
          href: "/compare/password-managers-uk/",
        },
        free: {
          name: isSme ? "Bitwarden Free (personal vaults only — paid needed for team sharing)" : "Bitwarden Free or KeePassXC",
          monthlyGbp: 0,
          why: "Unlimited encrypted passwords at £0 forever. KeePassXC stays 100% offline on your own device.",
          href: "/compare/password-managers-uk/",
        },
      },
    },
    {
      category: "Endpoint Security & Antivirus",
      labSource: "SE Labs Q3 2026 (100% AAA), AV-TEST Oct 2026, AV-Comparatives Dec 2026",
      options: {
        best: {
          name: isSme ? "Huntress MDR + ESET PROTECT" : "ESET Home Security",
          monthlyGbp: isSme ? 4.5 * seats : 3.5,
          why: isSme
            ? "24/7 human-backed ransomware threat hunting (Huntress) paired with SE Labs 100% AAA endpoint defence."
            : "Scored 100% Total Accuracy (AAA) at SE Labs Q3 2026 with a tiny footprint and zero scareware pop-ups.",
          href: "/compare/antivirus-endpoint-uk/",
        },
        value: {
          name: isSme ? "Bitdefender GravityZone / ESET PROTECT" : "Bitdefender Total Security or F-Secure",
          monthlyGbp: isSme ? 2.5 * seats : 2.8,
          why: "Top-tier AV-TEST & AV-Comparatives business/home scores without inflated US marketing pricing.",
          href: "/compare/antivirus-endpoint-uk/",
        },
        free: {
          name: devices === "mac" ? "macOS XProtect + Gatekeeper (Built-In)" : "Microsoft Defender (Windows 11 Built-In)",
          monthlyGbp: 0,
          why: "AV-TEST and AV-Comparatives certified. Most careful UK home users do not need paid antivirus.",
          href: "/compare/antivirus-endpoint-uk/",
        },
      },
    },
    {
      category: "DNS & Phishing Blocking",
      labSource: "OpenPhish & CERT Polska Dec 2026 benchmark (arXiv:2612.34034)",
      options: {
        best: {
          name: "NextDNS Pro (+ Hagezi TIF blocklist)",
          monthlyGbp: isSme ? 16.0 : 1.5,
          why: "Blocks 81% of fresh phishing domains at 24h with Hagezi TIF (0.2–0.9% false positives) across routers, laptops, and phones.",
          href: "/compare/dns-phishing-blocking-uk/",
        },
        value: {
          name: "Control D (or NextDNS Free up to 300k queries)",
          monthlyGbp: isSme ? 12.0 : 1.35,
          why: "Engineering-led custom DNS with Hagezi threat feeds and clean per-device profiles.",
          href: "/compare/dns-phishing-blocking-uk/",
        },
        free: {
          name: "Cloudflare 1.1.1.2 or Quad9 (9.9.9.9)",
          monthlyGbp: 0,
          why: "Zero-account phishing blocking in 2 minutes. 1.1.1.2 led OpenPhish (70% at 1h); Swiss non-profit Quad9 led CERT Polska (88% at 6h).",
          href: "/compare/dns-phishing-blocking-uk/",
        },
      },
    },
    {
      category: "Hardware 2FA & Passkeys",
      labSource: "FIDO2 / WebAuthn standard (NCSC phishing-resistant MFA guidance)",
      options: {
        best: {
          name: "YubiKey 5 Series or Nitrokey 3 (2 keys per admin/user)",
          monthlyGbp: isSme ? 2.5 * seats : 2.5,
          why: "Amortised over 3 years for a primary + backup FIDO2 key. Stops real-time phishing proxies cold.",
          href: "/compare/hardware-2fa-passkeys-uk/",
        },
        value: {
          name: "Token2 FIDO2 Keys (Swiss budget hardware)",
          monthlyGbp: isSme ? 1.0 * seats : 1.0,
          why: "Phishing-proof FIDO2 hardware keys at roughly half YubiKey cost (~£12–£20/key) for UK SME rollouts.",
          href: "/compare/hardware-2fa-passkeys-uk/",
        },
        free: {
          name: "Device Passkeys (Apple / Google / Windows Hello)",
          monthlyGbp: 0,
          why: "Phishing-resistant FIDO2 sign-in already built into modern phones and computers at £0.",
          href: "/compare/hardware-2fa-passkeys-uk/",
        },
      },
    },
    {
      category: "Encrypted Backup (3-2-1 Resilience)",
      labSource: "Zero-knowledge client-side encryption & immutable ransomware recovery",
      options: {
        best: {
          name: isSme ? "Tresorit Business (Swiss E2E Cloud)" : "Backblaze Personal Backup",
          monthlyGbp: isSme ? 11.0 * seats : 6.5,
          why: isSme
            ? "Swiss end-to-end encrypted cloud storage built for UK GDPR and regulated SMEs."
            : "Set-and-forget unlimited PC/Mac backup with 1-year version history to survive ransomware.",
          href: "/compare/encrypted-backup-uk/",
        },
        value: {
          name: isSme ? "Proton Drive Business / Backblaze B2" : "Proton Drive Plus or BorgBase",
          monthlyGbp: isSme ? 6.0 * seats : 3.5,
          why: "Strong zero-knowledge encryption at sensible GBP pricing without enterprise lock-in.",
          href: "/compare/encrypted-backup-uk/",
        },
        free: {
          name: "Encrypted External USB Drive (BitLocker / FileVault)",
          monthlyGbp: 0,
          why: "One-off ~£40 drive unplugged from your PC gives a true offline air-gap against ransomware (£0/mo).",
          href: "/compare/encrypted-backup-uk/",
        },
      },
    },
  ];

  if (isSme) {
    layers.push({
      category: "UK Cyber Essentials Certification",
      labSource: "GOV.UK Funding Package (3 Nov 2026) & NCSC v3.3 / IASME Danzell",
      options: {
        best: {
          name: "CyberSmart Active Protect + Cyber Essentials",
          monthlyGbp: profile === "sme-small" ? 85 : 55,
          why: "Guided UK Cyber Essentials plus continuous endpoint compliance checks and bundled insurance.",
          href: "/guides/iasme-direct-vs-cybersmart-vs-certification-body/",
        },
        value: {
          name: "Independent UK IASME Certification Body (Guided)",
          monthlyGbp: profile === "sme-small" ? 50 : 35,
          why: "Human assessor pre-review before Danzell submission — reduces rework and supports CE Plus.",
          href: "/guides/iasme-direct-vs-cybersmart-vs-certification-body/",
        },
        free: {
          name: "IASME Direct (First Step Fund £80–£110 + VAT or £0 Suppliers Grant)",
          monthlyGbp: profile === "sme-small" ? 9.17 : 6.67,
          why: "Official lowest-cost route: 75% off until 31 March 2027 (or £0 via Cyber Resilience Pledge Suppliers Grant to 2029).",
          href: "/guides/first-step-fund-75-discount/",
        },
      },
    });
  }

  const pickTier = budget === "free" ? "free" : budget === "best" ? "best" : "value";
  const recommendedMonthlyGbp = Math.round(
    layers.reduce((sum, l) => sum + l.options[pickTier].monthlyGbp, 0) * 100
  ) / 100;
  const freeFloorMonthlyGbp = Math.round(
    layers.reduce((sum, l) => sum + l.options.free.monthlyGbp, 0) * 100
  ) / 100;

  return {
    profile,
    devices,
    budget,
    seats,
    pickTier,
    layers,
    recommendedMonthlyGbp,
    recommendedAnnualGbp: Math.round(recommendedMonthlyGbp * 12 * 100) / 100,
    freeFloorMonthlyGbp,
    freeFloorAnnualGbp: Math.round(freeFloorMonthlyGbp * 12 * 100) / 100,
  };
}
