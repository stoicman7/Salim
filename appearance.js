(function () {
  "use strict";

  var KEY = "salim.appearance.preferences.v1";
  var PRESETS = [
    { name: "Crimson", color: "#b51f2b" },
    { name: "Ocean", color: "#087d8d" },
    { name: "Forest", color: "#347a58" },
    { name: "Violet", color: "#7056b0" },
    { name: "Amber", color: "#b9781d" },
    { name: "Blue", color: "#316cc4" },
    { name: "Rose", color: "#b84d73" },
    { name: "Slate", color: "#626c7c" }
  ];
  var WORDS = {
    en: {
      open:"Appearance", title:"Make Salim feel like yours", subtitle:"Choose the look that feels easiest on your eyes. Changes apply instantly and stay on this device.",
      mode:"Display mode", dark:"Dark", light:"Light", system:"Use device setting", accent:"Accent colour",
      custom:"Your own colour", reading:"Reading size", small:"Small", standard:"Standard", large:"Large",
      spacing:"Layout spacing", spacious:"Relaxed", compact:"Compact", motion:"Reduce animations",
      motionHelp:"Keep movement subtle and reduce visual distraction.", preview:"Preview", previewTitle:"A calmer study space",
      previewText:"Clear steps. Less clutter. Your pace.", close:"Done", reset:"Reset appearance",
      darkHint:"A low-light interface", lightHint:"A bright, clean interface", systemHint:"Follow your phone"
    },
    fr: {
      open:"Apparence", title:"Personnalise Salim", subtitle:"Choisis l'affichage le plus confortable pour tes yeux. Les changements sont immédiats et restent sur ce téléphone.",
      mode:"Mode d'affichage", dark:"Sombre", light:"Clair", system:"Comme le téléphone", accent:"Couleur principale",
      custom:"Ta propre couleur", reading:"Taille du texte", small:"Petite", standard:"Normale", large:"Grande",
      spacing:"Espacement", spacious:"Aéré", compact:"Compact", motion:"Réduire les animations",
      motionHelp:"Des mouvements plus discrets et moins de distractions visuelles.", preview:"Aperçu", previewTitle:"Un espace de révision plus calme",
      previewText:"Des étapes claires. Moins de désordre. À ton rythme.", close:"Terminer", reset:"Réinitialiser l'apparence",
      darkHint:"Un affichage adapté au soir", lightHint:"Un affichage clair et épuré", systemHint:"Suivre le téléphone"
    },
    ar: {
      open:"المظهر", title:"اجعل تطبيق Salim على ذوقك", subtitle:"اختر العرض الأكثر راحة لعينيك. تُطبّق التغييرات فوراً وتُحفظ على هذا الهاتف.",
      mode:"وضع العرض", dark:"داكن", light:"فاتح", system:"حسب إعدادات الهاتف", accent:"اللون الرئيسي",
      custom:"لون من اختيارك", reading:"حجم الكتابة", small:"صغير", standard:"عادي", large:"كبير",
      spacing:"المسافات", spacious:"مريح", compact:"مضغوط", motion:"تقليل الحركة",
      motionHelp:"حركات أقل وتشتيت بصري أقل.", preview:"معاينة", previewTitle:"مساحة مراجعة أكثر هدوءاً",
      previewText:"خطوات واضحة. ازدحام أقل. حسب وتيرتك.", close:"تم", reset:"إعادة ضبط المظهر",
      darkHint:"واجهة مريحة في الإضاءة المنخفضة", lightHint:"واجهة مشرقة وواضحة", systemHint:"اتباع إعدادات الهاتف"
    }
  };

  function defaults() {
    return { mode:"dark", accent:"#b51f2b", font:"standard", spacing:"spacious", reducedMotion:false };
  }
  function load() {
    try {
      var saved = JSON.parse(localStorage.getItem(KEY) || "null");
      var value = defaults();
      if (saved && typeof saved === "object") {
        if (saved.mode === "dark" || saved.mode === "light" || saved.mode === "system") value.mode = saved.mode;
        if (typeof saved.accent === "string" && /^#[0-9a-fA-F]{6}$/.test(saved.accent)) value.accent = saved.accent;
        if (saved.font === "small" || saved.font === "standard" || saved.font === "large") value.font = saved.font;
        if (saved.spacing === "spacious" || saved.spacing === "compact") value.spacing = saved.spacing;
        value.reducedMotion = saved.reducedMotion === true;
      }
      return value;
    } catch (e) { return defaults(); }
  }
  var prefs = load();
  var media = null;
  var mediaListenerAdded = false;
  var overlay = null;

  function language() {
    var value = document.documentElement.lang || "en";
    return WORDS[value] ? value : "en";
  }
  function tr(key) { return WORDS[language()][key] || WORDS.en[key] || key; }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (e) {}
  }
  function hexRgb(hex) {
    var value = hex.replace("#", "");
    return { r:parseInt(value.slice(0,2),16), g:parseInt(value.slice(2,4),16), b:parseInt(value.slice(4,6),16) };
  }
  function mix(a, b, amount) {
    return Math.round(a + (b - a) * amount);
  }
  function hex(value) {
    var s = value.toString(16);
    return s.length < 2 ? "0" + s : s;
  }
  function blend(color, target, amount) {
    var a = hexRgb(color), b = hexRgb(target);
    return "#" + hex(mix(a.r,b.r,amount)) + hex(mix(a.g,b.g,amount)) + hex(mix(a.b,b.b,amount));
  }
  function applyAccent() {
    var root = document.documentElement;
    var color = prefs.accent || "#b51f2b";
    var secondary = blend(color, "#ffffff", 0.35);
    var deep = blend(color, "#000000", 0.42);
    var rgb = hexRgb(color);
    root.style.setProperty("--theme-primary", color);
    root.style.setProperty("--theme-secondary", secondary);
    root.style.setProperty("--theme-deep", deep);
    root.style.setProperty("--theme-soft", "rgba(" + rgb.r + "," + rgb.g + "," + rgb.b + ",.14)");
    root.style.setProperty("--theme-border", blend(color, "#ffffff", 0.10));
    root.style.setProperty("--theme-panel", blend(color, "#101013", 0.76));
    root.style.setProperty("--theme-panel-alt", blend(color, "#101013", 0.86));
    root.style.setProperty("--salim-accent", color);
  }
  function apply() {
    var root = document.documentElement;
    var dark = prefs.mode === "dark";
    if (prefs.mode === "system") {
      try {
        if (!media && window.matchMedia) media = window.matchMedia("(prefers-color-scheme: light)");
        if (media && !mediaListenerAdded) {
          var onSystemChange = function () { if (prefs.mode === "system") apply(); };
          if (media.addEventListener) media.addEventListener("change", onSystemChange);
          else if (media.addListener) media.addListener(onSystemChange);
          mediaListenerAdded = true;
        }
        dark = !(media && media.matches);
      } catch (e) { dark = true; }
    }
    root.setAttribute("data-color-mode", dark ? "dark" : "light");
    root.setAttribute("data-mode-choice", prefs.mode);
    root.setAttribute("data-ui-font", prefs.font);
    root.setAttribute("data-ui-spacing", prefs.spacing);
    root.setAttribute("data-ui-motion", prefs.reducedMotion ? "reduced" : "normal");
    var systemBackground = dark ? "#101013" : "#f4f5f8";
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute("content", systemBackground);
    if (window.SalimNative && typeof window.SalimNative.setSystemBars === "function") {
      window.SalimNative.setSystemBars(systemBackground, !dark);
    }
    applyAccent();
  }
  function escapeText(value) {
    return String(value).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }
  function button(label, value, group, selected) {
    return '<button type="button" class="appearance-choice' + (selected ? ' selected' : '') + '" data-appearance-' + group + '="' + value + '" aria-pressed="' + (selected ? 'true' : 'false') + '">' + label + '</button>';
  }
  function renderOverlay() {
    if (!overlay) return;
    var html = '<div class="appearance-backdrop" data-appearance-backdrop>' +
      '<section class="appearance-dialog" role="dialog" aria-modal="true" aria-labelledby="appearance-title" dir="' + (language() === "ar" ? "rtl" : "ltr") + '">' +
        '<header class="appearance-head"><div><span class="appearance-eyebrow">SALIM · PERSONALISATION</span><h2 id="appearance-title">' + tr("title") + '</h2><p>' + tr("subtitle") + '</p></div>' +
          '<button type="button" class="appearance-close" data-appearance-close aria-label="' + tr("close") + '">×</button></header>' +
        '<div class="appearance-section"><div class="appearance-label">' + tr("mode") + '</div><div class="appearance-mode-grid">' +
          button('<span class="appearance-mode-icon">☾</span><span>' + tr("dark") + '</span><small>' + tr("darkHint") + '</small>',"dark","mode",prefs.mode==="dark") +
          button('<span class="appearance-mode-icon">☼</span><span>' + tr("light") + '</span><small>' + tr("lightHint") + '</small>',"light","mode",prefs.mode==="light") +
          button('<span class="appearance-mode-icon">◐</span><span>' + tr("system") + '</span><small>' + tr("systemHint") + '</small>',"system","mode",prefs.mode==="system") +
        '</div></div>' +
        '<div class="appearance-section"><div class="appearance-label">' + tr("accent") + '</div><div class="appearance-swatches">' +
          PRESETS.map(function (preset) {
            return '<button type="button" class="appearance-swatch' + (prefs.accent.toLowerCase()===preset.color ? ' selected' : '') + '" data-appearance-accent="' + preset.color + '" style="--swatch:' + preset.color + '" title="' + preset.name + '" aria-label="' + preset.name + '" aria-pressed="' + (prefs.accent.toLowerCase()===preset.color ? 'true' : 'false') + '"><span>✓</span></button>';
          }).join("") +
        '</div><label class="appearance-custom"><span>' + tr("custom") + '</span><input type="color" data-appearance-color value="' + escapeText(prefs.accent) + '" aria-label="' + tr("custom") + '"></label></div>' +
        '<div class="appearance-options-grid">' +
          '<div class="appearance-section"><div class="appearance-label">' + tr("reading") + '</div><div class="appearance-segment">' +
            button(tr("small"),"small","font",prefs.font==="small") + button(tr("standard"),"standard","font",prefs.font==="standard") + button(tr("large"),"large","font",prefs.font==="large") +
          '</div></div>' +
          '<div class="appearance-section"><div class="appearance-label">' + tr("spacing") + '</div><div class="appearance-segment">' +
            button(tr("spacious"),"spacious","spacing",prefs.spacing==="spacious") + button(tr("compact"),"compact","spacing",prefs.spacing==="compact") +
          '</div></div>' +
        '</div>' +
        '<div class="appearance-preview"><div class="appearance-preview-copy"><span>' + tr("preview") + '</span><strong>' + tr("previewTitle") + '</strong><small>' + tr("previewText") + '</small></div><div class="appearance-preview-mark"><span>✓</span></div></div>' +
        '<label class="appearance-motion"><span><strong>' + tr("motion") + '</strong><small>' + tr("motionHelp") + '</small></span><input type="checkbox" data-appearance-motion ' + (prefs.reducedMotion ? 'checked' : '') + '><i></i></label>' +
        '<footer class="appearance-foot"><button type="button" class="appearance-reset" data-appearance-reset>' + tr("reset") + '</button><button type="button" class="primary-button appearance-done" data-appearance-close>' + tr("close") + '</button></footer>' +
      '</section></div>';
    overlay.innerHTML = html;
  }
  function open() {
    if (!overlay) return;
    renderOverlay();
    overlay.hidden = false;
    document.body.classList.add("appearance-open");
    var closeButton = overlay.querySelector("[data-appearance-close]");
    if (closeButton) closeButton.focus();
  }
  function close() {
    if (!overlay) return;
    overlay.hidden = true;
    document.body.classList.remove("appearance-open");
    var trigger = document.querySelector("[data-appearance-open]");
    if (trigger) trigger.focus();
  }
  function update(part, value) {
    prefs[part] = value;
    save();
    apply();
    renderOverlay();
  }
  function addTrigger() {
    var actions = document.querySelector(".top-actions");
    if (!actions || actions.querySelector("[data-appearance-open]")) return;
    var button = document.createElement("button");
    button.type = "button";
    button.className = "icon-button appearance-trigger";
    button.setAttribute("data-appearance-open", "true");
    button.setAttribute("aria-label", tr("open"));
    button.setAttribute("title", tr("open"));
    button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"></path></svg>';
    var settings = actions.querySelector('[data-act="settings"]');
    if (settings) actions.insertBefore(button, settings);
    else actions.appendChild(button);
  }
  function refreshLabels() {
    var trigger = document.querySelector("[data-appearance-open]");
    if (trigger) {
      trigger.setAttribute("aria-label", tr("open"));
      trigger.setAttribute("title", tr("open"));
    }
    if (overlay && !overlay.hidden) renderOverlay();
  }
  function onClick(event) {
    var target = event.target;
    if (!target || !target.closest) return;
    if (target.closest("[data-appearance-open]")) { event.preventDefault(); open(); return; }
    if (target.closest("[data-appearance-close]") || target.hasAttribute("data-appearance-backdrop")) { close(); return; }
    var mode = target.closest("[data-appearance-mode]");
    if (mode) { update("mode", mode.getAttribute("data-appearance-mode")); return; }
    var accent = target.closest("[data-appearance-accent]");
    if (accent) { update("accent", accent.getAttribute("data-appearance-accent")); return; }
    var font = target.closest("[data-appearance-font]");
    if (font) { update("font", font.getAttribute("data-appearance-font")); return; }
    var spacing = target.closest("[data-appearance-spacing]");
    if (spacing) { update("spacing", spacing.getAttribute("data-appearance-spacing")); return; }
    if (target.closest("[data-appearance-reset]")) { prefs = defaults(); save(); apply(); renderOverlay(); return; }
  }
  function onChange(event) {
    if (event.target && event.target.matches("[data-appearance-color]")) update("accent", event.target.value);
    if (event.target && event.target.matches("[data-appearance-motion]")) update("reducedMotion", event.target.checked);
  }
  function syncPlanner() {
    var root = document.getElementById("view-root");
    if (!root) return;
    var activeNav = document.querySelector(".side-nav .nav-item[data-view].active");
    var view = activeNav ? activeNav.getAttribute("data-view") : "";
    document.documentElement.setAttribute("data-salim-view", view);
    if (view !== "planner") return;
    var toolbar = root.querySelector(".planner-toolbar");
    if (!toolbar) return;
    var calendarPanel = toolbar.nextElementSibling;
    var taskPanel = calendarPanel ? calendarPanel.nextElementSibling : null;
    if (calendarPanel && calendarPanel.classList.contains("panel")) calendarPanel.classList.add("planner-calendar-panel");
    if (taskPanel && taskPanel.classList.contains("panel")) {
      taskPanel.classList.add("planner-day-panel");
      var head = taskPanel.querySelector(".panel-head");
      if (head && !head.querySelector("[data-planner-quick-add]") && taskPanel.querySelector(".task-row")) {
        var add = document.createElement("button");
        add.type = "button";
        add.className = "primary-button planner-quick-add";
        add.setAttribute("data-act", "new-task");
        add.setAttribute("data-planner-quick-add", "true");
        add.textContent = language()==="fr" ? "+ Ajouter" : language()==="ar" ? "+ إضافة" : "+ Add task";
        head.appendChild(add);
      }
      if (head) {
        var title = head.querySelector(".panel-title");
        if (title) {
          var taskHeading = language()==="fr" ? "Tâches du jour" : language()==="ar" ? "مهام اليوم" : "Tasks for this day";
          if (title.textContent !== taskHeading) title.textContent = taskHeading;
        }
      }
    }
    var mode = toolbar.querySelector(".plan-tab.active");
    var currentMode = mode ? mode.getAttribute("data-mode") : "week";
    if (calendarPanel) {
      calendarPanel.setAttribute("data-planner-mode", currentMode);
      var panelHead = calendarPanel.querySelector(".panel-head");
      if (panelHead && currentMode !== "day") panelHead.hidden = true;
    }
    var heading = root.querySelector(".page-heading");
    if (heading) {
      var sub = heading.querySelector(".page-subtitle");
      if (sub) {
        var plannerSubtitle = language()==="fr" ? "Un planning léger. Choisis une journée, puis concentre-toi sur les tâches prévues." : language()==="ar" ? "مخطط بسيط. اختر يوما وركز على المهام المحددة." : "A lighter plan. Pick a day, then focus on the tasks ahead.";
        if (sub.textContent !== plannerSubtitle) sub.textContent = plannerSubtitle;
      }
    }
  }
  function observe() {
    addTrigger();
    overlay = document.getElementById("appearance-root");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "appearance-root";
      overlay.hidden = true;
      document.body.appendChild(overlay);
    }
    document.addEventListener("click", onClick, true);
    document.addEventListener("change", onChange, true);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && overlay && !overlay.hidden) close(); });
    apply();
    var langSelect = document.getElementById("language-select");
    if (langSelect) langSelect.addEventListener("change", refreshLabels);
    var root = document.getElementById("view-root");
    if (root && window.MutationObserver) {
      var observer = new MutationObserver(function () { syncPlanner(); });
      observer.observe(root, { childList:true, subtree:true });
      syncPlanner();
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", observe);
  else observe();
  window.addEventListener("pageshow", function () { addTrigger(); apply(); syncPlanner(); });
})();