/**
 * GROUP ONE SPORTS + ENTERTAINMENT
 * animations.js — GSAP ScrollTrigger Animations
 */

'use strict';

/* Wait for GSAP to be available */
function initGSAP() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ── Hero Entrance ── */
  function animateHero() {
    const tl = gsap.timeline({ delay: 1.2 });

    // Eyebrow
    tl.to('.hero-eyebrow', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    });

    // Headline lines
    tl.fromTo('.hero-headline-line', {
      yPercent: 100,
      opacity: 0,
    }, {
      yPercent: 0,
      opacity: 1,
      duration: 1.1,
      ease: 'power4.out',
      stagger: 0.12,
    }, '-=0.4');

    // Sub
    tl.to('.hero-sub', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.4');

    // CTAs
    tl.to('.hero-ctas', {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: 'power3.out',
    }, '-=0.3');

    // Scroll indicator
    tl.fromTo('.scroll-indicator', {
      opacity: 0,
      y: 20,
    }, {
      opacity: 1,
      y: 0,
      duration: 0.6,
    }, '-=0.1');
  }

  /* ── Section Titles ── */
  function animateSectionTitles() {
    gsap.utils.toArray('.display-xl, .display-lg, .display-md, .heading-xl, .heading-lg').forEach(el => {
      gsap.fromTo(el, {
        opacity: 0,
        y: 60,
        skewY: 3,
      }, {
        opacity: 1,
        y: 0,
        skewY: 0,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      });
    });
  }

  /* ── Stat Counters (GSAP version) ── */
  function animateStats() {
    document.querySelectorAll('[data-counter]').forEach(el => {
      const target   = parseFloat(el.dataset.target || '0');
      const suffix   = el.dataset.suffix || '';
      const prefix   = el.dataset.prefix || '';
      const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;

      gsap.fromTo({ val: 0 },
        { val: 0 },
        {
          val: target,
          duration: 2.2,
          ease: 'power2.out',
          onUpdate: function () {
            el.textContent = prefix + this.targets()[0].val.toFixed(decimals) + suffix;
          },
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        }
      );
    });
  }

  /* ── Stagger Card Grids ── */
  function animateCardGrids() {
    gsap.utils.toArray('.ecosystem-card, .talent-card, .service-card, .platform-card, .event-card, .case-card, .leader-card, .insight-card, .philosophy-card').forEach((card, i) => {
      gsap.fromTo(card, {
        opacity: 0,
        y: 50,
        scale: 0.96,
      }, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 88%',
          once: true,
        },
        delay: (i % 4) * 0.1,
      });
    });
  }

  /* ── Parallax Sections ── */
  function animateParallax() {
    gsap.utils.toArray('[data-gsap-parallax]').forEach(el => {
      const speed = parseFloat(el.dataset.gsapParallax || 0.3);
      gsap.to(el, {
        yPercent: speed * 100,
        ease: 'none',
        scrollTrigger: {
          trigger: el.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    });
  }

  /* ── Horizontal Timeline Scroll ── */
  function animateTimeline() {
    const timelineWrap = document.querySelector('.timeline-h-scroll');
    if (!timelineWrap) return;

    const items = timelineWrap.querySelectorAll('.timeline-h-item');
    gsap.from(items, {
      opacity: 0,
      x: 60,
      stagger: 0.15,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: timelineWrap,
        start: 'top 80%',
        once: true,
      },
    });
  }

  /* ── Logo Wall Animation ── */
  function animateLogoWall() {
    const logos = document.querySelectorAll('.partner-logo-item');
    if (!logos.length) return;

    gsap.from(logos, {
      opacity: 0,
      y: 20,
      stagger: {
        each: 0.04,
        from: 'random',
      },
      duration: 0.6,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.partner-logo-grid',
        start: 'top 80%',
        once: true,
      },
    });
  }

  /* ── Line Reveals ── */
  function animateLineReveals() {
    gsap.utils.toArray('.line-reveal').forEach(el => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        once: true,
        onEnter: () => el.classList.add('revealed'),
      });
    });
  }

  /* ── Image Zoom on Scroll ── */
  function animateHeroImage() {
    const heroImg = document.querySelector('.hero-gradient-bg');
    if (!heroImg) return;

    gsap.to(heroImg, {
      scale: 1.1,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      },
    });
  }

  /* ── Map Dots ── */
  function animateMapDots() {
    const dots = document.querySelectorAll('.map-dot');
    dots.forEach((dot, i) => {
      gsap.from(dot, {
        scale: 0,
        opacity: 0,
        duration: 0.5,
        ease: 'back.out(2)',
        delay: i * 0.15,
        scrollTrigger: {
          trigger: '.map-section',
          start: 'top 70%',
          once: true,
        },
      });
    });
  }

  /* ── Divider Draw ── */
  function animateDividers() {
    gsap.utils.toArray('.divider-blue, .divider-gold').forEach(el => {
      gsap.fromTo(el, { scaleX: 0, transformOrigin: 'left' },
        {
          scaleX: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        }
      );
    });
  }

  /* ── Floating Orbs Scroll ── */
  function animateOrbs() {
    const orb1 = document.querySelector('.hero-orb-1');
    const orb2 = document.querySelector('.hero-orb-2');

    if (orb1) {
      gsap.to(orb1, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 2,
        },
      });
    }

    if (orb2) {
      gsap.to(orb2, {
        yPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 3,
        },
      });
    }
  }

  /* ── Mini Chart Bars ── */
  function animateMiniBars() {
    const bars = document.querySelectorAll('.mini-bar');
    if (!bars.length) return;

    bars.forEach(bar => {
      const height = Math.floor(Math.random() * 70 + 20);
      bar.style.height = height + '%';
    });

    gsap.from(bars, {
      scaleY: 0,
      transformOrigin: 'bottom',
      duration: 0.8,
      ease: 'power2.out',
      stagger: 0.05,
      scrollTrigger: {
        trigger: '.mini-chart',
        start: 'top 80%',
        once: true,
      },
    });
  }

  /* ── CTA Section Reveal ── */
  function animateCTA() {
    gsap.utils.toArray('.cta-section').forEach(section => {
      gsap.from(section.querySelectorAll('h2, p, .btn'), {
        opacity: 0,
        y: 40,
        stagger: 0.15,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          once: true,
        },
      });
    });
  }

  /* ── Filter Tabs ── */
  function initFilterTabs() {
    document.querySelectorAll('.filter-bar').forEach(bar => {
      const btns  = bar.querySelectorAll('.filter-btn');
      const cards = bar.closest('section')?.querySelectorAll('[data-category]');

      btns.forEach(btn => {
        btn.addEventListener('click', () => {
          btns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const cat = btn.dataset.filter;

          cards?.forEach(card => {
            const match = cat === 'all' || card.dataset.category === cat;
            gsap.to(card, {
              opacity: match ? 1 : 0.2,
              scale: match ? 1 : 0.95,
              duration: 0.3,
              ease: 'power2.out',
            });
            card.style.pointerEvents = match ? 'auto' : 'none';
          });
        });
      });
    });
  }

  /* ═══════════════════════════════
     FIRE ALL
  ═══════════════════════════════ */
  document.addEventListener('siteReady', () => {
    animateHero();
  });

  // Always run these (scroll-based)
  animateSectionTitles();
  animateStats();
  animateCardGrids();
  animateParallax();
  animateTimeline();
  animateLogoWall();
  animateLineReveals();
  animateHeroImage();
  animateMapDots();
  animateDividers();
  animateOrbs();
  animateMiniBars();
  animateCTA();
  initFilterTabs();

  // Refresh ScrollTrigger after fonts load
  document.fonts.ready.then(() => ScrollTrigger.refresh());
}

// Initialize when DOM ready
document.addEventListener('DOMContentLoaded', () => {
  // Small delay to let GSAP CDN load
  setTimeout(initGSAP, 100);
});
