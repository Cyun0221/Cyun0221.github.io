(() => {
  const root = document.documentElement;
  const storageKey = "lito-theme";
  const themeColors = {
    light: "#f4f7fd",
    dark: "#070a12",
  };

  function readInitialTheme() {
    const param = new URLSearchParams(location.search).get("theme");
    if (param === "dark" || param === "light") {
      return param;
    }
    try {
      return localStorage.getItem(storageKey);
    } catch {
      return null;
    }
  }

  function isEnglish() {
    return (root.lang || "").toLowerCase().startsWith("en");
  }

  function applyTheme(theme, persist) {
    const isDark = theme === "dark";
    const normalized = isDark ? "dark" : "light";
    root.dataset.theme = normalized;

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute("content", themeColors[normalized]);
    }

    for (const img of document.querySelectorAll(
      "img[data-theme-light][data-theme-dark]",
    )) {
      const next = isDark ? img.dataset.themeDark : img.dataset.themeLight;
      if (next && img.getAttribute("src") !== next) {
        img.setAttribute("src", next);
      }
    }

    const en = isEnglish();
    for (const button of document.querySelectorAll("[data-theme-toggle]")) {
      button.setAttribute("aria-pressed", String(isDark));
      button.setAttribute(
        "aria-label",
        isDark
          ? en
            ? "Switch to light theme"
            : "切换到浅色主题"
          : en
            ? "Switch to dark theme"
            : "切换到深色主题",
      );
      button.setAttribute(
        "title",
        isDark ? (en ? "Light theme" : "浅色主题") : en ? "Dark theme" : "深色主题",
      );
    }

    if (persist) {
      try {
        localStorage.setItem(storageKey, normalized);
      } catch {
        /* storage may be unavailable in private mode */
      }
    }
  }

  applyTheme(readInitialTheme() === "dark" ? "dark" : "light", false);

  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target.closest("[data-theme-toggle]") : null;
    if (!target) {
      return;
    }
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next, true);
  });

  document.addEventListener("lito-lang-change", () => {
    applyTheme(root.dataset.theme === "dark" ? "dark" : "light", false);
  });

  window.LitoTheme = { applyTheme };
})();
