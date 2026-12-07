/* COCOBUCO: small, dependency-free interactions */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Footer year ---------- */
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Nav: transparent over the hero, white after scrolling ---------- */
  var nav = document.querySelector('[data-nav]');
  var navLimit = 80;
  function updateNav(y) {
    var on = y > navLimit;
    if (on !== nav.classList.contains('is-scrolled')) nav.classList.toggle('is-scrolled', on);
  }

  /* ---------- Hero parallax ----------
     The photo eases toward its target position every frame instead of jumping
     with each scroll event, so it glides even on trackpads and phones. */
  var parallax = document.querySelector('[data-parallax]');
  var heroH = window.innerHeight;
  var current = 0, target = 0, running = false;

  function measure() { heroH = window.innerHeight; }

  function frame() {
    current += (target - current) * 0.12;
    if (Math.abs(target - current) < 0.05) current = target;
    parallax.style.transform = 'translate3d(0,' + current.toFixed(2) + 'px,0)';
    if (current !== target) requestAnimationFrame(frame);
    else running = false;
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY;
      updateNav(y);
      if (parallax && !reduceMotion && y < heroH * 1.2) {
        target = y * 0.16;
        if (!running) { running = true; requestAnimationFrame(frame); }
      }
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { measure(); onScroll(); }, { passive: true });
  updateNav(window.scrollY);

  /* ---------- Photos fade in once loaded (no sudden pop-in) ---------- */
  document.querySelectorAll('.media:not(.media--hero) img').forEach(function (img) {
    function done() { img.classList.add('is-loaded'); }
    if (img.complete && img.naturalWidth) done();
    else img.addEventListener('load', done, { once: true });
  });

  /* ---------- Scroll reveal ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // band cards on phones sit in a sideways row: reveal them together
          var group = entry.target.closest('.band__grid');
          var targets = group ? group.querySelectorAll('.reveal') : [entry.target];
          targets.forEach(function (el) { el.classList.add('is-in'); io.unobserve(el); });
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Mobile menu ---------- */
  var menu = document.querySelector('[data-menu]');
  var openBtn = document.querySelector('[data-menu-open]');
  var closeBtn = document.querySelector('[data-menu-close]');
  var lastFocus = null;

  function openMenu() {
    lastFocus = document.activeElement;
    menu.hidden = false;
    document.body.style.overflow = 'hidden';
    openBtn.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { menu.classList.add('is-open'); });
    });
    closeBtn.focus();
  }
  function closeMenu(restoreFocus) {
    menu.classList.remove('is-open');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    var done = function () { menu.hidden = true; };
    if (reduceMotion) done(); else setTimeout(done, 350);
    if (restoreFocus !== false && lastFocus) lastFocus.focus();
  }

  if (menu && openBtn && closeBtn) {
    openBtn.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', function () { closeMenu(); });
    menu.querySelectorAll('.menu__links a').forEach(function (a) {
      a.addEventListener('click', function () { closeMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (menu.hidden) return;
      if (e.key === 'Escape') { closeMenu(); return; }
      if (e.key === 'Tab') {   // keep focus inside the open menu
        var f = menu.querySelectorAll('a, button');
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.matchMedia('(min-width: 900px)').addEventListener('change', function (mq) {
      if (mq.matches && !menu.hidden) closeMenu(false);
    });
  }
})();
