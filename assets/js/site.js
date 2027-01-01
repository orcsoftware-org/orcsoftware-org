/* ============================================================================
   ORCSoftware / ORCSync Static Site Helpers
   - Dark / Light Tactile v3 theme persistence (Dark default)
   - Client OS detection for cross-platform download hub
   - Live GitHub Releases lookup with clean offline fallback
   - Clipboard copy helper & subtle scroll reveal
   - Reactive localization synced with window.ORC_I18N
   ============================================================================ */

(function () {
  "use strict";

  const THEME_KEY = "orcsoftware-theme";
  let lastReleaseState = null;
  let updateNavToggleLabel = null;

  function tr(key, vars, fallback) {
    if (window.ORC_I18N && typeof window.ORC_I18N.t === "function") {
      const value = window.ORC_I18N.t(key, vars);
      if (value && value !== key) return value;
    }
    if (fallback && vars) {
      let out = fallback;
      Object.keys(vars).forEach((k) => {
        out = out.replace(new RegExp(`\\{${k}\\}`, "g"), String(vars[k]));
      });
      return out;
    }
    return fallback || key;
  }

  function applyTheme(theme) {
    const resolved = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", resolved);
    const btn = document.querySelector("[data-theme-toggle]");
    if (btn) {
      btn.setAttribute("aria-pressed", resolved === "light" ? "true" : "false");
      btn.setAttribute(
        "aria-label",
        resolved === "light"
          ? tr("theme.ariaToDark", null, "Switch to dark theme")
          : tr("theme.ariaToLight", null, "Switch to light theme")
      );
      const label = btn.querySelector("[data-theme-label]");
      if (label) {
        label.textContent =
          resolved === "light"
            ? tr("theme.toDark", null, "Dark")
            : tr("theme.toLight", null, "Light");
      }
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = window.localStorage.getItem(THEME_KEY);
    } catch (_) {
      saved = null;
    }
    applyTheme(saved || "dark");

    const btn = document.querySelector("[data-theme-toggle]");
    if (btn) {
      btn.addEventListener("click", function () {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "light" ? "dark" : "light";
        try {
          window.localStorage.setItem(THEME_KEY, next);
        } catch (_) {
          // Ignore storage errors in private browsing.
        }
        applyTheme(next);
      });
    }
  }

  function detectOS() {
    const ua = (navigator.userAgent || "").toLowerCase();
    const platform = (
      (navigator.userAgentData && navigator.userAgentData.platform) ||
      navigator.platform ||
      ""
    ).toLowerCase();

    if (ua.includes("android")) return "android";
    if (platform.includes("win") || ua.includes("windows")) return "windows";
    if (
      platform.includes("mac") ||
      ua.includes("macintosh") ||
      ua.includes("mac os")
    ) {
      return "macos";
    }
    if (platform.includes("linux") || ua.includes("linux") || ua.includes("x11")) {
      return "linux";
    }
    return null;
  }

  function buildReleaseUrl(repo, version, filename) {
    return `https://github.com/${repo}/releases/download/v${version}/${filename}`;
  }

  function applyReleaseData(version, dateStr, assetMap) {
    const cfg = window.ORCSYNC_RELEASE_CONFIG;
    if (!cfg) return;

    lastReleaseState = { version, dateStr, assetMap };

    document.querySelectorAll("[data-release-version]").forEach((el) => {
      el.textContent = `v${version}`;
    });

    if (dateStr) {
      document.querySelectorAll("[data-release-date]").forEach((el) => {
        el.textContent = dateStr;
      });
    }

    const platforms = ["android", "windows", "macos", "linux"];
    const resolvedLinks = {};

    platforms.forEach((key) => {
      const def = cfg.assets[key];
      const expectedName = def.filename(version);
      const expectedSha = `${expectedName}.sha256`;

      const downloadUrl =
        (assetMap && assetMap[expectedName]) ||
        buildReleaseUrl(cfg.repo, version, expectedName);
      const shaUrl =
        (assetMap && assetMap[expectedSha]) ||
        buildReleaseUrl(cfg.repo, version, expectedSha);

      resolvedLinks[key] = {
        downloadUrl,
        shaUrl,
        filename: expectedName,
        label: tr(`orcsync.dl.${key}.heroBtn`, null, def.label),
        arch: tr(`orcsync.dl.${key}.arch`, null, def.arch),
      };

      const card = document.querySelector(`[data-platform-card="${key}"]`);
      if (!card) return;

      const dlBtn = card.querySelector("[data-download-link]");
      if (dlBtn) dlBtn.setAttribute("href", downloadUrl);

      const shaLink = card.querySelector("[data-sha-link]");
      if (shaLink) shaLink.setAttribute("href", shaUrl);

      const fileEl = card.querySelector("[data-asset-filename]");
      if (fileEl) fileEl.textContent = expectedName;
    });

    // Optional Google Play Store button activation from release-config.js
    if (cfg.channels && cfg.channels.googlePlayUrl) {
      const playBtn = document.querySelector("[data-play-store-btn]");
      if (playBtn) {
        playBtn.setAttribute("href", cfg.channels.googlePlayUrl);
        playBtn.hidden = false;
      }
      const playStatus = document.querySelector("[data-play-status-pill]");
      if (playStatus) {
        playStatus.textContent = tr(
          "orcsync.dl.android.badgeLive",
          null,
          "Google Play · Official"
        );
        playStatus.className = "orc-pill orc-pill--green";
      }
    }

    // Optional Windows / macOS signed channel status upgrades
    if (cfg.channels && cfg.channels.windowsSigned) {
      const winBadge = document.querySelector("[data-win-cert-pill]");
      if (winBadge) {
        winBadge.textContent = tr(
          "orcsync.dl.windows.badgeSigned",
          null,
          "Code-Signed"
        );
        winBadge.className = "orc-pill orc-pill--green";
      }
    }
    if (cfg.channels && cfg.channels.macosNotarized) {
      const macBadge = document.querySelector("[data-mac-cert-pill]");
      if (macBadge) {
        macBadge.textContent = tr(
          "orcsync.dl.macos.badgeSigned",
          null,
          "Apple Notarized"
        );
        macBadge.className = "orc-pill orc-pill--green";
      }
    }

    // Highlight detected OS card + wire primary hero CTA
    const detected = detectOS();
    const primaryBtn = document.querySelector("[data-hero-download]");
    const primaryMeta = document.querySelector("[data-hero-download-meta]");

    if (detected && resolvedLinks[detected]) {
      const info = resolvedLinks[detected];
      if (primaryBtn) {
        const usePlay =
          detected === "android" && cfg.channels && cfg.channels.googlePlayUrl;
        primaryBtn.setAttribute(
          "href",
          usePlay ? cfg.channels.googlePlayUrl : info.downloadUrl
        );
        const textSpan = primaryBtn.querySelector("[data-hero-download-text]");
        if (textSpan) {
          textSpan.textContent = usePlay
            ? tr("orcsync.hero.ctaPlay", null, "Get ORCSync on Google Play")
            : `${info.label} (v${version})`;
        }
      }
      if (primaryMeta) {
        primaryMeta.textContent = tr(
          "orcsync.hero.metaDetected",
          { arch: info.arch },
          `Detected ${info.arch} · Need another OS? All 4 platforms below.`
        );
      }

      const detectedCard = document.querySelector(
        `[data-platform-card="${detected}"]`
      );
      if (detectedCard) {
        detectedCard.classList.add("orc-card--detected");
        const pill = detectedCard.querySelector("[data-detected-pill]");
        if (pill) pill.hidden = false;
      }
    }
  }

  function initDownloadHub() {
    const cfg = window.ORCSYNC_RELEASE_CONFIG;
    if (!cfg || !document.querySelector("[data-download-hub]")) return;

    // Paint immediately with verified fallback data so page is instant & offline-safe.
    applyReleaseData(cfg.fallbackVersion, cfg.fallbackReleaseDate, null);

    // Best-effort refresh from GitHub Releases API for newer releases.
    if (typeof window.fetch !== "function") return;
    const apiUrl = `https://api.github.com/repos/${cfg.repo}/releases/latest`;
    window
      .fetch(apiUrl, { headers: { Accept: "application/vnd.github+json" } })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || !data.tag_name) return;
        const ver = String(data.tag_name).replace(/^v/i, "").trim();
        if (!ver) return;
        const assetMap = {};
        if (Array.isArray(data.assets)) {
          data.assets.forEach((asset) => {
            if (asset && asset.name && asset.browser_download_url) {
              assetMap[asset.name] = asset.browser_download_url;
            }
          });
        }
        const published = data.published_at
          ? String(data.published_at).slice(0, 10)
          : cfg.fallbackReleaseDate;
        applyReleaseData(ver, published, assetMap);
      })
      .catch(() => {
        // Silent fallback: static links remain fully functional.
      });
  }

  function initCopyButtons() {
    document.querySelectorAll("[data-copy-text]").forEach((btn) => {
      btn.addEventListener("click", function () {
        const text = btn.getAttribute("data-copy-text");
        if (!text) return;
        const done = () => {
          btn.textContent = tr("ui.copied", null, "Copied");
          window.setTimeout(() => {
            const key = btn.getAttribute("data-i18n");
            btn.textContent = key ? tr(key, null, "Copy Link") : "Copy Link";
          }, 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(done);
        } else {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          try {
            document.execCommand("copy");
          } catch (_) {
            // Ignore
          }
          document.body.removeChild(ta);
          done();
        }
      });
    });
  }

  function initScrollReveal() {
    const targets = document.querySelectorAll("[data-reveal]");
    if (!targets.length) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || typeof window.IntersectionObserver !== "function") {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("js-reveal");

    const observer = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function initMobileNav() {
    const header = document.querySelector("[data-site-header]");
    const toggle = document.querySelector("[data-nav-toggle]");
    const nav = document.querySelector("[data-site-nav]");
    if (!header || !toggle || !nav) return;

    document.documentElement.classList.add("js-nav");

    const setOpen = (open) => {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute(
        "aria-label",
        open
          ? tr("nav.menuClose", null, "Close menu")
          : tr("nav.menuOpen", null, "Open menu")
      );
    };

    updateNavToggleLabel = () => {
      const open = nav.classList.contains("is-open");
      toggle.setAttribute(
        "aria-label",
        open
          ? tr("nav.menuClose", null, "Close menu")
          : tr("nav.menuOpen", null, "Open menu")
      );
    };

    setOpen(false);

    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("click", function (event) {
      if (nav.classList.contains("is-open") && !header.contains(event.target)) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    if (window.matchMedia) {
      const desktopMq = window.matchMedia("(min-width: 861px)");
      const onMediaChange = (e) => {
        if (e.matches) setOpen(false);
      };
      if (typeof desktopMq.addEventListener === "function") {
        desktopMq.addEventListener("change", onMediaChange);
      } else if (typeof desktopMq.addListener === "function") {
        desktopMq.addListener(onMediaChange);
      }
    }
  }

  function initFooterYear() {
    const year = String(new Date().getFullYear());
    document.querySelectorAll("[data-footer-year]").forEach((el) => {
      el.textContent = year;
    });
  }

  window.addEventListener("orc:langchange", function () {
    applyTheme(document.documentElement.getAttribute("data-theme") || "dark");
    if (updateNavToggleLabel) updateNavToggleLabel();
    if (lastReleaseState) {
      applyReleaseData(
        lastReleaseState.version,
        lastReleaseState.dateStr,
        lastReleaseState.assetMap
      );
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initTheme();
    initFooterYear();
    initDownloadHub();
    initCopyButtons();
    initScrollReveal();
  });
})();
