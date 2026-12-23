import { V33_CHECKS, calculateCyberEssentials } from "./calc-core.mjs";

function fmtGbp(n) {
  return "£" + Number(n).toLocaleString("en-GB", { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });
}

function initCeCalculator(root) {
  if (!root) return;
  const state = {
    size: "micro",
    heldCeLast4Years: false,
    pledgeNominee: false,
    needPlus: false,
    checkedIds: new Set(["mfa_cloud", "supported_os", "auto_updates", "malware_protection"]),
  };

  const checksWrap = root.querySelector("[data-ce-checks]");
  if (checksWrap) {
    checksWrap.innerHTML = V33_CHECKS.map((c) => {
      const checked = state.checkedIds.has(c.id);
      return `<label class="check-item ${checked ? "checked" : ""}">
        <input type="checkbox" data-ce-check="${c.id}" ${checked ? "checked" : ""} />
        <span>
          <span class="check-title">${c.autoFail ? '<span class="check-tag">Auto-fail</span>' : ""}${c.label}</span>
          <span class="check-help">${c.plainHelp}</span>
        </span>
      </label>`;
    }).join("");

    checksWrap.querySelectorAll("[data-ce-check]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.getAttribute("data-ce-check");
        if (cb.checked) state.checkedIds.add(id);
        else state.checkedIds.delete(id);
        cb.closest(".check-item")?.classList.toggle("checked", cb.checked);
        render();
      });
    });
  }

  root.querySelectorAll("[data-ce-size]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.size = btn.getAttribute("data-ce-size");
      render();
    });
  });

  root.querySelectorAll("[data-ce-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-ce-toggle");
      state[key] = btn.getAttribute("data-val") === "yes";
      render();
    });
  });

  root.querySelectorAll("[data-ce-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = btn.getAttribute("data-ce-preset");
      if (p === "micro-first") {
        state.size = "micro"; state.heldCeLast4Years = false; state.pledgeNominee = false; state.needPlus = false;
      } else if (p === "small-nhs") {
        state.size = "small"; state.heldCeLast4Years = false; state.pledgeNominee = false; state.needPlus = true;
      } else if (p === "pledge-supplier") {
        state.size = "small"; state.heldCeLast4Years = false; state.pledgeNominee = true; state.needPlus = false;
      }
      render();
    });
  });

  function render() {
    root.querySelectorAll("[data-ce-size]").forEach((btn) => {
      const active = btn.getAttribute("data-ce-size") === state.size;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    root.querySelectorAll("[data-ce-toggle]").forEach((btn) => {
      const key = btn.getAttribute("data-ce-toggle");
      const active = state[key] === (btn.getAttribute("data-val") === "yes");
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const r = calculateCyberEssentials({
      size: state.size,
      heldCeLast4Years: state.heldCeLast4Years,
      pledgeNominee: state.pledgeNominee,
      needPlus: state.needPlus,
      checkedIds: [...state.checkedIds],
    });

    const panel = root.querySelector("[data-ce-result]");
    if (!panel) return;

    const plusRows = r.needPlus
      ? `<div class="stat-row"><span>Cyber Essentials Plus audit (typical)</span><span class="mono">${fmtGbp(r.plusMinExVat)}–${fmtGbp(r.plusMaxExVat)} + VAT</span></div>
         <div class="stat-row"><span><strong>Combined Year 1 estimate</strong></span><span class="mono"><strong>${fmtGbp(r.totalMinExVat)}–${fmtGbp(r.totalMaxExVat)} + VAT</strong></span></div>`
      : "";

    const readinessHtml = r.readyToSubmit
      ? `<div class="callout callout-accent"><strong>No automatic-fail gaps ticked off as missing.</strong> All 7 mandatory v3.3 controls are ticked. Double-check your device list before submitting your Danzell form.</div>`
      : `<div class="callout callout-warn"><strong>Fix ${r.missingAutoFails.length} automatic-fail ${r.missingAutoFails.length === 1 ? "item" : "items"} before paying:</strong><ul>${r.missingAutoFails.map((c) => `<li>${c.tip}</li>`).join("")}</ul></div>`;

    panel.innerHTML = `
      <div class="result-scheme">${r.schemeName}</div>
      <div class="result-price">${r.year1ExVat === 0 ? "£0" : fmtGbp(r.year1ExVat) + " + VAT"}</div>
      <div class="result-sub">${r.year1ExVat === 0 ? "Fully funded voucher (£0 inc. VAT)" : fmtGbp(r.year1IncVat) + " inc. 20% VAT"}</div>
      <p class="small-note">${r.fundingNote}</p>
      <div class="stat-list">
        <div class="stat-row"><span>Government saving (Year 1)</span><span class="mono">${r.savingsExVat > 0 ? "Save " + fmtGbp(r.savingsExVat) + " + VAT" : "£0"}</span></div>
        <div class="stat-row"><span>Year 2 renewal (standard fee)</span><span class="mono">${fmtGbp(r.year2RenewalExVat)} + VAT (${fmtGbp(r.year2RenewalIncVat)} inc. VAT)</span></div>
        ${plusRows}
        <div class="stat-row"><span>v3.3 Danzell readiness</span><span class="mono">${r.checksMet} / ${r.checksTotal} checks met</span></div>
      </div>
      ${readinessHtml}
      <p class="small-note">Official IASME fee bands checked 23 December 2026. Fixing gaps before you apply avoids re-submission fees.</p>
    `;
  }

  render();
}

document.querySelectorAll("[data-ce-calculator]").forEach(initCeCalculator);
