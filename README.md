# orcsoftware.org Static Website

Zero-dependency static site powering **`https://orcsoftware.org`** (ORCSoftware philosophy) and **`https://orcsoftware.org/orcsync/`** (ORCSync cross-platform distribution hub & Play Store–ready privacy policy).

## Structure

```text
site/
├── CNAME                           # Custom domain for GitHub Pages (orcsoftware.org)
├── index.html                      # https://orcsoftware.org/ — ORC philosophy & naming rationale
├── 404.html                        # Tactile v3 fallback page
├── orcsync/
│   ├── index.html                  # https://orcsoftware.org/orcsync/ — ORCSync overview + 4-OS download hub
│   └── privacy/
│       └── index.html              # https://orcsoftware.org/orcsync/privacy/ — Play Store–ready Privacy Policy
└── assets/
    ├── css/tactile.css             # Tactile v3 Dark (default) & Light design system (zero external fonts)
    ├── js/i18n.js                  # EN / RU / NL translations, ?lang= support & persistence
    ├── js/release-config.js        # Single file to update fallback version & Play Store / signed channel status
    ├── js/site.js                  # Theme toggle, OS detection, live GitHub Releases lookup, copy & scroll reveal
    └── img/
        ├── orcsoftware-logo.svg    # Official ORCSoftware chiseled shield emblem
        ├── orcsync-icon.svg        # ORCSync Brutalist War-Shield icon
        └── qr-orcsync.svg          # Scannable QR code for https://orcsoftware.org/orcsync
```

## Local Preview

```bash
python3 -m http.server 8080 --directory site
```

Open:
- `http://localhost:8080/` — ORCSoftware philosophy page
- `http://localhost:8080/orcsync/` — ORCSync product & download hub
- `http://localhost:8080/orcsync/privacy/` — ORCSync privacy policy

## Updating Official Distribution Channels

Edit [`assets/js/release-config.js`](./assets/js/release-config.js):

- **New version**: Live pages automatically query `https://api.github.com/repos/orcsoftware-org/orcsync/releases/latest`; update `fallbackVersion` and `fallbackReleaseDate` on releases so offline/rate-limited visitors also get the latest tag.
- **Google Play Store goes live**: Set `channels.googlePlayUrl` to the Play Store URL (e.g. `"https://play.google.com/store/apps/details?id=org.orcsoftware.orcsync"`). The **Get on Google Play** button and official badge activate automatically while direct APK + SHA-256 downloads stay available.
- **Windows Authenticode / macOS Notarization go live**: Set `channels.windowsSigned: true` and/or `channels.macosNotarized: true` (and remove the unsigned helper notes in `orcsync/index.html`).

## Deploying to `orcsoftware.org`

### Option A: GitHub Pages (dedicated `orcsoftware-org/orcsoftware.org` repo or Pages workflow)

1. Push the contents of `site/` as the root of a GitHub Pages site (either a dedicated `orcsoftware-org/orcsoftware.org` repo or a GitHub Actions `actions/deploy-pages` job publishing `./site`).
2. Configure DNS records at your registrar for `orcsoftware.org`:
   - `A` records for `@` pointing to GitHub Pages IPs:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - `CNAME` record for `www` pointing to `orcsoftware-org.github.io`
3. In GitHub repo Settings → Pages, confirm custom domain `orcsoftware.org` (read from `CNAME`) and enable **Enforce HTTPS**.

### Option B: Cloudflare Pages / Netlify / Any Static Host

- Build command: *(none)*
- Publish directory: `site`
- Attach custom domain `orcsoftware.org` (and redirect `www.orcsoftware.org` → `orcsoftware.org`).
