(function () {
  "use strict";

  var toc = document.querySelector(".page-toc");
  if (!toc) return;

  var root = document.documentElement;
  var list = toc.querySelector(".page-toc-list");
  var TOLERANCE = 24;
  var lockedId = null;

  var items = Array.prototype.slice
    .call(toc.querySelectorAll('a[href^="#"]'))
    .map(function (link) {
      return { link: link, section: document.getElementById(link.getAttribute("href").slice(1)) };
    })
    .filter(function (i) { return i.section; });
  if (!items.length) return;

  function isBar() {
    return getComputedStyle(toc).getPropertyValue("--toc-mode").trim() === "bar";
  }

  // Height of the fixed navbar when collapsed (reads --nav-h, ignores an open mobile menu)
  function navHeight() {
    var p = document.createElement("div");
    p.style.cssText = "position:absolute;visibility:hidden;height:var(--nav-h)";
    document.body.appendChild(p);
    var h = p.offsetHeight;
    p.remove();
    return h;
  }

  function landingOffset() {
    var h = navHeight() + 12;
    var mini = document.querySelector(".mini-profile");
    if (mini && getComputedStyle(mini).display !== "none") h += mini.offsetHeight;
    if (isBar()) h += toc.getBoundingClientRect().height;
    return Math.ceil(h);
  }

  function updateOffset() {
    root.style.scrollPaddingTop = landingOffset() + "px";
  }

  function setActive(item) {
    items.forEach(function (i) {
      var on = i === item;
      i.link.classList.toggle("is-active", on);
      if (on) i.link.setAttribute("aria-current", "location");
      else i.link.removeAttribute("aria-current");
    });
    // Pill bar: keep the active pill centred
    if (isBar() && list.scrollWidth > list.clientWidth) {
      var a = item.link;
      list.scrollTo({ left: a.offsetLeft - (list.clientWidth - a.offsetWidth) / 2, behavior: "smooth" });
    }
  }

  function updateActive() {
    var line = landingOffset() + TOLERANCE;
    var current = items[0];
    for (var i = 0; i < items.length; i++) {
      if (items[i].section.getBoundingClientRect().top <= line) current = items[i];
      else break;
    }
    var atBottom = window.innerHeight + window.scrollY >= root.scrollHeight - 2;
    if (atBottom) current = items[items.length - 1];
    setActive(current);
  }

  var ticking = false;
  window.addEventListener("scroll", function () {
    if (lockedId || ticking) return;
    ticking = true;
    requestAnimationFrame(function () { updateActive(); ticking = false; });
  }, { passive: true });

  // Clicked item stays active until the user scrolls by hand
  items.forEach(function (item) {
    item.link.addEventListener("click", function () {
      lockedId = item.section.id;
      setActive(item);
    });
  });
  function release(e) {
    if (!lockedId) return;
    if (e.target && e.target.closest && e.target.closest(".page-toc a")) return;
    lockedId = null;
  }
  ["wheel", "touchstart", "keydown", "pointerdown"].forEach(function (t) {
    window.addEventListener(t, release, { passive: true });
  });

  function refresh() {
    updateOffset();
    if (!lockedId) updateActive();
  }
  window.addEventListener("resize", refresh);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);

  updateOffset();

  // Opened with #section in the URL: re-align now that the real offset is set
  if (location.hash) {
    var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) target.scrollIntoView({ behavior: "instant" });
  }
  updateActive();
})();