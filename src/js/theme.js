(() => {
  const root = document.documentElement;
  const saved = (() => { try { return localStorage.getItem("ukcc_theme"); } catch { return null; } })();
  if (saved === "dark" || saved === "light") {
    root.setAttribute("data-theme", saved);
  }

  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    const syncLabel = () => {
      const isDark = root.getAttribute("data-theme") === "dark";
      themeBtn.textContent = isDark ? "Light" : "Dark";
      themeBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      themeBtn.setAttribute("aria-pressed", String(isDark));
    };
    syncLabel();
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("ukcc_theme", next); } catch {}
      syncLabel();
    });
  }

  const menuBtn = document.getElementById("nav-toggle");
  const nav = document.getElementById("site-nav");
  if (menuBtn && nav) {
    const closeMenu = () => {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.textContent = "Menu";
    };
    menuBtn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      menuBtn.textContent = isOpen ? "Close" : "Menu";
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("open")) closeMenu();
    });
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
  }
})();
