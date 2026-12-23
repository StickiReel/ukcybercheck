// Pure calculation engine shared by browser tools and Node automated test suite.

export const VAT_RATE = 0.2;

export const CE_BANDS = {
  micro:  { id: "micro",  label: "Micro (0–9 staff)",     standardExVat: 320, firstStepExVat: 80,   plusRangeExVat: [1200, 1600] },
  small:  { id: "small",  label: "Small (10–49 staff)",   standardExVat: 440, firstStepExVat: 110,  plusRangeExVat: [1500, 2200] },
  medium: { id: "medium", label: "Medium (50–249 staff)", standardExVat: 500, firstStepExVat: 125,  plusRangeExVat: [2000, 3200] },
  large:  { id: "large",  label: "Large (250+ staff)",    standardExVat: 600, firstStepExVat: null, plusRangeExVat: [2800, 5000] },
};

export const V33_CHECKS = [
  {
    id: "mfa_cloud",
    label: "Second sign-in check (MFA) on every cloud service",
    plainHelp: "Email, Microsoft 365, Google Workspace, accounting (Xero/QuickBooks) and online banking all require a code from an app or fingerprint, not just a password.",
    autoFail: true,
    tip: "Missing MFA on any in-scope cloud service is an automatic fail under Cyber Essentials v3.3 (Danzell).",
  },
  {
    id: "supported_os",
    label: "Every computer, phone, server and router still gets official security updates",
    plainHelp: "No out-of-date Windows 10 PCs (Windows 10 stopped getting free fixes unless you pay Microsoft for Extended Security Updates), no old unsupported iPhones/Androids or retired office routers.",
    autoFail: true,
    tip: "Unsupported operating systems or router firmware anywhere in scope cause an automatic fail.",
  },
  {
    id: "auto_updates",
    label: "Critical security updates installed within 14 days",
    plainHelp: "Automatic updates are switched on for Windows/macOS, web browsers (Chrome/Edge/Safari) and everyday work apps.",
    autoFail: true,
    tip: "NCSC v3.3 requires high and critical security updates within 14 days across operating systems, browsers and apps.",
  },
  {
    id: "separate_admin",
    label: "Separate administrator accounts (not used for daily email or web browsing)",
    plainHelp: "Day-to-day work uses a standard account; admin rights are only used when installing software or changing system settings.",
    autoFail: true,
    tip: "Using an admin account for everyday email and browsing is an automatic fail.",
  },
  {
    id: "firewalls_home",
    label: "Firewalls switched on at the office and on home-working laptops",
    plainHelp: "Office routers have default passwords changed and remote/home-working laptops have their built-in software firewall turned on.",
    autoFail: true,
    tip: "Home-working laptops are in scope; software firewalls must be active on every one.",
  },
  {
    id: "malware_protection",
    label: "Up-to-date anti-malware running on every laptop and desktop",
    plainHelp: "Built-in Microsoft Defender (Windows 11) or a lab-verified alternative such as ESET or Bitdefender is active and updating automatically.",
    autoFail: true,
    tip: "Every in-scope laptop and desktop must run active, auto-updating anti-malware.",
  },
  {
    id: "cloud_scope",
    label: "All cloud apps holding company data declared in your scope",
    plainHelp: "List every cloud service that holds business data — email, accounting, CRM, payroll and file sharing (not just office PCs).",
    autoFail: true,
    tip: "The Danzell question set tightened cloud scoping; undeclared business SaaS can invalidate an assessment.",
  },
  {
    id: "password_policy",
    label: "Unique passwords (8+ characters, ideally 12+ via a password manager) plus failed-login lockout",
    plainHelp: "Staff do not reuse passwords across work accounts, and accounts lock or slow down after repeated wrong guesses.",
    autoFail: false,
    tip: "Pair a team password manager with MFA and brute-force login throttling.",
  },
  {
    id: "asset_inventory",
    label: "Simple up-to-date list of every company and staff-owned (BYOD) device accessing work data",
    plainHelp: "Know how many laptops, desktops, tablets and phones touch work email or files before starting the questionnaire.",
    autoFail: false,
    tip: "You must declare accurate device counts on the IASME Danzell form.",
  },
  {
    id: "backup_tested",
    label: "Encrypted offline or versioned backups tested for recovery",
    plainHelp: "Keep a copy of key business files away from your main computers so ransomware cannot wipe everything.",
    autoFail: false,
    tip: "Not mandatory for a Cyber Essentials pass, but vital for surviving ransomware and passing client questionnaires.",
  },
];

