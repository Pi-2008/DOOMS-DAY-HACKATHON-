(function () {
  var a = document.getElementById("bgm"), b = document.getElementById("snd"), muted = false, tried = 0;
  try { muted = localStorage.getItem("dd-muted") === "1"; } catch (e) {}
  a.volume = .5;
  a.removeAttribute("src");
  a.addEventListener("error", function () {
    if (!tried++) a.src = "main page/music.mp3"; else b.style.display = "none";
  });
  function paint() { b.classList.toggle("off", muted || a.paused); b.setAttribute("aria-label", muted ? "Unmute music" : "Mute music"); }
  function start() { if (muted) return; var p = a.play(); if (p && p.then) p.then(function () { arm(false); paint(); }, function () {}); }
  function arm(on) { ["pointerdown", "keydown", "touchstart"].forEach(function (t) { document[on ? "addEventListener" : "removeEventListener"](t, start, true); }); }
  arm(true);
  function boot() { if (!a.getAttribute("src")) { a.src = "music.mp3"; a.load(); } start(); }
  if (document.readyState === "complete") boot(); else window.addEventListener("load", boot);
  b.addEventListener("click", function (e) {
    e.stopPropagation(); muted = !muted;
    try { localStorage.setItem("dd-muted", muted ? "1" : "0"); } catch (x) {}
    if (muted) a.pause(); else a.play().catch(function () {});
    paint();
  });
  document.addEventListener("visibilitychange", function () { if (document.hidden) a.pause(); else if (!muted) a.play().catch(function () {}); });
  a.addEventListener("play", paint); a.addEventListener("pause", paint); paint();
})();
