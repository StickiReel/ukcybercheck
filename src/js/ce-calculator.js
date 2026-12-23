import { V33_CHECKS, calculateCyberEssentials } from "./calc-core.mjs";

function fmtGbp(n) {
  return "£" + Number(n).toLocaleString("en-GB", { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });
}

function initCeCalculator(root) {
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const state = {
    size: ["micro", "small", "medium", "large"].includes(params.get("size")) ? params.get("size") : "micro",
    heldCeLast4Years: params.get("ce4") === "yes",
    pledgeNominee: params.get("pledge") === "yes",
    needPlus: params.get("plus") === "yes",
    checkedIds: params.has("checks")
      ? params.get("checks").split(",").filter(Boolean)
      : ["mfa_cloud", "supported_os", "auto_updates", "malware_protection"],
  };

  const checksContainer = root.querySelector("[data-ce-checks]");
  if (checksContainer) {
    checksContainer.innerHTML = V33_CHECKS.map((c) => {
      const checked = state.checkedIds.includes(c.id);
      return `<label class="check-item ${checked ? "checked" : ""}" data-check-wrap="${c.id}">
        <input type="checkbox" value="${c.id}" ${checked ? "checked" : ""} />
        <span><strong>${c.autoFail ? "[Auto-fail rule] " : ""}</strong>${c.label}</span>
      </label>`;
    }).join("");

    checksContainer.addEventListener("change", (e) => {
      if (e.target.type !== "checkbox") return;
      const id = e.target.value;
      if (e.target.checked) {
        if (!state.checkedIds.includes(id)) state.checkedIds.push(id);
      } else {
        state.checkedIds = state.checkedIds.filter((x) => x !== id);
      }
      e.target.closest(".check-item")?.classList.toggle("checked", e.target.checked);
      render();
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
      const val = btn.getAttribute("data-val") === "yes";
      state[key] = val;
      render();
    });
  });

  const shareBtn = root.querySelector("[data-ce-share]");
  if (shareBtn) {
    shareBtn.addEventListener("click", async () => {
      const url = new URL(window.location.href);
      url.searchParams.set("size", state.size);
      url.searchParams.set("ce4", state.heldCeLast4Years ? "yes" : "no");
      url.searchParams.set("pledge", state.pledgeNominee ? "yes" : "no");
      url.searchParams.set("plus", state.needPlus ? "yes" : "no");
      url.searchParams.set("checks", state.checkedIds.join(","));
      window.history.replaceState({}, "", url.toString());
      try {
        await navigator.clipboard.writeText(url.toString());
        shareBtn.textContent = "Link copied!";
        setTimeout(() => (shareBtn.textContent = "Copy shareable link"), 2000);
      } catch {
        shareBtn.textContent = "URL updated in address bar";
        setTimeout(() => (shareBtn.textContent = "Copy shareable link"), 2000);
      }
    });
  }

  function syncButtons() {
    root.querySelectorAll("[data-ce-size]").forEach((btn) => {
      const active = btn.getAttribute("data-ce-size") === state.size;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    root.querySelectorAll("[data-ce-toggle]").forEach((btn) => {
      const key = btn.getAttribute("data-ce-toggle");
      const val = btn.getAttribute("data-val") === "yes";
      const active = state[key] === val;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function render() {
    syncButtons();
    const res = calculateCyberEssentials(state);

    const set = (sel, text) => {
      const el = root.querySelector(sel);
      if (el) el.textContent = text;
    };

    set("[data-out-scheme]", res.schemeName);
    set("[data-out-year1-ex]", fmtGbp(res.year1ExVat) + " + VAT");
    set("[data-out-year1-inc]", fmtGbp(res.year1IncVat) + " inc. 20% VAT");
    set("[data-out-funding-note]", res.fundingNote);
    set("[data-out-savings]", res.savingsExVat > 0 ? `Save ${fmtGbp(res.savingsExVat)} + VAT (${res.scheme === "suppliers-grant" ? "100%" : "75%"} off)` : "Standard rate");
    set("[data-out-renewal]", `${fmtGbp(res.year2RenewalExVat)} + VAT (${fmtGbp(res.year2RenewalIncVat)} inc. VAT)`);
    set("[data-out-readiness-score]", `${res.passedCount} / ${res.totalChecks} checks met — ${res.readinessStatus}`);

    const plusRow = root.querySelector("[data-out-plus-row]");
    if (plusRow) {
      plusRow.style.display = res.needPlus ? "flex" : "none";
      set("[data-out-plus-range]", `${fmtGbp(res.plusMinExVat)}–${fmtGbp(res.plusMaxExVat)} + VAT (${fmtGbp(res.plusMinIncVat)}–${fmtGbp(res.plusMaxIncVat)} inc. VAT)`);
    }

    const totalRow = root.querySelector("[data-out-total-row]");
    if (totalRow) {
      totalRow.style.display = res.needPlus ? "flex" : "none";
      set("[data-out-total-range]", `${fmtGbp(res.totalMinExVat)}–${fmtGbp(res.totalMaxExVat)} + VAT`);
    }

    const flagsBox = root.querySelector("[data-out-flags]");
    if (flagsBox) {
      if (res.missingAutoFails.length === 0) {
        flagsBox.className = "callout";
        flagsBox.innerHTML = "<strong>v3.3 Danzell check:</strong> All 7 mandatory automatic-fail controls are ticked. You are in a strong position to submit via IASME Direct or a Certification Body.";
      } else {
        flagsBox.className = "callout callout-warn";
        flagsBox.innerHTML = `<strong>Fix ${res.missingAutoFails.length} automatic-fail item${res.missingAutoFails.length === 1 ? "" : "s"} before paying:</strong><ul style="margin:6px 0 0 18px;padding:0;">${res.missingAutoFails.map((f) => `<li>${f.tip}</li>`).join("")}</ul>`;
      }
    }
  }

  render();
}

document.querySelectorAll("[data-ce-calculator]").forEach(initCeCalculator);
