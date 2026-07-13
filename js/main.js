/**
 * GROUP ONE SPORTS + ENTERTAINMENT
 * main.js — Core Initialization
 * Loading screen, Lenis, nav, theme, cookies, search, back-to-top
 */

'use strict';

/* ═══════════════════════════════
   LOADING SCREEN
═══════════════════════════════ */
const LoadingScreen = (() => {
  let screen;
  let bar;
  let progress = 0;
  let raf;

  function tick() {
    const increment = progress < 70
      ? Math.random() * 6 + 2
      : progress < 90
        ? Math.random() * 2 + 0.5
        : 0.3;
    progress = Math.min(progress + increment, 99);
    if (bar) bar.style.width = progress + '%';
    if (progress < 99) raf = requestAnimationFrame(tick);
  }

  function hide() {
    cancelAnimationFrame(raf);
    if (bar) bar.style.width = '100%';
    setTimeout(() => {
      screen.classList.add('hidden');
      document.body.classList.remove('is-loading');
      // Fire page animations after load
      document.dispatchEvent(new Event('siteReady'));
    }, 400);
  }

  function init() {
    screen = document.getElementById('loading-screen');
    bar    = document.querySelector('.loading-progress-bar');
    if (!screen) return;

    document.body.classList.add('is-loading');
    requestAnimationFrame(tick);
    // Hide after window load + small buffer for assets
    if (document.readyState === 'complete') {
      setTimeout(hide, 800);
    } else {
      window.addEventListener('load', () => setTimeout(hide, 800));
    }
    // Safety fallback
    setTimeout(hide, 4000);
  }

  return { init, hide };
})();

/* ═══════════════════════════════
   LENIS SMOOTH SCROLL
═══════════════════════════════ */
const SmoothScroll = (() => {
  let lenis;

  function init() {
    if (typeof Lenis === 'undefined') {
      // Fallback: standard smooth scroll anchors
      document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
          const target = document.querySelector(a.getAttribute('href'));
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });
      return;
    }

    lenis = new Lenis({
      duration: 1.4,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 0.8,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    // Integrate with GSAP ScrollTrigger if available
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(time => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
  }

  function scrollTo(target, options = {}) {
    if (lenis) lenis.scrollTo(target, { duration: 1.2, ...options });
    else if (target) {
      const el = typeof target === 'string' ? document.querySelector(target) : target;
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return { init, scrollTo };
})();

/* ═══════════════════════════════
   NAVIGATION
═══════════════════════════════ */
const Navigation = (() => {
  let navbar, hamburger, mobileMenu, mobileLinks;
  let isOpen = false;

  function onScroll() {
    if (!navbar) return;
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    // Back to top
    const btt = document.getElementById('back-to-top');
    if (btt) {
      btt.classList.toggle('visible', window.scrollY > 500);
    }
    // Scroll progress bar
    const prog = document.getElementById('scroll-progress');
    if (prog) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      prog.style.width = (window.scrollY / max * 100) + '%';
    }
  }

  function toggleMobile() {
    isOpen = !isOpen;
    hamburger?.classList.toggle('open', isOpen);
    mobileMenu?.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeMobile() {
    isOpen = false;
    hamburger?.classList.remove('open');
    mobileMenu?.classList.remove('open');
    document.body.style.overflow = '';
  }

  function setActiveLink() {
    const current = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link, .mobile-menu-link').forEach(link => {
      const href = link.getAttribute('href') || '';
      if (href === current || (href === 'index.html' && current === '')) {
        link.classList.add('active');
        link.style.color = 'var(--electric-blue)';
      }
    });
  }

  function init() {
    navbar     = document.getElementById('navbar');
    hamburger  = document.querySelector('.nav-hamburger');
    mobileMenu = document.querySelector('.mobile-menu');
    mobileLinks = document.querySelectorAll('.mobile-menu-link');

    window.addEventListener('scroll', onScroll, { passive: true });
    hamburger?.addEventListener('click', toggleMobile);
    mobileLinks.forEach(link => link.addEventListener('click', closeMobile));

    // Close mobile menu on outside click
    document.addEventListener('click', e => {
      if (isOpen && !navbar?.contains(e.target) && !mobileMenu?.contains(e.target)) {
        closeMobile();
      }
    });

    onScroll(); // Initial state
    setActiveLink();
  }

  return { init, closeMobile };
})();

/* ═══════════════════════════════
   THEME TOGGLE
═══════════════════════════════ */
const ThemeToggle = (() => {
  let btn;
  const STORAGE_KEY = 'g1-theme';
  let current;

  function apply(theme) {
    current = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
    if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  function init() {
    btn = document.querySelector('.nav-theme-btn');
    const saved = localStorage.getItem(STORAGE_KEY) || 'dark';
    apply(saved);
    btn?.addEventListener('click', () => {
      apply(current === 'dark' ? 'light' : 'dark');
    });
  }

  return { init };
})();

/* ═══════════════════════════════
   SEARCH OVERLAY
═══════════════════════════════ */
const Search = (() => {
  let overlay, openBtns, closeBtn, input;

  function open() {
    overlay?.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => input?.focus(), 300);
  }

  function close() {
    overlay?.classList.remove('open');
    document.body.style.overflow = '';
  }

  function init() {
    overlay  = document.getElementById('search-overlay');
    openBtns = document.querySelectorAll('.nav-search-btn, [data-search]');
    closeBtn = overlay?.querySelector('.search-close');
    input    = overlay?.querySelector('input');

    openBtns.forEach(btn => btn.addEventListener('click', open));
    closeBtn?.addEventListener('click', close);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && overlay?.classList.contains('open')) close();
    });
    overlay?.addEventListener('click', e => {
      if (e.target === overlay) close();
    });
  }

  return { init };
})();

