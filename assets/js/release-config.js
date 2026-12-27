/**
 * ORCSync release & distribution channel configuration.
 *
 * Update this single file when official store listings or OS code-signing
 * certificates go live. The page also queries GitHub Releases at runtime so
 * direct download versions stay fresh automatically, falling back to the
 * pinned values below when offline or rate-limited.
 */
window.ORCSYNC_RELEASE_CONFIG = {
  repo: "orcsoftware-org/orcsync",
  fallbackVersion: "0.6.1",
  fallbackReleaseDate: "2026-12-27",
  canonicalDownloadUrl: "https://orcsoftware.org/orcsync",

  /**
   * Official distribution & certification channels.
   * Set `googlePlayUrl` once the Play Store listing is live (e.g.
   * "https://play.google.com/store/apps/details?id=org.orcsoftware.orcsync").
   * Set `windowsSigned` / `macosNotarized` to true once Authenticode /
   * Apple Developer ID notarization is enabled in CI.
   */
  channels: {
    googlePlayUrl: null,
    windowsSigned: false,
    macosNotarized: false,
  },

  /**
   * Asset naming templates matching .github/workflows/release-packages.yml.
   */
  assets: {
    android: {
      filename: (v) => `ORCSync-${v}.apk`,
      label: "Download Android APK",
      arch: "Android 8+ · arm64-v8a",
    },
    windows: {
      filename: (v) => `ORCSync-${v}-windows-x86_64.zip`,
      label: "Download for Windows",
      arch: "Windows 10 / 11 · x86_64 Portable",
    },
    macos: {
      filename: (v) => `ORCSync-${v}-macos-universal.zip`,
      label: "Download for macOS",
      arch: "macOS · Apple Silicon & Intel Universal",
    },
    linux: {
      filename: (v) => `ORCSync-${v}.zip`,
      label: "Download for Linux",
      arch: "Linux Desktop · x86_64 Portable",
    },
  },
};
