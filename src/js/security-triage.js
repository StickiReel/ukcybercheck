import { buildSecurityTriage } from "./calc-core.mjs";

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
        shareBtn.textContent = "Plan link copied!";
        setTimeout(() => (shareBtn.textContent = "Copy shareable plan link"), 2000);
      } catch {
        shareBtn.textContent = "URL updated in address bar";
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
        <div class="stat-row"><span><strong>Recommended stack estimate</strong> (${plan.seats} ${plan.seats === 1 ? "person" : "staff"})</span><span class="mono"><strong>${fmtGbp(plan.recommendedMonthlyGbp)}/mo</strong> (${fmtGbp(plan.recommendedAnnualGbp)}/yr)</span></div>
        <div class="stat-row"><span><strong>£0 / Built-In floor</strong> (minimum viable UK baseline)</span><span class="mono">${fmtGbp(plan.freeFloorMonthlyGbp)}/mo (${fmtGbp(plan.freeFloorAnnualGbp)}/yr)</span></div>
      `;
    }

    const outEl = root.querySelector("[data-tr-output]");
    if (outEl) {
      outEl.innerHTML = plan.layers.map((layer) => {
        const tiers = [
          { key: "best", label: "Best-in-Class", badge: "badge-best" },
          { key: "value", label: "Best-Value", badge: "badge-value" },
          { key: "free", label: "Free / Built-In", badge: "badge-free" },
        ];
        return `
          <div class="card" style="margin-bottom:16px;">
            <div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:8px;">
              <h3 style="margin:0;">${layer.category}</h3>
              <span class="ladder-lab">Lab basis: ${layer.labSource}</span>
            </div>
            <div class="ladder-grid">
              ${tiers.map((t) => {
                const opt = layer.options[t.key];
                const isRec = plan.pickTier === t.key;
                return `
                  <div class="ladder-card ${isRec ? "recommended" : ""}">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                      <span class="badge ${t.badge}">${t.label}</span>
                      ${isRec ? '<span class="badge badge-warn">Your pick</span>' : ""}
                    </div>
                    <strong>${opt.name}</strong>
                    <div class="ladder-price">${opt.monthlyGbp === 0 ? "£0 / month" : "~" + fmtGbp(opt.monthlyGbp) + " / month"}</div>
                    <p style="margin:0;font-size:0.88rem;color:var(--text-muted);">${opt.why}</p>
                    <a href="${opt.href}" style="font-size:0.84rem;font-weight:600;margin-top:auto;">Full lab comparison &rarr;</a>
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