/* ═══════════════════════════════
   BACK TO TOP
═══════════════════════════════ */
const BackToTop = (() => {
  let btn;

  function init() {
    btn = document.getElementById('back-to-top');
    btn?.addEventListener('click', () => {
      SmoothScroll.scrollTo(0);
    });
  }

  return { init };
})();

/* ═══════════════════════════════
   COOKIE BANNER
═══════════════════════════════ */
const CookieBanner = (() => {
  let banner, acceptBtn, denyBtn;
  const KEY = 'g1-cookies';

  function init() {
    banner  = document.getElementById('cookie-banner');
    acceptBtn = document.getElementById('cookie-accept');
    denyBtn   = document.getElementById('cookie-deny');
    
    if (!banner || localStorage.getItem(KEY)) return;
    setTimeout(() => banner.classList.add('visible'), 2500);
    acceptBtn?.addEventListener('click', () => {
      localStorage.setItem(KEY, 'accepted');
      banner.classList.remove('visible');
    });
    denyBtn?.addEventListener('click', () => {
      localStorage.setItem(KEY, 'denied');
      banner.classList.remove('visible');
    });
  }

  return { init };
})();

/* ═══════════════════════════════
   MOUSE FOLLOWER
═══════════════════════════════ */
const MouseFollower = (() => {
  let follower;
  let mouseX = 0, mouseY = 0;
  let curX = 0, curY = 0;

  function animate() {
    curX += (mouseX - curX) * 0.12;
    curY += (mouseY - curY) * 0.12;
    if (follower) follower.style.transform = `translate(${curX - 150}px, ${curY - 150}px)`;
    requestAnimationFrame(animate);
  }

  function init() {
    follower = document.getElementById('cursor-follower');
    if (!follower) return;

    // Only on desktop
    if (window.innerWidth < 1024) return;
    document.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });
    animate();
  }

  return { init };
})();

/* ═══════════════════════════════
   SCROLL REVEAL (Intersection Observer)
═══════════════════════════════ */
const ScrollReveal = (() => {
  function init() {
    const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    if (!targets.length) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

    targets.forEach(el => observer.observe(el));

    // Stagger children
    document.querySelectorAll('.stagger-children').forEach(wrap => {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('staggered');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      obs.observe(wrap);
    });
  }

  return { init };
})();

