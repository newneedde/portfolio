/* Hell/Dunkel- und Ansicht-Schalter (Symbole: Lucide sun/moon, rows-3/columns-2, lucide.dev, ISC-Lizenz).
   <html data-theme="light|dark"> oder ohne Attribut = Systemeinstellung; Wahl im Browser gemerkt (localStorage „mode“).
   Ersetzt den Platzhalter #theme-toggle. Bei jedem Wechsel feuert das Dokument „themechange“ (detail.mode). */
(function () {
  var root = document.documentElement;
  var slot = document.getElementById("theme-toggle");
  if (!slot) return;
  var en = (root.lang || "de").slice(0, 2) === "en";
  var T = en ? { toDark: "Switch to dark mode", toLight: "Switch to light mode" }
             : { toDark: "Zu dunkler Darstellung wechseln", toLight: "Zu heller Darstellung wechseln" };
  var SUN = '<svg class="lucide lucide-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
  var MOON = '<svg class="lucide lucide-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg>';
  var dark = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  function mode() {
    var m = root.getAttribute("data-theme");
    if (m === "light" || m === "dark") return m;
    return dark && dark.matches ? "dark" : "light";
  }

  var end = document.createElement("div");
  end.className = "topbar__end";
  var toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "bar-btn bar-btn--mode";
  toggle.id = "theme-toggle";
  // Ansicht „Editorial“ / „Kompakt“ (data-layout="split"), gemerkt in localStorage „layout“
  var L = en ? { toSplit: "Switch to compact view", toEditorial: "Switch to editorial view" }
             : { toSplit: "Zur kompakten Ansicht wechseln", toEditorial: "Zur Editorial-Ansicht wechseln" };
  var ROWS = '<svg class="lucide lucide-rows-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M21 9H3"/><path d="M21 15H3"/></svg>';
  var COLS = '<svg class="lucide lucide-columns-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 3v18"/></svg>';
  var lay = document.createElement("button");
  lay.type = "button";
  lay.className = "bar-btn bar-btn--layout";
  lay.id = "layout-toggle";
  function isSplit() { return root.getAttribute("data-layout") === "split"; }
  function renderLayout() {
    var s = isSplit();
    lay.innerHTML = s ? COLS : ROWS; // Symbol zeigt die aktuelle Ansicht (wie Sonne/Mond)
    lay.setAttribute("aria-label", s ? L.toEditorial : L.toSplit);
    lay.setAttribute("title", s ? L.toEditorial : L.toSplit);
  }
  lay.addEventListener("click", function () {
    function run() {
      var s = !isSplit();
      if (s) root.setAttribute("data-layout", "split"); else root.removeAttribute("data-layout");
      try { localStorage.setItem("layout", s ? "split" : "editorial"); } catch (e) {}
      renderLayout();
    }
    if (document.startViewTransition && !reduce) document.startViewTransition(run); else run();
  });
  renderLayout();
  end.appendChild(lay);
  end.appendChild(toggle);
  slot.replaceWith(end);

  function render() {
    var d = mode() === "dark";
    toggle.innerHTML = d ? MOON : SUN;
    toggle.setAttribute("aria-label", d ? T.toLight : T.toDark);
    toggle.setAttribute("title", d ? T.toLight : T.toDark);
  }
  function fire() {
    var ev, detail = { mode: mode() };
    try { ev = new CustomEvent("themechange", { detail: detail }); }
    catch (e) { ev = document.createEvent("CustomEvent"); ev.initCustomEvent("themechange", false, false, detail); }
    document.dispatchEvent(ev);
  }
  toggle.addEventListener("click", function () {
    function run() {
      var m = mode() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", m);
      try { localStorage.setItem("mode", m); } catch (e) {}
      render(); fire();
    }
    // Überblenden (View Transitions API, wo vorhanden)
    if (document.startViewTransition && !reduce) document.startViewTransition(run); else run();
  });
  // Systemwechsel ohne feste Wahl: nur das Symbol nachziehen
  if (dark) {
    var onSys = function () { if (!root.hasAttribute("data-theme")) render(); };
    if (dark.addEventListener) dark.addEventListener("change", onSys); else if (dark.addListener) dark.addListener(onSys);
  }
  render();
})();
