(function () {
    'use strict';
  
    // ---- Settings: paste your calendar link here (Calendly, Cal.com, Google Calendar appointment page, etc.)
    var BOOKING_URL = 'https://calendly.com/your-link';
  
    var d = document;
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  
    // Booking buttons
    [].forEach.call(d.querySelectorAll('[data-book]'), function (a) {
      a.href = BOOKING_URL;
      a.target = '_blank';
      a.rel = 'noopener';
    });
  
    // Header state and scroll progress bar
    var hd = d.getElementById('hd'), bar = d.getElementById('bar');
    function onScroll() {
      var y = window.scrollY, h = d.documentElement.scrollHeight - innerHeight;
      hd.classList.toggle('s', y > 20);
      bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
    }
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  
    // Mobile menu
    var nv = d.getElementById('nv'), mn = d.getElementById('mn');
    mn.addEventListener('click', function () {
      mn.setAttribute('aria-expanded', nv.classList.toggle('open'));
    });
    nv.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { nv.classList.remove('open'); mn.setAttribute('aria-expanded', 'false'); }
    });
  
    // Count-up for the fee range
    function count(el) {
      var target = +el.dataset.n, start = null;
      if (reduce) { el.textContent = target; return; }
      function step(ts) {
        start = start || ts;
        var p = Math.min((ts - start) / 1400, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
  
    // Reveal on scroll, with a small stagger between siblings
    var items = [].slice.call(d.querySelectorAll('.r'));
    items.forEach(function (el) {
      var i = [].indexOf.call(el.parentNode.children, el);
      el.style.transitionDelay = Math.min(i, 5) * 90 + 'ms';
    });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          e.target.classList.add('in');
          [].forEach.call(e.target.querySelectorAll('[data-n]'), count);
          io.unobserve(e.target);
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
      items.forEach(function (el) { io.observe(el); });
    } else {
      items.forEach(function (el) { el.classList.add('in'); });
    }
  
    d.getElementById('yr').textContent = new Date().getFullYear();
  })();
