(() => {
  const root = document.documentElement;
  const saved = (() => { try { return localStorage.getItem("ukcc_theme"); } catch { return null; } })();
  if (saved === "dark" || saved === "light") {
    root.setAttribute("data-theme", saved);
  }
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;
  const syncLabel = () => {
    const isDark = root.getAttribute("data-theme") === "dark";
    btn.textContent = isDark ? "Light mode" : "Dark mode";
    btn.setAttribute("aria-pressed", String(isDark));
  };
  syncLabel();
  btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("ukcc_theme", next); } catch {}
    syncLabel();
  });
})();
