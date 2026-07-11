/* Ceylora — main.js
   Reveal-on-scroll, sticky nav, active-section, mobile menu,
   count-up stats, hero capsule pointer-tilt. Reduced-motion aware. */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- reveal on scroll ---------- */
  var anims = document.querySelectorAll(".anim");
  if (reduce || !("IntersectionObserver" in window)) {
    anims.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });
    anims.forEach(function (el) { io.observe(el); });
  }

  /* ---------- sticky nav shadow ---------- */
  var nav = document.getElementById("nav");
  var onScroll = function () {
    if (window.scrollY > 24) nav.classList.add("is-stuck");
    else nav.classList.remove("is-stuck");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- mobile menu ---------- */
  var burger = document.getElementById("navBurger");
  var links = document.getElementById("navLinks");
  if (burger && links) {
    var setMenu = function (open) {
      links.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    burger.addEventListener("click", function () {
      setMenu(burger.getAttribute("aria-expanded") !== "true");
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
  }

  /* ---------- active section in nav ---------- */
  var navAnchors = Array.prototype.slice.call(document.querySelectorAll(".nav__links a"));
  var sections = navAnchors
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id;
        navAnchors.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- count-up stats ---------- */
  var counted = false;
  var stats = document.querySelectorAll(".stat__num[data-count]");
  var runCount = function () {
    if (counted) return;
    counted = true;
    stats.forEach(function (el) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      var pre = el.getAttribute("data-prefix") || "";
      var suf = el.getAttribute("data-suffix") || "";
      if (reduce) { el.innerHTML = pre + target + "<i>" + suf + "</i>"; return; }
      var start = null, dur = 1200;
      var tick = function (t) {
        if (start === null) start = t;
        var p = Math.min((t - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.innerHTML = pre + Math.round(target * eased) + "<i>" + suf + "</i>";
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  };
  var statsSection = document.querySelector(".stats");
  if (statsSection && "IntersectionObserver" in window) {
    var sObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { runCount(); sObs.disconnect(); } });
    }, { threshold: 0.4 });
    sObs.observe(statsSection);
  } else { runCount(); }

  /* ---------- hero capsule pointer tilt ---------- */
  var cap = document.getElementById("capsule");
  if (cap && !reduce && window.matchMedia("(pointer:fine)").matches) {
    var glare = cap.querySelector(".capsule__glare");
    var stage = cap.parentElement;
    stage.addEventListener("pointermove", function (e) {
      var r = stage.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      cap.style.transform = "rotateY(" + (x * 16) + "deg) rotateX(" + (-y * 16) + "deg)";
      if (glare) glare.setAttribute("transform", "translate(" + (x * 60) + "," + (y * 40) + ")");
    });
    stage.addEventListener("pointerleave", function () {
      cap.style.transform = "";
      if (glare) glare.setAttribute("transform", "");
    });
  }
})();
