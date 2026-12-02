(function () {
  "use strict";

  /* ================= SETTINGS — edit these ================= */
  var TARGET_ISO   = "2026-12-31T00:00:00+05:30";  // 31 Dec 2026, 12:00 AM IST
  var WHATSAPP_URL = "";                           // put the WhatsApp group invite link here
  var REGISTER_URL = "#register";                  // put your registration form link here

  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (id) { return document.getElementById(id); };
  document.documentElement.setAttribute("data-target", TARGET_ISO);

  var tm = document.querySelector(".t-main"), tg = document.querySelector(".t-ghost");
  if (tm && tg) tg.src = tm.src;   // reuse the same image data for the glitch layer

  /* ---- links ---- */
  Array.prototype.forEach.call(document.querySelectorAll(".js-register"), function (a) {
    a.setAttribute("href", REGISTER_URL);
    if (/^https?:/i.test(REGISTER_URL)) { a.setAttribute("target", "_blank"); a.setAttribute("rel", "noopener"); }
  });

  var wa = $("waLink");
  if (WHATSAPP_URL) { wa.setAttribute("href", WHATSAPP_URL); wa.setAttribute("target", "_blank"); wa.setAttribute("rel", "noopener"); }
  else wa.addEventListener("click", function (e) { e.preventDefault(); });

  /* ================= COUNTDOWN ================= */
  var TARGET = Date.parse(TARGET_ISO);
  var el = { h: $("cdH"), m: $("cdM"), s: $("cdS") }, prev = { h: "", m: "", s: "" };
  var tagEl = document.querySelector(".tag span");
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function put(k, v, animate) {
    if (prev[k] === v) return;
    prev[k] = v; el[k].textContent = v;
    if (animate && !reduce && el[k].animate) {
      el[k].animate([{ opacity: .45, transform: "translateY(-4px)" }, { opacity: 1, transform: "none" }], { duration: 280, easing: "ease-out" });
    }
  }
  var first = true, ended = false;
  function tick() {
    var diff = Math.max(0, Math.floor((TARGET - Date.now()) / 1000));
    put("h", pad(Math.floor(diff / 3600)), !first);
    put("m", pad(Math.floor(diff % 3600 / 60)), !first);
    put("s", pad(diff % 60), !first);
    first = false;
    if (diff === 0 && !ended) { ended = true; tagEl.textContent = "The end is here…"; }
  }
  tick();
  setInterval(tick, 250);
  document.addEventListener("visibilitychange", tick);

  /* ================= HERO IMAGE LAYOUT (cover math, so the glowing eyes stay locked to the artwork) ================= */
  var hero = document.querySelector(".hero"), imgbox = $("imgbox");
  var IW = 1600, IH = 900;
  function layout() {
    var W = hero.clientWidth, H = hero.clientHeight;
    var s = Math.max(W / IW, H / IH), w = IW * s, h = IH * s;
    imgbox.style.width = w + "px"; imgbox.style.height = h + "px";
    imgbox.style.left = (W - w) / 2 + "px";
    imgbox.style.top = (H - h) * 0.18 + "px";      // keep the eyes in frame when the screen is wide and short
  }
  layout();
  window.addEventListener("resize", layout);
  window.addEventListener("load", layout);
  if (window.ResizeObserver) new ResizeObserver(layout).observe(hero);

  /* ================= NAV + REVEAL ================= */
  var nav = $("nav");

  var rev = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: .15, rootMargin: "0px 0px -6% 0px" });
    Array.prototype.forEach.call(rev, function (n) { io.observe(n); });
  } else {
    Array.prototype.forEach.call(rev, function (n) { n.classList.add("in"); });
  }
  window.__reveal = function (root) {
    Array.prototype.forEach.call(root.querySelectorAll(".reveal"), function (n) {
      if (typeof io === "undefined" || !io) { n.classList.add("in"); return; }
      n.classList.remove("in"); io.observe(n);
    });
  };

  /* ================= LIGHTNING SURGE (eyes flare, green flash) ================= */
  var flash = $("flash");
  if (!reduce) (function surge() {
    setTimeout(function () {
      if (!document.hidden && document.body.getAttribute("data-page") === "top") {
        flash.classList.remove("on"); void flash.offsetWidth; flash.classList.add("on");
        hero.classList.add("surge"); setTimeout(function () { hero.classList.remove("surge"); }, 700);
      }
      surge();
    }, 5500 + Math.random() * 7000);
  })();

  /* ================= SMOKE + EMBERS ================= */
  var cv = $("fx"), g = cv.getContext("2d");
  var W = 0, H = 0, dpr = 1;
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = W * dpr | 0; cv.height = H * dpr | 0;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  size();
  var rnd = function (a, b) { return a + Math.random() * (b - a); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function smokeSprite(seed) {
    var c = document.createElement("canvas"); c.width = c.height = 256;
    var x = c.getContext("2d"), r = mulberry(seed);
    for (var i = 0; i < 9; i++) {
      var cx = 128 + (r() - .5) * 110, cy = 128 + (r() - .5) * 90, rad = 46 + r() * 52;
      var gr = x.createRadialGradient(cx, cy, 0, cx, cy, rad);
      gr.addColorStop(0, "rgba(110,255,160,.55)");
      gr.addColorStop(.5, "rgba(70,230,120,.2)");
      gr.addColorStop(1, "rgba(40,200,90,0)");
      x.fillStyle = gr; x.fillRect(0, 0, 256, 256);
    }
    return c;
  }
  var sprites = [smokeSprite(3), smokeSprite(17), smokeSprite(29), smokeSprite(41)];
  var ember = (function () {
    var c = document.createElement("canvas"); c.width = c.height = 32;
    var x = c.getContext("2d"), gr = x.createRadialGradient(16, 16, 0, 16, 16, 16);
    gr.addColorStop(0, "rgba(235,255,190,1)"); gr.addColorStop(.25, "rgba(150,255,90,.85)");
    gr.addColorStop(.6, "rgba(50,230,100,.25)"); gr.addColorStop(1, "rgba(30,200,80,0)");
    x.fillStyle = gr; x.fillRect(0, 0, 32, 32); return c;
  })();

  var puffs = [], sparks = [];
  function placePuff(p, init) {
    var z = Math.random(), base = Math.min(W, H * 1.78);
    if (z < .38)      { p.x = rnd(-.05, .34) * W; p.y = rnd(.42, .96) * H; }       // left ruins
    else if (z < .76) { p.x = rnd(.64, 1.05) * W; p.y = rnd(.44, .96) * H; }       // right ruins
    else              { p.x = rnd(.2, .8) * W;    p.y = rnd(.86, 1.06) * H; }       // mist over the water
    p.s = rnd(.24, .46) * base; p.peak = rnd(.07, .15);
    p.vx = rnd(-8, 16) * (W / 1600); p.vy = rnd(-15, -4) * (H / 900);
    p.rot = rnd(0, 6.28); p.vr = rnd(-.05, .05);
    p.life = rnd(16, 28); p.age = init ? rnd(0, p.life) : 0; p.img = sprites[(Math.random() * sprites.length) | 0];
  }
  function placeSpark(p, init) {
    p.x = rnd(0, W); p.y = init ? rnd(0, H) : H + 10;
    p.vy = -rnd(18, 60); p.sw = rnd(.4, 1.4); p.ph = rnd(0, 6.28); p.r = rnd(2.5, 7);
    p.fl = rnd(1.5, 4); p.a = rnd(.35, .95);
  }
  function build() {
    var nP = clamp(Math.round(W / 1600 * 30), 16, 34), nS = clamp(Math.round(W * H / 22000), 26, 70);
    puffs.length = 0; sparks.length = 0;
    for (var i = 0; i < nP; i++) { var p = {}; placePuff(p, true); puffs.push(p); }
    for (var j = 0; j < nS; j++) { var q = {}; placeSpark(q, true); sparks.push(q); }
  }
  build();
  window.addEventListener("resize", function () { size(); build(); if (reduce) drawStatic(); });

  function drawPuffs(heroF) {
    g.globalCompositeOperation = "screen";
    for (var i = 0; i < puffs.length; i++) {
      var p = puffs[i], t = p.age / p.life, env = Math.sin(Math.PI * t);
      var a = p.peak * Math.pow(env, .85) * heroF;
      if (a < .004) continue;
      var sc = p.s * (1 + .5 * t);
      g.globalAlpha = a;
      g.save(); g.translate(p.x, p.y); g.rotate(p.rot);
      g.drawImage(p.img, -sc / 2, -sc / 2, sc, sc);
      g.restore();
    }
    g.globalAlpha = 1;
  }
  function drawStatic() { g.clearRect(0, 0, W, H); drawPuffs(1); g.globalCompositeOperation = "source-over"; }

  var last = performance.now(), mx = 0, my = 0, cx = 0, cy = 0, pxEl = $("px");
  var fine = window.matchMedia && matchMedia("(hover:hover) and (pointer:fine)").matches;
  if (fine && !reduce) window.addEventListener("pointermove", function (e) {
    mx = (e.clientX / window.innerWidth - .5) * 2; my = (e.clientY / window.innerHeight - .5) * 2;
  }, { passive: true });

  function frame(now) {
    requestAnimationFrame(frame);
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    if (document.hidden || document.body.getAttribute("data-page") !== "top") return;
    var heroF = 1;

    if (heroF > 0 && fine) {                                  // gentle mouse parallax on the artwork
      cx += (mx - cx) * Math.min(1, dt * 3); cy += (my - cy) * Math.min(1, dt * 3);
      pxEl.style.transform = "translate3d(" + (-cx * 14).toFixed(2) + "px," + (-cy * 8).toFixed(2) + "px,0)";
    }

    g.clearRect(0, 0, W, H);
    var f = .08 + .92 * heroF;
    for (var i = 0; i < puffs.length; i++) {
      var p = puffs[i]; p.age += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
      if (p.age >= p.life) placePuff(p, false);
    }
    drawPuffs(f);

    g.globalCompositeOperation = "lighter";
    var t = now / 1000;
    for (var j = 0; j < sparks.length; j++) {
      var q = sparks[j];
      q.y += q.vy * dt; q.x += Math.sin(t * q.sw + q.ph) * 14 * dt;
      if (q.y < -12) placeSpark(q, false);
      var fl = .55 + .45 * Math.sin(t * q.fl + q.ph), fade = clamp(q.y / (H * .25), 0, 1);
      g.globalAlpha = q.a * fl * fade * (.35 + .65 * heroF + .0);
      g.drawImage(ember, q.x - q.r, q.y - q.r, q.r * 2, q.r * 2);
    }
    g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
  }
  if (reduce) drawStatic(); else requestAnimationFrame(frame);
})();
