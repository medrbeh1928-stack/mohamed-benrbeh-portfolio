// navigation.js — Multi-Page & Smooth-Scroll Navigation Controller

(function() {
  'use strict';

  function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-links a');
    const hamburger = document.querySelector('.hamburger');
    const navLinksContainer = document.querySelector('.nav-links');
    const sections = document.querySelectorAll('section[id], .section[id]');

    if (!navbar) return;

    // =====================
    // ACTIVE PAGE HIGHLIGHT (MULTI-PAGE)
    // =====================
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';

    function setActivePageLink() {
      let matchedPage = false;
      navLinks.forEach(function(link) {
        const href = link.getAttribute('href') || '';
        const linkFile = href.split('#')[0] || 'index.html';

        if (!href.startsWith('#') && linkFile === currentPath) {
          link.classList.add('active');
          matchedPage = true;
        } else if (!href.startsWith('#')) {
          link.classList.remove('active');
        }
      });

      if (!matchedPage && (currentPath === '' || currentPath === 'index.html')) {
        const homeLink = document.querySelector('.nav-links a[href="index.html"]');
        if (homeLink) homeLink.classList.add('active');
      }
    }

    // =====================
    // SCROLL BEHAVIOR — navbar background
    // =====================
    function onScroll() {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
      if (sections.length > 0 && document.querySelector('.nav-links a[href^="#"]')) {
        updateActiveSectionLink();
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    function updateActiveSectionLink() {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      sections.forEach(function(section) {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
          navLinks.forEach(function(link) {
            if ((link.getAttribute('href') || '').startsWith('#')) {
              link.classList.remove('active');
              if (link.getAttribute('href') === '#' + sectionId) {
                link.classList.add('active');
              }
            }
          });
        }
      });
    }

    // =====================
    // SMOOTH SCROLL & DRAWER CLOSE
    // =====================
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const offset = navbar ? navbar.offsetHeight + 10 : 70;
          const targetPos = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top: targetPos, behavior: 'smooth' });
          closeDrawer();
        }
      });
    });

    navLinks.forEach(function(link) {
      link.addEventListener('click', function() {
        closeDrawer();
      });
    });

    // =====================
    // MOBILE HAMBURGER MENU
    // =====================
    function closeDrawer() {
      if (navLinksContainer) navLinksContainer.classList.remove('mobile-open');
      if (hamburger) {
        hamburger.classList.remove('active', 'open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
      document.body.style.overflow = '';
    }

    if (hamburger) {
      hamburger.addEventListener('click', function() {
        const isOpen = navLinksContainer && navLinksContainer.classList.contains('mobile-open');
        if (isOpen) {
          closeDrawer();
        } else {
          hamburger.classList.add('active', 'open');
          hamburger.setAttribute('aria-expanded', 'true');
          if (navLinksContainer) navLinksContainer.classList.add('mobile-open');
          document.body.style.overflow = 'hidden';
        }
      });
    }

    document.addEventListener('click', function(e) {
      if (navLinksContainer && navLinksContainer.classList.contains('mobile-open')) {
        if (!navbar.contains(e.target)) {
          closeDrawer();
        }
      }
    });

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && navLinksContainer && navLinksContainer.classList.contains('mobile-open')) {
        closeDrawer();
      }
    });

    setActivePageLink();
    onScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavigation);
  } else {
    initNavigation();
  }
})();
