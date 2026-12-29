(() => {
  "use strict";

  const STORAGE_KEY = "temple_poster_creator_v5";

  const SIZES = {
    story: { width: 1080, height: 1920, label: "1080 × 1920 px" },
    square: { width: 1080, height: 1080, label: "1080 × 1080 px" },
    a4: { width: 1240, height: 1754, label: "1240 × 1754 px" },
  };

  const INK_PALETTES = {
    dark: {
      cardBg: "rgba(255, 250, 238, 0.88)",
      cardBorder: "rgba(105, 18, 11, 0.55)",
      accent: "#6b1109",
      accentSoft: "#4a1408",
      textPrimary: "#1a0802",
      textMuted: "#2e1207",
      badgeBg: "#6b1109",
      badgeText: "#ffffff",
    },
    light: {
      cardBg: "rgba(20, 6, 8, 0.72)",
      cardBorder: "rgba(245, 196, 81, 0.6)",
      accent: "#f5c451",
      accentSoft: "#fde68a",
      textPrimary: "#fff8eb",
      textMuted: "#f3d5a5",
      badgeBg: "#f5c451",
      badgeText: "#2b0508",
    },
  };

  const THEMES = {
    maroon_gold: { bgTop: "#42090e", bgBottom: "#230407", defaultInk: "light" },
    saffron_cream: { bgTop: "#fff5e1", bgBottom: "#fde3b8", defaultInk: "dark" },
    peacock_gold: { bgTop: "#082936", bgBottom: "#04161e", defaultInk: "light" },
    ivory_vermilion: { bgTop: "#fcfaf2", bgBottom: "#f4ecd8", defaultInk: "dark" },
  };

  function createDefaultPrograms() {
    const today = new Date().toISOString().slice(0, 10);
    return [
      {
        id: "prog-1",
        label: "പരിപാടി 1 — ഭഗവതി സേവ",
        title: "ഭഗവതി സേവ",
        subtitle: "വിശേഷാൽ പൂജയും ദീപാരാധനയും • ഏവർക്കും സ്വാഗതം",
        eventDate: today,
        eventTime: "വൈകുന്നേരം 5:30 – 8:30",
        malayalamDate: "ബുധനാഴ്ച • സന്ധ്യാദീപാരാധന",
        bgSrc: "assets/templates/tmpnotice_scroll.png",
        inkMode: "dark",
        bgOverlay: 0,
        scheduleHeading: "പ്രോഗ്രാം വിവരങ്ങൾ",
        schedule: [
          { type: "item", time: "5:30 PM", name: "നടതുറക്കൽ & നിർമ്മാല്യം" },
          { type: "item", time: "6:30 PM", name: "ദീപാരാധന & ഭഗവതി സേവ" },
          { type: "item", time: "8:00 PM", name: "അത്താഴപൂജ & പ്രസാദവിതരണം" },
        ],
      },
      {
        id: "prog-2",
        label: "പരിപാടി 2 — കുമാര ഷഷ്ഠി",
        title: "കുമാര ഷഷ്ഠി",
        subtitle: "അഭിഷേകം, അർച്ചന & വിശേഷാൽ വഴിപാടുകൾ",
        eventDate: today,
        eventTime: "രാവിലെ 6:00 – രാത്രി 8:00",
        malayalamDate: "ഷഷ്ഠി വ്രതം • വിശേഷാൽ പൂജകൾ",
        bgSrc: "assets/templates/tmpnotice_scroll.png",
        inkMode: "dark",
        bgOverlay: 0,
        scheduleHeading: "പൂജാസമയം",
        schedule: [
          { type: "item", time: "6:00 AM", name: "ഗണപതിഹോമം & ഉഷഃപൂജ" },
          { type: "item", time: "8:30 AM", name: "ഷഷ്ഠി അഭിഷേകം" },
          { type: "item", time: "6:30 PM", name: "ദീപാരാധന & പുഷ്പാഭിഷേകം" },
        ],
      },
      {
        id: "prog-3",
        label: "പരിപാടി 3 — മണ്ഡലച്ചിറപ്പ് മഹോത്സവം",
        title: "മണ്ഡലച്ചിറപ്പ് മഹോത്സവം",
        subtitle: "ചിറപ്പ് വഴിപാട് • ₹600",
        eventDate: today,
        eventTime: "രാവിലെ 5:30 – രാത്രി 9:00",
        malayalamDate: "നവംബർ 17 മുതൽ ഡിസംബർ 27 വരെ",
        bgSrc: "assets/templates/tmpnotice_scroll.png",
        inkMode: "dark",
        bgOverlay: 0,
        scheduleHeading: "പരിപാടികൾ",
        schedule: [
          { type: "item", time: "5:30 AM", name: "നിർമ്മാല്യ ദർശനം & അഭിഷേകം" },
          { type: "item", time: "6:30 PM", name: "ചുറ്റുവിളക്ക് & ദീപാരാധന" },
          { type: "item", time: "7:30 PM", name: "പ്രസാദ വിതരണം" },
        ],
      },
      {
        id: "prog-4",
        label: "പരിപാടി 4 — തൈപ്പൂയ മഹോത്സവം",
        title: "തൈപ്പൂയ മഹോത്സവം",
        subtitle: "കാവടിയാട്ടം, അന്നദാനം & കലാപരിപാടികൾ",
        eventDate: today,
        eventTime: "രാവിലെ 5:30 – രാത്രി 9:30",
        malayalamDate: "മകരം 15 • പൂയം നക്ഷത്രം",
        bgSrc: "assets/templates/tmpnotice_scroll.png",
        inkMode: "dark",
        bgOverlay: 0,
        scheduleHeading: "ഉത്സവ പരിപാടികൾ",
        schedule: [
          { type: "heading", name: "രാവിലെ" },
          { type: "item", time: "5:30 AM", name: "നിർമ്മാല്യ ദർശനം & ഗണപതിഹോമം" },
          { type: "item", time: "12:30 PM", name: "മഹാ അന്നദാനം" },
          { type: "heading", name: "വൈകുന്നേരം" },
          { type: "item", time: "6:30 PM", name: "പുഷ്പാഭിഷേകം & ദീപാരാധന" },
        ],
      },
    ];
  }

  function createDefaultState() {
    const programs = createDefaultPrograms();
    return {
      posterSize: "story",
      colorTheme: "saffron_cream",
      fontFamily: "Noto Sans Malayalam",
      textScale: 100,
      elementSpacing: 10,
      lineSpacing: 125,
      showBorder: false,
      borderLeft: 0,
      borderRight: 0,
      borderTop: 0,
      borderBottom: 0,
      borderThickness: 3.5,
      showWatermark: true,
      showCornerLamps: true,
      showDividers: true,
      showInvocation: true,
      invocation: "ഓം ശരവണ ഭവ",
      invocationSize: 25,
      showTempleName: true,
      templeName: "ഇറമ്പമൺ ശ്രീ സുബ്രഹ്മണ്യ സ്വാമി ക്ഷേത്രം",
      templeNameSize: 32,
      showTempleLocation: true,
      templeLocation: "ഇറമ്പമൺ",
      locationSize: 23,
      showLogo: true,
      logoSrc: "assets/Logo_temple_trans.png",
      logoShape: "none",
      logoZoom: 100,
      logoWidth: 160,
      logoHeight: 120,
      logoCropX: 0,
      logoCropY: 0,
      showHero: true,
      heroSrc: "assets/Temple_sideview.jpg",
      heroShape: "arch",
      heroZoom: 105,
      heroWidth: 85,
      heroHeight: 225,
      heroCropX: 0,
      heroCropY: 0,
      showPriests: true,
      priestsText: "",
      priestsSize: 21,
      showFooter: true,
      footerText: "ക്ഷേത്ര ദേവസ്വം കമ്മിറ്റി • ഫോൺ: +91 98765 43210",
      footerSize: 22,
      showCredit: true,
      creditText: "Designed by Trinity Webworks • For inquiries: trinitywebworks.dev@gmail.com",
      showQr: true,
      qrSrc: "",
      qrLabel: "വഴിപാട് / സംഭാവന",
      showSocialQr: true,
      socialQrHeading: "ക്ഷേത്ര വിശേഷങ്ങൾക്കും അറിയിപ്പുകൾക്കുമായി ഞങ്ങളോടൊപ്പം ചേരൂ",
      socialQrHeadingSize: 24,
      socialQrHeadGap: 14,
      socialQrSize: 105,
      showSocialQrLabels: true,
      socialQrLabelSize: 20,
      socialQrLabelGap: 14,
      socialQrGap: 36,
      waQrShow: true,
      waQrLabel: "വാട്സ്ആപ്പ്",
      waQrSrc: "assets/qr_wp.png",
      fbQrShow: true,
      fbQrLabel: "ഫേസ്ബുക്ക്",
      fbQrSrc: "assets/qr_fb.png",
      igQrShow: true,
      igQrLabel: "ഇൻസ്റ്റാഗ്രാം",
      igQrSrc: "assets/qr_insta.png",
      selectedProgramId: programs[0].id,
      customWidth: 1080,
      customHeight: 1920,
      useCustomColors: false,
      customAccent: "#6b1109",
      customText: "#1a0802",
      watermarkOpacity: 5,
      bellSize: 115,
      bellOpacity: 30,
      enableDragMode: false,
      offsets: {},
      groups: [],
      lockedKeys: [],
      itemStyles: {},
      dividerWidth: 320,
      templates: [
        {
          id: "scroll",
          name: "Scroll (Default)",
          src: "assets/templates/tmpnotice_scroll.png",
          inkMode: "dark",
        },
        {
          id: "heritage_bell",
          name: "Heritage Bell Notice",
          src: "assets/templates/newtmpnotice_clean.png",
          inkMode: "dark",
        },
      ],
      programs,
    };
  }

  let state = loadState();
  const imageCache = new Map();
  let hitBoxes = [];
  let selectedKeys = [];
  let isExporting = false;
  let dragState = null;

  const canvas = document.getElementById("posterCanvas");
  const ctx = canvas.getContext("2d");

  const els = {
    dimensionsBadge: document.getElementById("dimensionsBadge"),
    programSelect: document.getElementById("programSelect"),
    btnAddProgram: document.getElementById("btnAddProgram"),
    btnDeleteProgram: document.getElementById("btnDeleteProgram"),
    programLabel: document.getElementById("programLabel"),
    showProgramTitle: document.getElementById("showProgramTitle"),
    programTitle: document.getElementById("programTitle"),
    titleSize: document.getElementById("titleSize"),
    showProgramSubtitle: document.getElementById("showProgramSubtitle"),
    programSubtitle: document.getElementById("programSubtitle"),
    subtitleSize: document.getElementById("subtitleSize"),
    showDateTime: document.getElementById("showDateTime"),
    eventDate: document.getElementById("eventDate"),
    eventTime: document.getElementById("eventTime"),
    dateTimeSize: document.getElementById("dateTimeSize"),
    dateTimeStyle: document.getElementById("dateTimeStyle"),
    malayalamDate: document.getElementById("malayalamDate"),
    mlYear: document.getElementById("mlYear"),
    mlMonth: document.getElementById("mlMonth"),
    mlDay: document.getElementById("mlDay"),
    mlStar: document.getElementById("mlStar"),
    showMalayalamDate: document.getElementById("showMalayalamDate"),
    malayalamDateSize: document.getElementById("malayalamDateSize"),
    btnAutoMalayalam: document.getElementById("btnAutoMalayalam"),
    btnDeleteTemplate: document.getElementById("btnDeleteTemplate"),
    templateSelect: document.getElementById("templateSelect"),
    programBgUpload: document.getElementById("programBgUpload"),
    btnClearProgramBg: document.getElementById("btnClearProgramBg"),
    programInkMode: document.getElementById("programInkMode"),
    programBgOverlay: document.getElementById("programBgOverlay"),
    showSchedule: document.getElementById("showSchedule"),
    scheduleHeading: document.getElementById("scheduleHeading"),
    scheduleSize: document.getElementById("scheduleSize"),
    scheduleList: document.getElementById("scheduleList"),
    btnAddHeading: document.getElementById("btnAddHeading"),
    btnAddSchedule: document.getElementById("btnAddSchedule"),
    posterSize: document.getElementById("posterSize"),
    customSizeRow: document.getElementById("customSizeRow"),
    customWidth: document.getElementById("customWidth"),
    customHeight: document.getElementById("customHeight"),
    colorTheme: document.getElementById("colorTheme"),
    useCustomColors: document.getElementById("useCustomColors"),
    customColorsRow: document.getElementById("customColorsRow"),
    customAccent: document.getElementById("customAccent"),
    customText: document.getElementById("customText"),
    fontFamily: document.getElementById("fontFamily"),
    textScale: document.getElementById("textScale"),
    elementSpacing: document.getElementById("elementSpacing"),
    lineSpacing: document.getElementById("lineSpacing"),
    showBorder: document.getElementById("showBorder"),
    showWatermark: document.getElementById("showWatermark"),
    watermarkOpacity: document.getElementById("watermarkOpacity"),
    showCornerLamps: document.getElementById("showCornerLamps"),
    bellSize: document.getElementById("bellSize"),
    showDividers: document.getElementById("showDividers"),
    enableDragMode: document.getElementById("enableDragMode"),
    dragStatusHint: document.getElementById("dragStatusHint"),
    btnGroupSelected: document.getElementById("btnGroupSelected"),
    btnUngroupSelected: document.getElementById("btnUngroupSelected"),
    btnLockSelected: document.getElementById("btnLockSelected"),
    btnResetPositions: document.getElementById("btnResetPositions"),
    selectedInspector: document.getElementById("selectedInspector"),
    showInvocation: document.getElementById("showInvocation"),
    invocation: document.getElementById("invocation"),
    invocationSize: document.getElementById("invocationSize"),
    showTempleName: document.getElementById("showTempleName"),
    templeName: document.getElementById("templeName"),
    templeNameSize: document.getElementById("templeNameSize"),
    showTempleLocation: document.getElementById("showTempleLocation"),
    templeLocation: document.getElementById("templeLocation"),
    locationSize: document.getElementById("locationSize"),
    showLogo: document.getElementById("showLogo"),
    logoUpload: document.getElementById("logoUpload"),
    btnPresetLogo: document.getElementById("btnPresetLogo"),
    logoShape: document.getElementById("logoShape"),
    logoZoom: document.getElementById("logoZoom"),
    logoWidth: document.getElementById("logoWidth"),
    logoHeight: document.getElementById("logoHeight"),
    logoCropX: document.getElementById("logoCropX"),
    logoCropY: document.getElementById("logoCropY"),
    showHero: document.getElementById("showHero"),
    heroUpload: document.getElementById("heroUpload"),
    heroShape: document.getElementById("heroShape"),
    heroZoom: document.getElementById("heroZoom"),
    heroWidth: document.getElementById("heroWidth"),
    heroHeight: document.getElementById("heroHeight"),
    heroCropX: document.getElementById("heroCropX"),
    heroCropY: document.getElementById("heroCropY"),
    showPriests: document.getElementById("showPriests"),
    priestsText: document.getElementById("priestsText"),
    priestsSize: document.getElementById("priestsSize"),
    showFooter: document.getElementById("showFooter"),
    footerText: document.getElementById("footerText"),
    footerSize: document.getElementById("footerSize"),
    showCredit: document.getElementById("showCredit"),
    creditText: document.getElementById("creditText"),
    showQr: document.getElementById("showQr"),
    qrUpload: document.getElementById("qrUpload"),
    btnClearQr: document.getElementById("btnClearQr"),
    qrLabel: document.getElementById("qrLabel"),
    showSocialQr: document.getElementById("showSocialQr"),
    socialQrHeading: document.getElementById("socialQrHeading"),
    socialQrHeadingSize: document.getElementById("socialQrHeadingSize"),
    socialQrHeadGap: document.getElementById("socialQrHeadGap"),
    socialQrSize: document.getElementById("socialQrSize"),
    showSocialQrLabels: document.getElementById("showSocialQrLabels"),
    socialQrLabelSize: document.getElementById("socialQrLabelSize"),
    socialQrLabelGap: document.getElementById("socialQrLabelGap"),
    socialQrGap: document.getElementById("socialQrGap"),
    waQrShow: document.getElementById("waQrShow"),
    waQrLabel: document.getElementById("waQrLabel"),
    waQrUpload: document.getElementById("waQrUpload"),
    waQrPreview: document.getElementById("waQrPreview"),
    btnDefaultWaQr: document.getElementById("btnDefaultWaQr"),
    btnClearWaQr: document.getElementById("btnClearWaQr"),
    fbQrShow: document.getElementById("fbQrShow"),
    fbQrLabel: document.getElementById("fbQrLabel"),
    fbQrUpload: document.getElementById("fbQrUpload"),
    fbQrPreview: document.getElementById("fbQrPreview"),
    btnDefaultFbQr: document.getElementById("btnDefaultFbQr"),
    btnClearFbQr: document.getElementById("btnClearFbQr"),
    igQrShow: document.getElementById("igQrShow"),
    igQrLabel: document.getElementById("igQrLabel"),
    igQrUpload: document.getElementById("igQrUpload"),
    igQrPreview: document.getElementById("igQrPreview"),
    btnDefaultIgQr: document.getElementById("btnDefaultIgQr"),
    btnClearIgQr: document.getElementById("btnClearIgQr"),
    btnReset: document.getElementById("btnReset"),
    btnPrint: document.getElementById("btnPrint"),
    btnDownloadPng: document.getElementById("btnDownloadPng"),
    btnDownloadJpg: document.getElementById("btnDownloadJpg"),
  };

  function loadState() {
    const defaults = createDefaultState();
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.programs) && parsed.programs.length > 0) {
          const merged = { ...defaults, ...parsed };
          merged.templates = (merged.templates || defaults.templates)
            .filter((t) => t.id !== "royal_arch")
            .map((t) => (t.id === "scroll" ? { ...t, src: "assets/templates/tmpnotice_scroll.png" } : t));
          merged.programs.forEach((p) => {
            if (p.bgSrc === "__royal_arch__" || (p.bgSrc || "").includes("tmpnotice_img.jpg")) {
              p.bgSrc = "assets/templates/tmpnotice_scroll.png";
            }
          });
          if (!merged.templates.some((t) => t.id === "heritage_bell")) {
            merged.templates.splice(1, 0, defaults.templates[1]);
          }
          if (!merged.waQrSrc) merged.waQrSrc = defaults.waQrSrc;
          if (!merged.fbQrSrc) merged.fbQrSrc = defaults.fbQrSrc;
          if (!merged.igQrSrc) merged.igQrSrc = defaults.igQrSrc;
          return merged;
        }
      }
    } catch (_) {
      // Ignore storage errors
    }
    return defaults;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore quota errors
    }
  }

  function getActiveProgram() {
    const found = state.programs.find((p) => p.id === state.selectedProgramId);
    if (found) return found;
    state.selectedProgramId = state.programs[0].id;
    return state.programs[0];
  }

  function getImage(src) {
    if (!src) return null;
    if (imageCache.has(src)) {
      const entry = imageCache.get(src);
      return entry.loaded ? entry.img : null;
    }
    const img = new Image();
    const entry = { img, loaded: false };
    imageCache.set(src, entry);
    img.onload = () => {
      entry.loaded = true;
      renderPoster();
    };
    img.onerror = () => {
      entry.loaded = false;
    };
    img.src = src;
    return null;
  }

  function renderProgramDropdown() {
    els.programSelect.innerHTML = "";
    state.programs.forEach((prog) => {
      const opt = document.createElement("option");
      opt.value = prog.id;
      opt.textContent = prog.label || "Untitled Program";
      els.programSelect.appendChild(opt);
    });
    els.programSelect.value = state.selectedProgramId;
    els.btnDeleteProgram.disabled = state.programs.length <= 1;
  }

  function renderTemplateDropdown() {
    const prog = getActiveProgram();
    els.templateSelect.innerHTML = "";

    const solidOpt = document.createElement("option");
    solidOpt.value = "";
    solidOpt.textContent = "Solid Theme (No Image)";
    els.templateSelect.appendChild(solidOpt);

    (state.templates || []).forEach((tpl) => {
      const opt = document.createElement("option");
      opt.value = tpl.src;
      opt.textContent = tpl.name;
      els.templateSelect.appendChild(opt);
    });

    els.templateSelect.value = prog.bgSrc || "";
    const activeTpl = (state.templates || []).find((t) => t.src === prog.bgSrc);
    if (els.btnDeleteTemplate) {
      els.btnDeleteTemplate.disabled = !activeTpl || activeTpl.id === "scroll";
    }
  }

  function syncInputsFromState() {
    renderProgramDropdown();
    renderTemplateDropdown();
    const prog = getActiveProgram();

    els.programLabel.value = prog.label || "";
    els.showProgramTitle.checked = prog.showTitle !== false;
    els.programTitle.value = prog.title || "";
    els.titleSize.value = prog.titleSize ?? 44;
    els.showProgramSubtitle.checked = prog.showSubtitle !== false;
    els.programSubtitle.value = prog.subtitle || "";
    els.subtitleSize.value = prog.subtitleSize ?? 22;
    els.showDateTime.checked = prog.showDateTime !== false;
    els.eventDate.value = prog.eventDate || "";
    els.eventTime.value = prog.eventTime || "";
    els.dateTimeSize.value = prog.dateTimeSize ?? 23;
    els.dateTimeStyle.value = prog.dateTimeStyle || "ribbon";
    const mlText = prog.malayalamDate || computeMalayalamPanchangam(prog.eventDate);
    els.malayalamDate.value = mlText;
    syncMalayalamPickersFromText(mlText, prog.eventDate);
    els.showMalayalamDate.checked = prog.showMalayalamDate !== false;
    els.malayalamDateSize.value = prog.malayalamDateSize ?? 22;
    els.programInkMode.value = prog.inkMode || "dark";
    els.programBgOverlay.value = prog.bgOverlay ?? 0;
    els.showSchedule.checked = prog.showSchedule !== false;
    els.scheduleHeading.value = prog.scheduleHeading ?? "";
    els.scheduleSize.value = prog.scheduleSize ?? 19;

    els.posterSize.value = state.posterSize;
    els.customWidth.value = state.customWidth ?? 1080;
    els.customHeight.value = state.customHeight ?? 1920;
    els.customSizeRow.style.display = state.posterSize === "custom" ? "grid" : "none";
    els.colorTheme.value = state.colorTheme;
    els.useCustomColors.checked = Boolean(state.useCustomColors);
    els.customAccent.value = state.customAccent || "#7c1d13";
    els.customText.value = state.customText || "#2a1205";
    els.customColorsRow.style.display = state.useCustomColors ? "grid" : "none";
    els.fontFamily.value = state.fontFamily;
    els.textScale.value = state.textScale ?? 100;
    els.elementSpacing.value = state.elementSpacing ?? 10;
    els.lineSpacing.value = state.lineSpacing ?? 125;
    els.showBorder.checked = state.showBorder;
    els.showWatermark.checked = state.showWatermark !== false;
    els.watermarkOpacity.value = state.watermarkOpacity ?? 8;
    els.showCornerLamps.checked = state.showCornerLamps !== false;
    els.bellSize.value = state.bellSize ?? 115;
    els.showDividers.checked = state.showDividers !== false;
    els.enableDragMode.checked = Boolean(state.enableDragMode);
    canvas.style.cursor = state.enableDragMode ? "grab" : "default";
    canvas.style.touchAction = state.enableDragMode ? "none" : "auto";
    updateDragButtons();
    els.showInvocation.checked = state.showInvocation !== false;
    els.invocation.value = state.invocation;
    els.invocationSize.value = state.invocationSize ?? 22;
    els.showTempleName.checked = state.showTempleName !== false;
    els.templeName.value = state.templeName;
    els.templeNameSize.value = state.templeNameSize ?? 29;
    els.showTempleLocation.checked = state.showTempleLocation !== false;
    els.templeLocation.value = state.templeLocation;
    els.locationSize.value = state.locationSize ?? 20;
    els.showLogo.checked = state.showLogo;
    els.logoShape.value = state.logoShape || "none";
    els.logoZoom.value = state.logoZoom ?? 100;
    els.logoWidth.value = state.logoWidth ?? 160;
    els.logoHeight.value = state.logoHeight ?? 120;
    els.logoCropX.value = state.logoCropX ?? 0;
    els.logoCropY.value = state.logoCropY ?? 0;
    els.showHero.checked = state.showHero;
    els.heroShape.value = state.heroShape;
    els.heroZoom.value = state.heroZoom;
    els.heroWidth.value = state.heroWidth ?? 85;
    els.heroHeight.value = state.heroHeight ?? 225;
    els.heroCropX.value = state.heroCropX ?? 0;
    els.heroCropY.value = state.heroCropY ?? 0;
    els.showPriests.checked = state.showPriests !== false;
    els.priestsText.value = state.priestsText;
    els.priestsSize.value = state.priestsSize ?? 19;
    els.showFooter.checked = state.showFooter !== false;
    els.footerText.value = state.footerText;
    els.footerSize.value = state.footerSize ?? 19;
    els.showCredit.checked = state.showCredit !== false;
    els.creditText.value = state.creditText ?? "Designed by Trinity Webworks • For inquiries: trinitywebworks.dev@gmail.com";
    els.showQr.checked = state.showQr !== false;
    els.qrLabel.value = state.qrLabel;
    els.showSocialQr.checked = state.showSocialQr !== false;
    els.socialQrHeading.value = state.socialQrHeading ?? "കൂടുതൽ വിവരങ്ങൾക്ക്";
    els.socialQrHeadingSize.value = state.socialQrHeadingSize ?? 22;
    els.socialQrHeadGap.value = state.socialQrHeadGap ?? 14;
    els.socialQrSize.value = state.socialQrSize ?? 100;
    els.showSocialQrLabels.checked = state.showSocialQrLabels !== false;
    els.socialQrLabelSize.value = state.socialQrLabelSize ?? 18;
    els.socialQrLabelGap.value = state.socialQrLabelGap ?? 14;
    els.socialQrGap.value = state.socialQrGap ?? 36;
    els.waQrShow.checked = state.waQrShow !== false;
    els.waQrLabel.value = state.waQrLabel ?? "വാട്സ്ആപ്പ്";
    els.fbQrShow.checked = state.fbQrShow !== false;
    els.fbQrLabel.value = state.fbQrLabel ?? "ഫേസ്ബുക്ക്";
    els.igQrShow.checked = state.igQrShow !== false;
    els.igQrLabel.value = state.igQrLabel ?? "ഇൻസ്റ്റാഗ്രാം";
    syncQrPreviews();
    renderScheduleEditor();
  }

  function syncQrPreviews() {
    if (els.waQrPreview) els.waQrPreview.src = state.waQrSrc || "";
    if (els.fbQrPreview) els.fbQrPreview.src = state.fbQrSrc || "";
    if (els.igQrPreview) els.igQrPreview.src = state.igQrSrc || "";
  }

  function renderScheduleEditor() {
    const prog = getActiveProgram();
    els.scheduleList.innerHTML = "";

    (prog.schedule || []).forEach((item, index) => {
      const row = document.createElement("div");
      const isHeading = item.type === "heading";
      row.className = isHeading ? "schedule-row is-heading" : "schedule-row";

      if (!isHeading) {
        const timeInput = document.createElement("input");
        timeInput.type = "text";
        timeInput.value = item.time || "";
        timeInput.placeholder = "Time";
        timeInput.addEventListener("input", (e) => {
          prog.schedule[index].time = e.target.value;
          updateAndRender();
        });
        row.appendChild(timeInput);
      }

      const nameInput = document.createElement("input");
      nameInput.type = "text";
      nameInput.value = item.name || "";
      nameInput.placeholder = isHeading ? "Subheading (e.g., Morning Poojas)" : "Program item";
      nameInput.addEventListener("input", (e) => {
        prog.schedule[index].name = e.target.value;
        updateAndRender();
      });

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "btn-remove";
      removeBtn.textContent = "×";
      removeBtn.title = "Remove";
      removeBtn.addEventListener("click", () => {
        prog.schedule.splice(index, 1);
        renderScheduleEditor();
        updateAndRender();
      });

      row.append(nameInput, removeBtn);
      els.scheduleList.appendChild(row);
    });
  }

  function updateAndRender() {
    saveState();
    renderPoster();
  }

  const MALAYALAM_MONTHS = [
    "മേടം", "ഇടവം", "മിഥുനം", "കർക്കടകം", "ചിങ്ങം", "കന്നി",
    "തുലാം", "വൃശ്ചികം", "ധനു", "മകരം", "കുംഭം", "മീനം",
  ];

  const NAKSHATRAS = [
    "അശ്വതി", "ഭരണി", "കാർത്തിക", "രോഹിണി", "മകയിരം", "തിരുവാതിര",
    "പുണർതം", "പൂയം", "ആയില്യം", "മകം", "പൂരം", "ഉത്രം",
    "അത്തം", "ചിത്തിര", "ചോതി", "വിശാഖം", "അനിഴം", "തൃക്കേട്ട",
    "മൂലം", "പൂരാടം", "ഉത്രാടം", "തിരുവോണം", "അവിട്ടം", "ചതയം",
    "പൂരുരുട്ടാതി", "ഉത്രട്ടാതി", "രേവതി",
  ];

  function toJulianDay(year, month, day) {
    // 06:00 IST = 00:30 UTC (sunrise reference in Kerala)
    let y = year;
    let m = month;
    if (m <= 2) {
      y -= 1;
      m += 12;
    }
    const A = Math.floor(y / 100);
    const B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + 0.0208 - 1524.5 + B;
  }

  function siderealPositions(jd) {
    const T = (jd - 2451545.0) / 36525.0;
    const rad = Math.PI / 180;
    const norm = (deg) => ((deg % 360) + 360) % 360;

    const L0 = norm(280.46646 + 36000.76983 * T);
    const M = norm(357.52911 + 35999.05029 * T);
    const C = 1.914602 * Math.sin(M * rad) + 0.019993 * Math.sin(2 * M * rad);
    const sunTrop = norm(L0 + C);

    const Lm = norm(218.3164477 + 481267.88123421 * T);
    const Mm = norm(134.9633964 + 477198.8675055 * T);
    const D = norm(297.8501921 + 445267.1114034 * T);
    const moonTrop = norm(
      Lm
      + 6.288774 * Math.sin(Mm * rad)
      + 1.274027 * Math.sin((2 * D - Mm) * rad)
      + 0.658314 * Math.sin(2 * D * rad)
      + 0.213618 * Math.sin(2 * Mm * rad)
      - 0.185116 * Math.sin(M * rad)
    );

    const ayanamsa = 23.8547 + 0.013968 * ((jd - 2451545.0) / 365.25);
    return {
      sun: norm(sunTrop - ayanamsa),
      moon: norm(moonTrop - ayanamsa),
    };
  }

  function computeMalayalamParts(isoDate) {
    if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return null;
    const [year, month, day] = isoDate.split("-").map(Number);
    const jd = toJulianDay(year, month, day);
    const pos = siderealPositions(jd);

    const rashi = Math.floor(pos.sun / 30);
    let mlDay = 1;
    for (let offset = 1; offset <= 32; offset += 1) {
      const prevRashi = Math.floor(siderealPositions(jd - offset).sun / 30);
      if (prevRashi === rashi) {
        mlDay += 1;
      } else {
        break;
      }
    }

    const kollamYear = month >= 8 && rashi >= 4 ? year - 824 : year - 825;
    const mlMonth = MALAYALAM_MONTHS[rashi];
    const nakIndex = Math.floor(pos.moon / (360 / 27));
    const nakshatra = NAKSHATRAS[nakIndex];
    return { kollamYear, mlMonth, mlDay, nakshatra };
  }

  function formatMalayalamParts(parts) {
    if (!parts) return "";
    const starPart = parts.nakshatra ? ` • ${parts.nakshatra} നക്ഷത്രം` : "";
    return `കൊല്ലവർഷം ${parts.kollamYear} • ${parts.mlMonth} ${parts.mlDay}${starPart}`;
  }

  function computeMalayalamPanchangam(isoDate) {
    return formatMalayalamParts(computeMalayalamParts(isoDate));
  }

  function initMalayalamPickers() {
    if (!els.mlYear || !els.mlMonth || !els.mlDay || !els.mlStar) return;
    els.mlYear.innerHTML = "";
    for (let y = 1198; y <= 1210; y += 1) {
      const opt = document.createElement("option");
      opt.value = String(y);
      opt.textContent = String(y);
      els.mlYear.appendChild(opt);
    }

    els.mlMonth.innerHTML = "";
    MALAYALAM_MONTHS.forEach((m) => {
      const opt = document.createElement("option");
      opt.value = m;
      opt.textContent = m;
      els.mlMonth.appendChild(opt);
    });

    els.mlDay.innerHTML = "";
    for (let d = 1; d <= 32; d += 1) {
      const opt = document.createElement("option");
      opt.value = String(d);
      opt.textContent = String(d);
      els.mlDay.appendChild(opt);
    }

    els.mlStar.innerHTML = "";
    const noneOpt = document.createElement("option");
    noneOpt.value = "";
    noneOpt.textContent = "— നക്ഷത്രം —";
    els.mlStar.appendChild(noneOpt);
    NAKSHATRAS.forEach((star) => {
      const opt = document.createElement("option");
      opt.value = star;
      opt.textContent = star;
      els.mlStar.appendChild(opt);
    });
  }

  function syncMalayalamPickersFromText(text, isoDate) {
    if (!els.mlYear || !els.mlMonth || !els.mlDay || !els.mlStar) return;
    const parts = computeMalayalamParts(isoDate) || {
      kollamYear: 1202,
      mlMonth: "മകരം",
      mlDay: 1,
      nakshatra: "പൂയം",
    };

    const yMatch = String(text || "").match(/(\d{4})/);
    const mMatch = MALAYALAM_MONTHS.find((m) => String(text || "").includes(m));
    const dMatch = mMatch ? String(text || "").match(new RegExp(`${mMatch}\\s+(\\d{1,2})`)) : null;
    const sMatch = NAKSHATRAS.find((s) => String(text || "").includes(s));

    els.mlYear.value = yMatch ? yMatch[1] : String(parts.kollamYear);
    els.mlMonth.value = mMatch || parts.mlMonth;
    els.mlDay.value = dMatch ? dMatch[1] : String(parts.mlDay);
    els.mlStar.value = sMatch || "";
  }

  function formatDisplayDate(isoDate) {
    if (!isoDate) return "";
    const parsed = new Date(`${isoDate}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return isoDate;
    return parsed.toLocaleDateString("ml-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  function wrapText(text, maxWidth, font) {
    ctx.font = font;
    const paragraphs = String(text || "").split("\n");
    const lines = [];
    paragraphs.forEach((paragraph) => {
      const trimmed = paragraph.trim();
      if (!trimmed) return;
      const words = trimmed.split(/\s+/);
      let current = words[0] || "";
      for (let i = 1; i < words.length; i += 1) {
        const candidate = `${current} ${words[i]}`;
        if (ctx.measureText(candidate).width <= maxWidth) {
          current = candidate;
        } else {
          lines.push(current);
          current = words[i];
        }
      }
      if (current) lines.push(current);
    });
    return lines;
  }

  function drawRoundedRect(x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function drawTempleArchPath(x, y, w, h) {
    const archHeight = Math.min(w * 0.42, h * 0.42);
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, y + archHeight);
    ctx.quadraticCurveTo(x, y, x + w / 2, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + archHeight);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
  }

  function drawMandalaWatermark(cx, cy, radius, color, opacityPct) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.globalAlpha = Math.max(0.01, Math.min(0.4, (Number(opacityPct) || 8) / 100));

    [0.32, 0.55, 0.78, 0.96].forEach((rFrac, idx) => {
      ctx.lineWidth = idx === 3 ? 2.5 : 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, radius * rFrac, 0, Math.PI * 2);
      ctx.stroke();
    });

    const petals = 16;
    for (let i = 0; i < petals; i += 1) {
      const angle = (i * Math.PI * 2) / petals;
      ctx.save();
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(0, -radius * 0.32);
      ctx.quadraticCurveTo(radius * 0.14, -radius * 0.62, 0, -radius * 0.92);
      ctx.quadraticCurveTo(-radius * 0.14, -radius * 0.62, 0, -radius * 0.32);
      ctx.stroke();
      ctx.restore();
    }

    for (let i = 0; i < 8; i += 1) {
      const angle = (i * Math.PI * 2) / 8;
      ctx.save();
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(radius * 0.09, -radius * 0.18, 0, -radius * 0.32);
      ctx.quadraticCurveTo(-radius * 0.09, -radius * 0.18, 0, 0);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawHangingBell(x, topY, height, color, opacityPct = 30) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.globalAlpha = Math.max(0.05, Math.min(1, (Number(opacityPct) || 30) / 100));
    ctx.lineWidth = 2;

    // Chain
    ctx.beginPath();
    ctx.moveTo(x, topY);
    ctx.lineTo(x, topY + height * 0.48);
    ctx.stroke();

    // Bell dome
    const bellY = topY + height * 0.48;
    const bellH = height * 0.42;
    const bellW = height * 0.38;
    ctx.beginPath();
    ctx.moveTo(x - bellW * 0.15, bellY);
    ctx.quadraticCurveTo(x - bellW * 0.45, bellY + bellH * 0.65, x - bellW * 0.55, bellY + bellH);
    ctx.lineTo(x + bellW * 0.55, bellY + bellH);
    ctx.quadraticCurveTo(x + bellW * 0.45, bellY + bellH * 0.65, x + bellW * 0.15, bellY);
    ctx.closePath();
    ctx.fill();

    // Clapper
    ctx.beginPath();
    ctx.arc(x, bellY + bellH + 4, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawOrnamentalDivider(cx, y, width, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.65;
    ctx.lineWidth = 2;

    const half = width / 2;
    ctx.beginPath();
    ctx.moveTo(cx - half, y);
    ctx.lineTo(cx - 18, y);
    ctx.moveTo(cx + 18, y);
    ctx.lineTo(cx + half, y);
    ctx.stroke();

    // Center diamond motif
    ctx.beginPath();
    ctx.moveTo(cx, y - 7);
    ctx.lineTo(cx + 9, y);
    ctx.lineTo(cx, y + 7);
    ctx.lineTo(cx - 9, y);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawTraditionalBorder(w, h, palette, isScrollBg) {
    const baseX = isScrollBg ? Math.round(w * 0.165) : Math.round(w * 0.03);
    const baseTop = isScrollBg ? Math.round(h * 0.18) : Math.round(w * 0.03);
    const baseBot = isScrollBg ? Math.round(h * 0.19) : Math.round(w * 0.03);

    const off = (state.offsets && state.offsets.border) || { dx: 0, dy: 0 };
    const x1 = baseX + (Number(state.borderLeft) || 0) + (Number(off.dx) || 0);
    const y1 = baseTop + (Number(state.borderTop) || 0) + (Number(off.dy) || 0);
    const x2 = w - baseX - (Number(state.borderRight) || 0) + (Number(off.dx) || 0);
    const y2 = h - baseBot - (Number(state.borderBottom) || 0) + (Number(off.dy) || 0);
    const bw = Math.max(80, x2 - x1);
    const bh = Math.max(80, y2 - y1);
    const innerOffset = 10;
    const borderColor = (state.itemStyles && state.itemStyles.border && state.itemStyles.border.color) || palette.accent;
    const lw = Number(state.borderThickness) || 3.5;

    // Register 4 edge hitboxes so clicking the border selects it without blocking inner elements
    const edgePad = 18;
    hitBoxes.push({ key: "border", x: x1 - edgePad, y: y1 - edgePad, w: bw + edgePad * 2, h: edgePad * 2 });
    hitBoxes.push({ key: "border", x: x1 - edgePad, y: y1 + bh - edgePad, w: bw + edgePad * 2, h: edgePad * 2 });
    hitBoxes.push({ key: "border", x: x1 - edgePad, y: y1, w: edgePad * 2, h: bh });
    hitBoxes.push({ key: "border", x: x1 + bw - edgePad, y: y1, w: edgePad * 2, h: bh });

    ctx.save();
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = lw;
    drawRoundedRect(x1, y1, bw, bh, 14);
    ctx.stroke();

    ctx.lineWidth = Math.max(1, lw * 0.45);
    ctx.globalAlpha = 0.8;
    drawRoundedRect(
      x1 + innerOffset,
      y1 + innerOffset,
      Math.max(40, bw - innerOffset * 2),
      Math.max(40, bh - innerOffset * 2),
      10
    );
    ctx.stroke();
    ctx.restore();
  }

  function drawImageCover(img, x, y, w, h, zoomPct, panXPct = 0, panYPct = 0) {
    const zoom = (zoomPct || 100) / 100;
    const imgRatio = img.width / img.height;
    const boxRatio = w / h;
    let drawW;
    let drawH;

    if (imgRatio > boxRatio) {
      drawH = h * zoom;
      drawW = drawH * imgRatio;
    } else {
      drawW = w * zoom;
      drawH = drawW / imgRatio;
    }
    const maxShiftX = Math.max(0, (drawW - w) / 2);
    const maxShiftY = Math.max(0, (drawH - h) / 2);
    const dx = x + (w - drawW) / 2 + (Number(panXPct) / 50) * maxShiftX;
    const dy = y + (h - drawH) / 2 + (Number(panYPct) / 50) * maxShiftY;
    ctx.drawImage(img, dx, dy, drawW, drawH);
  }

  function getSocialQrMetrics(maxWidth, font, layoutScale = 1) {
    if (state.showSocialQr === false) return { items: [], headingLines: [], totalH: 0, qrSize: 0 };
    const items = [
      { show: state.waQrShow !== false, src: state.waQrSrc, label: state.waQrLabel || "വാട്സ്ആപ്പ്" },
      { show: state.fbQrShow !== false, src: state.fbQrSrc, label: state.fbQrLabel || "ഫേസ്ബുക്ക്" },
      { show: state.igQrShow !== false, src: state.igQrSrc, label: state.igQrLabel || "ഇൻസ്റ്റാഗ്രാം" },
    ]
      .filter((it) => it.show && it.src)
      .map((it) => ({ ...it, img: getImage(it.src) }))
      .filter((it) => it.img);

    if (items.length === 0) return { items: [], headingLines: [], totalH: 0, qrSize: 0 };

    const qrSize = Math.round((Number(state.socialQrSize) || 105) * layoutScale);
    const headPx = Math.round((Number(state.socialQrHeadingSize) || 24) * layoutScale);
    const headGap = Math.round(Number(state.socialQrHeadGap ?? 14) * layoutScale);
    const showLabels = state.showSocialQrLabels !== false;
    const labelPx = Math.round((Number(state.socialQrLabelSize) || 20) * layoutScale);
    const labelGap = Math.round(Number(state.socialQrLabelGap ?? 14) * layoutScale);
    const gapX = Math.round((Number(state.socialQrGap) || 36) * layoutScale);
    const heading = (state.socialQrHeading || "").trim();
    const headingLines = heading ? wrapText(heading, maxWidth, `700 ${headPx}px "${font}", sans-serif`) : [];
    const headingH = headingLines.length > 0 ? headingLines.length * Math.round(headPx * 1.3) + headGap : 0;
    const labelH = showLabels ? labelGap + labelPx + 8 : 10;
    const totalH = headingH + qrSize + labelH;
    return { items, headingLines, headingH, totalH, qrSize, headPx, showLabels, labelPx, labelGap, gapX };
  }

  function drawSocialQrRow(centerX, topY, metrics, font, labelColor, headingColor) {
    if (!metrics || metrics.items.length === 0) return;
    const { items, headingLines, headingH, qrSize, headPx, showLabels, labelPx, labelGap, gapX } = metrics;
    const totalW = items.length * qrSize + (items.length - 1) * gapX;
    const startX = centerX - totalW / 2;

    if (headingLines.length > 0) {
      ctx.fillStyle = headingColor;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.font = `700 ${headPx}px "${font}", sans-serif`;
      headingLines.forEach((line, i) => {
        ctx.fillText(line, centerX, topY + i * Math.round(headPx * 1.3));
      });
    }

    const qrY = topY + headingH;
    items.forEach((it, idx) => {
      const qx = startX + idx * (qrSize + gapX);
      ctx.save();
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = headingColor;
      ctx.lineWidth = 1.5;
      drawRoundedRect(qx - 6, qrY - 6, qrSize + 12, qrSize + 12, 10);
      ctx.fill();
      ctx.globalAlpha = 0.35;
      ctx.stroke();
      ctx.restore();

      const imgRatio = it.img.width / it.img.height;
      let dw = qrSize;
      let dh = qrSize;
      if (imgRatio > 1) {
        dh = qrSize / imgRatio;
      } else {
        dw = qrSize * imgRatio;
      }
      ctx.drawImage(it.img, qx + (qrSize - dw) / 2, qrY + (qrSize - dh) / 2, dw, dh);

      if (showLabels && it.label.trim()) {
        ctx.fillStyle = labelColor;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.font = `700 ${labelPx}px "${font}", sans-serif`;
        ctx.fillText(it.label.trim(), qx + qrSize / 2, qrY + qrSize + labelGap, qrSize + gapX - 6);
      }
    });
  }

  function getItemStyle(key, defWeight, defColor, defFont) {
    const custom = (state.itemStyles && state.itemStyles[key]) || {};
    return {
      weight: custom.weight || defWeight,
      color: custom.color || defColor,
      font: custom.font || defFont,
    };
  }

  function withOffset(key, x, y, w, h, drawFn) {
    const off = (state.offsets && state.offsets[key]) || { dx: 0, dy: 0 };
    const dx = Number(off.dx) || 0;
    const dy = Number(off.dy) || 0;
    hitBoxes.push({ key, x: x + dx, y: y + dy, w, h });
    ctx.save();
    ctx.translate(dx, dy);
    drawFn();
    ctx.restore();
  }

  function renderPoster() {
    hitBoxes = [];
    const prog = getActiveProgram();
    const baseSize = SIZES[state.posterSize] || SIZES.story;
    const W = state.posterSize === "custom" ? Math.max(400, Math.min(4000, Number(state.customWidth) || 1080)) : baseSize.width;
    const H = state.posterSize === "custom" ? Math.max(400, Math.min(4000, Number(state.customHeight) || 1920)) : baseSize.height;
    const theme = THEMES[state.colorTheme] || THEMES.saffron_cream;
    const inkKey = prog.inkMode || theme.defaultInk || "dark";
    const basePalette = INK_PALETTES[inkKey] || INK_PALETTES.dark;
    const palette = state.useCustomColors
      ? {
          ...basePalette,
          accent: state.customAccent || basePalette.accent,
          accentSoft: state.customAccent || basePalette.accentSoft,
          badgeBg: state.customAccent || basePalette.badgeBg,
          textPrimary: state.customText || basePalette.textPrimary,
          textMuted: state.customText || basePalette.textMuted,
        }
      : basePalette;
    const isSquare = state.posterSize === "square" || Math.abs(W - H) < 120;
    const font = state.fontFamily || "Noto Sans Malayalam";

    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, W, H);
    els.dimensionsBadge.textContent = state.posterSize === "custom" ? `${W} × ${H} px` : baseSize.label;

    // 1. Per-Program Background Image OR Fallback Theme Background
    const bgImg = getImage(prog.bgSrc);
    const isScrollBg = (prog.bgSrc || "").includes("tmpnotice_scroll") || (prog.bgSrc || "").includes("tmpnotice_img");
    const isBellBg = (prog.bgSrc || "").includes("newtmpnotice_clean");

    if (bgImg) {
      if (isScrollBg) {
        ctx.fillStyle = "#f5ebd6";
        ctx.fillRect(0, 0, W, H);
        if (W / H > 0.72) {
          ctx.drawImage(
            bgImg,
            bgImg.width * 0.055,
            bgImg.height * 0.045,
            bgImg.width * 0.89,
            bgImg.height * 0.91,
            0,
            0,
            W,
            H
          );
        } else {
          drawImageCover(bgImg, 0, 0, W, H, 116);
        }
      } else {
        drawImageCover(bgImg, 0, 0, W, H, 100);
      }
      const overlayAlpha = (Number(prog.bgOverlay) || 0) / 100;
      if (overlayAlpha > 0) {
        ctx.fillStyle = inkKey === "light"
          ? `rgba(10, 4, 4, ${overlayAlpha})`
          : `rgba(255, 248, 232, ${overlayAlpha})`;
        ctx.fillRect(0, 0, W, H);
      }
    } else {
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, theme.bgTop);
      grad.addColorStop(1, theme.bgBottom);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    }

    if (state.showBorder) {
      drawTraditionalBorder(W, H, palette, isScrollBg);
    }

    // Safe inner margins (strictly inside scroll rollers / bell borders)
    const sideMargin = isScrollBg ? Math.round(W * 0.205) : isBellBg ? Math.round(W * 0.14) : Math.round(W * 0.07);
    const contentWidth = W - sideMargin * 2;
    let y = isScrollBg ? Math.round(H * 0.215) : isBellBg ? Math.round(H * 0.125) : Math.round(H * 0.055);
    const bottomSafeY = isScrollBg ? Math.round(H * 0.775) : isBellBg ? Math.round(H * 0.87) : H - Math.round(H * 0.07);

    const availH = Math.max(240, bottomSafeY - y);
    const refAvailH = isScrollBg ? 1075 : isBellBg ? 1300 : 1680;
    const layoutScale = Math.max(0.42, Math.min(1.4, Math.min(W / 1080, availH / refAvailH)));

    if (state.showWatermark !== false) {
      drawMandalaWatermark(W / 2, (y + bottomSafeY) / 2, Math.min(contentWidth * 0.48, 280 * layoutScale), palette.accent, state.watermarkOpacity);
    }
    if (state.showCornerLamps !== false) {
      const bellTop = isScrollBg ? Math.round(H * 0.19) : Math.round(H * 0.035);
      const bSize = Math.round((Number(state.bellSize) || 115) * layoutScale);
      const bw = Math.max(36, Math.round(bSize * 0.5));
      const blx = sideMargin + 22;
      const brx = W - sideMargin - 22;
      const leftColor = (state.itemStyles && state.itemStyles.bellLeft && state.itemStyles.bellLeft.color) || palette.accent;
      const rightColor = (state.itemStyles && state.itemStyles.bellRight && state.itemStyles.bellRight.color) || palette.accent;
      withOffset("bellLeft", blx - bw / 2, bellTop, bw, bSize, () => {
        drawHangingBell(blx, bellTop, bSize, leftColor, state.bellOpacity);
      });
      withOffset("bellRight", brx - bw / 2, bellTop, bw, bSize, () => {
        drawHangingBell(brx, bellTop, bSize, rightColor, state.bellOpacity);
      });
    }
    const scale = ((Number(state.textScale) || 100) / 100) * layoutScale;
    const gap = Math.round(Number(state.elementSpacing ?? 10) * layoutScale);
    const lineMult = (Number(state.lineSpacing) || 125) / 100;

    // 2. Invocation
    if (state.showInvocation !== false && state.invocation.trim()) {
      const invPx = Math.round((Number(state.invocationSize) || 22) * scale);
      const invSt = getItemStyle("invocation", "600", palette.accentSoft, font);
      const invY = y;
      withOffset("invocation", sideMargin, invY, contentWidth, invPx + 6, () => {
        ctx.fillStyle = invSt.color;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.font = `${invSt.weight} ${invPx}px "${invSt.font}", sans-serif`;
        ctx.fillText(state.invocation.trim(), W / 2, invY, contentWidth);
      });
      y += invPx + gap;
    }

    // 3. Persistent Temple Logo
    const logoImg = state.showLogo ? getImage(state.logoSrc) : null;
    if (state.showLogo && logoImg) {
      const boxH = Math.round((Number(state.logoHeight) || 120) * layoutScale);
      const shape = state.logoShape || "none";
      const ratio = logoImg.width / logoImg.height;
      const boxW = shape === "none" ? Math.round(boxH * ratio) : Math.round((Number(state.logoWidth) || Math.round(boxH * ratio)) * layoutScale);
      const realH = shape === "circle" ? Math.min(boxW, boxH) : boxH;
      const realW = shape === "circle" ? realH : boxW;
      const lx = (W - realW) / 2;
      const ly = y;
      withOffset("logo", lx, ly, realW, realH, () => {
        ctx.save();
        if (shape === "circle") {
          const r = realH / 2;
          ctx.beginPath();
          ctx.arc(lx + r, ly + r, r, 0, Math.PI * 2);
          ctx.clip();
        } else if (shape === "rounded") {
          drawRoundedRect(lx, ly, realW, realH, 14);
          ctx.clip();
        } else {
          ctx.beginPath();
          ctx.rect(lx, ly, realW, realH);
          ctx.clip();
        }
        drawImageCover(logoImg, lx, ly, realW, realH, Number(state.logoZoom) || 100, state.logoCropX, state.logoCropY);
        ctx.restore();
      });
      y += realH + gap;
    }

    // 4. Temple Name (single clean line) & Location
    if (state.showTempleName !== false && state.templeName.trim()) {
      const baseNameSize = Number(state.templeNameSize) || (isSquare ? 25 : isScrollBg ? 29 : 36);
      const nameSt = getItemStyle("templeName", "700", palette.accent, font);
      let sizePx = Math.round(baseNameSize * scale);
      ctx.font = `${nameSt.weight} ${sizePx}px "${nameSt.font}", sans-serif`;
      while (ctx.measureText(state.templeName.trim()).width > contentWidth && sizePx > 14) {
        sizePx -= 1;
        ctx.font = `${nameSt.weight} ${sizePx}px "${nameSt.font}", sans-serif`;
      }
      const ny = y;
      withOffset("templeName", sideMargin, ny, contentWidth, sizePx + 6, () => {
        ctx.fillStyle = nameSt.color;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.font = `${nameSt.weight} ${sizePx}px "${nameSt.font}", sans-serif`;
        ctx.fillText(state.templeName.trim(), W / 2, ny);
      });
      y += sizePx + Math.max(4, Math.round(gap * 0.7));
    }

    if (state.showTempleLocation !== false && state.templeLocation.trim()) {
      const locPx = Math.round((Number(state.locationSize) || 20) * scale);
      const locSt = getItemStyle("templeLocation", "500", palette.textMuted, font);
      const ly = y;
      withOffset("templeLocation", sideMargin, ly, contentWidth, locPx + 6, () => {
        ctx.fillStyle = locSt.color;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.font = `${locSt.weight} ${locPx}px "${locSt.font}", sans-serif`;
        ctx.fillText(state.templeLocation.trim(), W / 2, ly, contentWidth);
      });
      y += locPx + gap;
    }

    // 5. Persistent Temple Side / Main Photo
    const heroImg = state.showHero ? getImage(state.heroSrc) : null;
    if (state.showHero && heroImg) {
      const widthPct = Math.max(40, Math.min(100, Number(state.heroWidth) || 85)) / 100;
      const boxW = state.heroShape === "banner" ? contentWidth : Math.round(contentWidth * widthPct);
      const boxH = Math.round((Number(state.heroHeight) || 225) * layoutScale);
      const boxX = (W - boxW) / 2;
      const boxY = y;
      const realH = state.heroShape === "circle" ? Math.min(boxW, boxH) : boxH;

      withOffset("hero", boxX, boxY, boxW, realH, () => {
        ctx.save();
        if (state.heroShape === "arch") {
          drawTempleArchPath(boxX, boxY, boxW, boxH);
        } else if (state.heroShape === "circle") {
          const radius = Math.min(boxW, boxH) / 2;
          ctx.beginPath();
          ctx.arc(W / 2, boxY + radius, radius, 0, Math.PI * 2);
        } else {
          drawRoundedRect(boxX, boxY, boxW, boxH, 16);
        }
        ctx.clip();
        drawImageCover(heroImg, boxX, boxY, boxW, boxH, Number(state.heroZoom), state.heroCropX, state.heroCropY);
        ctx.restore();

        ctx.save();
        ctx.strokeStyle = palette.accent;
        ctx.lineWidth = 3;
        if (state.heroShape === "arch") {
          drawTempleArchPath(boxX, boxY, boxW, boxH);
        } else if (state.heroShape === "circle") {
          const radius = Math.min(boxW, boxH) / 2;
          ctx.beginPath();
          ctx.arc(W / 2, boxY + radius, radius, 0, Math.PI * 2);
        } else {
          drawRoundedRect(boxX, boxY, boxW, boxH, 16);
        }
        ctx.stroke();
        ctx.restore();
      });

      y += realH + gap + 6;
    }

    // 6. Program Title & Subtitle
    if (state.showDividers !== false) {
      const divW = Math.min(contentWidth * 0.95, Number(state.dividerWidth) || 320);
      const dy = y + 4;
      const divColor = (state.itemStyles && state.itemStyles.divider && state.itemStyles.divider.color) || palette.accent;
      withOffset("divider", W / 2 - divW / 2, dy - 10, divW, 20, () => {
        drawOrnamentalDivider(W / 2, dy, divW, divColor);
      });
      y += 18;
    }
    if (prog.showTitle !== false && (prog.title || "").trim()) {
      const baseTitle = Number(prog.titleSize) || (isSquare ? 38 : isScrollBg ? 50 : 54);
      const titleSt = getItemStyle("title", "800", palette.textPrimary, font);
      const titlePx = Math.round(baseTitle * scale);
      const titleFont = `${titleSt.weight} ${titlePx}px "${titleSt.font}", sans-serif`;
      const titleLines = wrapText(prog.title, contentWidth, titleFont);
      const ty = y;
      const th = titleLines.length * Math.round(titlePx * lineMult);
      withOffset("title", sideMargin, ty, contentWidth, th, () => {
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.font = titleFont;
        titleLines.forEach((line, i) => {
          const ly = ty + i * Math.round(titlePx * lineMult);
          ctx.lineWidth = 5;
          ctx.strokeStyle = inkKey === "light" ? "rgba(0,0,0,0.65)" : "rgba(255,249,235,0.85)";
          ctx.strokeText(line, W / 2, ly);
          ctx.fillStyle = titleSt.color;
          ctx.fillText(line, W / 2, ly);
        });
      });
      y += th + Math.max(2, Math.round(gap * 0.4));
    }

    if (prog.showSubtitle !== false && (prog.subtitle || "").trim()) {
      const subPx = Math.round((Number(prog.subtitleSize) || 22) * scale);
      const subSt = getItemStyle("subtitle", "400", palette.textMuted, font);
      const subFont = `${subSt.weight} ${subPx}px "${subSt.font}", sans-serif`;
      const subLines = wrapText(prog.subtitle, contentWidth - 20, subFont);
      const sy = y;
      const sh = subLines.length * Math.round(subPx * lineMult);
      withOffset("subtitle", sideMargin, sy, contentWidth, sh, () => {
        ctx.fillStyle = subSt.color;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.font = subFont;
        subLines.forEach((line, i) => {
          ctx.fillText(line, W / 2, sy + i * Math.round(subPx * lineMult));
        });
      });
      y += sh + gap;
    }

    // 7. Date & Time Pill / Ribbon
    const formattedDate = formatDisplayDate(prog.eventDate);
    const dateTimeParts = [formattedDate, (prog.eventTime || "").trim()].filter(Boolean).join("  •  ");
    if (prog.showDateTime !== false && dateTimeParts) {
      const dtPx = Math.round((Number(prog.dateTimeSize) || 26) * scale);
      const dtStyle = prog.dateTimeStyle || "ribbon";
      ctx.font = `700 ${dtPx}px "${font}", sans-serif`;
      const textW = ctx.measureText(dateTimeParts).width;
      const pillW = Math.min(contentWidth, textW + 64);
      const pillH = Math.round(dtPx * 1.95);
      const pillX = (W - pillW) / 2;
      const py = y;

      withOffset("dateTime", pillX, py, pillW, pillH, () => {
        if (dtStyle === "plain") {
          ctx.strokeStyle = palette.accent;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(pillX + 10, py + 2);
          ctx.lineTo(pillX + pillW - 10, py + 2);
          ctx.moveTo(pillX + 10, py + pillH - 2);
          ctx.lineTo(pillX + pillW - 10, py + pillH - 2);
          ctx.stroke();
          ctx.fillStyle = palette.accent;
        } else if (dtStyle === "outline") {
          ctx.strokeStyle = palette.accent;
          ctx.lineWidth = 2.5;
          drawRoundedRect(pillX, py, pillW, pillH, 10);
          ctx.stroke();
          ctx.lineWidth = 1;
          drawRoundedRect(pillX + 5, py + 5, pillW - 10, pillH - 10, 7);
          ctx.stroke();
          ctx.fillStyle = palette.accent;
        } else if (dtStyle === "ribbon") {
          ctx.fillStyle = palette.badgeBg;
          drawRoundedRect(pillX, py, pillW, pillH, 10);
          ctx.fill();
          ctx.strokeStyle = "#f3d58d";
          ctx.lineWidth = 2;
          drawRoundedRect(pillX + 5, py + 5, pillW - 10, pillH - 10, 7);
          ctx.stroke();
          ctx.fillStyle = palette.badgeText;
        } else {
          ctx.fillStyle = palette.badgeBg;
          drawRoundedRect(pillX, py, pillW, pillH, 999);
          ctx.fill();
          ctx.fillStyle = palette.badgeText;
        }

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `700 ${dtPx}px "${font}", sans-serif`;
        ctx.fillText(dateTimeParts, W / 2, py + pillH / 2 + 1, pillW - 28);
        ctx.textBaseline = "top";
      });
      y += pillH + gap;
    }

    if (prog.showMalayalamDate !== false && (prog.malayalamDate || "").trim()) {
      const mlPx = Math.round((Number(prog.malayalamDateSize) || 25) * scale);
      const mlSt = getItemStyle("malayalamDate", "700", palette.accentSoft, font);
      const my = y;
      withOffset("malayalamDate", sideMargin, my, contentWidth, mlPx + 6, () => {
        ctx.fillStyle = mlSt.color;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.font = `${mlSt.weight} ${mlPx}px "${mlSt.font}", sans-serif`;
        ctx.fillText(`✦  ${prog.malayalamDate.trim()}  ✦`, W / 2, my, contentWidth);
      });
      y += mlPx + gap;
    }

    // 8. Schedule Box with Editable Heading & Subheadings
    const validRows = (prog.schedule || []).filter((item) =>
      item.type === "heading" ? (item.name || "").trim() : (item.time || "").trim() || (item.name || "").trim()
    );
    const headingText = (prog.scheduleHeading || "").trim();

    // Pre-calculate footer & social QR heights so nothing ever overlaps
    const socialMetrics = getSocialQrMetrics(contentWidth, font, layoutScale);
    const prPx = Math.round((Number(state.priestsSize) || 19) * scale);
    const ftPx = Math.round((Number(state.footerSize) || 19) * scale);
    const hasPriests = state.showPriests !== false && state.priestsText.trim();
    const hasFooter = state.showFooter !== false && state.footerText.trim();
    const footerBlockH = (hasPriests ? Math.round(prPx * lineMult) : 0) + (hasFooter ? Math.round(ftPx * lineMult) : 0) + 10;
    const reservedBottomH = footerBlockH + (socialMetrics.totalH > 0 ? socialMetrics.totalH + 16 : 0);

    if (prog.showSchedule !== false && (validRows.length > 0 || headingText)) {
      const schedPx = Math.round((Number(prog.scheduleSize) || 19) * scale);
      const rowH = Math.round(schedPx * lineMult * 1.45);
      const headerSpace = headingText ? Math.round(schedPx * 2.3) : 14;
      const maxRows = Math.min(validRows.length, 6);
      const schedH = headerSpace + maxRows * rowH + 14;
      const schedX = sideMargin;
      const schedW = contentWidth;

      if (y + schedH < bottomSafeY - reservedBottomH) {
        const sy = y;
        withOffset("schedule", schedX, sy, schedW, schedH, () => {
          if (isScrollBg || isBellBg) {
            ctx.save();
            ctx.strokeStyle = palette.cardBorder;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(schedX + 20, sy);
            ctx.lineTo(schedX + schedW - 20, sy);
            ctx.moveTo(schedX + 20, sy + schedH);
            ctx.lineTo(schedX + schedW - 20, sy + schedH);
            ctx.stroke();
            ctx.restore();
          } else {
            ctx.fillStyle = palette.cardBg;
            ctx.strokeStyle = palette.cardBorder;
            ctx.lineWidth = 2;
            drawRoundedRect(schedX, sy, schedW, schedH, 14);
            ctx.fill();
            ctx.stroke();
          }

          let ry = sy + 12;
          if (headingText) {
            ctx.fillStyle = palette.accent;
            ctx.textAlign = "center";
            ctx.font = `700 ${schedPx + 2}px "${font}", sans-serif`;
            ctx.fillText(headingText, W / 2, ry, schedW - 30);
            ry += Math.round(schedPx * 1.7);
          }

          validRows.slice(0, maxRows).forEach((item) => {
            if (item.type === "heading") {
              ctx.textAlign = "center";
              ctx.fillStyle = palette.accentSoft;
              ctx.font = `700 ${schedPx}px "${font}", sans-serif`;
              ctx.fillText(`— ${item.name.trim()} —`, W / 2, ry, schedW - 30);
            } else {
              ctx.textAlign = "left";
              ctx.fillStyle = palette.accentSoft;
              ctx.font = `700 ${schedPx}px "${font}", sans-serif`;
              ctx.fillText((item.time || "").trim(), schedX + 20, ry);

              ctx.fillStyle = palette.textPrimary;
              ctx.font = `500 ${schedPx}px "${font}", sans-serif`;
              ctx.fillText((item.name || "").trim(), schedX + 150, ry, schedW - 170);
            }
            ry += rowH;
          });
        });
        y += schedH + gap;
      }
    }

    // 9. Social QRs + Footer, Priests & Optional Donation QR
    const footerStartY = Math.max(y + (socialMetrics.totalH > 0 ? socialMetrics.totalH + 28 : 14), bottomSafeY - footerBlockH);
    if (socialMetrics.totalH > 0) {
      const socialTopY = Math.max(y + 12, Math.round((y + (footerStartY - socialMetrics.totalH - 12)) / 2));
      const socialTotalW = socialMetrics.items.length * socialMetrics.qrSize + (socialMetrics.items.length - 1) * socialMetrics.gapX;
      const socialX = Math.min(sideMargin, W / 2 - socialTotalW / 2 - 12);
      const socialW = Math.max(contentWidth, socialTotalW + 24);
      withOffset("socialQr", socialX, socialTopY, socialW, socialMetrics.totalH, () => {
        drawSocialQrRow(W / 2, socialTopY, socialMetrics, font, palette.textPrimary, palette.accent);
      });
    }

    const qrImg = state.showQr !== false ? getImage(state.qrSrc) : null;
    const qrSize = isSquare ? 74 : 92;

    if (qrImg) {
      const qrX = W - sideMargin - qrSize;
      const qrY = footerStartY - 12;
      withOffset("donationQr", qrX - 5, qrY - 5, qrSize + 10, qrSize + 30, () => {
        ctx.fillStyle = "#ffffff";
        drawRoundedRect(qrX - 5, qrY - 5, qrSize + 10, qrSize + 10, 8);
        ctx.fill();
        ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize);

        if (state.qrLabel.trim()) {
          ctx.fillStyle = palette.textMuted;
          ctx.textAlign = "center";
          ctx.font = `600 13px "${font}", sans-serif`;
          ctx.fillText(state.qrLabel.trim(), qrX + qrSize / 2, qrY + qrSize + 8, qrSize + 20);
        }
      });
    }

    const footerCenterX = qrImg ? sideMargin + (contentWidth - qrSize - 20) / 2 : W / 2;
    const footerMaxW = qrImg ? contentWidth - qrSize - 24 : contentWidth;
    if (hasPriests || hasFooter) {
      withOffset("footer", sideMargin, footerStartY, footerMaxW, footerBlockH, () => {
        let fy = footerStartY;
        if (hasPriests) {
          ctx.fillStyle = palette.accentSoft;
          ctx.textAlign = "center";
          ctx.font = `600 ${prPx}px "${font}", sans-serif`;
          ctx.fillText(state.priestsText.trim(), footerCenterX, fy, footerMaxW);
          fy += Math.round(prPx * lineMult);
        }

        if (hasFooter) {
          const footFont = `600 ${ftPx}px "${font}", sans-serif`;
          const footLines = wrapText(state.footerText, footerMaxW, footFont);
          ctx.fillStyle = palette.textMuted;
          ctx.textAlign = "center";
          ctx.font = footFont;
          footLines.slice(0, 2).forEach((line) => {
            ctx.fillText(line, footerCenterX, fy);
            fy += Math.round(ftPx * lineMult);
          });
        }
      });
    }

    if (state.showCredit !== false && (state.creditText || "").trim()) {
      const crPx = Math.max(12, Math.round(16 * layoutScale));
      const crText = state.creditText.trim();
      ctx.font = `600 ${crPx}px sans-serif`;
      const tw = ctx.measureText(crText).width;
      const pillW = Math.min(W - 40, tw + 28);
      const pillH = crPx + 12;
      const crCenterY = isScrollBg ? Math.round(H * 0.875) : H - pillH / 2 - 8;
      const crX = (W - pillW) / 2;
      const crY = crCenterY - pillH / 2;
      withOffset("credit", crX, crY, pillW, pillH, () => {
        ctx.save();
        ctx.fillStyle = "rgba(255, 250, 238, 0.88)";
        drawRoundedRect(crX, crY, pillW, pillH, 6);
        ctx.fill();
        ctx.fillStyle = "#2a1205";
        ctx.font = `600 ${crPx}px sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(crText, W / 2, crCenterY, pillW - 16);
        ctx.restore();
      });
    }

    // Selection overlay in Select & Move mode (hidden during export)
    if (state.enableDragMode && !isExporting && selectedKeys.length > 0) {
      ctx.save();
      ctx.lineWidth = 3;
      ctx.setLineDash([10, 6]);
      hitBoxes.forEach((box) => {
        if (selectedKeys.includes(box.key)) {
          const isLocked = (state.lockedKeys || []).includes(box.key);
          ctx.strokeStyle = isLocked ? "#38bdf8" : "#f59e0b";
          ctx.strokeRect(box.x - 6, box.y - 6, box.w + 12, box.h + 12);
        }
      });
      ctx.restore();
    }
  }

  function handleFileUpload(inputEl, onDataUrl) {
    inputEl.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          onDataUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    });
  }

  function sanitizeFilePart(str) {
    return String(str || "")
      .trim()
      .replace(/[\\/:*?"<>|]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function downloadPoster(mime, ext) {
    isExporting = true;
    renderPoster();
    isExporting = false;
    const prog = getActiveProgram();
    const progName = sanitizeFilePart((prog.title || prog.label || "temple-poster").split("\n")[0]);
    const datePart = sanitizeFilePart(prog.eventDate || new Date().toISOString().slice(0, 10));
    const timePart = sanitizeFilePart(prog.eventTime);
    const filename = [progName || "temple-poster", datePart, timePart].filter(Boolean).join("_");

    const link = document.createElement("a");
    link.download = `${filename}.${ext}`;
    link.href = canvas.toDataURL(mime, 0.95);
    link.click();
    renderPoster();
  }

  // Tab switching
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      document.querySelectorAll(".tab-content").forEach((panel) => panel.classList.remove("active"));
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });

  // Program selector & dynamic add/delete
  els.programSelect.addEventListener("change", () => {
    state.selectedProgramId = els.programSelect.value;
    els.programBgUpload.value = "";
    syncInputsFromState();
    updateAndRender();
  });

  els.btnAddProgram.addEventListener("click", () => {
    const nextNum = state.programs.length + 1;
    const newProg = {
      id: `prog-${Date.now()}`,
      label: `പരിപാടി ${nextNum} — പുതിയ പരിപാടി`,
      title: `പുതിയ ക്ഷേത്ര പരിപാടി ${nextNum}`,
      subtitle: "ഏവർക്കും ഹാർദ്ദവമായ സ്വാഗതം",
      eventDate: new Date().toISOString().slice(0, 10),
      eventTime: "രാവിലെ 6:00 – രാത്രി 8:00",
      malayalamDate: "",
      bgSrc: "assets/templates/tmpnotice_img.jpg",
      inkMode: "dark",
      bgOverlay: 0,
      scheduleHeading: "പ്രോഗ്രാം വിവരങ്ങൾ",
      schedule: [{ type: "item", time: "6:00 AM", name: "വിശേഷാൽ പൂജ" }],
    };
    state.programs.push(newProg);
    state.selectedProgramId = newProg.id;
    syncInputsFromState();
    updateAndRender();
  });

  els.btnDeleteProgram.addEventListener("click", () => {
    if (state.programs.length <= 1) return;
    state.programs = state.programs.filter((p) => p.id !== state.selectedProgramId);
    state.selectedProgramId = state.programs[0].id;
    syncInputsFromState();
    updateAndRender();
  });

  // Program-specific fields
  els.programLabel.addEventListener("input", () => {
    const prog = getActiveProgram();
    prog.label = els.programLabel.value;
    const opt = els.programSelect.querySelector(`option[value="${prog.id}"]`);
    if (opt) opt.textContent = prog.label || "Untitled Program";
    saveState();
  });

  [
    ["programTitle", "title", "value"],
    ["showProgramTitle", "showTitle", "checked"],
    ["titleSize", "titleSize", "value"],
    ["programSubtitle", "subtitle", "value"],
    ["showProgramSubtitle", "showSubtitle", "checked"],
    ["subtitleSize", "subtitleSize", "value"],
    ["showDateTime", "showDateTime", "checked"],
    ["eventDate", "eventDate", "value"],
    ["eventTime", "eventTime", "value"],
    ["dateTimeSize", "dateTimeSize", "value"],
    ["dateTimeStyle", "dateTimeStyle", "value"],
    ["malayalamDate", "malayalamDate", "value"],
    ["malayalamDateSize", "malayalamDateSize", "value"],
    ["programInkMode", "inkMode", "value"],
    ["programBgOverlay", "bgOverlay", "value"],
    ["showSchedule", "showSchedule", "checked"],
    ["scheduleHeading", "scheduleHeading", "value"],
    ["scheduleSize", "scheduleSize", "value"],
  ].forEach(([elKey, progKey, prop]) => {
    const eventName = prop === "checked" || els[elKey].tagName === "SELECT" ? "change" : "input";
    els[elKey].addEventListener(eventName, () => {
      const prog = getActiveProgram();
      prog[progKey] = els[elKey][prop];
      if (elKey === "eventDate") {
        const autoVal = computeMalayalamPanchangam(els.eventDate.value);
        if (autoVal) {
          prog.malayalamDate = autoVal;
          els.malayalamDate.value = autoVal;
          syncMalayalamPickersFromText(autoVal, els.eventDate.value);
        }
      }
      updateAndRender();
    });
  });

  els.showMalayalamDate.addEventListener("change", () => {
    getActiveProgram().showMalayalamDate = els.showMalayalamDate.checked;
    updateAndRender();
  });

  els.btnAutoMalayalam.addEventListener("click", () => {
    const prog = getActiveProgram();
    const autoVal = computeMalayalamPanchangam(els.eventDate.value);
    if (autoVal) {
      prog.malayalamDate = autoVal;
      els.malayalamDate.value = autoVal;
      syncMalayalamPickersFromText(autoVal, els.eventDate.value);
      prog.showMalayalamDate = true;
      els.showMalayalamDate.checked = true;
      updateAndRender();
    }
  });

  [els.mlYear, els.mlMonth, els.mlDay, els.mlStar].forEach((picker) => {
    if (!picker) return;
    picker.addEventListener("change", () => {
      const prog = getActiveProgram();
      const formatted = formatMalayalamParts({
        kollamYear: els.mlYear.value,
        mlMonth: els.mlMonth.value,
        mlDay: els.mlDay.value,
        nakshatra: els.mlStar.value,
      });
      prog.malayalamDate = formatted;
      els.malayalamDate.value = formatted;
      prog.showMalayalamDate = true;
      els.showMalayalamDate.checked = true;
      updateAndRender();
    });
  });

  els.templateSelect.addEventListener("change", () => {
    const prog = getActiveProgram();
    prog.bgSrc = els.templateSelect.value;
    const matched = (state.templates || []).find((t) => t.src === prog.bgSrc);
    if (matched) {
      prog.inkMode = matched.inkMode || "dark";
      els.programInkMode.value = prog.inkMode;
    }
    if (els.btnDeleteTemplate) {
      els.btnDeleteTemplate.disabled = !matched || matched.id === "scroll";
    }
    updateAndRender();
  });

  if (els.btnDeleteTemplate) {
    els.btnDeleteTemplate.addEventListener("click", () => {
      const prog = getActiveProgram();
      const activeTpl = (state.templates || []).find((t) => t.src === prog.bgSrc);
      if (!activeTpl || activeTpl.id === "scroll") return;
      state.templates = state.templates.filter((t) => t.id !== activeTpl.id);
      const fallback = state.templates[0];
      prog.bgSrc = fallback ? fallback.src : "";
      prog.inkMode = fallback ? fallback.inkMode : "dark";
      renderTemplateDropdown();
      updateAndRender();
    });
  }

  handleFileUpload(els.programBgUpload, (dataUrl) => {
    const nextNum = (state.templates || []).length + 1;
    const newTpl = {
      id: `tpl-${Date.now()}`,
      name: `Custom Template ${nextNum}`,
      src: dataUrl,
      inkMode: getActiveProgram().inkMode || "dark",
    };
    state.templates = state.templates || [];
    state.templates.push(newTpl);
    getActiveProgram().bgSrc = dataUrl;
    renderTemplateDropdown();
    updateAndRender();
  });

  els.btnClearProgramBg.addEventListener("click", () => {
    const prog = getActiveProgram();
    const theme = THEMES[state.colorTheme] || THEMES.saffron_cream;
    prog.bgSrc = "";
    els.templateSelect.value = "";
    prog.inkMode = theme.defaultInk || "dark";
    prog.bgOverlay = 0;
    els.programInkMode.value = prog.inkMode;
    els.programBgOverlay.value = 0;
    els.programBgUpload.value = "";
    updateAndRender();
  });

  els.btnAddHeading.addEventListener("click", () => {
    getActiveProgram().schedule.push({ type: "heading", name: "വൈകുന്നേരം" });
    renderScheduleEditor();
    updateAndRender();
  });

  els.btnAddSchedule.addEventListener("click", () => {
    getActiveProgram().schedule.push({ type: "item", time: "7:00 PM", name: "വിശേഷാൽ പൂജ" });
    renderScheduleEditor();
    updateAndRender();
  });

  // Persistent state fields
  [
    ["posterSize", "value"],
    ["customWidth", "value"],
    ["customHeight", "value"],
    ["colorTheme", "value"],
    ["useCustomColors", "checked"],
    ["customAccent", "value"],
    ["customText", "value"],
    ["fontFamily", "value"],
    ["textScale", "value"],
    ["elementSpacing", "value"],
    ["lineSpacing", "value"],
    ["showBorder", "checked"],
    ["showWatermark", "checked"],
    ["watermarkOpacity", "value"],
    ["showCornerLamps", "checked"],
    ["bellSize", "value"],
    ["showDividers", "checked"],
    ["enableDragMode", "checked"],
    ["showInvocation", "checked"],
    ["invocation", "value"],
    ["invocationSize", "value"],
    ["showTempleName", "checked"],
    ["templeName", "value"],
    ["templeNameSize", "value"],
    ["showTempleLocation", "checked"],
    ["templeLocation", "value"],
    ["locationSize", "value"],
    ["showLogo", "checked"],
    ["logoShape", "value"],
    ["logoZoom", "value"],
    ["logoWidth", "value"],
    ["logoHeight", "value"],
    ["logoCropX", "value"],
    ["logoCropY", "value"],
    ["showHero", "checked"],
    ["heroShape", "value"],
    ["heroZoom", "value"],
    ["heroWidth", "value"],
    ["heroHeight", "value"],
    ["heroCropX", "value"],
    ["heroCropY", "value"],
    ["showPriests", "checked"],
    ["priestsText", "value"],
    ["priestsSize", "value"],
    ["showFooter", "checked"],
    ["footerText", "value"],
    ["footerSize", "value"],
    ["showCredit", "checked"],
    ["creditText", "value"],
    ["showQr", "checked"],
    ["qrLabel", "value"],
    ["showSocialQr", "checked"],
    ["socialQrHeading", "value"],
    ["socialQrHeadingSize", "value"],
    ["socialQrHeadGap", "value"],
    ["socialQrSize", "value"],
    ["showSocialQrLabels", "checked"],
    ["socialQrLabelSize", "value"],
    ["socialQrLabelGap", "value"],
    ["socialQrGap", "value"],
    ["waQrShow", "checked"],
    ["waQrLabel", "value"],
    ["fbQrShow", "checked"],
    ["fbQrLabel", "value"],
    ["igQrShow", "checked"],
    ["igQrLabel", "value"],
  ].forEach(([key, prop]) => {
    const eventName = prop === "checked" || els[key].tagName === "SELECT" ? "change" : "input";
    els[key].addEventListener(eventName, () => {
      state[key] = els[key][prop];
      if (key === "posterSize") {
        els.customSizeRow.style.display = state.posterSize === "custom" ? "grid" : "none";
      }
      if (key === "useCustomColors") {
        els.customColorsRow.style.display = state.useCustomColors ? "grid" : "none";
      }
      if (key === "enableDragMode") {
        if (!state.enableDragMode) selectedKeys = [];
        canvas.style.cursor = state.enableDragMode ? "grab" : "default";
        canvas.style.touchAction = state.enableDragMode ? "none" : "auto";
        updateDragButtons();
      }
      updateAndRender();
    });
  });

  els.btnPresetLogo.addEventListener("click", () => {
    state.logoSrc = "assets/Logo_temple_trans.png";
    state.showLogo = true;
    els.showLogo.checked = true;
    updateAndRender();
  });

  document.querySelectorAll("#heroPresets .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.heroSrc = chip.dataset.src;
      state.showHero = true;
      els.showHero.checked = true;
      updateAndRender();
    });
  });

  handleFileUpload(els.logoUpload, (dataUrl) => {
    state.logoSrc = dataUrl;
    state.showLogo = true;
    els.showLogo.checked = true;
    updateAndRender();
  });

  handleFileUpload(els.heroUpload, (dataUrl) => {
    state.heroSrc = dataUrl;
    state.showHero = true;
    els.showHero.checked = true;
    updateAndRender();
  });

  handleFileUpload(els.qrUpload, (dataUrl) => {
    state.qrSrc = dataUrl;
    updateAndRender();
  });

  els.btnClearQr.addEventListener("click", () => {
    state.qrSrc = "";
    els.qrUpload.value = "";
    updateAndRender();
  });

  [
    ["waQrUpload", "waQrSrc", "btnClearWaQr", "btnDefaultWaQr", "assets/qr_wp.png"],
    ["fbQrUpload", "fbQrSrc", "btnClearFbQr", "btnDefaultFbQr", "assets/qr_fb.png"],
    ["igQrUpload", "igQrSrc", "btnClearIgQr", "btnDefaultIgQr", "assets/qr_insta.png"],
  ].forEach(([uploadKey, srcKey, clearKey, defaultKey, defaultSrc]) => {
    handleFileUpload(els[uploadKey], (dataUrl) => {
      state[srcKey] = dataUrl;
      syncQrPreviews();
      updateAndRender();
    });
    els[clearKey].addEventListener("click", () => {
      state[srcKey] = "";
      els[uploadKey].value = "";
      syncQrPreviews();
      updateAndRender();
    });
    if (els[defaultKey]) {
      els[defaultKey].addEventListener("click", () => {
        state[srcKey] = defaultSrc;
        els[uploadKey].value = "";
        syncQrPreviews();
        updateAndRender();
      });
    }
  });

  els.btnReset.addEventListener("click", () => {
    state = createDefaultState();
    syncInputsFromState();
    updateAndRender();
  });

  els.btnPrint.addEventListener("click", () => window.print());
  els.btnDownloadPng.addEventListener("click", () => downloadPoster("image/png", "png"));
  els.btnDownloadJpg.addEventListener("click", () => downloadPoster("image/jpeg", "jpg"));

  function expandSelectionWithGroups(keys) {
    const out = new Set(keys);
    (state.groups || []).forEach((grp) => {
      if (grp.some((k) => out.has(k))) {
        grp.forEach((k) => out.add(k));
      }
    });
    return Array.from(out);
  }

  function renderSelectedInspector() {
    const box = els.selectedInspector;
    if (!box) return;
    if (!state.enableDragMode || selectedKeys.length !== 1) {
      box.style.display = "none";
      box.innerHTML = "";
      return;
    }

    const key = selectedKeys[0];
    const prog = getActiveProgram();
    box.style.display = "flex";
    box.innerHTML = "";

    const addRange = (labelText, min, max, val, onChange) => {
      const wrap = document.createElement("div");
      wrap.className = "range-row";
      const sp = document.createElement("span");
      sp.textContent = labelText;
      const inp = document.createElement("input");
      inp.type = "range";
      inp.min = String(min);
      inp.max = String(max);
      inp.value = String(val);
      inp.addEventListener("input", () => onChange(inp.value));
      wrap.append(sp, inp);
      box.appendChild(wrap);
    };

    const addSelect = (labelText, options, val, onChange) => {
      const wrap = document.createElement("div");
      wrap.className = "field";
      const lbl = document.createElement("label");
      lbl.textContent = labelText;
      const sel = document.createElement("select");
      options.forEach(([ov, ot]) => {
        const o = document.createElement("option");
        o.value = ov;
        o.textContent = ot;
        sel.appendChild(o);
      });
      sel.value = val;
      sel.addEventListener("change", () => onChange(sel.value));
      wrap.append(lbl, sel);
      box.appendChild(wrap);
    };

    if (key === "logo" || key === "hero") {
      const isLogo = key === "logo";
      const shapes = isLogo
        ? [["none", "Original"], ["rounded", "Rounded Box"], ["circle", "Circle"]]
        : [["arch", "Temple Arch"], ["rounded", "Rounded Card"], ["circle", "Circle"], ["banner", "Wide Banner"]];
      addSelect("Frame Shape", shapes, isLogo ? state.logoShape : state.heroShape, (v) => {
        state[isLogo ? "logoShape" : "heroShape"] = v;
        els[isLogo ? "logoShape" : "heroShape"].value = v;
        updateAndRender();
      });
      addRange("Zoom", 100, 200, isLogo ? state.logoZoom : state.heroZoom, (v) => {
        state[isLogo ? "logoZoom" : "heroZoom"] = v;
        els[isLogo ? "logoZoom" : "heroZoom"].value = v;
        updateAndRender();
      });
      addRange("Width", isLogo ? 60 : 40, isLogo ? 320 : 100, isLogo ? state.logoWidth : state.heroWidth, (v) => {
        state[isLogo ? "logoWidth" : "heroWidth"] = v;
        els[isLogo ? "logoWidth" : "heroWidth"].value = v;
        updateAndRender();
      });
      addRange("Height", isLogo ? 50 : 100, isLogo ? 260 : 460, isLogo ? state.logoHeight : state.heroHeight, (v) => {
        state[isLogo ? "logoHeight" : "heroHeight"] = v;
        els[isLogo ? "logoHeight" : "heroHeight"].value = v;
        updateAndRender();
      });
      addRange("Pan X", -50, 50, isLogo ? state.logoCropX : state.heroCropX, (v) => {
        state[isLogo ? "logoCropX" : "heroCropX"] = v;
        els[isLogo ? "logoCropX" : "heroCropX"].value = v;
        updateAndRender();
      });
      addRange("Pan Y", -50, 50, isLogo ? state.logoCropY : state.heroCropY, (v) => {
        state[isLogo ? "logoCropY" : "heroCropY"] = v;
        els[isLogo ? "logoCropY" : "heroCropY"].value = v;
        updateAndRender();
      });
      return;
    }

    if (key === "socialQr") {
      addRange("QR Size", 60, 150, state.socialQrSize ?? 105, (v) => {
        state.socialQrSize = v;
        els.socialQrSize.value = v;
        updateAndRender();
      });
      addRange("QR Spacing", 12, 80, state.socialQrGap ?? 36, (v) => {
        state.socialQrGap = v;
        els.socialQrGap.value = v;
        updateAndRender();
      });
      addRange("Heading Size", 14, 36, state.socialQrHeadingSize ?? 24, (v) => {
        state.socialQrHeadingSize = v;
        els.socialQrHeadingSize.value = v;
        updateAndRender();
      });
      addRange("Label Size", 12, 28, state.socialQrLabelSize ?? 20, (v) => {
        state.socialQrLabelSize = v;
        els.socialQrLabelSize.value = v;
        updateAndRender();
      });
      return;
    }

    if (key === "border") {
      addRange("Left Side", -150, 250, state.borderLeft ?? 0, (v) => {
        state.borderLeft = v;
        updateAndRender();
      });
      addRange("Right Side", -150, 250, state.borderRight ?? 0, (v) => {
        state.borderRight = v;
        updateAndRender();
      });
      addRange("Top Side", -150, 250, state.borderTop ?? 0, (v) => {
        state.borderTop = v;
        updateAndRender();
      });
      addRange("Bottom Side", -150, 250, state.borderBottom ?? 0, (v) => {
        state.borderBottom = v;
        updateAndRender();
      });
      addRange("Thickness", 1, 10, state.borderThickness ?? 3.5, (v) => {
        state.borderThickness = v;
        updateAndRender();
      });
    }

    if (key === "bellLeft" || key === "bellRight") {
      addRange("Bell Size", 50, 180, state.bellSize ?? 115, (v) => {
        state.bellSize = v;
        els.bellSize.value = v;
        updateAndRender();
      });
      addRange("Bell Opacity", 10, 100, state.bellOpacity ?? 30, (v) => {
        state.bellOpacity = v;
        updateAndRender();
      });
    }

    if (key === "divider") {
      addRange("Divider Width", 120, 700, state.dividerWidth ?? 320, (v) => {
        state.dividerWidth = v;
        updateAndRender();
      });
    }

    const sizeMap = {
      invocation: { obj: state, prop: "invocationSize", el: els.invocationSize, min: 14, max: 36, def: 25 },
      templeName: { obj: state, prop: "templeNameSize", el: els.templeNameSize, min: 18, max: 48, def: 32 },
      templeLocation: { obj: state, prop: "locationSize", el: els.locationSize, min: 14, max: 34, def: 23 },
      title: { obj: prog, prop: "titleSize", el: els.titleSize, min: 26, max: 72, def: 50 },
      subtitle: { obj: prog, prop: "subtitleSize", el: els.subtitleSize, min: 14, max: 36, def: 22 },
      dateTime: { obj: prog, prop: "dateTimeSize", el: els.dateTimeSize, min: 14, max: 36, def: 26 },
      malayalamDate: { obj: prog, prop: "malayalamDateSize", el: els.malayalamDateSize, min: 14, max: 36, def: 25 },
      schedule: { obj: prog, prop: "scheduleSize", el: els.scheduleSize, min: 14, max: 32, def: 19 },
      footer: { obj: state, prop: "footerSize", el: els.footerSize, min: 12, max: 30, def: 22 },
    };

    const sm = sizeMap[key];
    if (sm) {
      addRange("Text Size", sm.min, sm.max, sm.obj[sm.prop] ?? sm.def, (v) => {
        sm.obj[sm.prop] = v;
        if (sm.el) sm.el.value = v;
        updateAndRender();
      });
    }

    state.itemStyles = state.itemStyles || {};
    const curStyle = state.itemStyles[key] || {};

    if (key !== "divider" && key !== "dateTime" && key !== "schedule" && key !== "bellLeft" && key !== "bellRight" && key !== "border") {
      addSelect("Font Family", [
        ["", "Default (Theme Font)"],
        ["Noto Sans Malayalam", "Noto Sans Malayalam"],
        ["Gayathri", "Gayathri"],
        ["Manjari", "Manjari"],
        ["Chilanka", "Chilanka"],
        ["Cinzel", "Cinzel"],
        ["Playfair Display", "Playfair Display"],
      ], curStyle.font || "", (v) => {
        state.itemStyles[key] = { ...(state.itemStyles[key] || {}), font: v };
        updateAndRender();
      });

      addSelect("Font Weight", [
        ["", "Default"],
        ["400", "Normal (400)"],
        ["600", "Semi-Bold (600)"],
        ["700", "Bold (700)"],
        ["800", "Extra-Bold (800)"],
      ], curStyle.weight || "", (v) => {
        state.itemStyles[key] = { ...(state.itemStyles[key] || {}), weight: v };
        updateAndRender();
      });
    }

    const colorRow = document.createElement("div");
    colorRow.className = "two-col";
    const colorInp = document.createElement("input");
    colorInp.type = "color";
    colorInp.value = curStyle.color || "#6b1109";
    colorInp.addEventListener("input", () => {
      state.itemStyles[key] = { ...(state.itemStyles[key] || {}), color: colorInp.value };
      updateAndRender();
    });
    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "btn btn-small btn-ghost";
    resetBtn.textContent = "Reset Style";
    resetBtn.addEventListener("click", () => {
      delete state.itemStyles[key];
      renderSelectedInspector();
      updateAndRender();
    });
    colorRow.append(colorInp, resetBtn);
    box.appendChild(colorRow);
  }

  function updateDragButtons() {
    if (!els.btnGroupSelected || !els.btnUngroupSelected) return;
    const locked = state.lockedKeys || [];
    const isGrouped = (state.groups || []).some((grp) => grp.some((k) => selectedKeys.includes(k)));
    const allLocked = selectedKeys.length > 0 && selectedKeys.every((k) => locked.includes(k));
    els.btnGroupSelected.disabled = !state.enableDragMode || selectedKeys.length < 2;
    els.btnUngroupSelected.disabled = !state.enableDragMode || !isGrouped;
    if (els.btnLockSelected) {
      els.btnLockSelected.disabled = !state.enableDragMode || selectedKeys.length === 0;
      els.btnLockSelected.textContent = allLocked ? "Unlock" : "Lock";
    }
    if (els.dragStatusHint) {
      if (!state.enableDragMode) {
        els.dragStatusHint.textContent = "Tick to click & drag any item on the poster. Shift+Click to select multiple items to group.";
      } else if (selectedKeys.length === 0) {
        els.dragStatusHint.textContent = "Click an item on the poster to select & drag. Shift+Click for multi-select.";
      } else {
        const anyLocked = selectedKeys.some((k) => locked.includes(k));
        els.dragStatusHint.textContent = `Selected: ${selectedKeys.join(", ")}${isGrouped ? " (Grouped)" : ""}${anyLocked ? " 🔒" : ""}`;
      }
    }
    renderSelectedInspector();
  }

  function getCanvasCoords(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  canvas.addEventListener("pointerdown", (e) => {
    if (!state.enableDragMode) return;
    e.preventDefault();
    const pt = getCanvasCoords(e.clientX, e.clientY);
    const hit = [...hitBoxes].reverse().find((b) => pt.x >= b.x && pt.x <= b.x + b.w && pt.y >= b.y && pt.y <= b.y + b.h);
    if (!hit) {
      selectedKeys = [];
      updateDragButtons();
      renderPoster();
      return;
    }

    if (e.shiftKey) {
      if (selectedKeys.includes(hit.key)) {
        selectedKeys = selectedKeys.filter((k) => k !== hit.key);
      } else {
        selectedKeys = expandSelectionWithGroups([...selectedKeys, hit.key]);
      }
    } else if (!selectedKeys.includes(hit.key)) {
      selectedKeys = expandSelectionWithGroups([hit.key]);
    }

    const startOffsets = {};
    state.offsets = state.offsets || {};
    selectedKeys.forEach((k) => {
      const cur = state.offsets[k] || { dx: 0, dy: 0 };
      startOffsets[k] = { dx: Number(cur.dx) || 0, dy: Number(cur.dy) || 0 };
    });

    dragState = { startX: pt.x, startY: pt.y, startOffsets };
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = "grabbing";
    updateDragButtons();
    renderPoster();
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!dragState || !state.enableDragMode) return;
    e.preventDefault();
    const pt = getCanvasCoords(e.clientX, e.clientY);
    const dx = Math.round(pt.x - dragState.startX);
    const dy = Math.round(pt.y - dragState.startY);
    const locked = state.lockedKeys || [];
    selectedKeys.forEach((k) => {
      if (locked.includes(k)) return;
      const base = dragState.startOffsets[k] || { dx: 0, dy: 0 };
      state.offsets[k] = { dx: base.dx + dx, dy: base.dy + dy };
    });
    renderPoster();
  });

  function endDrag() {
    if (!dragState) return;
    dragState = null;
    canvas.style.cursor = state.enableDragMode ? "grab" : "default";
    saveState();
  }

  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);

  if (els.btnGroupSelected) {
    els.btnGroupSelected.addEventListener("click", () => {
      if (selectedKeys.length < 2) return;
      state.groups = (state.groups || [])
        .map((grp) => grp.filter((k) => !selectedKeys.includes(k)))
        .filter((grp) => grp.length > 1);
      state.groups.push([...selectedKeys]);
      updateDragButtons();
      saveState();
    });
  }

  if (els.btnUngroupSelected) {
    els.btnUngroupSelected.addEventListener("click", () => {
      state.groups = (state.groups || []).filter((grp) => !grp.some((k) => selectedKeys.includes(k)));
      updateDragButtons();
      saveState();
    });
  }

    if (els.btnLockSelected) {
    els.btnLockSelected.addEventListener("click", () => {
      if (selectedKeys.length === 0) return;
      state.lockedKeys = state.lockedKeys || [];
      const allLocked = selectedKeys.every((k) => state.lockedKeys.includes(k));
      if (allLocked) {
        state.lockedKeys = state.lockedKeys.filter((k) => !selectedKeys.includes(k));
      } else {
        selectedKeys.forEach((k) => {
          if (!state.lockedKeys.includes(k)) state.lockedKeys.push(k);
        });
      }
      updateDragButtons();
      saveState();
      renderPoster();
    });
  }

  if (els.btnResetPositions) {
    els.btnResetPositions.addEventListener("click", () => {
      const locked = state.lockedKeys || [];
      const nextOffsets = {};
      locked.forEach((k) => {
        if (state.offsets && state.offsets[k]) nextOffsets[k] = state.offsets[k];
      });
      state.offsets = nextOffsets;
      state.groups = [];
      state.borderLeft = 0;
      state.borderRight = 0;
      state.borderTop = 0;
      state.borderBottom = 0;
      selectedKeys = [];
      updateDragButtons();
      updateAndRender();
    });
  }

  initMalayalamPickers();
  syncInputsFromState();
  renderPoster();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => renderPoster());
  }
})();
