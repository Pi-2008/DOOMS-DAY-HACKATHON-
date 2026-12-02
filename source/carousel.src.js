(function () {
  "use strict";
  var root = document.querySelector("[data-theme-carousel]");
  if (!root) return;
  var viewport = root.querySelector(".theme-viewport");
  var slides = Array.prototype.slice.call(root.querySelectorAll(".theme-slide"));
  var prev = document.getElementById("themePrev");
  var next = document.getElementById("themeNext");
  var current = document.getElementById("themeCurrent");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var rafPending = false;
  function indexNow() {
    if (!slides.length || !viewport.clientWidth) return 0;
    return Math.max(0, Math.min(slides.length - 1, Math.round(viewport.scrollLeft / viewport.clientWidth)));
  }
  function paint() {
    rafPending = false;
    var i = indexNow();
    current.textContent = String(i + 1).padStart(2, "0");
    prev.disabled = i === 0;
    next.disabled = i === slides.length - 1;
  }
  function requestPaint() {
    if (!rafPending) {
      rafPending = true;
      window.requestAnimationFrame(paint);
    }
  }
  function goTo(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    viewport.scrollTo({ left: slides[i].offsetLeft, behavior: reduce ? "auto" : "smooth" });
    paint();
  }
  prev.addEventListener("click", function () { goTo(indexNow() - 1); });
  next.addEventListener("click", function () { goTo(indexNow() + 1); });
  viewport.addEventListener("scroll", requestPaint, { passive: true });
  viewport.addEventListener("keydown", function (event) {
    if (event.key === "ArrowRight") { event.preventDefault(); goTo(indexNow() + 1); }
    else if (event.key === "ArrowLeft") { event.preventDefault(); goTo(indexNow() - 1); }
  });
  window.addEventListener("resize", requestPaint, { passive: true });
  window.addEventListener("doomsday:page", requestPaint);
  paint();
})();
