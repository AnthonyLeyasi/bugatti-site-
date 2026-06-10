/**
 * BUGATTI — bugatti.com layout clone
 * Lenis smooth scroll · GSAP ScrollTrigger · cinematic video heroes
 */

(function () {
  'use strict';

  const header = document.getElementById('header');
  const navMenu = document.getElementById('navMenu');
  const navClose = document.getElementById('navClose');
  const navDrawer = document.getElementById('navDrawer');
  const modelsProgress = document.getElementById('modelsProgress');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let lenis = null;

  /* ---- Nav drawer ---- */

  function openDrawer() {
    navDrawer.classList.add('open');
    navDrawer.setAttribute('aria-hidden', 'false');
    navMenu.setAttribute('aria-expanded', 'true');
    if (lenis) lenis.stop();
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    navDrawer.classList.remove('open');
    navDrawer.setAttribute('aria-hidden', 'true');
    navMenu.setAttribute('aria-expanded', 'false');
    if (lenis) lenis.start();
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

  /* ---- Header scroll state ---- */

  function updateHeader(scrollY) {
    if (scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  /* ---- Video autoplay (all data-video elements) ---- */

  document.querySelectorAll('[data-video], video').forEach(function (video) {
    video.muted = true;
    video.playsInline = true;
    video.play().catch(function () {
      /* Autoplay blocked — poster remains visible */
    });
  });

  /* ---- Smooth anchor navigation ---- */

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      if (lenis) {
        lenis.scrollTo(target, { offset: -header.offsetHeight });
      } else {
        const top = target.getBoundingClientRect().top + window.scrollY - header.offsetHeight;
        window.scrollTo({ top: top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    });
  });

  /* ---- Reduced motion fallback ---- */

  if (prefersReducedMotion || typeof gsap === 'undefined' || typeof Lenis === 'undefined') {
    document.querySelectorAll('.hero__content > *').forEach(function (el) {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });

    document.querySelectorAll('.model-panel__info').forEach(function (el) {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });

    window.addEventListener('scroll', function () {
      updateHeader(window.scrollY);
    }, { passive: true });

    updateHeader(window.scrollY);
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ---- Lenis — heavy cinematic scroll feel ---- */

  lenis = new Lenis({
    duration: 1.8,
    easing: function (t) {
      return Math.min(1, 1.001 - Math.pow(2, -10 * t));
    },
    smoothWheel: true,
    wheelMultiplier: 0.85,
    touchMultiplier: 1.4,
  });

  lenis.on('scroll', function (e) {
    updateHeader(e.scroll);
    ScrollTrigger.update();
  });

  gsap.ticker.add(function (time) {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  ScrollTrigger.scrollerProxy(document.documentElement, {
    scrollTop: function (value) {
      if (arguments.length) {
        lenis.scrollTo(value, { immediate: true });
      }
      return lenis.scroll;
    },
    getBoundingClientRect: function () {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
  });

  ScrollTrigger.defaults({ scroller: document.documentElement });

  /* ---- Hero pin + centered text reveal ---- */

  const heroSignature = document.querySelector('.hero__signature');
  const heroEyebrow = document.querySelector('.hero__eyebrow');
  const heroTitle = document.querySelector('.hero__title');
  const heroCta = document.querySelector('.hero__content .text-link');

  gsap.set([heroSignature, heroEyebrow, heroTitle, heroCta], { opacity: 0, y: 50 });

  const heroTl = gsap.timeline({
    scrollTrigger: {
      trigger: '.hero-pin',
      start: 'top top',
      end: '+=100%',
      pin: '.hero',
      scrub: 1.2,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  heroTl
    .to(heroSignature, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' })
    .to(heroEyebrow, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, '-=0.15')
    .to(heroTitle, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, '-=0.2')
    .to(heroCta, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, '-=0.25')
    .to('.hero__content--center', { y: -20, duration: 0.3, ease: 'power1.in' }, '+=0.15');

  /* ---- Video promo sections ---- */

  document.querySelectorAll('.video-promo').forEach(function (section) {
    const content = section.querySelector('.video-promo__content');
    if (!content) return;

    gsap.from(content.children, {
      opacity: 0,
      y: 60,
      stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 65%',
        end: 'top 25%',
        scrub: 1,
      },
    });
  });

  /* ---- Brand statement reveal ---- */

  gsap.from('.statement__inner > *', {
    opacity: 0,
    y: 80,
    stagger: 0.12,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.statement',
      start: 'top 70%',
      end: 'top 30%',
      scrub: 1,
    },
  });

  /* ---- Discover cards ---- */

  gsap.from('.discover-card', {
    opacity: 0,
    y: 50,
    stagger: 0.12,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.discover__grid',
      start: 'top 80%',
      end: 'top 45%',
      scrub: 1,
    },
  });

  /* ---- Horizontal models (vertical scroll drives horizontal) ---- */

  const modelPanels = gsap.utils.toArray('.model-panel');
  const modelsTrack = document.querySelector('.models-hscroll__track');

  if (modelPanels.length && modelsTrack) {
    const getScrollAmount = function () {
      return modelsTrack.scrollWidth - window.innerWidth;
    };

    gsap.set(modelPanels.slice(1).map(function (p) {
      return p.querySelector('.model-panel__info');
    }), { opacity: 0, y: 40 });

    const modelsTween = gsap.to(modelsTrack, {
      x: function () {
        return -getScrollAmount();
      },
      ease: 'none',
      scrollTrigger: {
        trigger: '.models-hscroll',
        pin: true,
        scrub: 1.2,
        end: function () {
          return '+=' + getScrollAmount();
        },
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onUpdate: function (self) {
          if (modelsProgress) {
            modelsProgress.style.width = (self.progress * 100) + '%';
          }
        },
      },
    });

    modelPanels.forEach(function (panel) {
      const info = panel.querySelector('.model-panel__info');
      if (!info) return;

      gsap.to(info, {
        opacity: 1,
        y: 0,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: panel,
          containerAnimation: modelsTween,
          start: 'left 75%',
          end: 'left 25%',
          scrub: 1,
        },
      });
    });
  }

  /* ---- Model reveal sections ---- */

  document.querySelectorAll('.model-reveal').forEach(function (section) {
    const media = section.querySelector('.model-reveal__media video, .model-reveal__media img');
    const content = section.querySelector('.model-reveal__content');

    if (media) {
      gsap.fromTo(media,
        { scale: 1.12 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );
    }

    if (content) {
      gsap.from(content.children, {
        opacity: 0,
        y: 50,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 60%',
          end: 'top 25%',
          scrub: 1,
        },
      });
    }
  });

  /* ---- Sur Mesure feature block ---- */

  const featureMedia = document.querySelector('.feature-block__media video, .feature-block__media img');
  const featureContent = document.querySelector('.feature-block__content');

  if (featureMedia) {
    gsap.fromTo(featureMedia,
      { scale: 1.1, x: -20 },
      {
        scale: 1,
        x: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '.feature-block',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      }
    );
  }

  if (featureContent) {
    gsap.from(featureContent.children, {
      opacity: 0,
      x: 40,
      stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.feature-block',
        start: 'top 65%',
        end: 'top 30%',
        scrub: 1,
      },
    });
  }

  /* ---- Heritage craftsmanship block ---- */

  const craftMedia = document.querySelector('.craft-block__media img');
  const craftContent = document.querySelector('.craft-block__content');

  if (craftMedia) {
    gsap.fromTo(craftMedia,
      { scale: 1.12 },
      {
        scale: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.craft-block',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      }
    );
  }

  if (craftContent) {
    gsap.from(craftContent.children, {
      opacity: 0,
      x: -40,
      stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.craft-block',
        start: 'top 65%',
        end: 'top 30%',
        scrub: 1,
      },
    });
  }

  /* ---- Store CTA ---- */

  gsap.from('.store__inner > *', {
    opacity: 0,
    y: 40,
    stagger: 0.1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.store',
      start: 'top 70%',
      end: 'top 35%',
      scrub: 1,
    },
  });

  /* ---- Refresh on resize / media load ---- */

  window.addEventListener('resize', function () {
    ScrollTrigger.refresh();
  });

  ScrollTrigger.addEventListener('refresh', function () {
    lenis.resize();
  });

  document.querySelectorAll('img, video').forEach(function (el) {
    if (el.tagName === 'IMG' && !el.complete) {
      el.addEventListener('load', function () {
        ScrollTrigger.refresh();
      });
    }
    if (el.tagName === 'VIDEO') {
      el.addEventListener('loadeddata', function () {
        ScrollTrigger.refresh();
      });
    }
  });

  ScrollTrigger.refresh();
  updateHeader(0);
})();
