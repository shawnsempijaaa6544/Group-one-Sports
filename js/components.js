/**
 * GROUP ONE SPORTS + ENTERTAINMENT
 * components.js — Shared HTML Components Injector
 */

'use strict';

const SITE_NAME = 'Group One Sports + Entertainment';

/* ── Navigation HTML ── */
const NAV_HTML = `
<div id="scroll-progress"></div>
<nav id="navbar">
  <div class="container nav-inner">
    <!-- Logo -->
    <a href="index.html" class="nav-logo">
      <img src="assets/images/main-logo.png" alt="Group One Sports and Entertainment Logo" style="height: 48px; width: auto; object-fit: contain; transform: scale(3); transform-origin: left center;">
    </a>

    <!-- Desktop Links -->
    <ul class="nav-links">
      <li class="nav-item">
        <a href="about.html" class="nav-link">About</a>
      </li>
      <li class="nav-item">
        <a href="ecosystem.html" class="nav-link has-dropdown">Our Ecosystem</a>
        <div class="mega-menu">
          <div class="mega-menu-inner">
            <div class="mega-menu-col">
              <h4>Talent</h4>
              <a href="talent.html">Athlete Management</a>
              <a href="talent.html#creators">Creator Management</a>
              <a href="talent.html#representation">Representation</a>
              <a href="talent.html#careers">Career Pathways</a>
            </div>
            <div class="mega-menu-col">
              <h4>Partnerships</h4>
              <a href="partnerships.html">Brand Strategy</a>
              <a href="partnerships.html#sponsorship">Sponsorship</a>
              <a href="partnerships.html#activation">Activation</a>
              <a href="partnerships.html#csr">CSR &amp; Impact</a>
            </div>
            <div class="mega-menu-col">
              <h4>Platforms</h4>
              <a href="platforms.html">Talent Database</a>
              <a href="platforms.html#marketplace">Marketplace</a>
              <a href="platforms.html#analytics">Analytics Suite</a>
              <a href="platforms.html#university">University</a>
            </div>
            <div class="mega-menu-col">
              <h4>Events</h4>
              <a href="events.html">Tournaments</a>
              <a href="events.html#productions">Productions</a>
              <a href="events.html#conferences">Conferences</a>
              <a href="events.html#activations">Brand Activations</a>
            </div>
          </div>
        </div>
      </li>
      <li class="nav-item"><a href="events.html" class="nav-link">Events</a></li>
      <li class="nav-item"><a href="case-studies.html" class="nav-link">Case Studies</a></li>
      <li class="nav-item"><a href="insights.html" class="nav-link">Insights</a></li>
      <li class="nav-item"><a href="leadership.html" class="nav-link">Leadership</a></li>
    </ul>

    <!-- Actions -->
    <div class="nav-actions">
      <button class="nav-search-btn" aria-label="Search" title="Search">
        <i class="fa-solid fa-magnifying-glass"></i>
      </button>
      <button class="nav-theme-btn" title="Toggle theme"><i class="fa-solid fa-moon"></i></button>
      <a href="contact.html" class="btn btn-primary btn-sm">Partner With Us</a>
    </div>

    <!-- Hamburger -->
    <button class="nav-hamburger" aria-label="Menu" id="nav-hamburger">
      <span></span><span></span><span></span>
    </button>
  </div>
</nav>

<!-- Mobile Menu -->
<div class="mobile-menu">
  <ul class="mobile-menu-links">
    <li><a href="index.html" class="mobile-menu-link">Home <span>→</span></a></li>
    <li><a href="about.html" class="mobile-menu-link">About <span>→</span></a></li>
    <li><a href="ecosystem.html" class="mobile-menu-link">Ecosystem <span>→</span></a></li>
    <li><a href="talent.html" class="mobile-menu-link">Talent <span>→</span></a></li>
    <li><a href="partnerships.html" class="mobile-menu-link">Partnerships <span>→</span></a></li>
    <li><a href="platforms.html" class="mobile-menu-link">Platforms <span>→</span></a></li>
    <li><a href="events.html" class="mobile-menu-link">Events <span>→</span></a></li>
    <li><a href="case-studies.html" class="mobile-menu-link">Case Studies <span>→</span></a></li>
    <li><a href="insights.html" class="mobile-menu-link">Insights <span>→</span></a></li>
    <li><a href="media.html" class="mobile-menu-link">Media <span>→</span></a></li>
    <li><a href="leadership.html" class="mobile-menu-link">Leadership <span>→</span></a></li>
    <li><a href="partners.html" class="mobile-menu-link">Partners <span>→</span></a></li>
    <li><a href="careers.html" class="mobile-menu-link">Careers <span>→</span></a></li>
    <li><a href="contact.html" class="mobile-menu-link">Contact <span>→</span></a></li>
  </ul>
  <div style="margin-top: auto; padding-top: 2rem; border-top: 1px solid var(--border-subtle);">
    <a href="contact.html" class="btn btn-primary btn-lg" style="width:100%; justify-content:center; margin-top:1rem;">Partner With Us</a>
  </div>
</div>
`;

