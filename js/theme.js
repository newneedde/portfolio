/* Hell/Dunkel-Schalter (Symbol: Lucide sun/moon, lucide.dev, ISC-Lizenz).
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
