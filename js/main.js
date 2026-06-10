/**
 * AURION — Bugatti-inspired immersive homepage
 * Scroll reveals, horizontal model track, nav drawer
 */

(function () {
  'use strict';

  const header = document.getElementById('header');
  const navMenu = document.getElementById('navMenu');
  const navClose = document.getElementById('navClose');
  const navDrawer = document.getElementById('navDrawer');
  const modelsTrack = document.getElementById('modelsTrack');
  const modelsProgress = document.getElementById('modelsProgress');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Sticky header ---- */
  function handleScroll() {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ---- Nav drawer ---- */
  function openDrawer() {
    navDrawer.classList.add('open');
    navDrawer.setAttribute('aria-hidden', 'false');
    navMenu.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    navDrawer.classList.remove('open');
    navDrawer.setAttribute('aria-hidden', 'true');
    navMenu.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (navMenu && navDrawer) {
    navMenu.addEventListener('click', openDrawer);
  }

  if (navClose) {
    navClose.addEventListener('click', closeDrawer);
  }

  if (navDrawer) {
    navDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeDrawer);
    });

    navDrawer.addEventListener('click', function (e) {
      if (e.target === navDrawer) {
        closeDrawer();
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navDrawer && navDrawer.classList.contains('open')) {
      closeDrawer();
    }
  });

  /* ---- Reveal on scroll ---- */
  const revealElements = document.querySelectorAll('.reveal');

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
        threshold: 0.1,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    revealElements.forEach(function (el, index) {
      el.style.transitionDelay = (index % 5) * 0.06 + 's';
      revealObserver.observe(el);
    });
  }

  /* ---- Model reveal parallax zoom ---- */
  const modelReveals = document.querySelectorAll('.model-reveal');

  if (!prefersReducedMotion && modelReveals.length) {
    const modelObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          } else {
            entry.target.classList.remove('in-view');
          }
        });
      },
      { threshold: 0.25 }
    );

    modelReveals.forEach(function (section) {
      modelObserver.observe(section);
    });
  } else {
    modelReveals.forEach(function (section) {
      section.classList.add('in-view');
    });
  }

  /* ---- Horizontal models scroll progress ---- */
  function updateModelsProgress() {
    if (!modelsTrack || !modelsProgress) return;

    const maxScroll = modelsTrack.scrollWidth - modelsTrack.clientWidth;
    if (maxScroll <= 0) {
      modelsProgress.style.width = '100%';
      return;
    }

    const ratio = modelsTrack.scrollLeft / maxScroll;
    modelsProgress.style.width = (ratio * 100) + '%';
  }

  if (modelsTrack) {
    modelsTrack.addEventListener('scroll', updateModelsProgress, { passive: true });
    window.addEventListener('resize', updateModelsProgress, { passive: true });
    updateModelsProgress();

    /* Drag-to-scroll on desktop */
    if (!prefersReducedMotion) {
      let isDragging = false;
      let startX = 0;
      let scrollLeft = 0;

      modelsTrack.addEventListener('mousedown', function (e) {
        isDragging = true;
        startX = e.pageX - modelsTrack.offsetLeft;
        scrollLeft = modelsTrack.scrollLeft;
        modelsTrack.style.scrollSnapType = 'none';
      });

      window.addEventListener('mouseup', function () {
        if (!isDragging) return;
        isDragging = false;
        modelsTrack.style.scrollSnapType = 'x mandatory';
      });

      modelsTrack.addEventListener('mousemove', function (e) {
        if (!isDragging) return;
        e.preventDefault();
        const x = e.pageX - modelsTrack.offsetLeft;
        const walk = (x - startX) * 1.2;
        modelsTrack.scrollLeft = scrollLeft - walk;
      });
    }
  }

  /* ---- Hero video autoplay ---- */
  const heroVideo = document.querySelector('.hero__video');
  if (heroVideo) {
    heroVideo.play().catch(function () {
      /* Autoplay blocked — poster remains visible */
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

      window.scrollTo({ top: top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  });
})();
