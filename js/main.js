/**
 * AURION — Luxury Automotive Homepage
 * Scroll animations, stat counters, navigation
 */

(function () {
  'use strict';

  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  /* ---- Sticky header on scroll ---- */
  function handleScroll() {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ---- Mobile navigation ---- */
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---- Reveal on scroll (Intersection Observer) ---- */
  const revealElements = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    revealElements.forEach(function (el) {
      el.classList.add('visible');
    });
  } else {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach(function (el, index) {
      el.style.transitionDelay = (index % 4) * 0.08 + 's';
      revealObserver.observe(el);
    });
  }

  /* ---- Animated stat counters ---- */
  const stats = document.querySelectorAll('.stat');

  function animateCounter(element, target, duration) {
    const numberEl = element.querySelector('.stat__number');
    const isDecimal = target % 1 !== 0;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      numberEl.textContent = isDecimal
        ? current.toFixed(1)
        : Math.floor(current).toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        numberEl.textContent = isDecimal
          ? target.toFixed(1)
          : target.toLocaleString();
      }
    }

    requestAnimationFrame(update);
  }

  if (!prefersReducedMotion) {
    const statObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const stat = entry.target;
            const target = parseFloat(stat.dataset.count);
            animateCounter(stat, target, 2000);
            statObserver.unobserve(stat);
          }
        });
      },
      { threshold: 0.5 }
    );

    stats.forEach(function (stat) {
      statObserver.observe(stat);
    });
  } else {
    stats.forEach(function (stat) {
      const target = parseFloat(stat.dataset.count);
      const numberEl = stat.querySelector('.stat__number');
      const isDecimal = target % 1 !== 0;
      numberEl.textContent = isDecimal
        ? target.toFixed(1)
        : target.toLocaleString();
    });
  }

  /* ---- Hero video: ensure playback on mobile ---- */
  const heroVideo = document.querySelector('.hero__video');
  if (heroVideo) {
    heroVideo.play().catch(function () {
      /* Autoplay blocked — poster image remains visible */
    });
  }

  /* ---- Smooth anchor offset for fixed header ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const headerHeight = header ? header.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });
})();
