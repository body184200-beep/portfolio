// Small enhancements: footer year, scroll reveal, active nav item, reading progress.
// Everything on the page is visible and usable without this file.
(function () {
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  // Reveal on scroll, with a small stagger inside each group.
  if (!("IntersectionObserver" in window) || reduce) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    items.forEach(function (el) {
      var siblings = el.parentElement ? Array.prototype.slice.call(el.parentElement.children) : [];
      var index = siblings.indexOf(el);
      if (index > 0) el.style.transitionDelay = Math.min(index, 5) * 55 + "ms";
    });

    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    items.forEach(function (el) { revealer.observe(el); });
  }

  // Stat counters: count up once when scrolled into view. Final text is already in the HTML.
  var counts = Array.prototype.slice.call(document.querySelectorAll(".count"));
  if ("IntersectionObserver" in window && !reduce && counts.length) {
    var run = function (el) {
      var to = parseFloat(el.getAttribute("data-to"));
      var dec = parseInt(el.getAttribute("data-dec") || "0", 10);
      var start = null, dur = 1400;
      var step = function (t) {
        if (start === null) start = t;
        var p = Math.min(1, (t - start) / dur);
        el.textContent = (to * (1 - Math.pow(1 - p, 3))).toFixed(dec);
        if (p < 1) window.requestAnimationFrame(step);
      };
      window.requestAnimationFrame(step);
    };
    var counter = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { counter.unobserve(entry.target); run(entry.target); }
      });
    }, { threshold: 0.6 });
    counts.forEach(function (el) { counter.observe(el); });
  }

  // Which section the reader is in.

  var links = Array.prototype.slice.call(document.querySelectorAll(".site-nav a"));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var seen = {};
    var nav = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { seen[entry.target.id] = entry.isIntersecting; });
      var current = null;
      sections.forEach(function (section) { if (seen[section.id]) current = section.id; });
      links.forEach(function (a) {
        if (current && a.getAttribute("href") === "#" + current) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    }, { rootMargin: "-45% 0px -45% 0px" });
    sections.forEach(function (section) { nav.observe(section); });
  }

  // Thin progress line under the header.
  var bar = document.getElementById("progress-bar");
  if (bar) {
    var ticking = false;
    var update = function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      bar.style.width = (pct * 100).toFixed(2) + "%";
      ticking = false;
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }
})();
