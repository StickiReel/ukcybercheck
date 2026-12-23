import { TRIAGE_PRESETS, buildSecurityTriage } from "./calc-core.mjs";

function fmtGbp(n) {
  return "£" + Number(n).toLocaleString("en-GB", { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });
}

function initTriage(root) {
  if (!root) return;
  const params = new URLSearchParams(window.location.search);
  const state = {
    profile: ["household", "sole-trader", "sme-micro", "sme-small"].includes(params.get("profile"))
      ? params.get("profile")
      : "sme-micro",
    devices: ["windows", "mac", "mixed"].includes(params.get("devices")) ? params.get("devices") : "mixed",
    budget: ["free", "value", "best"].includes(params.get("budget")) ? params.get("budget") : "value",
  };

  root.querySelectorAll("[data-tr-key]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state[btn.getAttribute("data-tr-key")] = btn.getAttribute("data-val");
      render();
    });
  });

  root.querySelectorAll("[data-tr-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = TRIAGE_PRESETS[btn.getAttribute("data-tr-preset")];
      if (!preset) return;
      state.profile = preset.profile;
      state.devices = preset.devices;
      state.budget = preset.budget;
      render();
    });
  });

  const shareBtn = root.querySelector("[data-tr-share]");
  if (shareBtn) {
    shareBtn.addEventListener("click", async () => {
      const url = new URL(window.location.href);
      url.searchParams.set("profile", state.profile);
      url.searchParams.set("devices", state.devices);
      url.searchParams.set("budget", state.budget);
      window.history.replaceState({}, "", url.toString());
      try {
        await navigator.clipboard.writeText(url.toString());
        shareBtn.textContent = "Link copied";
        setTimeout(() => (shareBtn.textContent = "Copy link to this plan"), 2200);
      } catch {
        shareBtn.textContent = "Link updated in address bar";
      }
    });
  }

  const printBtn = root.querySelector("[data-tr-print]");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  function render() {
    root.querySelectorAll("[data-tr-key]").forEach((btn) => {
      const active = state[btn.getAttribute("data-tr-key")] === btn.getAttribute("data-val");
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const plan = buildSecurityTriage(state);
    const summaryEl = root.querySelector("[data-tr-summary]");
    if (summaryEl) {
      summaryEl.innerHTML = `
        <div class="stat-row">
          <span><strong>Estimated cost of your chosen level (tools only)</strong> — ${plan.seats} ${plan.seats === 1 ? "person" : "staff"}</span>
          <span class="mono"><strong>${fmtGbp(plan.recommendedToolingMonthlyGbp)}/mo</strong> (${fmtGbp(plan.recommendedToolingAnnualGbp)}/yr)</span>
        </div>
        <div class="stat-row">
          <span><strong>Free / built-in tools floor</strong> (minimum viable UK baseline)</span>
          <span class="mono">${fmtGbp(plan.freeToolingFloorMonthlyGbp)}/mo (${fmtGbp(plan.freeToolingFloorAnnualGbp)}/yr)</span>
        </div>
        ${plan.isSme ? `<div class="stat-row">
          <span><strong>Separate: Cyber Essentials certificate, Year 1</strong> (75% First Step Fund, or £0 Suppliers Grant)</span>
          <span class="mono">${fmtGbp(plan.ceCertMinAnnualGbp)} + VAT/yr (${fmtGbp(plan.ceCertMinMonthlyGbp)}/mo eq.)</span>
        </div>` : ""}
        <p class="small-note">Indicative estimates in GBP based on verified UK per-seat and per-organisation prices checked 23 December 2026. Cyber Essentials is an annual certificate fee shown separately from security tools.</p>
      `;
    }

    const outEl = root.querySelector("[data-tr-output]");
    if (outEl) {
      outEl.innerHTML = plan.layers.map((layer) => {
        const tiers = [
          { key: "best", label: "Best-in-Class", cls: "tier-best" },
          { key: "value", label: "Best-Value", cls: "tier-value" },
          { key: "free", label: "Free / Built-In", cls: "tier-free" },
        ];
        return `
          <div class="layer-block">
            <div class="layer-head">
              <h3>${layer.category}</h3>
              <span class="layer-lab">Evidence: ${layer.labSource}</span>
            </div>
            <p class="layer-why">${layer.plainWhy}</p>
            <div class="ladder-grid">
              ${tiers.map((t) => {
                const opt = layer.options[t.key];
                const isRec = plan.pickTier === t.key;
                const priceLabel = opt.monthlyGbp === 0 ? "£0/mo" : `~${fmtGbp(opt.monthlyGbp)}/mo`;
                return `
                  <div class="ladder-card ${isRec ? "recommended" : ""}">
                    <div class="ladder-card-head">
                      <span class="tier-tag ${t.cls}">${t.label}</span>
                      ${isRec ? '<span class="tier-tag tier-pick">Your level</span>' : ""}
                    </div>
                    <h4 class="ladder-title">${opt.name}</h4>
                    <div class="ladder-price">${priceLabel}</div>
                    <p class="small-note">${opt.why}</p>
                    <a href="${opt.href}" class="small-note">Compare in detail →</a>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        `;
      }).join("");
    }
  }

  render();
}

document.querySelectorAll("[data-security-triage]").forEach(initTriage);
