/* Ceylora — main.js
   Scroll reveals, nav state, mobile menu, stat counters. */

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----- Nav: solid background once the page top scrolls away.
     Uses an IntersectionObserver sentinel instead of a scroll listener. ----- */
  var nav = document.getElementById("nav");
  var sentinel = document.createElement("div");
  sentinel.setAttribute("aria-hidden", "true");
  sentinel.style.cssText = "position:absolute;top:0;left:0;width:1px;height:48px;pointer-events:none;";
  document.body.prepend(sentinel);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      nav.classList.toggle("is-scrolled", !entries[0].isIntersecting);
    }).observe(sentinel);
  } else {
    nav.classList.add("is-scrolled");
  }

  /* ----- Mobile menu ----- */
  var burger = document.getElementById("navBurger");
  var links = document.getElementById("navLinks");
  burger.addEventListener("click", function () {
    var open = links.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(open));
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      links.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
    }
  });

  /* ----- Reveal on scroll ----- */
  var revealables = document.querySelectorAll(".reveal, .sci-card--wide, .phase");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ----- Nav scroll-spy: highlight the section currently in view ----- */
  var spyMap = {};
  Array.prototype.forEach.call(
    document.querySelectorAll('.nav__links a[href^="#"]'),
    function (a) {
      var sec = document.getElementById(a.getAttribute("href").slice(1));
      if (sec) spyMap[sec.id] = a;
    }
  );
  var spyTargets = Object.keys(spyMap).map(function (id) { return document.getElementById(id); });
  if ("IntersectionObserver" in window && spyTargets.length) {
    var activeLink = null;
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            if (activeLink) activeLink.classList.remove("is-active");
            activeLink = spyMap[entry.target.id];
            if (activeLink) activeLink.classList.add("is-active");
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    spyTargets.forEach(function (t) { spy.observe(t); });
  }

  /* ----- Animated counters (hero stats) ----- */
  var counters = document.querySelectorAll("[data-count]");
  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (prefersReducedMotion) { el.textContent = "~" + target; return; }
    var duration = 1200;
    var start = null;
    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = "~" + Math.round(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            cio.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(function (el) { el.textContent = "~" + el.getAttribute("data-count"); });
  }

  /* ----- 3D tilt on product photography -----
     Pointer-driven rotateX/rotateY + glare, written to CSS custom properties
     and throttled with requestAnimationFrame. Fine pointers only, and never
     under reduced motion. Not a scroll listener. */
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  if (!prefersReducedMotion && finePointer) {
    document.querySelectorAll("[data-tilt]").forEach(function (el) {
      var max = parseFloat(el.getAttribute("data-tilt")) || 6;
      var rect = null;
      var raf = null;
      var lastX = 0;
      var lastY = 0;

      function apply() {
        raf = null;
        var ry = (lastX - 0.5) * max * 2;
        var rx = (0.5 - lastY) * max * 2;
        el.style.setProperty("--ry", ry.toFixed(2) + "deg");
        el.style.setProperty("--rx", rx.toFixed(2) + "deg");
        el.style.setProperty("--mx", (lastX * 100).toFixed(1) + "%");
        el.style.setProperty("--my", (lastY * 100).toFixed(1) + "%");
      }

      el.addEventListener("pointerenter", function () {
        rect = el.getBoundingClientRect();
        el.classList.add("is-tilting");
        el.style.setProperty("--ts", "1.04");
      });
      el.addEventListener("pointermove", function (e) {
        if (!rect) rect = el.getBoundingClientRect();
        lastX = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
        lastY = Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);
        if (!raf) raf = requestAnimationFrame(apply);
      });
      el.addEventListener("pointerleave", function () {
        if (raf) { cancelAnimationFrame(raf); raf = null; }
        el.classList.remove("is-tilting");
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
        el.style.setProperty("--ts", "1");
        rect = null;
      });
    });
  }
})();
