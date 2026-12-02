(function () {
  "use strict";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (id) { return document.getElementById(id); };
  var arr = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  /* ================= PAGE ROUTER — one page visible at a time, no page-long scroll ================= */
  var nav = $("nav"), foot = document.querySelector(".foot");
  var pages = arr(".page"), ids = pages.map(function (p) { return p.id; });
  var links = arr(".nav-links a");
  var current = "top", busy = false;
  var days = document.querySelector(".days");
  var dayLis = days ? Array.prototype.slice.call(days.children) : [];

  function active() { return document.getElementById(current); }
  function update() {
    busy = false;
    var p = active(), vh = window.innerHeight;
    var max = p.scrollHeight - p.clientHeight;
    nav.style.setProperty("--p", max > 0 ? Math.min(1, p.scrollTop / max).toFixed(4) : 0);
    if (current === "top") return;
    if (!reduce) arr(".page.active .sec-head").forEach(function (h) {
      var r = h.getBoundingClientRect();
      h.style.setProperty("--gy", ((r.top + r.height / 2 - vh / 2) * -.12).toFixed(1) + "px");
    });
    if (current === "about" && days) {
      var d = days.getBoundingClientRect();
      days.style.setProperty("--prog", Math.max(0, Math.min(1, (vh * .75 - d.top) / d.height)).toFixed(3));
      dayLis.forEach(function (li) { li.classList.toggle("on", li.getBoundingClientRect().top < vh * .75); });
    }
  }
  function req() { if (!busy) { busy = true; requestAnimationFrame(update); } }
  pages.forEach(function (p) { p.addEventListener("scroll", req, { passive: true }); });
  window.addEventListener("resize", req);

  function show(id, push) {
    if (ids.indexOf(id) < 0) id = "top";
    var changed = id !== current;
    current = id;
    var page = active();
    pages.forEach(function (p) { p.classList.toggle("active", p === page); });
    document.body.setAttribute("data-page", id);
    nav.classList.toggle("solid", id !== "top");
    links.forEach(function (a) {
      if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    if (id !== "top") { page.appendChild(foot); }
    page.scrollTop = 0;
    if (window.__reveal) window.__reveal(page);
    if (push && changed) { try { history.pushState({ p: id }, "", "#" + id); } catch (e) {} }
    window.dispatchEvent(new Event("doomsday:page"));
    update();
    if (changed) { page.setAttribute("tabindex", "-1"); try { page.focus({ preventScroll: true }); } catch (e) {} }
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute("href").slice(1);
    if (ids.indexOf(id) < 0) return;
    e.preventDefault();
    show(id, true);
  });
  window.addEventListener("popstate", function () { show(location.hash.slice(1) || "top", false); });
  window.addEventListener("hashchange", function () { show(location.hash.slice(1) || "top", false); });
  show(location.hash.slice(1) || "top", false);

  /* cursor spotlight on panels */
  arr(".panel").forEach(function (p) {
    p.addEventListener("pointermove", function (e) {
      var r = p.getBoundingClientRect();
      p.style.setProperty("--mx", (e.clientX - r.left) + "px"); p.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
    p.addEventListener("pointerleave", function () { p.style.removeProperty("--mx"); p.style.removeProperty("--my"); });
  });

  /* mini countdown in the register panel */
  var T = Date.parse(document.documentElement.getAttribute("data-target"));
  var mh = $("mH"), mm = $("mM"), ms = $("mS");
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function mini() {
    var d = Math.max(0, Math.floor((T - Date.now()) / 1000));
    mh.textContent = pad(Math.floor(d / 3600)); mm.textContent = pad(Math.floor(d % 3600 / 60)); ms.textContent = pad(d % 60);
  }
  mini(); setInterval(mini, 500);
})();