/* ═══════════════════════════════
   COUNTER ANIMATION
═══════════════════════════════ */
const CounterAnimation = (() => {
  function animateCounter(el) {
    const target   = parseFloat(el.dataset.target || el.textContent);
    const suffix   = el.dataset.suffix || '';
    const prefix   = el.dataset.prefix || '';
    const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
    const duration = 2000;
    const start    = performance.now();

    function update(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out expo
      const eased = 1 - Math.pow(2, -10 * progress);
      const value  = target * eased;
      el.textContent = prefix + value.toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  function init() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(el => observer.observe(el));
  }

  return { init };
})();

/* ═══════════════════════════════
   3D CARD TILT
═══════════════════════════════ */
const TiltEffect = (() => {
  function initCard(el) {
    const intensity = parseFloat(el.dataset.tilt || 8);

    el.addEventListener('mousemove', e => {
      const rect = el.getBoundingClientRect();
      const cx   = rect.left + rect.width / 2;
      const cy   = rect.top + rect.height / 2;
      const dx   = (e.clientX - cx) / (rect.width / 2);
      const dy   = (e.clientY - cy) / (rect.height / 2);
      el.style.transform = `perspective(800px) rotateY(${dx * intensity}deg) rotateX(${-dy * intensity}deg) scale(1.02)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) scale(1)';
    });
  }

  function init() {
    // Only on desktop for performance
    if (window.innerWidth < 1024) return;
    document.querySelectorAll('.tilt-card').forEach(initCard);
  }

  return { init };
})();

/* ═══════════════════════════════
   TICKER / MARQUEE
═══════════════════════════════ */
const Ticker = (() => {
  function init() {
    document.querySelectorAll('.ticker-track').forEach(track => {
      // Clone items for seamless loop
      const clone = track.cloneNode(true);
      track.parentElement.appendChild(clone);
    });
  }

  return { init };
})();

/* ═══════════════════════════════
   ACTIVE PAGE NAV
═══════════════════════════════ */
function setActiveNavLink() {
  const path = window.location.pathname;
  const page = path.substring(path.lastIndexOf('/') + 1) || 'index.html';

  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href !== '#' && page.includes(href.replace('.html', ''))) {
      link.style.color = 'var(--electric-blue)';
    }
  });
}

/* ═══════════════════════════════
   FOOTER NEWSLETTER
═══════════════════════════════ */
function initNewsletter() {
  document.querySelectorAll('.footer-newsletter').forEach(form => {
    const input  = form.querySelector('input');
    const button = form.querySelector('button');
    if (!button) return;

    button.addEventListener('click', e => {
      e.preventDefault();
      const email = input?.value.trim();
      if (!email || !email.includes('@')) {
        input?.classList.add('error');
        setTimeout(() => input?.classList.remove('error'), 1500);
        return;
      }
      button.textContent = 'Subscribed ✓';
      button.style.background = '#22c55e';
      input.value = '';
      setTimeout(() => {
        button.textContent = 'Subscribe';
        button.style.background = '';
      }, 3000);
    });
  });
}

/* ═══════════════════════════════
   SCROLL PROGRESS BAR
═══════════════════════════════ */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = ((window.scrollY / total) * 100) + '%';
  }, { passive: true });
}

/* ═══════════════════════════════
   PARALLAX (CSS only fallback)
═══════════════════════════════ */
function initParallax() {
  if (window.innerWidth < 768) return;
  const elements = document.querySelectorAll('[data-parallax]');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    elements.forEach(el => {
      const speed  = parseFloat(el.dataset.parallax || 0.3);
      const offset = scrollY * speed;
      el.style.transform = `translateY(${offset}px)`;
    });
  }, { passive: true });
}

/* ═══════════════════════════════
   VIDEO BACKGROUND
═══════════════════════════════ */
function initVideoBackground() {
  const video = document.querySelector('.hero-video-bg video');
  if (!video) return;

  video.addEventListener('loadeddata', () => {
    video.play().catch(() => {
      // Autoplay blocked — gradient fallback is already visible
    });
  });
}

/* ═══════════════════════════════
   MAIN INIT
═══════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  LoadingScreen.init();
  ThemeToggle.init();
  Navigation.init();
  Search.init();
  BackToTop.init();
  CookieBanner.init();
  MouseFollower.init();
  SmoothScroll.init();
  Ticker.init();
  ScrollReveal.init();
  CounterAnimation.init();
  TiltEffect.init();
  initNewsletter();
  initScrollProgress();
  initParallax();
  initVideoBackground();
  setActiveNavLink();
});
