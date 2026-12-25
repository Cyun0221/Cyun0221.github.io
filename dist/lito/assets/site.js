(() => {
  const en = {
    "a11y.skip": "Skip to main content",
    "nav.philosophy": "Philosophy",
    "nav.features": "Features",
    "nav.screenshots": "Screenshots",
    "nav.get": "Get Lito",
    "hero.h1": "A piece of breathing glass,<br><em>with hidden gestures.</em>",
    "hero.lead":
      "Lito is a HarmonyOS 7 mobile browser shell written from scratch with ArkUI + ArkWeb: address bar, quick links, tab management and settings all live inside frosted glass and gestures — leaving the home screen quiet with only a wallpaper, an English wordmark and a single search field.",
    "hero.ctaPreview": "Open interactive preview",
    "hero.ctaGithub": "Source on GitHub",
    "hero.ctaPrivacy": "Privacy policy",
    "hero.chip1": "HarmonyOS 7 · API 21+",
    "hero.chip2": "Local-first · no accounts · no ads",
    "hero.chip3": "4 wallpapers · 6 accents",
    "hero.float1": "Hold 0.8s · tab fan",
    "hero.float2": "Entities should not be multiplied",
    "hero.phoneAlt": "Lito quiet home preview",
    "hero.phoneCaption": "Quiet home · only wallpaper, wordmark and a search field",
    "phil.h2": "Do not multiply entities beyond necessity.",
    "phil.p":
      "Lito applies this principle to every UI element, gesture, permission and dependency.",
    "pillar1.title": "Interface",
    "pillar1.body":
      "By default only the wallpaper, wordmark and one search field remain; every other entry lives in gestures and overlays — no persistent buttons, hint text or decoration.",
    "pillar2.title": "Features",
    "pillar2.body":
      "No accounts, cloud sync, analytics or ads; no toggles or settings without a clear use case — before adding one, ask “what would we lose by deleting it?”",
    "pillar3.title": "Implementation",
    "pillar3.body":
      "Reuse ArkUI + ArkWeb capabilities and existing models / components first; avoid unnecessary third-party dependencies, abstraction layers or state; delete code whenever possible.",
    "pillar4.title": "Non-negotiable baselines",
    "pillar4.body":
      "Security protections, privacy-by-default, accessibility, data compatibility and necessary error handling are never compromised for minimalism.",
    "feat.h2": "What stays hidden is the point.",
    "feat.p":
      "A home with no permanent chrome turns every action into a small discovery.",
    "f1.title": "Quiet home",
    "f1.body":
      "Only an aurora wallpaper, the LITO wordmark and one frosted search capsule remain, with no hint text under the field. Every entry is summoned by gestures on empty space.",
    "f1.c1": "Swipe down to search",
    "f1.c2": "Swipe up for Quick Links",
    "f1.c3": "Long-press for More",
    "f1.c4": "Double-tap for tabs",
    "f1.c5": "Swipe left / right to switch tabs",
    "f2.title": "Hidden tab fan",
    "f2.body":
      "With ≥ 2 tabs in page mode, hold the holding-hand edge for ~0.8s to fan out the 4 most recent other tabs along an arc; slide to a tab and release to switch. A one-time hint appears the first time.",
    "f2.c1": "Hold 0.8s to open",
    "f2.c2": "Early release does nothing",
    "f2.c3": "Smart grip · 250ms debounce",
    "f3.title": "Multi-tab ArkWeb",
    "f3.body":
      "Up to 8 tabs; each tab that has visited a page keeps its own Web instance, so switching preserves page state. System Back closes panels first, then goes back in the page, then returns home.",
    "f3.c1": "Up to 8 tabs",
    "f3.c2": "target=_blank opens a new tab",
    "f4.title": "Privacy & secure defaults",
    "f4.body":
      "Web camera, microphone and geolocation requests are denied by default; HTTPS certificate errors warn and stop loading by default, with an explicit continue option; only tel / mailto / sms external schemes are allowed; history, quick links and settings stay on-device.",
    "f4.c1": "No accounts · no analytics · no uploads",
    "f4.c2": "SSL errors require explicit confirmation",
    "f5.title": "Appearance & settings",
    "f5.body":
      "Follow-system / light / dark themes, 6 accent colors, 4 aurora wallpapers, glass strength and radius slider, plus favicon-tinted “blend web colors”.",
    "f5.c1": "Applies instantly and persists",
    "f5.c2": "Includes clear browsing data",
    "f6.title": "Clear browsing data",
    "f6.body":
      "Clear cookies, web cache, site storage and per-tab history in one action while keeping appearance settings and quick links. The About & licenses sheet lists the version, MIT license and font OFL notes.",
    "f6.c1": "History · cookies · cache",
    "f6.c2": "Keeps appearance and quick links",
    "shots.h2": "Every state at a glance.",
    "shots.p":
      "These captures come from the repository's interactive preview, not a real device. Use the button below to open the full simulation.",
    "shot.home": "Quiet home",
    "shot.omnibox": "Empty search panel",
    "shot.quick": "Quick Links",
    "shot.more": "More",
    "shot.page": "Page mode",
    "shot.fan": "Hidden tab fan",
    "shot.tabs": "Tab overview",
    "shot.settings": "Appearance & settings",
    "shots.cta": "Open interactive preview",
    "get.h2": "Local-first,<br>open source.",
    "get.p":
      "Source is MIT licensed. Signed HAP builds will be distributed via GitHub Releases once published; you can also build and install with DevEco Studio following the README.",
    "get.btnReleases": "GitHub Releases",
    "get.btnReadme": "Read the README",
    "get.btnGuide": "Build & release guide",
    "fact.platform.l": "Platform",
    "fact.platform.v":
      "HarmonyOS 7 · API 21+; built with DevEco Studio 6.0.1",
    "fact.perms.l": "Permissions",
    "fact.perms.v":
      "INTERNET and DETECT_GESTURE (holding-hand detection only; denial falls back to the right side without repeated prompts)",
    "fact.data.l": "Data",
    "fact.data.v":
      "Stored locally in preferences; no accounts, analytics SDKs, ads or cloud sync",
    "fact.license.l": "License",
    "fact.license.v": "MIT License · © 2026 Cyun (Cyun0221)",
    "footer.tagline": "Lito — a piece of breathing glass, with hidden gestures.",
    "footer.home": "Home",
    "footer.projects": "Projects",
    "footer.privacy": "Privacy",
    "footer.changelog": "Changelog",
    "footer.note":
      "This site is fully static with no analytics or tracking scripts. Web content in the preview is mock data.",
  };

  const titles = {
    zh: "Lito · 玻璃极简的鸿蒙浏览器壳",
    en: "Lito · A glass-minimal HarmonyOS browser shell",
  };

  const descriptions = {
    zh: "Lito 是一个用 ArkUI + ArkWeb 从零手写的 HarmonyOS 7 玻璃极简浏览器壳：静默首页、隐藏式标签扇与本地优先的隐私默认。",
    en: "Lito is a glass-minimal HarmonyOS 7 browser shell written from scratch with ArkUI + ArkWeb: quiet home, hidden tab fan and local-first privacy defaults.",
  };

  const textNodes = Array.from(document.querySelectorAll("[data-i18n]")).map(
    (el) => ({
      el,
      key: el.dataset.i18n,
      zh: el.innerHTML,
    }),
  );

  const attrNodes = Array.from(
    document.querySelectorAll("[data-i18n-attr]"),
  ).map((el) => {
    const entries = el.dataset.i18nAttr
      .split(";")
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        const idx = part.indexOf(":");
        const attr = part.slice(0, idx).trim();
        const key = part.slice(idx + 1).trim();
        return { attr, key, zh: el.getAttribute(attr) || "" };
      });
    return { el, entries };
  });

  const toggle = document.getElementById("langToggle");
  const metaDescription = document.querySelector('meta[name="description"]');
  const root = document.documentElement;

  function applyLanguage(lang) {
    const isEn = lang === "en";
    root.lang = isEn ? "en" : "zh-CN";

    for (const node of textNodes) {
      node.el.innerHTML = isEn ? (en[node.key] ?? node.zh) : node.zh;
    }

    for (const node of attrNodes) {
      for (const entry of node.entries) {
        node.el.setAttribute(
          entry.attr,
          isEn ? (en[entry.key] ?? entry.zh) : entry.zh,
        );
      }
    }

    document.title = isEn ? titles.en : titles.zh;
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        isEn ? descriptions.en : descriptions.zh,
      );
    }

    if (toggle) {
      toggle.textContent = isEn ? "中文" : "EN";
      toggle.setAttribute(
        "aria-label",
        isEn ? "切换到中文" : "Switch to English",
      );
    }

    document.dispatchEvent(new CustomEvent("lito-lang-change"));
  }

  let saved = null;
  try {
    saved = localStorage.getItem("lito-lang");
  } catch {
    saved = null;
  }

  const params = new URLSearchParams(location.search);
  const param = params.get("lang");
  const browserLang = (navigator.language || "zh").toLowerCase();
  const initial =
    param === "en" || param === "zh"
      ? param
      : saved === "en" || saved === "zh"
        ? saved
        : browserLang.startsWith("en")
          ? "en"
          : "zh";

  applyLanguage(initial);

  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = root.lang === "en" ? "zh" : "en";
      applyLanguage(next);
      try {
        localStorage.setItem("lito-lang", next);
      } catch {
        /* storage may be unavailable in private mode */
      }
    });
  }
})();
