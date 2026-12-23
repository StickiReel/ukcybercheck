const SCENARIOS = {
  bank: {
    title: "I gave bank or card details, or paid a scammer",
    urgent: "Call 159 (Stop Scams UK) immediately from a clean phone line to reach your UK bank's genuine fraud team.",
    steps: [
      { time: "Minute 0–2", text: "Dial 159 (Stop Scams UK) or the number printed on the back of your physical bank card. Ask them to freeze affected cards and stop pending Faster Payments." },
      { time: "Minute 2–5", text: "Never call back a number given in a scam text or email. If the caller stayed on the line, use a different phone (mobile instead of landline) so you know the line is clear." },
      { time: "Minute 5–10", text: "Change your online banking password and email password from a clean device, and sign out of all devices so anyone who got in is logged out." },
      { time: "Follow-up", text: "Report the crime to Report Fraud (reportfraud.police.uk or 0300 123 2040 — replaced Action Fraud on 4 December 2025) to get a Crime Reference Number." },
      { time: "Follow-up", text: "Forward scam texts for free to 7726 (across UK mobile networks) and forward scam emails to report@phishing.gov.uk (NCSC)." },
      { time: "Identity shield", text: "If you shared passport or driving licence details, consider CIFAS Protective Registration (£30 for 2 years, individuals only) so lenders run extra identity checks." },
    ],
  },
  phishing: {
    title: "I clicked a suspicious link or entered a password",
    urgent: "Change that password immediately from a clean device and sign out of all devices — start with your email account first.",
    steps: [
      { time: "Minute 0–2", text: "Change the affected account's password to a unique 14+ character password using a password manager." },
      { time: "Minute 2–5", text: "Click 'Sign out of all devices' so anyone who signed in is kicked out. Then open your email Settings → Forwarding and look for any forwarding rule you did not create (scammers add these to secretly copy your emails)." },
      { time: "Minute 5–10", text: "Turn on a second sign-in check (authenticator app, passkey or hardware key) — avoid SMS-only codes where possible." },
      { time: "Minute 5–10", text: "If you reused that password anywhere else (especially banking or primary email), change those passwords right away too." },
      { time: "Follow-up", text: "Forward the scam email to report@phishing.gov.uk or forward the text to 7726 so the NCSC can take the fake site down." },
      { time: "Device check", text: "If a file downloaded and ran on Windows, disconnect from Wi-Fi and run a full Microsoft Defender or ESET offline scan." },
    ],
  },
  breach: {
    title: "I got a data breach alert or my password leaked",
    urgent: "Stay calm — check what actually leaked on Have I Been Pwned, then replace any reused passwords.",
    steps: [
      { time: "Minute 0–3", text: "Check your email address at haveibeenpwned.com (free, independent) to see which service suffered a breach and what data was exposed." },
      { time: "Minute 3–7", text: "If passwords were exposed, change your password on that site AND every other account where you used the same or a similar password." },
      { time: "Minute 7–10", text: "Turn on passkeys, an authenticator app or a hardware key on your main email, banking and cloud storage." },
      { time: "Follow-up", text: "Expect follow-up scam texts or emails mentioning the breached company; forward them to 7726 or report@phishing.gov.uk." },
    ],
  },
  phone: {
    title: "My phone was lost or stolen",
    urgent: "Lock the phone remotely first, then call your UK mobile network to block the SIM so thieves cannot intercept bank text codes.",
    steps: [
      { time: "Minute 0–2", text: "Mark the phone as Lost and lock it remotely using Apple Find My (icloud.com/find) or Google Find Hub (android.com/find)." },
      { time: "Minute 2–5", text: "Call your UK mobile provider immediately to suspend the SIM or eSIM — this blocks SMS two-factor codes." },
      { time: "Minute 5–10", text: "Call 159 to alert your bank if banking apps or Apple/Google Pay cards were on the phone." },
      { time: "Follow-up", text: "Change your Apple ID or Google Account and main email passwords, and report the theft to UK police (101 or online) for an insurer crime reference." },
    ],
  },
  sme: {
    title: "My business has ransomware, invoice fraud or a data breach",
    urgent: "Disconnect affected computers from the network (unplug Ethernet / turn off Wi-Fi) so ransomware cannot spread to other machines — and start the ICO 72-hour assessment clock.",
    steps: [
      { time: "Minute 0–5", text: "Disconnect affected laptops and servers from the network immediately so ransomware cannot spread across the office. Do not pay a ransom." },
      { time: "Minute 5–10", text: "Sign out all Microsoft 365 or Google Workspace sessions, reset admin passwords from a clean device, and check inbox forwarding rules (classic invoice-fraud / business email compromise trap where a scammer poses as a supplier or boss to change bank details)." },
      { time: "Hour 1", text: "If a fraudulent bank transfer went out, call your business bank immediately via 159 or your commercial fraud desk to request a recall." },
      { time: "Within 72 hours (Legal)", text: "Check whether personal data was exposed: UK GDPR requires notifying the ICO within 72 hours if there is a risk to people's rights and freedoms (ico.org.uk or 0303 123 1113)." },
      { time: "Follow-up", text: "Report to Report Fraud (reportfraud.police.uk or 0300 123 2040 — replaced Action Fraud on 4 December 2025) and the NCSC (report.ncsc.gov.uk). Notify your cyber insurer before hiring external responders if covered." },
      { time: "Recovery", text: "Restore clean systems only from verified offline or versioned backups after confirming how the attacker got in." },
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
      <h3>${sc.title}</h3>
      <div class="callout callout-danger"><strong>Most urgent action:</strong> ${sc.urgent}</div>
      <div class="progress-meta" data-br-progress>Completed: ${checked.size} of ${sc.steps.length} steps</div>
      <div class="check-list">
        ${sc.steps.map((s, idx) => {
          const isDone = checked.has(idx);
          return `<label class="check-item ${isDone ? "checked" : ""}">
            <input type="checkbox" data-br-step="${idx}" ${isDone ? "checked" : ""} />
            <span><span class="step-time">[${s.time}]</span> ${s.text}</span>
          </label>`;
        }).join("")}
      </div>
    `;

    box.querySelectorAll("[data-br-step]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const idx = Number(cb.getAttribute("data-br-step"));
        if (cb.checked) checked.add(idx);
        else checked.delete(idx);
        cb.closest(".check-item")?.classList.toggle("checked", cb.checked);
        const prog = box.querySelector("[data-br-progress]");
        if (prog) prog.textContent = `Completed: ${checked.size} of ${sc.steps.length} steps`;
      });
    });
  }

  render();
}

document.querySelectorAll("[data-breach-checklist]").forEach(initBreach);
