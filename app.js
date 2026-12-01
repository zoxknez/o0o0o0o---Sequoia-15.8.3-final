(function () {
  const I18N = {
    en: {
      pageTitle: "o0o0o0o macOS Sequoia 15.8.3 – VMware VM (Intel & AMD)",
      brandTitle: "macOS Sequoia 15.8.3 VM",
      badgeText: "macOS Sequoia 15.8.3 (24H241) · OpenCore 1.0.8 · No Unlocker",
      heroTitle: "macOS Sequoia 15.8.3 Ready-to-Run VMware VM",
      heroSubtitle:
        "Pre-installed, tuned, and slimmed VMware Workstation image for both Intel and AMD CPUs. Boots through OpenCore 1.0.8 on unmodified VMware Workstation 17.6+ / 25H2 / 26.",
      metaSuffix: "compressed · {extracted} extracted",
      btnMagnet: "Download via Magnet",
      btnCopyMagnet: "Copy Magnet",
      btnTorrent: "Download .torrent",
      btnGdrive: "Google Drive Mirror",
      btnPending: "Torrent / Download link coming soon",
      specCpuLabel: "Host Support",
      specCpuValue: "Intel & AMD x86-64",
      specLoginLabel: "Account / Password",
      specLoginValue: "o0o0o0o / 123 (Auto-login)",
      specHwLabel: "Default VM Specs",
      specSnapLabel: "Clean Snapshot",
      galleryTitle: "Screenshots",
      shotBoot: "Clean OpenCore boot",
      shotDesktop: "macOS Sequoia 15.8.3 desktop",
      shotAbout: "About This Mac — iMac20,1 · 15.8.3",
      stepsTitle: "Quick Start (3 Steps)",
      step1Title: "Extract to an SSD",
      step1Text:
        "Unpack the archive to a local SSD folder (30.53 GB extracted). Do not run the VM from inside the archive.",
      step2Title: "Run Setup Script",
      step2Text:
        "Detects Intel vs AMD CPU and updates the shared folder path automatically:",
      step3Title: "Open in VMware",
      step3Text:
        "Open macos.vmx in VMware Workstation 17.6+ / 25H2 / 26, power on, and select \"I copied it\" when asked.",
      copyBtn: "Copy",
      copiedBtn: "Copied!",
      fixesTitle: "What Was Fixed & Configured",
      fixes: [
        ["No Unlocker Needed:", "Boots through OpenCore 1.0.8 with separate Intel and AMD disk images."],
        ["AMD Panic Fixed:", "SMBIOS set to iMac20,1 to avoid AppleIntelMCEReporter panics and keep OTA updates working (revpatch=sbvmm)."],
        ["Zero Hyper-V / I/O Stalls:", "Added tlbto_us=0 in boot-args and mainMem.useNamedFile=\"FALSE\" in macos.vmx to prevent .vmem disk freezes."],
        ["No White Screen:", "Static 4K Sequoia.jpg wallpaper replaces video wallpapers that fail without Metal 3D acceleration."],
        ["Clean & Shrunk:", "Full English (US) system, outdated Xcode bloat removed (CLT kept), zero-filled & shrunk to 30.53 GB."]
      ],
      notesTitle: "Included Tools & Notes",
      notes: [
        ["Included:", "VMware Tools 12.1.1 (auto-resize & shared folders), Apple Command Line Tools, Homebrew, Clover Configurator."],
        ["AMD vCPU Rule:", "Do not change the vCPU count (4) on AMD hosts without regenerating AMD_Vanilla core-count patches."],
        ["Wallpapers:", "Keep a static wallpaper or solid color inside VMware; animated macOS wallpapers turn white without 3D acceleration."],
        ["Shared Folders:", "If VMware disables sharing after \"I copied it\", enable VM → Settings → Options → Shared Folders → Always enabled."],
        ["Apple ID:", "Generate your own unique SMBIOS values in EFI/OC/config.plist before signing into iCloud / iMessage."]
      ],
      trackersSummary: "Working Public BitTorrent Trackers (24 live-tested)",
      trackersHint: "Paste into qBittorrent / your client if re-seeding or adding trackers:",
      footerLeft: "o0o0o0o macOS Sequoia 15.8.3 (24H241) VMware VM",
      footerRight: "Requirements: VMware Workstation 17.6+, VT-x / AMD-V enabled, 16 GB+ host RAM recommended"
    },
    sr: {
      pageTitle: "o0o0o0o macOS Sequoia 15.8.3 – VMware VM (Intel & AMD)",
      brandTitle: "macOS Sequoia 15.8.3 VM",
      badgeText: "macOS Sequoia 15.8.3 (24H241) · OpenCore 1.0.8 · Bez Unlocker-a",
      heroTitle: "macOS Sequoia 15.8.3 – Spreman VMware VM",
      heroSubtitle:
        "Podešena, očišćena i smanjena VMware Workstation virtuelna mašina za Intel i AMD procesore. Pokreće se preko OpenCore 1.0.8 na neizmenjenom VMware Workstation 17.6+ / 25H2 / 26.",
      metaSuffix: "spakovano · {extracted} raspakovano",
      btnMagnet: "Preuzmi preko Magnet-a",
      btnCopyMagnet: "Kopiraj Magnet",
      btnTorrent: "Preuzmi .torrent",
      btnGdrive: "Google Drive mirror",
      btnPending: "Torrent / link za preuzimanje uskoro",
      specCpuLabel: "Podržani procesori",
      specCpuValue: "Intel i AMD x86-64",
      specLoginLabel: "Nalog / Šifra",
      specLoginValue: "o0o0o0o / 123 (Auto-login)",
      specHwLabel: "Resursi VM-a",
      specSnapLabel: "Čist snapshot",
      galleryTitle: "Slike ekrana",
      shotBoot: "Čisto pokretanje preko OpenCore-a",
      shotDesktop: "macOS Sequoia 15.8.3 radna površina",
      shotAbout: "About This Mac — iMac20,1 · 15.8.3",
      stepsTitle: "Brzo pokretanje (3 koraka)",
      step1Title: "Raspakuj na SSD",
      step1Text:
        "Raspakuj arhivu na lokalni SSD disk (30.53 GB raspakovano). Ne pokreći VM direktno iz arhive.",
      step2Title: "Pokreni setup skriptu",
      step2Text:
        "Automatski prepoznaje Intel ili AMD procesor i podešava putanju deljenog foldera:",
      step3Title: "Otvori u VMware-u",
      step3Text:
        "Otvori macos.vmx u VMware Workstation 17.6+ / 25H2 / 26, pokreni VM i na upit izaberi \"I copied it\".",
      copyBtn: "Kopiraj",
      copiedBtn: "Kopirano!",
      fixesTitle: "Šta je sređeno i podešeno",
      fixes: [
        ["Bez Unlocker-a:", "Pokreće se preko OpenCore 1.0.8 sa posebnim slikama za Intel i AMD."],
        ["Rešen AMD panic:", "SMBIOS je iMac20,1 kako bi se izbegao AppleIntelMCEReporter panic i omogućila OTA ažuriranja (revpatch=sbvmm)."],
        ["Bez zamrzavanja:", "Dodat tlbto_us=0 u boot-args i mainMem.useNamedFile=\"FALSE\" u macos.vmx (sprečava I/O kočenje na SSD-u i pod Hyper-V-om)."],
        ["Bez belog ekrana:", "Postavljena je statična 4K Sequoia.jpg pozadina umesto video pozadine koja ne radi bez Metal 3D akceleracije."],
        ["Očišćen i smanjen:", "Ceo sistem na engleskom (US), uklonjen zastareli Xcode (Command Line Tools sačuvani), disk smanjen na 30.53 GB."]
      ],
      notesTitle: "Uključeni alati i napomene",
      notes: [
        ["Uključeno:", "VMware Tools 12.1.1 (rezolucija + deljeni folderi), Apple Command Line Tools, Homebrew, Clover Configurator."],
        ["AMD vCPU:", "Ne menjaj broj vCPU jezgara (4) na AMD procesorima bez prilagođavanja AMD_Vanilla zakrpa."],
        ["Pozadine:", "Koristi samo statičnu sliku ili boju u VMware-u; dinamičke video pozadine vraćaju beo ekran."],
        ["Deljeni folderi:", "Ako ih VMware isključi posle izbora \"I copied it\", uključi VM → Settings → Options → Shared Folders → Always enabled."],
        ["Apple ID:", "Pre prijave na iCloud / iMessage generiši sopstveni jedinstveni SMBIOS u EFI/OC/config.plist."]
      ],
      trackersSummary: "Aktivni javni BitTorrent trackeri (24 proverenih uživo)",
      trackersHint: "Nalepi u qBittorrent ili drugi klijent pri dodavanju trackera / seed-ovanju:",
      footerLeft: "o0o0o0o macOS Sequoia 15.8.3 (24H241) VMware VM",
      footerRight: "Zahtevi: VMware Workstation 17.6+, uključen VT-x / AMD-V, preporučeno 16 GB+ RAM-a"
    }
  };

  const cfg = window.SITE_CONFIG || {};
  let currentLang = detectInitialLang();

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("lang");
    if (q === "en" || q === "sr") return q;
    const saved = localStorage.getItem("o0_lang");
    if (saved === "en" || saved === "sr") return saved;
    const nav = (navigator.language || "").toLowerCase();
    return nav.startsWith("sr") || nav.startsWith("hr") || nav.startsWith("bs") ? "sr" : "en";
  }

  function renderList(elId, rows) {
    const ul = document.getElementById(elId);
    ul.innerHTML = "";
    rows.forEach(function (pair) {
      const li = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = pair[0] + " ";
      li.appendChild(strong);
      li.appendChild(document.createTextNode(pair[1]));
      ul.appendChild(li);
    });
  }

  function renderDownloads(t) {
    const nameEl = document.getElementById("archiveName");
    const metaEl = document.getElementById("archiveMeta");
    const actionsEl = document.getElementById("downloadActions");
    const hashEl = document.getElementById("hashRow");

    const archiveName = cfg.archiveName || "o0o0o0o-Sequoia.rar";
    const archiveSize = cfg.archiveSize || "22.05 GiB (23.68 GB)";
    const extractedSize = cfg.extractedSize || "30.53 GB";

    nameEl.textContent = archiveName;
    metaEl.textContent =
      archiveSize + " · " + t.metaSuffix.replace("{extracted}", extractedSize);

    actionsEl.innerHTML = "";
    let count = 0;

    if (cfg.magnet) {
      count++;
      const a = document.createElement("a");
      a.className = "btn btn-primary";
      a.href = cfg.magnet;
      a.textContent = t.btnMagnet;
      actionsEl.appendChild(a);

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "btn";
      copyBtn.textContent = t.btnCopyMagnet;
      copyBtn.addEventListener("click", function () {
        copyText(cfg.magnet, copyBtn, t.btnCopyMagnet, t.copiedBtn);
      });
      actionsEl.appendChild(copyBtn);
    }

    if (cfg.torrentFile) {
      count++;
      const a = document.createElement("a");
      a.className = count === 1 ? "btn btn-primary" : "btn";
      a.href = cfg.torrentFile;
      a.setAttribute("download", "");
      a.textContent = t.btnTorrent;
      actionsEl.appendChild(a);
    }

    if (cfg.gdrive) {
      count++;
      const a = document.createElement("a");
      a.className = count === 1 ? "btn btn-primary" : "btn";
      a.href = cfg.gdrive;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = t.btnGdrive;
      actionsEl.appendChild(a);
    }

    if (count === 0) {
      const span = document.createElement("span");
      span.className = "btn btn-pending";
      span.textContent = t.btnPending;
      actionsEl.appendChild(span);
    }

    if (cfg.sha256) {
      hashEl.hidden = false;
      hashEl.innerHTML = "";
      const label = document.createElement("strong");
      label.textContent = "SHA-256: ";
      const code = document.createElement("code");
      code.textContent = cfg.sha256;
      hashEl.appendChild(label);
      hashEl.appendChild(code);
    } else {
      hashEl.hidden = true;
    }
  }

  function applyLanguage(lang) {
    currentLang = lang;
    const t = I18N[lang] || I18N.en;
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
    localStorage.setItem("o0_lang", lang);

    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (t[key]) el.textContent = t[key];
    });

    renderList("fixesList", t.fixes);
    renderList("notesList", t.notes);
    renderDownloads(t);
  }

  function copyText(text, btn, idleLabel, doneLabel) {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(text).then(function () {
      btn.textContent = doneLabel;
      setTimeout(function () {
        btn.textContent = idleLabel;
      }, 1600);
    });
  }

  document.querySelectorAll("[data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  document.querySelectorAll("[data-copy-target]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const target = document.getElementById(btn.getAttribute("data-copy-target"));
      if (!target) return;
      const t = I18N[currentLang] || I18N.en;
      copyText(target.textContent.trim(), btn, t.copyBtn, t.copiedBtn);
    });
  });

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCaption");
  const lbClose = document.getElementById("lightboxClose");

  function openLightbox(card) {
    const t = I18N[currentLang] || I18N.en;
    const capKey = card.getAttribute("data-caption-key");
    lbImg.src = card.getAttribute("data-full");
    lbImg.alt = t[capKey] || "";
    lbCap.textContent = t[capKey] || "";
    lightbox.hidden = false;
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lbImg.src = "";
  }

  document.querySelectorAll(".shot-card").forEach(function (card) {
    card.addEventListener("click", function () {
      openLightbox(card);
    });
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(card);
      }
    });
  });

  lbClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });

  applyLanguage(currentLang);
})();
