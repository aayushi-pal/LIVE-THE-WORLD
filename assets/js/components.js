/**
 * LIVES THE WORLD - Common Reusable Header & Footer Components
 * Single source of truth for navigation, footer, and floating action buttons across all pages.
 */

(function () {
  'use strict';

  // Helper to determine the relative base path based on location or attribute
  function getBasePath(element) {
    if (element && element.hasAttribute('base-path')) {
      return element.getAttribute('base-path');
    }
    const htmlBase = document.documentElement.getAttribute('data-base-path');
    if (htmlBase) return htmlBase;

    // Auto-detect based on pathname depth
    const path = window.location.pathname.replace(/\\/g, '/');
    if (path.includes('/tour-package/')) {
      return '../../';
    }
    return '';
  }

  // Helper to determine current active page
  function getActivePage(element) {
    if (element && element.hasAttribute('active')) {
      return element.getAttribute('active').toLowerCase();
    }
    const bodyPage = document.body ? document.body.getAttribute('data-page') : null;
    if (bodyPage) return bodyPage.toLowerCase();

    const path = window.location.pathname.replace(/\\/g, '/');
    const filename = path.split('/').pop() || 'index.html';

    if (filename === '' || filename === 'index.html') return 'home';
    if (filename.includes('about')) return 'about';
    if (filename.includes('destinations')) return 'destinations';
    if (filename.includes('explore-himachal')) return 'explore-himachal';
    if (filename.includes('stays')) return 'stays';
    if (filename.includes('fleet')) return 'fleet';
    if (
      filename.includes('tours') ||
      path.includes('/tour-package/') ||
      filename.includes('manali-mountain-adventure') ||
      filename.includes('parvati-valley-escape') ||
      filename.includes('shimla-hill-retreat')
    ) return 'tours';
    if (filename.includes('gallery')) return 'gallery';
    if (filename.includes('contact')) return 'contact';
    return '';
  }

  // --- 1. HEADER COMPONENT ---
  function createHeaderHTML(basePath, activePage) {
    const isHome = activePage === 'home';
    const isAbout = activePage === 'about';
    const isDest = activePage === 'destinations';
    const isExplore = activePage === 'explore-himachal';
    const isStays = activePage === 'stays';
    const isFleet = activePage === 'fleet';
    const isTours = activePage === 'tours';
    const isGallery = activePage === 'gallery';
    const isContact = activePage === 'contact';

    return `
    <header class="ltw-navbar" id="siteHeader">
      <div class="navbar-wrapper">
        <div class="navbar-container">

          <!-- Logo Left Side -->
          <a href="${basePath}index.html" class="brand-logo-link" title="Live The World">
            <img src="${basePath}assets/images/Live the World Globe Logo 1 (1).svg" alt="Live The World Logo" class="brand-logo-img">
          </a>

          <!-- Menu in the Centre -->
          <nav class="main-nav" id="mainNav" aria-label="Main Navigation">
            <div class="mobile-nav-header">
              <img src="${basePath}assets/images/Live the World Globe Logo 1 (1).svg" alt="Live The World Logo" class="brand-logo-img" style="height: 36px; width: auto; max-width: 220px;">
              <button class="mobile-nav-close" id="mobileNavClose" aria-label="Close Navigation Menu">&times;</button>
            </div>
            <div class="mobile-nav-links">
              <a href="${basePath}index.html" class="nav-link ${isHome ? 'active' : ''}"><i class="fa-solid fa-house"></i> Home</a>
              <a href="${basePath}about.html" class="nav-link ${isAbout ? 'active' : ''}"><i class="fa-solid fa-compass"></i> About Us</a>
              <a href="${basePath}destinations.html" class="nav-link ${isDest ? 'active' : ''}"><i class="fa-solid fa-mountain-sun"></i> Destination</a>
              <a href="${basePath}explore-himachal.html" class="nav-link ${isExplore ? 'active' : ''}"><i class="fa-solid fa-map"></i> Explore Himachal</a>
              <a href="${basePath}stays.html" class="nav-link ${isStays ? 'active' : ''}"><i class="fa-solid fa-hotel"></i> Stay</a>
              <a href="${basePath}fleet.html" class="nav-link ${isFleet ? 'active' : ''}"><i class="fa-solid fa-car-side"></i> 4x4 Experiences</a>
              <a href="${basePath}tours.html" class="nav-link ${isTours ? 'active' : ''}"><i class="fa-solid fa-map-location-dot"></i> Tour Packages</a>
              <a href="${basePath}gallery.html" class="nav-link ${isGallery ? 'active' : ''}"><i class="fa-solid fa-images"></i> Gallery</a>
            </div>
            <div class="mobile-nav-footer">
              <a href="${basePath}contact.html" class="mobile-cta-btn ${isContact ? 'active' : ''}"><i class="fa-solid fa-arrow-right"></i> Contact Us</a>
            </div>
          </nav>

          <!-- Right Side: Contact Us Button & Mobile Hamburger Toggle Button -->
          <div class="navbar-right-box">
            <a href="${basePath}contact.html" class="navbar-contact-btn ${isContact ? 'active' : ''}">
              <span>Contact Us</span>
              <i class="fa-solid fa-arrow-right"></i>
            </a>
            <button class="mobile-nav-toggle" id="mobileNavToggle" aria-label="Toggle navigation menu" aria-expanded="false">
              <span class="hamburger-bar"></span>
              <span class="hamburger-bar"></span>
              <span class="hamburger-bar"></span>
            </button>
          </div>

        </div>
      </div>
    </header>
    <div class="mobile-nav-backdrop" id="mobileNavBackdrop"></div>
    `;
  }

  // --- 2. FOOTER COMPONENT ---
  function createFooterHTML(basePath, isStaysPage) {
    const specialOfferHref = isStaysPage ? '#special-offers' : `${basePath}stays.html#special-offers`;

    return `
    <footer class="site-footer" id="contact">
      <div class="site-container">

        <!-- 4 Columns Grid -->
        <div class="dz-footer-main-grid">

          <!-- Col 1: Brand Logo & Description -->
          <div class="dz-footer-brand-col">
            <a href="${basePath}index.html" class="dz-brand-logo-link" title="Live The World">
              <img src="${basePath}assets/images/Live the World Globe Logo 1 (1).svg" alt="Live The World Logo" class="dz-footer-logo-img">
            </a>
            <p class="dz-brand-slogan-desc">Live The World brings you unforgettable Himalayan journeys, authentic mountain experiences, verified stays, and thrilling paragliding adventures.</p>
            <div class="dz-social-icons-row">
              <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" class="dz-social-icon" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" class="dz-social-icon" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" class="dz-social-icon" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
            </div>
          </div>

          <!-- Col 2: DESTINATIONS -->
          <div class="dz-footer-menu-col">
            <h4 class="dz-col-heading">DESTINATIONS</h4>
            <ul class="dz-footer-nav-list">
              <li><a href="${basePath}shimla-hill-retreat.html"><i class="fa-solid fa-chevron-right"></i> Shimla</a></li>
              <li><a href="${basePath}manali-mountain-adventure.html"><i class="fa-solid fa-chevron-right"></i> Manali</a></li>
              <li><a href="${basePath}parvati-valley-escape.html"><i class="fa-solid fa-chevron-right"></i> Parvati Valley</a></li>
            </ul>
          </div>

          <!-- Col 3: EXPLORE -->
          <div class="dz-footer-menu-col">
            <h4 class="dz-col-heading">EXPLORE</h4>
            <ul class="dz-footer-nav-list">
              <li><a href="${basePath}about.html"><i class="fa-solid fa-chevron-right"></i> About Us</a></li>
              <li><a href="${basePath}destinations.html"><i class="fa-solid fa-chevron-right"></i> Destinations</a></li>
              <li><a href="${basePath}explore-himachal.html"><i class="fa-solid fa-chevron-right"></i> Explore Himachal</a></li>
              <li><a href="${basePath}stays.html"><i class="fa-solid fa-chevron-right"></i> Stays &amp; Resorts</a></li>
              <li><a href="${basePath}fleet.html"><i class="fa-solid fa-chevron-right"></i> 4x4 Experiences</a></li>
              <li><a href="${basePath}tours.html"><i class="fa-solid fa-chevron-right"></i> Tour Packages</a></li>
              <li><a href="${basePath}gallery.html"><i class="fa-solid fa-chevron-right"></i> Gallery</a></li>
              <li><a href="${basePath}contact.html"><i class="fa-solid fa-chevron-right"></i> Contact Us</a></li>
            </ul>
          </div>

          <!-- Col 4: CONTACT US -->
          <div class="dz-footer-contact-col">
            <h4 class="dz-col-heading">CONTACT US</h4>
            <div class="dz-contact-items-stack">
              <!-- Mobile -->
              <div class="dz-contact-badge-item">
                <div class="dz-badge-circle">
                  <i class="fa-solid fa-phone"></i>
                </div>
                <div class="dz-badge-content">
                  <span class="dz-contact-label">Mobile</span>
                  <a href="tel:+918764044003" class="dz-phone-script">+91 87640 44003</a>
                </div>
              </div>

              <!-- Email -->
              <div class="dz-contact-badge-item">
                <div class="dz-badge-circle">
                  <i class="fa-solid fa-envelope"></i>
                </div>
                <div class="dz-badge-content">
                  <span class="dz-contact-label">Email</span>
                  <a href="mailto:livetheworld099@gmail.com" class="dz-email-text">livetheworld099@gmail.com</a>
                </div>
              </div>

              <!-- Address -->
              <div class="dz-contact-badge-item">
                <div class="dz-badge-circle">
                  <i class="fa-solid fa-location-dot"></i>
                </div>
                <div class="dz-badge-content">
                  <span class="dz-contact-label">Address</span>
                  <span class="dz-address-text">The Mall Road, Near Ridge, Shimla, Himachal Pradesh 171001</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        <!-- Follow Instagram Strip -->
        <div class="dz-instagram-row">
          <h3 class="dz-instagram-title">Follow Instagram</h3>
          <div class="dz-instagram-grid">
            <div class="dz-insta-thumb"><img src="${basePath}assets/images/rafting.png" alt="White Water River Rafting Rapids" loading="lazy"></div>
            <div class="dz-insta-thumb"><img src="${basePath}assets/images/paragliding.jpg" alt="Paragliding in Solang Valley" loading="lazy"></div>
            <div class="dz-insta-thumb"><img src="${basePath}assets/images/bolero.jpg" alt="4x4 Mountain Expedition Bolero" loading="lazy"></div>
            <div class="dz-insta-thumb"><img src="${basePath}assets/images/lahaul-spiti.jpeg" alt="Spiti Valley Snow Passes &amp; Monasteries" loading="lazy"></div>
            <div class="dz-insta-thumb"><img src="${basePath}assets/images/bg-parvati.jpg" alt="Parvati Valley Riverside Forest" loading="lazy"></div>
            <div class="dz-insta-thumb"><img src="${basePath}assets/images/Manali.jpg" alt="Old Manali Pine Chalets" loading="lazy"></div>
            <div class="dz-insta-thumb"><img src="${basePath}assets/images/bg-shimla.jpg" alt="Shimla Heritage Pine Ridge" loading="lazy"></div>
            <div class="dz-insta-thumb"><img src="${basePath}assets/images/rafting-adventure.png" alt="Himalayan River Rafting Expedition" loading="lazy"></div>
          </div>
        </div>

      </div>

      <!-- Bottom Bar: Copyright -->
      <div class="dz-footer-bottom">
        <p class="dz-copyright-text">Copyright &copy; 2026 <span class="dz-highlight-gold">Lives The World</span>. All rights reserved.</p>
      </div>
    </footer>

    <!-- Floating "Special Offer" Side Tab Button -->
    <a href="${specialOfferHref}" class="floating-book-now-btn" title="Special Offer" aria-label="Special Offer">
      <span class="book-now-text">Special Offer</span>
      <span class="book-now-arrow">↗</span>
    </a>

    <!-- Floating WhatsApp Action Button -->
    <a href="https://wa.me/918764044003?text=Hello%20Lives%20The%20World!%20I%20would%20like%20to%20inquire%20about%20a%20tour%20package." class="floating-whatsapp-btn" target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" title="Chat on WhatsApp">
      <i class="fa-brands fa-whatsapp"></i>
      <span class="whatsapp-tooltip">Chat with us</span>
    </a>
    `;
  }

  // Bind interactive handlers (scroll shadow, mobile navigation drawer)
  function initHeaderBehaviors() {
    const siteHeader = document.getElementById('siteHeader');
    if (!siteHeader) return;

    function handleScroll() {
      if (window.scrollY > 50) {
        siteHeader.classList.add('scrolled');
      } else {
        siteHeader.classList.remove('scrolled');
      }
    }
    window.removeEventListener('scroll', handleScroll);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // Mobile nav drawer controller (Single robust controller)
    function openMobileNav() {
      const nav = document.getElementById('mainNav');
      const toggle = document.getElementById('mobileNavToggle');
      const backdrop = document.getElementById('mobileNavBackdrop');
      nav?.classList.add('mobile-open');
      toggle?.classList.add('is-active');
      toggle?.setAttribute('aria-expanded', 'true');
      backdrop?.classList.add('show');
      document.body.classList.add('nav-drawer-open');
      document.body.style.overflow = 'hidden';
    }

    function closeMobileNav() {
      const nav = document.getElementById('mainNav');
      const toggle = document.getElementById('mobileNavToggle');
      const backdrop = document.getElementById('mobileNavBackdrop');
      nav?.classList.remove('mobile-open');
      toggle?.classList.remove('is-active');
      toggle?.setAttribute('aria-expanded', 'false');
      backdrop?.classList.remove('show');
      document.body.classList.remove('nav-drawer-open');
      document.body.style.overflow = '';
    }

    const mobileToggle = document.getElementById('mobileNavToggle');
    const mobileClose = document.getElementById('mobileNavClose');
    const mobileBackdrop = document.getElementById('mobileNavBackdrop');

    if (mobileToggle) {
      mobileToggle.onclick = function (e) {
        e.preventDefault();
        e.stopPropagation();
        const nav = document.getElementById('mainNav');
        if (nav && nav.classList.contains('mobile-open')) {
          closeMobileNav();
        } else {
          openMobileNav();
        }
      };
    }

    if (mobileClose) {
      mobileClose.onclick = function (e) {
        e.preventDefault();
        e.stopPropagation();
        closeMobileNav();
      };
    }

    if (mobileBackdrop) {
      mobileBackdrop.onclick = function (e) {
        e.preventDefault();
        e.stopPropagation();
        closeMobileNav();
      };
    }

    // Close on nav link click
    const navLinks = document.querySelectorAll('.main-nav .nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', closeMobileNav);
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMobileNav();
    });
  }

  // --- 3. CUSTOM ELEMENTS & AUTO-INJECTOR ---
  class SiteHeaderElement extends HTMLElement {
    connectedCallback() {
      const basePath = getBasePath(this);
      const activePage = getActivePage(this);
      this.innerHTML = createHeaderHTML(basePath, activePage);
      initHeaderBehaviors();
    }
  }

  class SiteFooterElement extends HTMLElement {
    connectedCallback() {
      const basePath = getBasePath(this);
      const activePage = getActivePage(this);
      const isStays = activePage === 'stays';
      this.innerHTML = createFooterHTML(basePath, isStays);
    }
  }

  if (typeof customElements !== 'undefined') {
    if (!customElements.get('site-header')) {
      customElements.define('site-header', SiteHeaderElement);
    }
    if (!customElements.get('site-footer')) {
      customElements.define('site-footer', SiteFooterElement);
    }
  }

  // Fallback for non-customElements or existing containers
  function mountComponents() {
    // 1. Mount site-header tags if not upgraded
    document.querySelectorAll('site-header').forEach(el => {
      if (!el.children.length) {
        const basePath = getBasePath(el);
        const activePage = getActivePage(el);
        el.innerHTML = createHeaderHTML(basePath, activePage);
        initHeaderBehaviors();
      }
    });

    // 2. Mount site-footer tags if not upgraded
    document.querySelectorAll('site-footer').forEach(el => {
      if (!el.children.length) {
        const basePath = getBasePath(el);
        const activePage = getActivePage(el);
        const isStays = activePage === 'stays';
        el.innerHTML = createFooterHTML(basePath, isStays);
      }
    });

    // 3. Mount by ID if placeholder containers are used
    const headerPlaceholder = document.getElementById('site-header-slot');
    if (headerPlaceholder && !headerPlaceholder.children.length) {
      const basePath = getBasePath(headerPlaceholder);
      const activePage = getActivePage(headerPlaceholder);
      headerPlaceholder.innerHTML = createHeaderHTML(basePath, activePage);
      initHeaderBehaviors();
    }

    const footerPlaceholder = document.getElementById('site-footer-slot');
    if (footerPlaceholder && !footerPlaceholder.children.length) {
      const basePath = getBasePath(footerPlaceholder);
      const activePage = getActivePage(footerPlaceholder);
      const isStays = activePage === 'stays';
      footerPlaceholder.innerHTML = createFooterHTML(basePath, isStays);
    }
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountComponents);
  } else {
    mountComponents();
  }

  // Global Direct WhatsApp Handlers (+91 87640 44003)
  window.sendContactWhatsApp = function (e) {
    if (e && e.preventDefault) e.preventDefault();

    const form = document.getElementById('contactForm') || document.querySelector('.contact-main-form');
    const name = document.getElementById('contactName')?.value.trim() || '';
    const email = document.getElementById('contactEmail')?.value.trim() || '';
    const mobile = document.getElementById('contactMobile')?.value.trim() || '';
    const message = form?.querySelector('textarea[name="message"]')?.value.trim() || '';

    if (!name || !email || !mobile || !message) {
      return false;
    }

    const waMessage = `*Contact Inquiry | Lives The World*\n• Name: ${name}\n• Phone: ${mobile}\n• Email: ${email}\n• Message:\n${message}`;
    const waUrl = `https://wa.me/918764044003?text=${encodeURIComponent(waMessage)}`;

    const win = window.open(waUrl, '_blank');
    if (!win || win.closed || typeof win.closed === 'undefined') {
      window.location.href = waUrl;
    }

    return false;
  };

  window.inquirePopularDestination = function (destinationName) {
    let details = '';
    const dLower = (destinationName || '').toLowerCase();

    if (dLower.includes('shimla')) {
      details = `• Destination: Shimla - Queen of the Hills\n• Highlights: Historic Ridge, Jakhu Temple, Kufri Snow Viewpoint & Chail Sanctuary\n• Season: Best in Mar-Jun & Dec-Jan`;
    } else if (dLower.includes('manali')) {
      details = `• Destination: Manali & Solang Valley\n• Highlights: Solang Paragliding, Rohtang Pass (13,050 ft), Beas River Rafting & Hadimba Temple\n• Season: All Year Round`;
    } else if (dLower.includes('parvati')) {
      details = `• Destination: Parvati Valley & Kasol\n• Highlights: Riverside Luxury Camping, Manikaran Hot Springs, Tosh Village & Kheerganga\n• Season: Apr-Jul & Sep-Nov`;
    } else {
      details = `• Destination: ${destinationName}`;
    }

    const shortMsg = `*Popular Destination Inquiry | Lives The World*\n${details}\nPlease share customized tour itinerary, packages, and pricing details.`;
    const waUrl = `https://wa.me/918764044003?text=${encodeURIComponent(shortMsg)}`;
    window.open(waUrl, '_blank');
  };

  // Expose global component object for programmatic use/re-rendering
  window.LiveTheWorldComponents = {
    createHeaderHTML,
    createFooterHTML,
    initHeaderBehaviors,
    mountComponents,
    getBasePath,
    getActivePage,
    sendContactWhatsApp: window.sendContactWhatsApp,
    inquirePopularDestination: window.inquirePopularDestination
  };

})();
