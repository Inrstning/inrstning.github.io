/* Site behaviour: scroll reveal, nav state, copy buttons.
   Progressive only — every page is fully readable without JavaScript. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Scroll reveal (skipped under Reduce Motion) */
  var revealTargets = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  var revealAll = function (list) {
    (list || revealTargets).forEach(function (el) { el.classList.add('in'); });
  };
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealAll();
  } else {
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        entry.target.classList.add('in');
        revealer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px 60px 0px', threshold: 0.01 });
    revealTargets.forEach(function (el) { revealer.observe(el); });

    root.classList.add('reveal-ready');

    /* Ensure hash jumps never land on hidden sections */
    var revealForHash = function () {
      if (!window.location.hash) { return; }
      var target = document.getElementById(window.location.hash.slice(1));
      if (!target) { return; }
      revealTargets.forEach(function (el) {
        if (target.contains(el) || el.getBoundingClientRect().top <= target.getBoundingClientRect().bottom + 200) {
          el.classList.add('in');
          revealer.unobserve(el);
        }
      });
    };
    revealForHash();
    window.addEventListener('hashchange', revealForHash);
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function () {
        var id = a.getAttribute('href').slice(1);
        var target = id ? document.getElementById(id) : null;
        if (!target) { return; }
        revealTargets.forEach(function (el) {
          if (target.contains(el) || (target.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_PRECEDING)) {
            el.classList.add('in');
            revealer.unobserve(el);
          }
        });
      });
    });
  }

  /* Homepage section state follows the reading position, including native hash jumps. */
  var sections = [];
  document.querySelectorAll('.nav-links a[href^="#"]').forEach(function (link) {
    var target = document.getElementById(link.hash.slice(1));
    if (target) { sections.push({ link: link, target: target }); }
  });

  var active = null;
  var framePending = false;
  function updateNavigation() {
    framePending = false;
    root.classList.toggle('is-scrolled', window.scrollY > 8);
    if (!sections.length) { return; }

    var atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 2;
    var readingLine = Math.max(parseFloat(getComputedStyle(root).scrollPaddingTop) || 0, window.innerHeight * 0.25) + 1;
    var current = atBottom ? sections[sections.length - 1] : sections.find(function (section) {
      var bounds = section.target.getBoundingClientRect();
      return bounds.top <= readingLine && bounds.bottom > readingLine;
    });

    var next = current ? current.link : null;
    if (next === active) { return; }
    if (active) {
      active.classList.remove('active');
      active.removeAttribute('aria-current');
    }
    if (next) {
      next.classList.add('active');
      next.setAttribute('aria-current', 'location');
    }
    active = next;
  }

  function scheduleNavigation() {
    if (!framePending) {
      framePending = true;
      window.requestAnimationFrame(updateNavigation);
    }
  }
  updateNavigation();
  window.addEventListener('scroll', scheduleNavigation, { passive: true });
  window.addEventListener('resize', scheduleNavigation);
  window.addEventListener('pageshow', scheduleNavigation);
  window.addEventListener('hashchange', scheduleNavigation);

  /* Copy buttons: <button data-copy="#target" data-copied="Copied"> */
  document.querySelectorAll('[data-copy]').forEach(function (button) {
    button.addEventListener('click', function () {
      var target = document.querySelector(button.getAttribute('data-copy'));
      if (!target || !navigator.clipboard) { return; }
      var label = button.textContent;
      navigator.clipboard.writeText(target.textContent).then(function () {
        button.textContent = button.getAttribute('data-copied') || 'Copied';
        window.setTimeout(function () { button.textContent = label; }, 1600);
      }, function () {
        button.textContent = label;
      });
    });
  });
})();