export const TRIAGE_PRESETS = {
  retired_home: {
    label: "Retired couple (Windows + iPad)",
    profile: "household",
    devices: "mixed",
    budget: "free",
  },
  uk_trades_sme: {
    label: "5-person UK trades / agency SME",
    profile: "sme-micro",
    devices: "mixed",
    budget: "value",
  },
  b2b_supplier: {
    label: "20-person B2B / NHS / council supplier",
    profile: "sme-small",
    devices: "mixed",
    budget: "best",
  },
};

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
    fundingNote =
      "Nominated SME suppliers of Cyber Resilience Pledge signatories receive a fully funded Cyber Essentials voucher plus tailored support from an NCSC-assured Cyber Advisor. Open until 31 March 2029.";
  } else if (!heldCeLast4Years && band.firstStepExVat !== null) {
    scheme = "first-step-fund";
    schemeName = "First Step Fund (75% Government Discount)";
    year1ExVat = band.firstStepExVat;
    savingsExVat = standardExVat - band.firstStepExVat;
    fundingNote =
      "75% off via the £2.4m GOV.UK First Step Fund for UK SMEs under 250 staff applying for their first Cyber Essentials certificate (not held in the last 4 years). Closes 31 March 2027 or earlier if the pot runs out.";
  } else if (size === "large") {
    fundingNote =
      "Organisations with 250+ staff are not eligible for SME funding schemes and pay the standard £600 + VAT IASME fee.";
  } else {
    fundingNote =
      "Renewals (held Cyber Essentials within the last 4 years) pay the standard official IASME fee.";
  }

  const year1IncVat = withVat(year1ExVat);
  const plusMinExVat = needPlus ? band.plusRangeExVat[0] : 0;
  const plusMaxExVat = needPlus ? band.plusRangeExVat[1] : 0;
  const totalMinExVat = year1ExVat + plusMinExVat;
  const totalMaxExVat = year1ExVat + plusMaxExVat;
  const totalMinIncVat = withVat(totalMinExVat);
  const totalMaxIncVat = withVat(totalMaxExVat);

  const checkedSet = new Set(checkedIds);
  const missingAutoFails = V33_CHECKS.filter((c) => c.autoFail && !checkedSet.has(c.id));
  const missingRecommended = V33_CHECKS.filter((c) => !c.autoFail && !checkedSet.has(c.id));
  const checksMet = V33_CHECKS.length - missingAutoFails.length - missingRecommended.length;

  return {
    band,
    scheme,
    schemeName,
    standardExVat,
    standardIncVat,
    year1ExVat,
    year1IncVat,
    year2RenewalExVat: standardExVat,
    year2RenewalIncVat: standardIncVat,
    savingsExVat,
    savingsIncVat: withVat(savingsExVat),
    needPlus,
    plusMinExVat,
    plusMaxExVat,
    plusMinIncVat: withVat(plusMinExVat),
    plusMaxIncVat: withVat(plusMaxExVat),
    totalMinExVat,
    totalMaxExVat,
    totalMinIncVat,
    totalMaxIncVat,
    fundingNote,
    checksTotal: V33_CHECKS.length,
    checksMet,
    missingAutoFails,
    missingRecommended,
    readyToSubmit: missingAutoFails.length === 0,
  };
}

