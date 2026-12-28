/* ============================================================================
   ORCSoftware & ORCSync — Internationalization (EN / RU / NL)
   Zero dependencies. English stays inline in HTML for instant first paint & SEO.
   Supports ?lang=en|ru|nl, localStorage persistence, and browser locale default.
   ============================================================================ */

(function () {
  "use strict";

  const STORAGE_KEY = "orcsoftware-lang";
  const SUPPORTED = ["en", "ru", "nl"];

  const TRANSLATIONS = {
    en: {
      // Meta
      "meta.home.title": "ORCSoftware — Ownership, Responsibility, Control",
      "meta.home.desc": "ORCSoftware builds durable, user-owned software governed by three principles: Ownership, Responsibility, and Control. Makers of ORCSync.",
      "meta.orcsync.title": "ORCSync — Direct Peer-to-Peer File Sharing & Sync | ORCSoftware",
      "meta.orcsync.desc": "Download ORCSync for Android, Windows, macOS, and Linux. Build your own private, zero-cloud peer-to-peer file sharing and sync network.",
      "meta.privacy.title": "Privacy Policy — ORCSync | ORCSoftware",
      "meta.privacy.desc": "ORCSync Privacy Policy: zero cloud servers, zero accounts, zero analytics, and direct peer-to-peer file transfers strictly between devices you trust.",
      "meta.404.title": "Page Not Found — ORCSoftware",

      // Shared Nav & Controls
      "common.skip": "Skip to main content",
      "nav.home": "Home",
      "nav.orcsync": "ORCSync",
      "nav.downloads": "Downloads",
      "nav.github": "GitHub",
      "nav.menuOpen": "Open menu",
      "nav.menuClose": "Close menu",
      "theme.toLight": "Light",
      "theme.toDark": "Dark",
      "theme.ariaToLight": "Switch to light theme",
      "theme.ariaToDark": "Switch to dark theme",
      "ui.copied": "Copied",
      "ui.copyLink": "Copy Link",

      // Shared Footer
      "footer.tagline": "Ownership, Responsibility, and Control",
      "footer.col.org": "ORCSoftware",
      "footer.col.orcsync": "ORCSync",
      "footer.col.code": "Code & Releases",
      "footer.link.home": "Home",
      "footer.link.whyOrc": "Why ORC",
      "footer.link.orc": "Principles",
      "footer.link.overview": "Overview",
      "footer.link.downloads": "Downloads",
      "footer.link.privacy": "Privacy Policy",
      "footer.link.releases": "Releases",
      "footer.link.github": "GitHub",
      "footer.bottom.home": "Zero trackers · Zero cookies",
      "footer.bottom.orcsync": "Zero cloud · Zero trackers",

      // Home (orcsoftware.org)
      "home.hero.title": "Ownership.<br />Responsibility.<br /><span class=\"hero__accent\">Control.</span>",
      "home.hero.lead": "Tools that belong to you — and work on your terms.",
      "home.hero.ctaPrimary": "ORCSync",
      "home.hero.ctaSecondary": "Why is this needed?",
      "home.pill.o": "Ownership",
      "home.pill.r": "Responsibility",
      "home.pill.c": "Control",

      "home.shift.eyebrow": "Why is this needed?",
      "home.shift.title": "The world of software is changing fast",
      "home.shift.body": "Functionality, security, and design are secondary to ethical principles. Grounded in ethics, we create more than a tool — we change mindsets.",

      "home.why.eyebrow": "What is “ORC”?",
      "home.why.title": "ORC stands for Ownership, Responsibility, Control",
      "home.why.body": "These three principles form a cohesive philosophy and guide every decision during software development.",

      "home.o.label": "Ownership",
      "home.o.title": "The right to own your software — with a guarantee it keeps working the way it used to.",
      "home.o.body": "No mandatory registration, accounts, cloud activation, or hidden restrictions.",

      "home.r.label": "Responsibility",
      "home.r.title": "Every user is responsible for the decisions they take.",
      "home.r.body": "The software neither restricts you nor protects you from yourself. Consequences are clear in advance — the choice is up to the user.",

      "home.c.label": "Control",
      "home.c.title": "The ability to configure it to your needs — and find what works best.",
      "home.c.body": "The software's behavior is configured and verified by the user independently as they use it.",

      "home.interlock.eyebrow": "Why All Three",
      "home.interlock.title": "Remove one, and the other two collapse.",
      "home.interlock.o.kicker": "Without Ownership",
      "home.interlock.o.title": "Control is only borrowed.",
      "home.interlock.o.body": "Until a vendor changes terms, shuts down, or locks your account.",
      "home.interlock.r.kicker": "Without Responsibility",
      "home.interlock.r.title": "Ownership turns passive.",
      "home.interlock.r.body": "Someone else ends up deciding what you may do.",
      "home.interlock.c.kicker": "Without Control",
      "home.interlock.c.title": "Both stay hollow.",
      "home.interlock.c.body": "You carry the risk without the means to act.",

      "home.product.eyebrow": "First software built on ORC principles",
      "home.product.title": "Meet ORCSync.",
      "home.product.body": "Direct peer-to-peer file sharing — Android/Windows/macOS/Linux",
      "home.product.ctaPrimary": "ORCSync",
      "home.product.ctaSecondary": "Downloads",

      // ORCSync (/orcsync/)
      "orcsync.hero.title": "Your own peer-to-peer file sharing platform. <span class=\"hero__accent\">Zero cloud.</span>",
      "orcsync.hero.lead": "Directly between your phones and computers — over your local network or phone-to-phone without a router.",
      "orcsync.hero.ctaDefault": "Download ORCSync",
      "orcsync.hero.ctaAll": "All 4 Platforms",
      "orcsync.hero.metaDefault": "Android, Windows, macOS, and Linux.",
      "orcsync.hero.metaDetected": "Detected {arch} · Need another OS? All 4 platforms below.",
      "orcsync.hero.ctaPlay": "Get ORCSync on Google Play",

      "orcsync.stage.bar": "Direct · Encrypted · No cloud",
      "orcsync.stage.inPill": "← From Pixel 9",
      "orcsync.stage.preset": "Year / Month",
      "orcsync.stage.inTitle": "Camera Photos",
      "orcsync.stage.inMeta": "19 files · 612 MB",
      "orcsync.stage.saved": "Saved",
      "orcsync.stage.bridge": "Device ↔ Device",
      "orcsync.stage.outPill": "To Workstation →",
      "orcsync.stage.sendOnce": "Send Once",
      "orcsync.stage.outTitle": "Field Notes",
      "orcsync.stage.outMeta": "4 files · 34.8 MB",
      "orcsync.stage.outNote": "Receiver folders stay private",
      "orcsync.stage.complete": "Complete",

      "orcsync.idea.eyebrow": "Why It Works Differently",
      "orcsync.idea.title": "ORCSync separates sending from receiving.",
      "orcsync.idea.body": "Most sync tools mirror folders blindly — delete on one device and it vanishes everywhere. In ORCSync, each device owns its side.",

      "orcsync.orc.eyebrow": "Built on ORC",
      "orcsync.orc.title": "Three principles, felt in everyday use.",
      "orcsync.orc.o.kicker": "Ownership",
      "orcsync.orc.o.title": "Saved files stay yours.",
      "orcsync.orc.o.body": "Deleting on the sender never erases what the receiver saved. Ordinary files on your storage, zero cloud.",
      "orcsync.orc.r.kicker": "Responsibility",
      "orcsync.orc.r.title": "Explicit trust, explicit rules.",
      "orcsync.orc.r.body": "Nothing pairs silently and nothing syncs without approval. You decide how same-name files are handled.",
      "orcsync.orc.c.kicker": "Control",
      "orcsync.orc.c.title": "Organize privately on your terms.",
      "orcsync.orc.c.body": "Sync a folder continuously or send files once. Receivers choose where files land and how they sort — privately.",

      "orcsync.steps.eyebrow": "How It Works",
      "orcsync.steps.title": "Three steps. No account.",
      "orcsync.steps.1.title": "Install on your devices",
      "orcsync.steps.1.body": "Any mix of Android, Windows, macOS, and Linux.",
      "orcsync.steps.2.title": "Pair directly",
      "orcsync.steps.2.body": "Scan a QR code or confirm a 6-digit code between devices on your network.",
      "orcsync.steps.3.title": "Share & organize",
      "orcsync.steps.3.body": "Send continuously or drop files once — the receiver decides where they save and sort.",

      "orcsync.dl.eyebrow": "Downloads",
      "orcsync.dl.title": "Peer-to-peer takes at least two devices.",
      "orcsync.dl.lead": "Install the matching client on each OS below · Latest",
      "orcsync.dl.thisDevice": "This Device",

      "orcsync.dl.android.arch": "Android 8+ · arm64",
      "orcsync.dl.android.badgeSoon": "Play Store · Soon",
      "orcsync.dl.android.badgeLive": "Google Play · Official",
      "orcsync.dl.android.desc": "Saves directly into your chosen folders, with offline Direct Link.",
      "orcsync.dl.android.playBtn": "Google Play",
      "orcsync.dl.android.btn": "Download APK",
      "orcsync.dl.android.heroBtn": "Download Android APK",

      "orcsync.dl.windows.arch": "Windows 10 / 11 · 64-bit",
      "orcsync.dl.windows.badge": "Portable ZIP",
      "orcsync.dl.windows.badgeSigned": "Code-Signed",
      "orcsync.dl.windows.desc": "Self-contained portable bundle with system tray background sync.",
      "orcsync.dl.windows.btn": "Download ZIP",
      "orcsync.dl.windows.heroBtn": "Download for Windows",

      "orcsync.dl.macos.arch": "Apple Silicon & Intel",
      "orcsync.dl.macos.badge": "Universal .app",
      "orcsync.dl.macos.badgeSigned": "Apple Notarized",
      "orcsync.dl.macos.desc": "Universal native app bundle with background sync for Mac.",
      "orcsync.dl.macos.btn": "Download ZIP",
      "orcsync.dl.macos.heroBtn": "Download for macOS",

      "orcsync.dl.linux.arch": "Desktop Linux · x86_64",
      "orcsync.dl.linux.badge": "Portable ZIP",
      "orcsync.dl.linux.desc": "Extract and run with no installer — includes desktop app and daemon.",
      "orcsync.dl.linux.btn": "Download ZIP",
      "orcsync.dl.linux.heroBtn": "Download for Linux",

      "orcsync.qr.title": "Get ORCSync on your other device",
      "orcsync.qr.body": "Scan with your phone or open this link on your other computer.",

      "orcsync.tech.summary": "How does it work? Design & architecture",
      "orcsync.tech.1.label": "Transport Security",
      "orcsync.tech.1.val": "Pinned Mutual TLS (mTLS)",
      "orcsync.tech.1.sub": "Self-signed X.509 certificates pinned by BLAKE3 fingerprint over TCP 49210.",
      "orcsync.tech.2.label": "Discovery & Offline Link",
      "orcsync.tech.2.val": "LAN UDP + Wi-Fi Direct",
      "orcsync.tech.2.sub": "Multi-interface local discovery (UDP 42024) plus Android Direct Link with 1-tap reconnect.",
      "orcsync.tech.3.label": "Integrity & Recovery",
      "orcsync.tech.3.val": "256 KiB Streaming + BLAKE3",
      "orcsync.tech.3.sub": "Resumable transfers staged, hash-verified, atomically published, and committed to local SQLite WAL.",
      "orcsync.tech.4.label": "Background Sync",
      "orcsync.tech.4.val": "Native Watchers & Daemon",
      "orcsync.tech.4.sub": "Desktop filesystem watchers + headless daemon; Android ContentObserver hints & SAF shared storage.",
      "orcsync.tech.5.label": "Loop Prevention",
      "orcsync.tech.5.val": "Two-Layer Cycle Safety",
      "orcsync.tech.5.sub": "Setup-time folder overlap checks plus runtime provenance tracking prevent sync loops.",
      "orcsync.tech.6.label": "Backups",
      "orcsync.tech.6.val": "Encrypted Export & Restore",
      "orcsync.tech.6.sub": "Optional passphrase-protected AES-256-GCM backup of identity, peers, rules, presets, and file types.",

      // Privacy (/orcsync/privacy/)
      "privacy.eyebrow": "ORCSync Privacy Policy",
      "privacy.title": "Your files never touch our servers — because we don't have any.",
      "privacy.date": "Effective date: December 26, 2026 · Android, Windows, macOS, and Linux",
      "privacy.s1.h": "1. Summary",
      "privacy.s1.p": "<strong>ORCSync</strong> is a local-first, peer-to-peer file sharing and synchronization application from <strong>ORCSoftware</strong>. It operates directly between devices you explicitly pair over your local network or Android Wi-Fi Direct.",
      "privacy.s1.li1": "We do <strong>not</strong> operate cloud storage, sync relays, or user account servers.",
      "privacy.s1.li2": "We do <strong>not</strong> collect, transmit, sell, or share personal data, file contents, file names, contacts, or location history.",
      "privacy.s1.li3": "We do <strong>not</strong> include advertising SDKs, third-party analytics, or crash telemetry trackers.",
      "privacy.s2.h": "2. Data Stored Locally on Your Device",
      "privacy.s2.p1": "ORCSync stores operational state only on your own device:",
      "privacy.s2.li1": "A self-signed device identity (certificate and private key) used to encrypt and verify peer connections.",
      "privacy.s2.li2": "Display names, certificate fingerprints, and local network addresses of devices you pair with.",
      "privacy.s2.li3": "Sync rules, organization presets, file-type filters, and transfer history in a local database.",
      "privacy.s2.li4": "Local diagnostic logs (never uploaded; exported only if you manually choose to copy or save them).",
      "privacy.s2.p2": "If you export a backup, it is written only where you choose and can be encrypted with your own passphrase.",
      "privacy.s3.h": "3. Direct Peer-to-Peer Network Traffic",
      "privacy.s3.p": "File data and sync control traffic travel directly between your paired devices over encrypted peer-to-peer connections. On your local network, ORCSync may send local discovery beacons so your devices on the same network can find each other.",
      "privacy.s4.h": "4. Platform Permissions",
      "privacy.s4.li1": "<strong>Storage / Folders</strong>: ORCSync accesses only the specific folders or files you explicitly pick. On Android, it uses the system Storage Access Framework and does not request broad “All files access”.",
      "privacy.s4.li2": "<strong>Camera (Android)</strong>: Used solely on-device to scan pairing QR codes. No camera images are stored or transmitted.",
      "privacy.s4.li3": "<strong>Local Network / Wi-Fi / Nearby Devices</strong>: Used strictly to discover nearby ORCSync peers on your network and establish Android Wi-Fi Direct connections. ORCSync never collects or stores geographic location data.",
      "privacy.s4.li4": "<strong>Foreground Service &amp; Notifications (Android)</strong>: Keeps active file transfers reliable in the background and shows progress.",
      "privacy.s5.h": "5. Website Privacy (orcsoftware.org)",
      "privacy.s5.p": "This static website sets no tracking cookies and runs no analytics scripts. Visiting <code class=\"mono\">orcsoftware.org/orcsync</code> may fetch the latest release version from the public GitHub Releases API; downloading a file connects directly to GitHub Releases (or Google Play when installed through the Play Store).",
      "privacy.s6.h": "6. Changes & Contact",
      "privacy.s6.p": "Updates to this policy are published at <code class=\"mono\">https://orcsoftware.org/orcsync/privacy/</code>. Questions can be raised at <a href=\"https://github.com/orcsoftware-org/orcsync\" rel=\"noopener\">github.com/orcsoftware-org/orcsync</a>.",
      "privacy.backOrcsync": "← Back to ORCSync",
      "privacy.backHome": "ORCSoftware Home",

      // 404
      "notfound.eyebrow": "Error 404",
      "notfound.title": "This page does not exist.",
      "notfound.body": "Head to ORCSoftware home or jump straight to the ORCSync downloads page.",
      "notfound.ctaDownloads": "ORCSync Downloads",
      "notfound.ctaHome": "ORCSoftware Home",
    },

    ru: {
      // Meta
      "meta.home.title": "ORCSoftware — Владение, Ответственность, Контроль",
      "meta.home.desc": "ORCSoftware создаёт долговечный софт, который принадлежит пользователю, на основе трёх принципов: Владение, Ответственность и Контроль. Создатели ORCSync.",
      "meta.orcsync.title": "ORCSync — Прямой P2P-обмен и синхронизация файлов | ORCSoftware",
      "meta.orcsync.desc": "Скачайте ORCSync для Android, Windows, macOS и Linux. Постройте собственную приватную P2P-систему обмена и синхронизации файлов без облака.",
      "meta.privacy.title": "Политика конфиденциальности — ORCSync | ORCSoftware",
      "meta.privacy.desc": "Политика конфиденциальности ORCSync: никаких облачных серверов, аккаунтов и аналитики — только прямая передача между вашими доверенными устройствами.",
      "meta.404.title": "Страница не найдена — ORCSoftware",

      // Shared Nav & Controls
      "common.skip": "Перейти к содержимому",
      "nav.home": "Главная",
      "nav.orcsync": "ORCSync",
      "nav.downloads": "Скачать",
      "nav.github": "GitHub",
      "nav.menuOpen": "Открыть меню",
      "nav.menuClose": "Закрыть меню",
      "theme.toLight": "Светлая",
      "theme.toDark": "Тёмная",
      "theme.ariaToLight": "Переключить на светлую тему",
      "theme.ariaToDark": "Переключить на тёмную тему",
      "ui.copied": "Скопировано",
      "ui.copyLink": "Скопировать ссылку",

      // Shared Footer
      "footer.tagline": "Владение, Ответственность и Контроль",
      "footer.col.org": "ORCSoftware",
      "footer.col.orcsync": "ORCSync",
      "footer.col.code": "Код и релизы",
      "footer.link.home": "Главная",
      "footer.link.whyOrc": "Почему ORC",
      "footer.link.orc": "Принципы",
      "footer.link.overview": "Обзор",
      "footer.link.downloads": "Скачать",
      "footer.link.privacy": "Конфиденциальность",
      "footer.link.releases": "Релизы",
      "footer.link.github": "GitHub",
      "footer.bottom.home": "Без трекеров · Без cookie",
      "footer.bottom.orcsync": "Без облака · Без трекеров",

      // Home (orcsoftware.org)
      "home.hero.title": "Владение.<br />Ответственность.<br /><span class=\"hero__accent\">Контроль.</span>",
      "home.hero.lead": "Инструменты, которые принадлежат вам — и работают на ваших условиях.",
      "home.hero.ctaPrimary": "ORCSync",
      "home.hero.ctaSecondary": "Зачем это нужно?",
      "home.pill.o": "Владение",
      "home.pill.r": "Ответственность",
      "home.pill.c": "Контроль",

      "home.shift.eyebrow": "Зачем это нужно?",
      "home.shift.title": "Мир программного обеспечения быстро меняется",
      "home.shift.body": "Функциональность, безопасность, дизайн — вторичны по отношению к этическим принципам. Основываясь на этике, мы создаём больше, чем инструмент — мы меняем сознание.",

      "home.why.eyebrow": "Что такое «ORC»?",
      "home.why.title": "ORC — это Ownership, Responsibility, Control (Владение, Ответственность, Контроль)",
      "home.why.body": "Эти три принципа складываются в цельную философию и определяют каждое решение во время разработки программного продукта.",

      "home.o.label": "Владение",
      "home.o.title": "Право владеть своим софтом — с гарантией, что он продолжит работать так же, как раньше.",
      "home.o.body": "Без обязательных регистраций, аккаунтов, облачной активации или скрытых ограничений.",

      "home.r.label": "Ответственность",
      "home.r.title": "Каждый пользователь сам отвечает за принятые решения.",
      "home.r.body": "Программа не ограничивает вас и не защищает от самих себя. Последствия ясны заранее — выбор за пользователем.",

      "home.c.label": "Контроль",
      "home.c.title": "Возможность настроить под себя — и найти то, что подходит лучше всего.",
      "home.c.body": "Поведение программы настраивается и проверяется пользователем самостоятельно, в процессе использования.",

      "home.interlock.eyebrow": "Почему важны все три",
      "home.interlock.title": "Уберите один — и два других рухнут.",
      "home.interlock.o.kicker": "Без владения",
      "home.interlock.o.title": "Контроль лишь временный.",
      "home.interlock.o.body": "Пока поставщик не сменит условия, не закроется или не заблокирует аккаунт.",
      "home.interlock.r.kicker": "Без ответственности",
      "home.interlock.r.title": "Владение становится пассивным.",
      "home.interlock.r.body": "За вас начинает решать кто-то другой.",
      "home.interlock.c.kicker": "Без контроля",
      "home.interlock.c.title": "Оба теряют смысл.",
      "home.interlock.c.body": "Вы несёте риски без возможности действовать.",

      "home.product.eyebrow": "Первый софт, построенный по ORC-принципам",
      "home.product.title": "Знакомьтесь — ORCSync.",
      "home.product.body": "Прямой P2P-файлообмен — Android/Windows/macOS/Linux",
      "home.product.ctaPrimary": "ORCSync",
      "home.product.ctaSecondary": "Скачать",

      // ORCSync (/orcsync/)
      "orcsync.hero.title": "Ваша собственная P2P-платформа обмена файлами. <span class=\"hero__accent\">Без облака.</span>",
      "orcsync.hero.lead": "Напрямую между вашими телефонами и компьютерами — по локальной сети или с телефона на телефон без роутера.",
      "orcsync.hero.ctaDefault": "Скачать ORCSync",
      "orcsync.hero.ctaAll": "Все 4 платформы",
      "orcsync.hero.metaDefault": "Android, Windows, macOS и Linux.",
      "orcsync.hero.metaDetected": "Определена система: {arch} · Нужна другая ОС? Все 4 платформы ниже.",
      "orcsync.hero.ctaPlay": "Скачать ORCSync в Google Play",

      "orcsync.stage.bar": "Напрямую · Шифрование · Без облака",
      "orcsync.stage.inPill": "← От Pixel 9",
      "orcsync.stage.preset": "Год / Месяц",
      "orcsync.stage.inTitle": "Фото с камеры",
      "orcsync.stage.inMeta": "19 файлов · 612 МБ",
      "orcsync.stage.saved": "Сохранено",
      "orcsync.stage.bridge": "Устройство ↔ Устройство",
      "orcsync.stage.outPill": "На рабочий ПК →",
      "orcsync.stage.sendOnce": "Разовая отправка",
      "orcsync.stage.outTitle": "Заметки",
      "orcsync.stage.outMeta": "4 файла · 34,8 МБ",
      "orcsync.stage.outNote": "Папки получателя остаются приватными",
      "orcsync.stage.complete": "Готово",

      "orcsync.idea.eyebrow": "Почему это работает иначе",
      "orcsync.idea.title": "ORCSync разделяет отправку и получение.",
      "orcsync.idea.body": "Большинство программ слепо зеркалят папки — удалили файл на одном устройстве, и он исчез везде. В ORCSync каждая сторона отвечает за себя.",

      "orcsync.orc.eyebrow": "Построено на ORC",
      "orcsync.orc.title": "Три принципа в повседневной работе.",
      "orcsync.orc.o.kicker": "Владение",
      "orcsync.orc.o.title": "Сохранённые файлы остаются у вас.",
      "orcsync.orc.o.body": "Удаление у отправителя никогда не стирает уже сохранённую копию. Обычные файлы на вашем диске — без облака.",
      "orcsync.orc.r.kicker": "Ответственность",
      "orcsync.orc.r.title": "Явное доверие и чёткие правила.",
      "orcsync.orc.r.body": "Никакого скрытого сопряжения и синхронизации без вашего согласия. Вы сами задаёте правила при совпадении имён.",
      "orcsync.orc.c.kicker": "Контроль",
      "orcsync.orc.c.title": "Приватная сортировка на ваших условиях.",
      "orcsync.orc.c.body": "Синхронизируйте папку постоянно или отправьте файлы разово. Получатель сам выбирает папку и сортировку — приватно.",

      "orcsync.steps.eyebrow": "Как это работает",
      "orcsync.steps.title": "Три шага. Без аккаунта.",
      "orcsync.steps.1.title": "Установите на свои устройства",
      "orcsync.steps.1.body": "Любое сочетание Android, Windows, macOS и Linux.",
      "orcsync.steps.2.title": "Свяжите напрямую",
      "orcsync.steps.2.body": "Отсканируйте QR-код или сверьте 6-значный код в локальной сети.",
      "orcsync.steps.3.title": "Отправляйте и сортируйте",
      "orcsync.steps.3.body": "Синхронизируйте постоянно или передайте разово — получатель сам решает, куда всё попадёт.",

      "orcsync.dl.eyebrow": "Скачать",
      "orcsync.dl.title": "Для P2P нужно минимум два устройства.",
      "orcsync.dl.lead": "Установите подходящий клиент на каждую ОС · Актуальная версия",
      "orcsync.dl.thisDevice": "Это устройство",

      "orcsync.dl.android.arch": "Android 8+ · arm64",
      "orcsync.dl.android.badgeSoon": "Google Play · Скоро",
      "orcsync.dl.android.badgeLive": "Google Play · Официально",
      "orcsync.dl.android.desc": "Сохраняет прямо в выбранные вами папки и работает без роутера через Direct Link.",
      "orcsync.dl.android.playBtn": "Google Play",
      "orcsync.dl.android.btn": "Скачать APK",
      "orcsync.dl.android.heroBtn": "Скачать APK для Android",

      "orcsync.dl.windows.arch": "Windows 10 / 11 · 64-bit",
      "orcsync.dl.windows.badge": "Портативный ZIP",
      "orcsync.dl.windows.badgeSigned": "С подписью кода",
      "orcsync.dl.windows.desc": "Самодостаточная портативная сборка с фоновой синхронизацией в трее.",
      "orcsync.dl.windows.btn": "Скачать ZIP",
      "orcsync.dl.windows.heroBtn": "Скачать для Windows",

      "orcsync.dl.macos.arch": "Apple Silicon и Intel",
      "orcsync.dl.macos.badge": "Универсальный .app",
      "orcsync.dl.macos.badgeSigned": "Проверено Apple",
      "orcsync.dl.macos.desc": "Универсальное нативное приложение с фоновой синхронизацией для Mac.",
      "orcsync.dl.macos.btn": "Скачать ZIP",
      "orcsync.dl.macos.heroBtn": "Скачать для macOS",

      "orcsync.dl.linux.arch": "Linux для ПК · x86_64",
      "orcsync.dl.linux.badge": "Портативный ZIP",
      "orcsync.dl.linux.desc": "Распакуйте и запускайте без установщика — включает интерфейс и фоновый демон.",
      "orcsync.dl.linux.btn": "Скачать ZIP",
      "orcsync.dl.linux.heroBtn": "Скачать для Linux",

      "orcsync.qr.title": "Установите ORCSync на второе устройство",
      "orcsync.qr.body": "Наведите камеру телефона или откройте эту ссылку на другом компьютере.",

      "orcsync.tech.summary": "Технические детали и архитектура",
      "orcsync.tech.1.label": "Защита передачи",
      "orcsync.tech.1.val": "Mutual TLS (mTLS) с привязкой сертификатов",
      "orcsync.tech.1.sub": "Самоподписанные сертификаты X.509 с проверкой отпечатка BLAKE3 по TCP 49210.",
      "orcsync.tech.2.label": "Поиск и прямая связь",
      "orcsync.tech.2.val": "LAN UDP + Wi-Fi Direct",
      "orcsync.tech.2.sub": "Локальное обнаружение по всем интерфейсам (UDP 42024) и Android Direct Link с переподключением в одно касание.",
      "orcsync.tech.3.label": "Целостность и докачка",
      "orcsync.tech.3.val": "Поток 256 KiB + BLAKE3",
      "orcsync.tech.3.sub": "Возобновляемая передача с проверкой хеша, атомарной публикацией и фиксацией в локальной SQLite WAL.",
      "orcsync.tech.4.label": "Фоновая синхронизация",
      "orcsync.tech.4.val": "Системное отслеживание и демон",
      "orcsync.tech.4.sub": "Отслеживание файловой системы на ПК + фоновый демон; подсказки ContentObserver и общее хранилище SAF на Android.",
      "orcsync.tech.5.label": "Защита от циклов",
      "orcsync.tech.5.val": "Двухуровневая защита",
      "orcsync.tech.5.sub": "Проверка пересечений папок при настройке и отслеживание происхождения в реальном времени исключают зацикливание.",
      "orcsync.tech.6.label": "Резервные копии",
      "orcsync.tech.6.val": "Шифрованный экспорт и восстановление",
      "orcsync.tech.6.sub": "Необязательная резервная копия с паролем (AES-256-GCM) для ключей устройства, доверенных узлов, правил и пресетов.",

      // Privacy (/orcsync/privacy/)
      "privacy.eyebrow": "Политика конфиденциальности ORCSync",
      "privacy.title": "Ваши файлы никогда не попадают на наши серверы — потому что их у нас нет.",
      "privacy.date": "Дата вступления в силу: 26 декабря 2026 г. · Android, Windows, macOS и Linux",
      "privacy.s1.h": "1. Коротко",
      "privacy.s1.p": "<strong>ORCSync</strong> — локальное P2P-приложение для обмена и синхронизации файлов от <strong>ORCSoftware</strong>. Оно работает напрямую между устройствами, которые вы сами связали в локальной сети или через Android Wi-Fi Direct.",
      "privacy.s1.li1": "Мы <strong>не</strong> используем облачные хранилища, серверы-ретрансляторы или серверы учётных записей.",
      "privacy.s1.li2": "Мы <strong>не</strong> собираем, не передаём, не продаём и не раскрываем персональные данные, содержимое или имена файлов, контакты и историю местоположений.",
      "privacy.s1.li3": "Мы <strong>не</strong> встраиваем рекламные SDK, стороннюю аналитику или трекеры телеметрии.",
      "privacy.s2.h": "2. Данные, хранящиеся локально на вашем устройстве",
      "privacy.s2.p1": "ORCSync хранит служебное состояние только на вашем устройстве:",
      "privacy.s2.li1": "Самоподписанный идентификатор устройства (сертификат и закрытый ключ) для шифрования и проверки соединений.",
      "privacy.s2.li2": "Отображаемые имена, отпечатки сертификатов и локальные сетевые адреса сопряжённых устройств.",
      "privacy.s2.li3": "Правила синхронизации, пресеты сортировки, фильтры типов файлов и историю передач в локальной базе данных.",
      "privacy.s2.li4": "Локальные диагностические журналы (никогда не отправляются автоматически; экспортируются только по вашему прямому действию).",
      "privacy.s2.p2": "Если вы экспортируете резервную копию, она сохраняется только туда, куда вы укажете, и может быть зашифрована вашим паролем.",
      "privacy.s3.h": "3. Прямой P2P-трафик",
      "privacy.s3.p": "Файлы и управляющие сообщения передаются напрямую между вашими сопряжёнными устройствами по зашифрованным P2P-соединениям. В локальной сети ORCSync может отправлять локальные широковещательные запросы для поиска ваших устройств в той же сети.",
      "privacy.s4.h": "4. Разрешения платформ",
      "privacy.s4.li1": "<strong>Хранилище и папки</strong>: ORCSync обращается только к тем папкам и файлам, которые вы явно выбрали. На Android используется системный Storage Access Framework без запроса широкого доступа «ко всем файлам».",
      "privacy.s4.li2": "<strong>Камера (Android)</strong>: используется исключительно на устройстве для сканирования QR-кодов сопряжения. Снимки с камеры не сохраняются и не передаются.",
      "privacy.s4.li3": "<strong>Локальная сеть / Wi-Fi / Устройства поблизости</strong>: нужны только для поиска ваших устройств ORCSync в сети и установки соединений Android Wi-Fi Direct. ORCSync никогда не собирает и не хранит геолокацию.",
      "privacy.s4.li4": "<strong>Фоновая служба и уведомления (Android)</strong>: обеспечивают надёжную передачу файлов в фоне и показывают прогресс.",
      "privacy.s5.h": "5. Конфиденциальность сайта (orcsoftware.org)",
      "privacy.s5.p": "Этот статический сайт не устанавливает отслеживающих cookie и не запускает скрипты аналитики. При открытии <code class=\"mono\">orcsoftware.org/orcsync</code> браузер может запросить номер последней версии через публичный API GitHub Releases; скачивание файла происходит напрямую с GitHub Releases (или из Google Play).",
      "privacy.s6.h": "6. Изменения и контакты",
      "privacy.s6.p": "Обновления этой политики публикуются по адресу <code class=\"mono\">https://orcsoftware.org/orcsync/privacy/</code>. Вопросы можно задать в репозитории <a href=\"https://github.com/orcsoftware-org/orcsync\" rel=\"noopener\">github.com/orcsoftware-org/orcsync</a>.",
      "privacy.backOrcsync": "← Назад к ORCSync",
      "privacy.backHome": "Главная ORCSoftware",

      // 404
      "notfound.eyebrow": "Ошибка 404",
      "notfound.title": "Такой страницы не существует.",
      "notfound.body": "Перейдите на главную ORCSoftware или сразу к загрузке ORCSync.",
      "notfound.ctaDownloads": "Скачать ORCSync",
      "notfound.ctaHome": "Главная ORCSoftware",
    },

    nl: {
      // Meta
      "meta.home.title": "ORCSoftware — Eigenaarschap, Verantwoordelijkheid, Controle",
      "meta.home.desc": "ORCSoftware bouwt duurzame software die echt van jou is, gestuurd door drie principes: Eigenaarschap, Verantwoordelijkheid en Controle. Makers van ORCSync.",
      "meta.orcsync.title": "ORCSync — Direct peer-to-peer bestanden delen & synchroniseren | ORCSoftware",
      "meta.orcsync.desc": "Download ORCSync voor Android, Windows, macOS en Linux. Bouw je eigen privé peer-to-peer bestandsnetwerk zonder cloud.",
      "meta.privacy.title": "Privacybeleid — ORCSync | ORCSoftware",
      "meta.privacy.desc": "Privacybeleid van ORCSync: geen cloudservers, geen accounts, geen analytics — alleen directe overdracht tussen apparaten die jij vertrouwt.",
      "meta.404.title": "Pagina niet gevonden — ORCSoftware",

      // Shared Nav & Controls
      "common.skip": "Direct naar de inhoud",
      "nav.home": "Home",
      "nav.orcsync": "ORCSync",
      "nav.downloads": "Downloads",
      "nav.github": "GitHub",
      "nav.menuOpen": "Menu openen",
      "nav.menuClose": "Menu sluiten",
      "theme.toLight": "Licht",
      "theme.toDark": "Donker",
      "theme.ariaToLight": "Schakel naar licht thema",
      "theme.ariaToDark": "Schakel naar donker thema",
      "ui.copied": "Gekopieerd",
      "ui.copyLink": "Kopieer link",

      // Shared Footer
      "footer.tagline": "Eigenaarschap, Verantwoordelijkheid en Controle",
      "footer.col.org": "ORCSoftware",
      "footer.col.orcsync": "ORCSync",
      "footer.col.code": "Code & Releases",
      "footer.link.home": "Home",
      "footer.link.whyOrc": "Waarom ORC",
      "footer.link.orc": "Principes",
      "footer.link.overview": "Overzicht",
      "footer.link.downloads": "Downloads",
      "footer.link.privacy": "Privacybeleid",
      "footer.link.releases": "Releases",
      "footer.link.github": "GitHub",
      "footer.bottom.home": "Geen trackers · Geen cookies",
      "footer.bottom.orcsync": "Geen cloud · Geen trackers",

      // Home (orcsoftware.org)
      "home.hero.title": "Eigenaarschap.<br />Verantwoordelijkheid.<br /><span class=\"hero__accent\">Controle.</span>",
      "home.hero.lead": "Tools die van jou zijn — en werken op jouw voorwaarden.",
      "home.hero.ctaPrimary": "ORCSync",
      "home.hero.ctaSecondary": "Waarom is dit nodig?",
      "home.pill.o": "Eigenaarschap",
      "home.pill.r": "Verantwoordelijkheid",
      "home.pill.c": "Controle",

      "home.shift.eyebrow": "Waarom is dit nodig?",
      "home.shift.title": "De wereld van software verandert snel",
      "home.shift.body": "Functionaliteit, veiligheid en ontwerp zijn ondergeschikt aan ethische principes. Vanuit ethiek creëren we meer dan een tool — we veranderen de manier van denken.",

      "home.why.eyebrow": "Wat is “ORC”?",
      "home.why.title": "ORC staat voor Ownership, Responsibility, Control (Eigenaarschap, Verantwoordelijkheid, Controle)",
      "home.why.body": "Deze drie principes vormen één samenhangende filosofie en bepalen elke beslissing tijdens de softwareontwikkeling.",

      "home.o.label": "Eigenaarschap",
      "home.o.title": "Het recht om je software te bezitten — met de garantie dat die blijft werken zoals vroeger.",
      "home.o.body": "Geen verplichte registratie, accounts, cloudactivatie of verborgen beperkingen.",

      "home.r.label": "Verantwoordelijkheid",
      "home.r.title": "Elke gebruiker is verantwoordelijk voor de eigen keuzes.",
      "home.r.body": "De software beperkt je niet en beschermt je niet tegen jezelf. De gevolgen zijn vooraf duidelijk — de keuze is aan de gebruiker.",

      "home.c.label": "Controle",
      "home.c.title": "De mogelijkheid om het naar eigen wens in te stellen — en te vinden wat het beste past.",
      "home.c.body": "Het gedrag van de software wordt zelfstandig door de gebruiker ingesteld en gecontroleerd tijdens het gebruik.",

      "home.interlock.eyebrow": "Waarom alle drie",
      "home.interlock.title": "Haal er één weg, en de andere twee vallen om.",
      "home.interlock.o.kicker": "Zonder eigenaarschap",
      "home.interlock.o.title": "Controle is slechts geleend.",
      "home.interlock.o.body": "Tot een aanbieder voorwaarden wijzigt, stopt of je account blokkeert.",
      "home.interlock.r.kicker": "Zonder verantwoordelijkheid",
      "home.interlock.r.title": "Eigenaarschap wordt passief.",
      "home.interlock.r.body": "Iemand anders bepaalt wat je mag doen.",
      "home.interlock.c.kicker": "Zonder controle",
      "home.interlock.c.title": "Beide verliezen hun kracht.",
      "home.interlock.c.body": "Je draagt het risico zonder de middelen om te handelen.",

      "home.product.eyebrow": "Eerste software gebouwd volgens ORC-principes",
      "home.product.title": "Ontdek ORCSync.",
      "home.product.body": "Direct peer-to-peer delen — Android/Windows/macOS/Linux",
      "home.product.ctaPrimary": "ORCSync",
      "home.product.ctaSecondary": "Downloads",

      // ORCSync (/orcsync/)
      "orcsync.hero.title": "Je eigen peer-to-peer platform om bestanden te delen. <span class=\"hero__accent\">Geen cloud.</span>",
      "orcsync.hero.lead": "Direct tussen je telefoons en computers — via je lokale netwerk of rechtstreeks van telefoon naar telefoon zonder router.",
      "orcsync.hero.ctaDefault": "Download ORCSync",
      "orcsync.hero.ctaAll": "Alle 4 platforms",
      "orcsync.hero.metaDefault": "Android, Windows, macOS en Linux.",
      "orcsync.hero.metaDetected": "Gedetecteerd: {arch} · Ander systeem nodig? Alle 4 platforms staan hieronder.",
      "orcsync.hero.ctaPlay": "Download ORCSync op Google Play",

      "orcsync.stage.bar": "Direct · Versleuteld · Geen cloud",
      "orcsync.stage.inPill": "← Van Pixel 9",
      "orcsync.stage.preset": "Jaar / Maand",
      "orcsync.stage.inTitle": "Camerafoto's",
      "orcsync.stage.inMeta": "19 bestanden · 612 MB",
      "orcsync.stage.saved": "Opgeslagen",
      "orcsync.stage.bridge": "Apparaat ↔ Apparaat",
      "orcsync.stage.outPill": "Naar werkstation →",
      "orcsync.stage.sendOnce": "Eenmalig sturen",
      "orcsync.stage.outTitle": "Werknotities",
      "orcsync.stage.outMeta": "4 bestanden · 34,8 MB",
      "orcsync.stage.outNote": "Mappen van ontvanger blijven privé",
      "orcsync.stage.complete": "Voltooid",

      "orcsync.idea.eyebrow": "Waarom het anders werkt",
      "orcsync.idea.title": "ORCSync scheidt verzenden van ontvangen.",
      "orcsync.idea.body": "De meeste synchronisatietools spiegelen mappen blindelings — verwijder je iets op één apparaat, dan verdwijnt het overal. In ORCSync beheert elk apparaat zijn eigen kant.",

      "orcsync.orc.eyebrow": "Gebouwd op ORC",
      "orcsync.orc.title": "Drie principes, merkbaar in dagelijks gebruik.",
      "orcsync.orc.o.kicker": "Eigenaarschap",
      "orcsync.orc.o.title": "Opgeslagen bestanden blijven van jou.",
      "orcsync.orc.o.body": "Verwijderen bij de verzender wist nooit wat al is opgeslagen. Gewone bestanden op je eigen schijf, zonder cloud.",
      "orcsync.orc.r.kicker": "Verantwoordelijkheid",
      "orcsync.orc.r.title": "Expliciet vertrouwen, heldere regels.",
      "orcsync.orc.r.body": "Niets koppelt ongemerkt en niets synchroniseert zonder akkoord. Jij bepaalt hoe gelijke bestandsnamen worden afgehandeld.",
      "orcsync.orc.c.kicker": "Controle",
      "orcsync.orc.c.title": "Organiseer privé op jouw manier.",
      "orcsync.orc.c.body": "Synchroniseer continu of stuur bestanden eenmalig. De ontvanger kiest zelf doelmap en sortering — privé.",

      "orcsync.steps.eyebrow": "Zo werkt het",
      "orcsync.steps.title": "Drie stappen. Geen account.",
      "orcsync.steps.1.title": "Installeer op je apparaten",
      "orcsync.steps.1.body": "Elke combinatie van Android, Windows, macOS en Linux.",
      "orcsync.steps.2.title": "Koppel direct",
      "orcsync.steps.2.body": "Scan een QR-code of bevestig een 6-cijferige code op je netwerk.",
      "orcsync.steps.3.title": "Deel & organiseer",
      "orcsync.steps.3.body": "Synchroniseer continu of stuur eenmalig — de ontvanger kiest de doelmap en sortering.",

      "orcsync.dl.eyebrow": "Downloads",
      "orcsync.dl.title": "Voor peer-to-peer heb je minstens twee apparaten nodig.",
      "orcsync.dl.lead": "Installeer de juiste client op elk systeem hieronder · Nieuwste versie",
      "orcsync.dl.thisDevice": "Dit apparaat",

      "orcsync.dl.android.arch": "Android 8+ · arm64",
      "orcsync.dl.android.badgeSoon": "Play Store · Binnenkort",
      "orcsync.dl.android.badgeLive": "Google Play · Officieel",
      "orcsync.dl.android.desc": "Slaat bestanden rechtstreeks op in mappen die jij kiest, inclusief offline Direct Link.",
      "orcsync.dl.android.playBtn": "Google Play",
      "orcsync.dl.android.btn": "Download APK",
      "orcsync.dl.android.heroBtn": "Download Android APK",

      "orcsync.dl.windows.arch": "Windows 10 / 11 · 64-bit",
      "orcsync.dl.windows.badge": "Portable ZIP",
      "orcsync.dl.windows.badgeSigned": "Ondertekend",
      "orcsync.dl.windows.desc": "Zelfstandige portable bundel met achtergrond-sync in het systeemvak.",
      "orcsync.dl.windows.btn": "Download ZIP",
      "orcsync.dl.windows.heroBtn": "Download voor Windows",

      "orcsync.dl.macos.arch": "Apple Silicon & Intel",
      "orcsync.dl.macos.badge": "Universele .app",
      "orcsync.dl.macos.badgeSigned": "Door Apple goedgekeurd",
      "orcsync.dl.macos.desc": "Universele native Mac-app met automatische achtergrond-sync.",
      "orcsync.dl.macos.btn": "Download ZIP",
      "orcsync.dl.macos.heroBtn": "Download voor macOS",

      "orcsync.dl.linux.arch": "Desktop Linux · x86_64",
      "orcsync.dl.linux.badge": "Portable ZIP",
      "orcsync.dl.linux.desc": "Uitpakken en starten zonder installatie — inclusief desktop-app en daemon.",
      "orcsync.dl.linux.btn": "Download ZIP",
      "orcsync.dl.linux.heroBtn": "Download voor Linux",

      "orcsync.qr.title": "Zet ORCSync op je andere apparaat",
      "orcsync.qr.body": "Scan met je telefoon of open deze link op je andere computer.",

      "orcsync.tech.summary": "Design & architecture",
      "orcsync.tech.1.label": "Transportbeveiliging",
      "orcsync.tech.1.val": "Mutual TLS (mTLS) met certificaatpinning",
      "orcsync.tech.1.sub": "Zelfondertekende X.509-certificaten vastgezet op BLAKE3-vingerafdruk via TCP 49210.",
      "orcsync.tech.2.label": "Ontdekking & offline link",
      "orcsync.tech.2.val": "LAN UDP + Wi-Fi Direct",
      "orcsync.tech.2.sub": "Lokale netwerkontdekking over alle interfaces (UDP 42024) plus Android Direct Link met herverbinden in één tik.",
      "orcsync.tech.3.label": "Integriteit & herstel",
      "orcsync.tech.3.val": "256 KiB streaming + BLAKE3",
      "orcsync.tech.3.sub": "Hervatbare overdrachten met hash-verificatie, atomaire publicatie en lokale SQLite WAL-opslag.",
      "orcsync.tech.4.label": "Achtergrond-sync",
      "orcsync.tech.4.val": "Native watchers & daemon",
      "orcsync.tech.4.sub": "Bestandssysteem-watchers + achtergronddaemon op desktop; ContentObserver-hints & gedeelde SAF-opslag op Android.",
      "orcsync.tech.5.label": "Luspreventie",
      "orcsync.tech.5.val": "Tweelaagse cyclusbeveiliging",
      "orcsync.tech.5.sub": "Map-overlapcontrole bij instellen plus herkomstregistratie tijdens overdracht voorkomen synchronisatielussen.",
      "orcsync.tech.6.label": "Back-ups",
      "orcsync.tech.6.val": "Versleuteld exporteren & herstellen",
      "orcsync.tech.6.sub": "Optionele met wachtwoord beveiligde AES-256-GCM back-up van identiteit, gekoppelde apparaten, regels en presets.",

      // Privacy (/orcsync/privacy/)
      "privacy.eyebrow": "ORCSync Privacybeleid",
      "privacy.title": "Je bestanden komen nooit op onze servers terecht — want we hebben er geen.",
      "privacy.date": "Ingangsdatum: 26 december 2026 · Android, Windows, macOS en Linux",
      "privacy.s1.h": "1. Samenvatting",
      "privacy.s1.p": "<strong>ORCSync</strong> is een local-first peer-to-peer app voor bestandsdeling en synchronisatie van <strong>ORCSoftware</strong>. De app werkt rechtstreeks tussen apparaten die je expliciet koppelt via je lokale netwerk of Android Wi-Fi Direct.",
      "privacy.s1.li1": "Wij beheren <strong>geen</strong> cloudopslag, relayservers of accountservers.",
      "privacy.s1.li2": "Wij verzamelen, verzenden, verkopen of delen <strong>geen</strong> persoonsgegevens, bestandsinhoud, bestandsnamen, contacten of locatiegeschiedenis.",
      "privacy.s1.li3": "Wij gebruiken <strong>geen</strong> advertentie-SDK's, analytics van derden of crashtelemetrie.",
      "privacy.s2.h": "2. Gegevens die lokaal op je apparaat staan",
      "privacy.s2.p1": "ORCSync slaat werkgegevens uitsluitend lokaal op je eigen apparaat op:",
      "privacy.s2.li1": "Een zelfondertekende apparaatidentiteit (certificaat en privésleutel) voor versleutelde en geverifieerde verbindingen.",
      "privacy.s2.li2": "Weergavenamen, certificaatvingerafdrukken en lokale netwerkadressen van gekoppelde apparaten.",
      "privacy.s2.li3": "Synchronisatieregels, sorteerpresets, bestandstypefilters en overdrachtsgeschiedenis in een lokale database.",
      "privacy.s2.li4": "Lokale diagnoselogs (nooit automatisch verzonden; alleen geëxporteerd als je ze handmatig kopieert of opslaat).",
      "privacy.s2.p2": "Als je een back-up exporteert, wordt die alleen geschreven op de plek die jij kiest en kan die met je eigen wachtwoord worden versleuteld.",
      "privacy.s3.h": "3. Direct peer-to-peer netwerkverkeer",
      "privacy.s3.p": "Bestanden en synchronisatieberichten gaan rechtstreeks tussen je gekoppelde apparaten via versleutelde peer-to-peer verbindingen. Op je lokale netwerk kan ORCSync lokale ontdekkingsberichten versturen zodat je apparaten elkaar op hetzelfde netwerk kunnen vinden.",
      "privacy.s4.h": "4. Platformrechten",
      "privacy.s4.li1": "<strong>Opslag / Mappen</strong>: ORCSync benadert alleen de mappen of bestanden die je expliciet kiest. Op Android gebruikt de app het Storage Access Framework zonder brede “Toegang tot alle bestanden” te vragen.",
      "privacy.s4.li2": "<strong>Camera (Android)</strong>: uitsluitend lokaal gebruikt om koppelings-QR-codes te scannen. Er worden geen camerabeelden opgeslagen of verzonden.",
      "privacy.s4.li3": "<strong>Lokaal netwerk / Wi-Fi / Apparaten in de buurt</strong>: uitsluitend gebruikt om ORCSync-apparaten op je netwerk te vinden en Android Wi-Fi Direct-verbindingen op te zetten. ORCSync verzamelt of bewaart nooit locatiegegevens.",
      "privacy.s4.li4": "<strong>Achtergrondservice &amp; Meldingen (Android)</strong>: houdt actieve bestandsoverdrachten betrouwbaar op de achtergrond en toont de voortgang.",
      "privacy.s5.h": "5. Privacy van deze website (orcsoftware.org)",
      "privacy.s5.p": "Deze statische website plaatst geen trackingcookies en draait geen analyticsscripts. Bij bezoek aan <code class=\"mono\">orcsoftware.org/orcsync</code> kan je browser de nieuwste releaseversie ophalen via de publieke GitHub Releases API; het downloaden van een bestand gaat rechtstreeks via GitHub Releases (of Google Play).",
      "privacy.s6.h": "6. Wijzigingen & contact",
      "privacy.s6.p": "Updates van dit beleid verschijnen op <code class=\"mono\">https://orcsoftware.org/orcsync/privacy/</code>. Vragen kunnen worden gesteld via <a href=\"https://github.com/orcsoftware-org/orcsync\" rel=\"noopener\">github.com/orcsoftware-org/orcsync</a>.",
      "privacy.backOrcsync": "← Terug naar ORCSync",
      "privacy.backHome": "ORCSoftware Home",

      // 404
      "notfound.eyebrow": "Fout 404",
      "notfound.title": "Deze pagina bestaat niet.",
      "notfound.body": "Ga terug naar de startpagina van ORCSoftware of ga direct naar de downloads van ORCSync.",
      "notfound.ctaDownloads": "ORCSync Downloads",
      "notfound.ctaHome": "ORCSoftware Home",
    },
  };

  let currentLang = "en";

  function normalizeLang(raw) {
    if (!raw) return null;
    const lower = String(raw).trim().toLowerCase().slice(0, 2);
    return SUPPORTED.includes(lower) ? lower : null;
  }

  function resolveInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = normalizeLang(params.get("lang"));
      if (fromUrl) return fromUrl;
    } catch (_) {
      // Ignore URL parsing errors.
    }

    try {
      const saved = normalizeLang(window.localStorage.getItem(STORAGE_KEY));
      if (saved) return saved;
    } catch (_) {
      // Ignore storage errors.
    }

    const navLangs =
      (Array.isArray(navigator.languages) && navigator.languages.length
        ? navigator.languages
        : [navigator.language]) || [];
    for (const candidate of navLangs) {
      const match = normalizeLang(candidate);
      if (match) return match;
    }

    return "en";
  }

  function t(key, vars) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    let value =
      Object.prototype.hasOwnProperty.call(dict, key)
        ? dict[key]
        : TRANSLATIONS.en[key] || key;
    if (vars && typeof value === "string") {
      Object.keys(vars).forEach((k) => {
        value = value.replace(new RegExp(`\\{${k}\\}`, "g"), String(vars[k]));
      });
    }
    return value;
  }

  function applyTranslations(lang, persist) {
    const resolved = normalizeLang(lang) || "en";
    currentLang = resolved;
    document.documentElement.lang = resolved;

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, resolved);
      } catch (_) {
        // Ignore storage errors.
      }
    }

    const pageId = document.documentElement.getAttribute("data-page");
    if (pageId) {
      const titleKey = `meta.${pageId}.title`;
      if (TRANSLATIONS[resolved][titleKey]) {
        document.title = t(titleKey);
      }
      const descKey = `meta.${pageId}.desc`;
      const descMeta = document.querySelector('meta[name="description"]');
      if (descMeta && TRANSLATIONS[resolved][descKey]) {
        descMeta.setAttribute("content", t(descKey));
      }
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key) el.innerHTML = t(key);
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const btnLang = btn.getAttribute("data-lang-btn");
      btn.setAttribute("aria-pressed", btnLang === resolved ? "true" : "false");
    });

    window.dispatchEvent(
      new CustomEvent("orc:langchange", { detail: { lang: resolved } })
    );
  }

  function initSwitcher() {
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", function () {
        const target = btn.getAttribute("data-lang-btn");
        if (target) applyTranslations(target, true);
      });
    });
  }

  window.ORC_I18N = {
    t,
    getLang: () => currentLang,
    setLang: (lang) => applyTranslations(lang, true),
    supported: SUPPORTED,
    translations: TRANSLATIONS,
  };

  document.addEventListener("DOMContentLoaded", function () {
    initSwitcher();
    applyTranslations(resolveInitialLang(), false);
  });
})();
