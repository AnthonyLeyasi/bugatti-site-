/**
 * AURION — Bugatti-inspired immersive homepage
 * Lenis smooth scroll · GSAP ScrollTrigger · horizontal models · multi-slide hero
 */

(function () {
  'use strict';

  const header = document.getElementById('header');
  const navMenu = document.getElementById('navMenu');
  const navClose = document.getElementById('navClose');
  const navDrawer = document.getElementById('navDrawer');
  const modelsProgress = document.getElementById('modelsProgress');
  const heroProgress = document.getElementById('heroProgress');
  const announcement = document.getElementById('announcement');
  const announceClose = document.getElementById('announceClose');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let lenis = null;

  /* ---- Announcement banner ---- */

  function initAnnouncement() {
    const dismissed = sessionStorage.getItem('aurion-announce-dismissed');

    if (dismissed === 'true') {
      document.body.classList.remove('announcement-visible');
      if (announcement) announcement.classList.add('hidden');
      return;
    }

    document.body.classList.add('announcement-visible');

    if (announceClose && announcement) {
      announceClose.addEventListener('click', function () {
        announcement.classList.add('hidden');
        document.body.classList.remove('announcement-visible');
        sessionStorage.setItem('aurion-announce-dismissed', 'true');
        ScrollTrigger.refresh();
      });
    }
  }

  initAnnouncement();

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

  /* ---- Video autoplay ---- */

  function playVideos() {
    document.querySelectorAll('video').forEach(function (video) {
      video.play().catch(function () {
        /* Autoplay blocked — poster remains visible */
      });
    });
  }

  playVideos();

  /* ---- Smooth anchor navigation ---- */

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      if (lenis) {
        lenis.scrollTo(target, { offset: -(header.offsetHeight + getAnnouncementHeight()) });
      } else {
        const top = target.getBoundingClientRect().top + window.scrollY - header.offsetHeight - getAnnouncementHeight();
        window.scrollTo({ top: top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    });
  });

  function getAnnouncementHeight() {
    if (!document.body.classList.contains('announcement-visible')) return 0;
    return announcement ? announcement.offsetHeight : 0;
  }

  /* ---- Hero slide video management ---- */

  function setActiveHeroSlide(index) {
    const slides = document.querySelectorAll('.hero-slide');
    slides.forEach(function (slide, i) {
      const video = slide.querySelector('.hero-slide__video');
      if (i === index) {
        slide.classList.add('hero-slide--active');
        if (video) video.play().catch(function () {});
      } else {
        slide.classList.remove('hero-slide--active');
        if (video) video.pause();
      }
    });
  }

  /* ---- Reduced motion fallback ---- */

  if (prefersReducedMotion || typeof gsap === 'undefined' || typeof Lenis === 'undefined') {
    document.querySelectorAll('.hero-slide__content > *').forEach(function (el) {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });

    document.querySelectorAll('.model-panel__info').forEach(function (el) {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });

    document.querySelectorAll('.hero-slide').forEach(function (slide, i) {
      slide.style.opacity = i === 0 ? '1' : '0';
      slide.style.visibility = i === 0 ? 'visible' : 'hidden';
    });

    window.addEventListener('scroll', function () {
      updateHeader(window.scrollY);
    }, { passive: true });

    updateHeader(window.scrollY);
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ---- Lenis smooth scroll ---- */

  lenis = new Lenis({
    duration: 1.4,
    easing: function (t) {
      return Math.min(1, 1.001 - Math.pow(2, -10 * t));
    },
    smoothWheel: true,
    touchMultiplier: 1.5,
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

  /* ---- Multi-slide pinned hero ---- */

  const heroSlides = gsap.utils.toArray('.hero-slide');
  const slideCount = heroSlides.length;

  if (slideCount) {
    heroSlides.forEach(function (slide, i) {
      const content = slide.querySelector('.hero-slide__content');
      const children = content ? content.children : [];

      if (i === 0) {
        gsap.set(children, { opacity: 0, y: 50 });
      } else {
        gsap.set(slide, { opacity: 0 });
        gsap.set(children, { opacity: 0, y: 40 });
      }
    });

    const heroTl = gsap.timeline({
      scrollTrigger: {
        trigger: '.hero-pin',
        start: 'top top',
        end: function () {
          return '+=' + (window.innerHeight * slideCount * 0.85);
        },
        pin: '.hero-stories',
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: function (self) {
          if (heroProgress) {
            heroProgress.style.width = (self.progress * 100) + '%';
          }

          const slideProgress = self.progress * slideCount;
          const activeIndex = Math.min(slideCount - 1, Math.floor(slideProgress));
          setActiveHeroSlide(activeIndex);
        },
      },
    });

    heroSlides.forEach(function (slide, i) {
      const content = slide.querySelector('.hero-slide__content');
      const children = content ? gsap.utils.toArray(content.children) : [];
      const segmentStart = i / slideCount;
      const segmentEnd = (i + 1) / slideCount;
      const segmentDuration = 1 / slideCount;

      if (i > 0) {
        heroTl.to(slide, {
          opacity: 1,
          duration: segmentDuration * 0.25,
          ease: 'power1.inOut',
        }, segmentStart);
      }

      heroTl.to(children, {
        opacity: 1,
        y: 0,
        stagger: 0.04,
        duration: segmentDuration * 0.35,
        ease: 'power2.out',
      }, segmentStart + segmentDuration * 0.1);

      if (i < slideCount - 1) {
        heroTl.to(children, {
          opacity: 0,
          y: -30,
          stagger: 0.03,
          duration: segmentDuration * 0.2,
          ease: 'power1.in',
        }, segmentEnd - segmentDuration * 0.25);

        heroTl.to(slide, {
          opacity: 0,
          duration: segmentDuration * 0.2,
          ease: 'power1.inOut',
        }, segmentEnd - segmentDuration * 0.15);
      }
    });

    setActiveHeroSlide(0);
  }

  /* ---- Brand statement reveal ---- */

  gsap.from('.statement__text', {
    opacity: 0,
    y: 80,
    duration: 1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.statement',
      start: 'top 70%',
      end: 'top 30%',
      scrub: 1,
    },
  });

  /* ---- Discovery grid ---- */

  gsap.from('.discovery-card', {
    opacity: 0,
    y: 60,
    stagger: 0.1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.discovery__grid',
      start: 'top 80%',
      end: 'top 40%',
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
        scrub: 1,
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

  /* ---- Bespoke feature block ---- */

  const featureMedia = document.querySelector('.feature-block__video') || document.querySelector('.feature-block__media img');
  const featureContent = document.querySelector('.feature-block__content');

  if (featureMedia) {
    gsap.fromTo(featureMedia,
      { scale: 1.1, x: -30 },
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

  /* ---- Craftsmanship split block ---- */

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

  /* ---- Careers ---- */

  gsap.from('.careers__inner > *', {
    opacity: 0,
    y: 40,
    stagger: 0.1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.careers',
      start: 'top 70%',
      end: 'top 35%',
      scrub: 1,
    },
  });

  /* ---- AURION Live ---- */

  const liveVideo = document.querySelector('.live__video');
  const liveContent = document.querySelector('.live__content');

  if (liveVideo) {
    gsap.fromTo(liveVideo,
      { scale: 1.15 },
      {
        scale: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.live',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      }
    );
  }

  if (liveContent) {
    gsap.from(liveContent.children, {
      opacity: 0,
      y: 50,
      stagger: 0.08,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.live',
        start: 'top 60%',
        end: 'top 25%',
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

  /* ---- Refresh on resize / image load ---- */

  window.addEventListener('resize', function () {
    ScrollTrigger.refresh();
  });

  ScrollTrigger.addEventListener('refresh', function () {
    lenis.resize();
  });

  document.querySelectorAll('img').forEach(function (img) {
    if (!img.complete) {
      img.addEventListener('load', function () {
        ScrollTrigger.refresh();
      });
    }
  });

  ScrollTrigger.refresh();
  updateHeader(0);
})();
