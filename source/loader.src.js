/* Finds each character/logo image regardless of folder or extension, remembers what worked so later visits load it in one request. */
(function () {
  var exts = ["jpeg", "png", "jpg", "webp", "PNG", "JPG", "JPEG"];
  var charDirs = ["characters/", "main page/characters/", "", "main page/"];
  var logoDirs = ["", "characters/", "main page/", "main page/characters/"];
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  Array.prototype.forEach.call(document.querySelectorAll("img[data-char]"), function (img) {
    var n = img.getAttribute("data-char"), dirs = /^logo/.test(n) ? logoDirs : charDirs, c = [], i = 0, key = "dd-img-" + n;
    var saved = get(key); if (saved) c.push(saved);
    dirs.forEach(function (d) { exts.forEach(function (e) { var p = d + n + "." + e; if (p !== saved) c.push(p); }); });
    function next() {
      if (i >= c.length) { img.parentNode.classList.add("missing"); return; }
      img.src = encodeURI(c[i++]);
    }
    img.addEventListener("load", function () { set(key, decodeURI(img.getAttribute("src"))); });
    img.addEventListener("error", next);
    next();
  });
})();
