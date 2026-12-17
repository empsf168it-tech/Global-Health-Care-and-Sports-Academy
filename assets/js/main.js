/**
 * GLOBAL HEALTH CARE & SPORTS ACADEMY
 * Core Navigation, Scroll Behaviour, Dynamic Year & AOS Setup
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    initStickyHeader();
    initMobileNavigation();
    initActiveNavLinks();
    initDynamicCopyrightYear();
    initBackToTop();
    initSocialPlaceholders();
    initAOS();
  });

  /**
   * Toggle scrolled state on sticky header
   */
  function initStickyHeader() {
    var header = document.getElementById('siteHeader');
    if (!header) return;

    function updateHeaderState() {
      if (window.scrollY > 36) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }

    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });
  }

  /**
   * Full-screen mobile & tablet navigation drawer
   */
  function initMobileNavigation() {
    var toggleBtn = document.getElementById('navToggleBtn');
    var closeBtn = document.getElementById('mobileNavClose');
    var panel = document.getElementById('mobileNavPanel');
    if (!toggleBtn || !panel) return;

    function openMenu() {
      panel.classList.add('is-open');
      panel.setAttribute('aria-hidden', 'false');
      toggleBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('nav-open');
      if (closeBtn) {
        setTimeout(function () {
          closeBtn.focus();
        }, 60);
      }
    }

    function closeMenu() {
      panel.classList.remove('is-open');
      panel.setAttribute('aria-hidden', 'true');
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
      toggleBtn.focus();
    }

    toggleBtn.addEventListener('click', function () {
      if (panel.classList.contains('is-open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeMenu);
    }

    // Close menu on link navigation
    var panelLinks = panel.querySelectorAll('a');
    panelLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        panel.classList.remove('is-open');
        panel.setAttribute('aria-hidden', 'true');
        toggleBtn.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nav-open');
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && panel.classList.contains('is-open')) {
        closeMenu();
      }
    });

    // Reset menu if resized to wide desktop
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1200 && panel.classList.contains('is-open')) {
        panel.classList.remove('is-open');
        panel.setAttribute('aria-hidden', 'true');
        toggleBtn.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nav-open');
      }
    });
  }

  /**
   * Synchronise active navigation indicator across desktop and mobile menus
   */
  function initActiveNavLinks() {
    var path = window.location.pathname;
    var currentFile = path.substring(path.lastIndexOf('/') + 1) || 'index.html';

    var navLinks = document.querySelectorAll('[data-nav-page]');
    navLinks.forEach(function (link) {
      var target = link.getAttribute('data-nav-page');
      if (target === currentFile) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('active');
        link.removeAttribute('aria-current');
      }
    });
  }

  /**
   * Populate current year dynamically in footer
   */
  function initDynamicCopyrightYear() {
    var yearElements = document.querySelectorAll('.js-current-year');
    var currentYear = new Date().getFullYear();
    yearElements.forEach(function (el) {
      el.textContent = currentYear;
    });
  }

  /**
   * Floating Back-to-Top button visibility and smooth scroll
   */
  function initBackToTop() {
    var btn = document.getElementById('backToTopBtn');
    if (!btn) return;

    function toggleVisibility() {
      if (window.scrollY > 420) {
        btn.classList.add('is-visible');
      } else {
        btn.classList.remove('is-visible');
      }
    }

    toggleVisibility();
    window.addEventListener('scroll', toggleVisibility, { passive: true });

    btn.addEventListener('click', function () {
      var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: 0,
        behavior: prefersReduced ? 'auto' : 'smooth'
      });
    });
  }

  /**
   * Prevent scroll jump on social icons until official academy URLs are configured
   */
  function initSocialPlaceholders() {
    var links = document.querySelectorAll('.footer-social-link[href="#"]');
    links.forEach(function (link) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
      });
    });
  }

  /**
   * Initialize AOS animations while respecting prefers-reduced-motion
   */
  function initAOS() {
    if (typeof window.AOS === 'undefined') return;
    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.AOS.init({
      duration: 680,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      disable: prefersReduced
    });
  }
})();