export function buildSecurityTriage({
  profile = "sme-micro",
  devices = "mixed",
  budget = "value",
} = {}) {
  const isSme = profile === "sme-micro" || profile === "sme-small";
  const seats =
    profile === "household" ? 2 : profile === "sole-trader" ? 1 : profile === "sme-micro" ? 5 : 20;

  // DNS unit math verified 23 Dec 2026:
  // NextDNS: Personal Pro £17.90/yr (£1.49/mo); Business $19.90/mo per 50 staff (~£16/mo for <=50 staff).
  // Control D: Personal Some Control $30/yr (~£2/mo); SMB Business $2/endpoint/mo (~£1.60/endpoint/mo).
  const nextDnsMonthly = isSme ? 16 : 1.5;
  const controlDMonthly = isSme ? Math.round(seats * 1.6 * 100) / 100 : 2;

  const layers = [
    {
      category: "Password Manager",
      plainWhy: "Stops one stolen password unlocking your other accounts.",
      labSource: "Cure53 audits & ETH Zurich / USI Feb 2026 study (zkae.io)",
      options: {
        best: {
          name: isSme ? "1Password Business" : "1Password (Individual / Family)",
          monthlyGbp: isSme ? seats * 6.4 : 3.5,
          why: "Easiest set-up for families and non-technical staff, with a 128-bit Secret Key stored on your devices.",
          href: "/compare/password-managers-uk/",
        },
        value: {
          name: isSme ? "Bitwarden Teams (billed in USD)" : "Bitwarden Premium",
          monthlyGbp: isSme ? seats * 3.2 : 1,
          why: "Fully open-source, Cure53-audited, with EU hosting option (~$4/user/mo Teams or ~£10–£16/yr Personal).",
          href: "/compare/password-managers-uk/",
        },
        free: {
          name: isSme ? "Bitwarden Free (personal vaults only — paid needed for sharing)" : "KeePassXC or Bitwarden Free",
          monthlyGbp: 0,
          why: "Audited open-source password storage for £0 a month.",
          href: "/compare/password-managers-uk/",
        },
      },
    },
    {
      category: "Antivirus & Endpoint Protection",
      plainWhy: "Catches malicious files and programs before they run.",
      labSource: "SE Labs Home & Enterprise Q3 2026 (12 Nov 2026), AV-TEST Oct 2026 (6/6/6), AV-Comparatives Business (15 Dec 2026)",
      options: {
        best: {
          name: isSme ? "ESET PROTECT + Huntress MDR" : "ESET Home Security",
          monthlyGbp: isSme ? seats * 6.5 : 3.5,
          why: isSme
            ? "ESET (SE Labs Enterprise Q3 2026; 6/6/6 AV-TEST Oct 2026) paired with 24/7 human-backed Huntress MDR monitoring."
            : "ESET scored 6/6/6 (18/18 Top Product) in AV-TEST Oct 2026 with a light system footprint and no scareware upsells.",
          href: "/compare/antivirus-endpoint-uk/",
        },
        value: {
          name: "Bitdefender (or F-Secure Total)",
          monthlyGbp: isSme ? seats * 2.5 : 2.5,
          why: "6/6/6 (18/18 Top Product) in AV-TEST Oct 2026 and Approved Business Product in AV-Comparatives Dec 2026.",
          href: "/compare/antivirus-endpoint-uk/",
        },
        free: {
          name: devices === "mac" ? "macOS XProtect + Gatekeeper (Built-In)" : "Microsoft Defender (Windows 11 Built-In)",
          monthlyGbp: 0,
          why: "Windows Defender scored 99% Total Accuracy (AAA: 97% Protection, 100% Legitimate) in SE Labs Home Q3 2026 and 6/6/6 in AV-TEST Oct 2026.",
          href: "/compare/antivirus-endpoint-uk/",
        },
      },
    },
    {
      category: "Scam-Site Blocking (Protective DNS)",
      plainWhy: "Stops your devices connecting to known fake bank, HMRC and delivery websites.",
      labSource: "arXiv:2612.34034 (21 Dec 2026, 9,646 fresh phishing domains: OpenPhish & CERT Polska)",
      options: {
        best: {
          name: isSme ? "NextDNS Business + Hagezi TIF (up to 50 staff)" : "NextDNS Pro + Hagezi TIF",
          monthlyGbp: nextDnsMonthly,
          why: isSme
            ? "Business plan ($19.90/mo ≈ £16/mo per 50 staff) with Hagezi TIF (81% blocked at 24h on OpenPhish, 0.2–0.9% false positives)."
            : "Personal Pro (£17.90/yr ≈ £1.50/mo) with Hagezi TIF (81% blocked at 24h on OpenPhish, 0.2–0.9% false positives).",
          href: "/compare/dns-phishing-blocking-uk/",
        },
        value: {
          name: isSme ? `Control D SMB (${seats} endpoints)` : "Control D Some Control",
          monthlyGbp: controlDMonthly,
          why: isSme
            ? `Business SMB ($2/endpoint/mo ≈ £1.60/endpoint/mo × ${seats} staff) with custom routing and Hagezi threat lists.`
            : "Personal Some Control ($30/yr ≈ £2/mo) with Hagezi threat lists and clean device profiles.",
          href: "/compare/dns-phishing-blocking-uk/",
        },
        free: {
          name: "Cloudflare 1.1.1.2 (or Quad9 9.9.9.9)",
          monthlyGbp: 0,
          why: "2-minute free setup. Cloudflare 1.1.1.2 led independent OpenPhish (70% vs 12% at 1h; 97% vs 8% on shared hosting); Quad9 led the CERT Polska-heavy pooled test at 6h (88% vs 19%).",
          href: "/compare/dns-phishing-blocking-uk/",
        },
      },
    },
    {
      category: "Sign-In Protection (Hardware 2FA & Passkeys)",
      plainWhy: "Adds a second check so a stolen password alone cannot unlock your email or bank.",
      labSource: "FIDO2 / WebAuthn standard (NCSC #1 phishing-resistant control)",
      options: {
        best: {
          name: "YubiKey 5 Series (or open-source Nitrokey)",
          monthlyGbp: Math.round(((seats * 80) / 36) * 100) / 100,
          why: "Two hardware keys per person (primary + backup, ~£80 one-off amortised over 3 years) — stops phishing codes cold.",
          href: "/compare/hardware-2fa-passkeys-uk/",
        },
        value: {
          name: "Token2 FIDO2 Keys (2× per user)",
          monthlyGbp: Math.round(((seats * 32) / 36) * 100) / 100,
          why: "Swiss-engineered FIDO2 hardware keys (~£32/pair one-off over 3 years) — great value for UK small-business rollouts.",
          href: "/compare/hardware-2fa-passkeys-uk/",
        },
        free: {
          name: "Built-In Device Passkeys (Apple / Google / Windows Hello)",
          monthlyGbp: 0,
          why: "Phishing-resistant fingerprint or face sign-in already built into modern iPhones, Androids, Macs and Windows PCs.",
          href: "/compare/hardware-2fa-passkeys-uk/",
        },
      },
    },
    {
      category: "Encrypted Backups (3-2-1 Rule)",
      plainWhy: "Lets you get your files back after ransomware, theft or a broken laptop.",
      labSource: "Zero-knowledge client-side encryption & 3-2-1 offline resilience",
      options: {
        best: {
          name: isSme ? "Tresorit Business (Swiss E2E Cloud)" : "Backblaze Unlimited PC/Mac Backup",
          monthlyGbp: isSme ? seats * 11 : 6.5,
          why: isSme
            ? "Zero-knowledge encrypted cloud storage with version history for regulated UK teams."
            : "Set-and-forget unlimited computer backup with 1-year version history (~£78/yr).",
          href: "/compare/encrypted-backup-uk/",
        },
        value: {
          name: "Proton Drive (or BorgBase for technical users)",
          monthlyGbp: isSme ? seats * 4 : 3.5,
          why: "Swiss end-to-end encrypted cloud storage with clean version history.",
          href: "/compare/encrypted-backup-uk/",
        },
        free: {
          name: "Encrypted External USB Drive (BitLocker / FileVault)",
          monthlyGbp: 0,
          why: "Unplugging an encrypted USB drive (~£40 one-off hardware, £0/mo) keeps a copy physically offline away from ransomware.",
          href: "/compare/encrypted-backup-uk/",
        },
      },
    },
  ];

  const ceCertMinAnnualGbp = isSme ? (profile === "sme-small" ? 110 : 80) : 0;
  const ceCertMinMonthlyGbp = isSme ? Math.round((ceCertMinAnnualGbp / 12) * 100) / 100 : 0;

  if (isSme) {
    layers.push({
      category: "UK Cyber Essentials Certification (Annual)",
      isOptionalCertification: true,
      plainWhy: "Proves to clients, councils and insurers that your five security basics are in place.",
      labSource: "GOV.UK Funding Package (3 Nov 2026) & NCSC v3.3 / IASME Danzell",
      options: {
        best: {
          name: "CyberSmart Active Protect + Cyber Essentials",
          monthlyGbp: profile === "sme-small" ? 85 : 55,
          why: "Guided Cyber Essentials plus ongoing device checks and bundled cyber insurance for time-poor teams.",
          href: "/guides/iasme-direct-vs-cybersmart-vs-certification-body/",
        },
        value: {
          name: "Independent UK IASME Certification Body (Guided)",
          monthlyGbp: profile === "sme-small" ? 50 : 35,
          why: "A human UK assessor reviews your answers before submission and handles Cyber Essentials Plus audits.",
          href: "/guides/iasme-direct-vs-cybersmart-vs-certification-body/",
        },
        free: {
          name: "IASME Direct (First Step Fund £80–£110 + VAT or £0 Suppliers Grant)",
          monthlyGbp: ceCertMinMonthlyGbp,
          why: "Lowest official route: 75% off until 31 March 2027, or £0 if nominated under the Suppliers Grant (to March 2029).",
          href: "/guides/first-step-fund-75-discount/",
        },
      },
    });
  }

  const pickTier = budget === "free" ? "free" : budget === "best" ? "best" : "value";
  const toolingLayers = layers.filter((l) => !l.isOptionalCertification);
  const recommendedToolingMonthlyGbp =
    Math.round(toolingLayers.reduce((sum, l) => sum + l.options[pickTier].monthlyGbp, 0) * 100) / 100;
  const recommendedMonthlyGbp =
    Math.round(layers.reduce((sum, l) => sum + l.options[pickTier].monthlyGbp, 0) * 100) / 100;
  const freeToolingFloorMonthlyGbp =
    Math.round(toolingLayers.reduce((sum, l) => sum + l.options.free.monthlyGbp, 0) * 100) / 100;

  return {
    profile,
    devices,
    budget,
    seats,
    isSme,
    pickTier,
    layers,
    recommendedToolingMonthlyGbp,
    recommendedToolingAnnualGbp: Math.round(recommendedToolingMonthlyGbp * 12 * 100) / 100,
    recommendedMonthlyGbp,
    recommendedAnnualGbp: Math.round(recommendedMonthlyGbp * 12 * 100) / 100,
    freeToolingFloorMonthlyGbp,
    freeToolingFloorAnnualGbp: Math.round(freeToolingFloorMonthlyGbp * 12 * 100) / 100,
    freeFloorMonthlyGbp: freeToolingFloorMonthlyGbp,
    freeFloorAnnualGbp: Math.round(freeToolingFloorMonthlyGbp * 12 * 100) / 100,
    ceCertMinAnnualGbp,
    ceCertMinMonthlyGbp,
  };
}
