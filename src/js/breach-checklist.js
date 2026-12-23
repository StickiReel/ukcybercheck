const SCENARIOS = {
  bank: {
    title: "Gave Bank Details, Card Number, or Paid a Scammer",
    urgent: "Call 159 (Stop Scams UK) immediately from a clean phone line to reach your UK bank's genuine fraud team.",
    steps: [
      { time: "Minute 0–2", text: "Dial 159 (Stop Scams UK) or the number printed on the back of your physical bank card. Freeze affected cards and stop pending Faster Payments." },
      { time: "Minute 2–5", text: "Never call back a number given in the scam text/email. If the scammer stayed on the line, use a different phone (mobile vs landline)." },
      { time: "Minute 5–10", text: "Change your online banking password and email password from a clean device, and revoke unknown active sessions." },
      { time: "Follow-up", text: "Report the crime to Report Fraud / Action Fraud (reportfraud.police.uk or 0300 123 2040) to get a Crime Reference Number." },
      { time: "Follow-up", text: "Forward scam texts to 7726 (free across UK networks) and scam emails to report@phishing.gov.uk (NCSC)." },
      { time: "Identity shield", text: "If you shared passport/driving licence details, consider CIFAS Protective Registration (~£30 for 2 years) so lenders run extra checks." },
    ],
  },
  phishing: {
    title: "Clicked a Suspicious Link or Entered a Password",
    urgent: "Change that password immediately from a clean device and sign out all active sessions — email account first.",
    steps: [
      { time: "Minute 0–2", text: "Change the compromised account's password to a unique 14+ character password using a password manager." },
      { time: "Minute 2–5", text: "Click 'Sign out of all devices / active sessions' and check email forwarding rules (attackers often hide auto-forward rules)." },
      { time: "Minute 5–10", text: "Turn on app-based MFA or a Passkey/FIDO2 security key on the account (avoid SMS-only codes where possible)." },
      { time: "Minute 5–10", text: "If you reused that password anywhere else (especially banking or primary email), change those immediately too." },
      { time: "Follow-up", text: "Forward the phishing email to report@phishing.gov.uk or forward the SMS to 7726 so the NCSC can take the domain down." },
      { time: "Device check", text: "If a file downloaded and ran on Windows, disconnect from Wi-Fi and run a full Microsoft Defender or ESET offline scan." },
    ],
  },
  breach: {
    title: "Got a Data Breach Alert or Password Leaked",
    urgent: "Don't panic — check what actually leaked on Have I Been Pwned, then replace any reused passwords.",
    steps: [
      { time: "Minute 0–3", text: "Check your email address at haveibeenpwned.com (free, independent) to see which service breached and what data leaked." },
      { time: "Minute 3–7", text: "If passwords leaked, change the password on the breached service AND every other site where you used a similar password." },
      { time: "Minute 7–10", text: "Enable Passkeys, authenticator-app MFA, or a hardware key on your primary email, banking, and cloud storage." },
      { time: "Follow-up", text: "Watch for targeted follow-up phishing texts/emails referencing the breached company; forward them to 7726 or report@phishing.gov.uk." },
    ],
  },
  phone: {
    title: "Lost or Stolen Smartphone",
    urgent: "Lock the handset remotely first, then call your UK mobile network to block the SIM (prevents SMS 2FA hijacking).",
    steps: [
      { time: "Minute 0–2", text: "Mark the device as Lost / Lock remotely via Apple Find My (icloud.com/find) or Google Find Hub (android.com/find)." },
      { time: "Minute 2–5", text: "Call your UK mobile carrier immediately to suspend the SIM/eSIM so thieves cannot intercept SMS bank codes." },
      { time: "Minute 5–10", text: "Call 159 to alert your bank if your banking apps or Apple/Google Pay cards were on the device." },
      { time: "Follow-up", text: "Change your Apple ID / Google Account and primary email passwords, and report the theft to UK police (101 or online) for an insurer crime reference." },
    ],
  },
  sme: {
    title: "UK SME Ransomware, BEC Invoice Fraud, or Data Breach (UK GDPR)",
    urgent: "Isolate affected machines from the network (unplug Ethernet / turn off Wi-Fi) — do NOT power off if forensic triage is needed, and start the ICO 72-hour clock.",
    steps: [
      { time: "Minute 0–5", text: "Disconnect compromised laptops/servers from the network immediately to stop lateral ransomware spread. Do NOT pay a ransom." },
      { time: "Minute 5–10", text: "Revoke Microsoft 365 / Google Workspace sessions, reset admin passwords from a clean device, and audit inbox forwarding rules (classic BEC trap)." },
      { time: "Hour 1", text: "If bank transfer fraud occurred, call your business bank immediately via 159 or your commercial fraud desk to attempt a recall." },
      { time: "Within 72 hours (Legal)", text: "Assess whether personal data was exposed: UK GDPR requires notifying the ICO within 72 hours if there is a risk to individuals' rights and freedoms (ico.org.uk / 0303 123 1113)." },
      { time: "Follow-up", text: "Report to Report Fraud / Action Fraud (0300 123 2040) and NCSC (report.ncsc.gov.uk), and notify your cyber insurer before engaging external responders if covered." },
      { time: "Recovery", text: "Restore clean systems only from verified offline/immutable backups after confirming the initial entry point is closed." },
    ],
  },
};

function initBreach(root) {
  if (!root) return;
  let active = "bank";
  const checked = new Set();

  root.querySelectorAll("[data-br-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      active = btn.getAttribute("data-br-tab");
      checked.clear();
      render();
    });
  });

  function render() {
    root.querySelectorAll("[data-br-tab]").forEach((btn) => {
      const isAct = btn.getAttribute("data-br-tab") === active;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-pressed", String(isAct));
    });

    const sc = SCENARIOS[active];
    const box = root.querySelector("[data-br-content]");
    if (!box) return;

    box.innerHTML = `
      <h3 style="margin-top:0;">${sc.title}</h3>
      <div class="callout callout-danger"><strong>Immediate priority:</strong> ${sc.urgent}</div>
      <div style="font-size:0.88rem;color:var(--text-muted);margin-bottom:10px;" data-br-progress>
        Completed: ${checked.size} of ${sc.steps.length} steps
      </div>
      <div class="check-list">
        ${sc.steps.map((s, idx) => {
          const isDone = checked.has(idx);
          return `<label class="check-item ${isDone ? "checked" : ""}">
            <input type="checkbox" data-br-step="${idx}" ${isDone ? "checked" : ""} />
            <span><strong class="mono" style="margin-right:6px;">[${s.time}]</strong> ${s.text}</span>
          </label>`;
        }).join("")}
      </div>
    `;

    box.querySelectorAll("[data-br-step]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const idx = Number(cb.getAttribute("data-br-step"));
        if (cb.checked) checked.add(idx); else checked.delete(idx);
        cb.closest(".check-item")?.classList.toggle("checked", cb.checked);
        const prog = box.querySelector("[data-br-progress]");
        if (prog) prog.textContent = `Completed: ${checked.size} of ${sc.steps.length} steps`;
      });
    });
  }

  render();
}

document.querySelectorAll("[data-breach-checklist]").forEach(initBreach);