/* ── Footer HTML ── */
const FOOTER_HTML = `
<footer id="footer">
  <div class="container">
    <div class="footer-top">
      <!-- Brand -->
      <div class="footer-brand">
        <a href="index.html" class="nav-logo" style="margin-bottom:1rem; display:inline-flex;">
          <img src="assets/images/main-logo.png" alt="Group One Sports and Entertainment Logo" style="height: 56px; width: auto; object-fit: contain; transform: scale(3); transform-origin: left center;">
        </a>
        <p>Building Africa's sports and entertainment ecosystems — connecting brands, talent, and audiences at scale.</p>
        <div class="footer-social">
          <a href="#" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
          <a href="#" aria-label="Twitter/X"><i class="fa-brands fa-x-twitter"></i></a>
          <a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
          <a href="#" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
          <a href="#" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
        </div>
        <div class="footer-newsletter" style="margin-top:1.5rem;">
          <input type="email" placeholder="Your email address" aria-label="Email for newsletter">
          <button type="button">Subscribe</button>
        </div>
      </div>

      <!-- Company -->
      <div class="footer-col">
        <h5>Company</h5>
        <ul>
          <li><a href="about.html">About Us</a></li>
          <li><a href="leadership.html">Leadership</a></li>
          <li><a href="partners.html">Partners</a></li>
          <li><a href="careers.html">Careers</a></li>
          <li><a href="insights.html">Insights</a></li>
          <li><a href="media.html">Media Room</a></li>
        </ul>
      </div>

      <!-- Ecosystem -->
      <div class="footer-col">
        <h5>Ecosystem</h5>
        <ul>
          <li><a href="talent.html">Talent</a></li>
          <li><a href="partnerships.html">Brand Partnerships</a></li>
          <li><a href="platforms.html">Platforms</a></li>
          <li><a href="events.html">Events</a></li>
          <li><a href="case-studies.html">Case Studies</a></li>
          <li><a href="ecosystem.html">Overview</a></li>
        </ul>
      </div>

      <!-- Services -->
      <div class="footer-col">
        <h5>Services</h5>
        <ul>
          <li><a href="partnerships.html#sponsorship">Sponsorship Strategy</a></li>
          <li><a href="partnerships.html#activation">Campaign Activation</a></li>
          <li><a href="talent.html#representation">Representation</a></li>
          <li><a href="platforms.html#analytics">Analytics</a></li>
          <li><a href="talent.html#careers">Career Pathways</a></li>
          <li><a href="platforms.html#university">University</a></li>
        </ul>
      </div>

      <!-- Contact -->
      <div class="footer-col">
        <h5>Connect</h5>
        <ul>
          <li><a href="contact.html">Contact Us</a></li>
          <li><a href="contact.html#book">Book a Meeting</a></li>
          <li><a href="contact.html#whatsapp">WhatsApp</a></li>
        </ul>
        <div style="margin-top:1.5rem;">
          <p class="body-sm" style="color:var(--white-muted); margin-bottom:0.5rem;">Africa's Sports Ecosystem</p>
          <p class="body-sm" style="color:var(--white-muted);">info@grouponesports.com</p>
        </div>
      </div>
    </div>

    <!-- Bottom -->
    <div class="footer-bottom">
      <p>© 2025 Group One Sports + Entertainment. All rights reserved.</p>
      <div class="footer-bottom-links">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
        <a href="#">Cookie Policy</a>
      </div>
    </div>
  </div>
</footer>

<!-- Back to Top -->
<button id="back-to-top" aria-label="Back to top">
  <i class="fa-solid fa-arrow-up"></i>
</button>

<!-- Cookie Banner -->
<div id="cookie-banner">
  <p>We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies. <a href="#">Learn more</a></p>
  <div class="cookie-actions">
    <button id="cookie-accept" class="btn btn-primary btn-sm">Accept All</button>
    <button id="cookie-deny" class="btn btn-ghost btn-sm">Decline</button>
  </div>
</div>

<!-- Search Overlay -->
<div id="search-overlay">
  <button class="search-close" aria-label="Close search">✕</button>
  <div class="search-inner">
    <p class="label-blue" style="margin-bottom:1rem;">Search</p>
    <input type="text" placeholder="Search Group One Sports…" aria-label="Search">
    <p class="body-sm" style="margin-top:1rem;">Try: Talent, Events, Partnerships, Africa</p>
  </div>
</div>
`;

/* ── Loading Screen HTML ── */
const LOADING_HTML = `
<div id="loading-screen">
  <div class="loading-logo">
    <img src="assets/images/main-logo.png" alt="Group One Sports Logo" style="height: 48px; width: auto; object-fit: contain; transform: scale(3); transform-origin: center center;">
  </div>
  <div class="loading-progress-wrap">
    <div class="loading-progress-bar"></div>
  </div>
  <div class="loading-tagline">Building Africa's Ecosystems</div>
</div>
`;

/* ── Mouse Follower HTML ── */
const CURSOR_HTML = `<div id="cursor-follower"></div>`;

/* ── Inject Components ── */
function injectComponents() {
  // Loading screen
  const loadingWrap = document.createElement('div');
  loadingWrap.innerHTML = LOADING_HTML;
  document.body.prepend(loadingWrap.firstElementChild);

  // Cursor
  const cursorWrap = document.createElement('div');
  cursorWrap.innerHTML = CURSOR_HTML;
  document.body.prepend(cursorWrap.firstElementChild);

  // Navbar + Mobile Menu
  const navWrap = document.createElement('div');
  navWrap.innerHTML = NAV_HTML;
  while (navWrap.firstChild) {
    document.body.insertBefore(navWrap.firstChild, document.body.children[2] || null);
  }

  // Footer
  const footerTarget = document.querySelector('main') || document.body;
  const footerWrap = document.createElement('div');
  footerWrap.innerHTML = FOOTER_HTML;
  while (footerWrap.firstChild) {
    document.body.appendChild(footerWrap.firstChild);
  }
}

// Run before DOM ready for fastest inject
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', injectComponents);
} else {
  injectComponents();
}
