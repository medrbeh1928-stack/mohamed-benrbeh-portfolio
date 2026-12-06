// animations.js
// GSAP Animation Engine for Mohamed Benrbeh Portfolio
// Version: 2.0.0 — Production Quality

(function () {
  'use strict';

  // =========================================
  // UTILITIES
  // =========================================

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function mapRange(value, inMin, inMax, outMin, outMax) {
    return ((value - inMin) / (inMax - inMin)) * (outMax - outMin) + outMin;
  }

  // =========================================
  // PERFORMANCE: Reduced Motion
  // =========================================

  const prefersReducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // =========================================
  // MAIN INIT
  // =========================================

  function initAnimations() {
    if (!window.gsap) {
      console.warn('[animations.js] GSAP not loaded — animations skipped.');
      return;
    }
    if (!window.ScrollTrigger) {
      console.warn('[animations.js] ScrollTrigger not loaded — scroll animations skipped.');
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    // Register plugins
    if (ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);

      // Fix mobile scroll issues
      ScrollTrigger.config({
        ignoreMobileResize: true,
        autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load,resize'
      });
    }

    // If the user prefers reduced motion, skip all non-essential animations
    if (prefersReducedMotion) {
      console.info('[animations.js] Reduced motion preference detected — skipping decorative animations.');
      initScrollProgress(gsap, ScrollTrigger);
      return;
    }

    // Run all animation modules
    initCustomCursor(gsap);
    initScrollProgress(gsap, ScrollTrigger);
    initHeroEntrance(gsap);
    initScrambleEffect(gsap);
    initAboutSection(gsap, ScrollTrigger);
    initSkillsSection(gsap, ScrollTrigger);
    initProjectsSection(gsap, ScrollTrigger);
    initJourneySection(gsap, ScrollTrigger);
    initPhilosophySection(gsap, ScrollTrigger);
    initContactSection(gsap, ScrollTrigger);
    initSectionTitleReveals(gsap, ScrollTrigger);
    initSectionActiveClass(gsap, ScrollTrigger);
    initHeroMouseParallax(gsap);
    initStatCounters(gsap, ScrollTrigger);
    initParallaxBackgrounds(gsap, ScrollTrigger);
    initFloatingOrbs(gsap);
    initNavbarScroll(gsap);
    initPageLoadReveal(gsap);
  }

  // =========================================
  // 1. PAGE LOAD OVERLAY REVEAL
  // Smooth fade-out of a full-page loader if present
  // =========================================

  function initPageLoadReveal(gsap) {
    const loader = document.getElementById('page-loader');
    if (!loader) return;

    gsap.to(loader, {
      opacity: 0,
      duration: 0.8,
      ease: 'power2.inOut',
      delay: 0.4,
      onComplete: function () {
        loader.style.display = 'none';
        loader.style.pointerEvents = 'none';
      }
    });
  }

  // =========================================
  // 2. CUSTOM CURSOR (desktop only)
  // =========================================

  function initCustomCursor(gsap) {
    if (window.innerWidth <= 768) return;
    if ('ontouchstart' in window) return;

    // Inject cursor elements
    const cursorDot = document.createElement('div');
    cursorDot.className = 'cursor-dot';
    cursorDot.setAttribute('aria-hidden', 'true');

    const cursorRing = document.createElement('div');
    cursorRing.className = 'cursor-ring';
    cursorRing.setAttribute('aria-hidden', 'true');

    document.body.appendChild(cursorDot);
    document.body.appendChild(cursorRing);

    // Inject CSS if not already present in stylesheet
    if (!document.getElementById('cursor-styles')) {
      const style = document.createElement('style');
      style.id = 'cursor-styles';
      style.textContent = [
        '.cursor-dot{',
          'position:fixed;',
          'width:8px;height:8px;',
          'background:#8B5CF6;',
          'border-radius:50%;',
          'pointer-events:none;',
          'z-index:99999;',
          'mix-blend-mode:difference;',
          'transform:translate(-50%,-50%);',
          'transition:transform .15s ease,background .2s ease;',
        '}',
        '.cursor-ring{',
          'position:fixed;',
          'width:40px;height:40px;',
          'border:2px solid rgba(139,92,246,.5);',
          'border-radius:50%;',
          'pointer-events:none;',
          'z-index:99998;',
          'transform:translate(-50%,-50%);',
        '}'
      ].join('');
      document.head.appendChild(style);
    }

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let isVisible = false;

    document.addEventListener('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        gsap.to([cursorDot, cursorRing], { opacity: 1, duration: 0.3 });
      }

      gsap.to(cursorDot, {
        x: mouseX,
        y: mouseY,
        duration: 0.08,
        ease: 'none',
        overwrite: 'auto'
      });

      gsap.to(cursorRing, {
        x: mouseX,
        y: mouseY,
        duration: 0.22,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    }, { passive: true });

    // Hide when cursor leaves window
    document.addEventListener('mouseleave', function () {
      gsap.to([cursorDot, cursorRing], { opacity: 0, duration: 0.3 });
      isVisible = false;
    });

    document.addEventListener('mouseenter', function () {
      gsap.to([cursorDot, cursorRing], { opacity: 1, duration: 0.3 });
      isVisible = true;
    });

    // Hover states
    const interactiveSelectors = [
      'a', 'button', 'input', 'textarea', 'select', 'label',
      '.skill-item', '.project-card', '.philosophy-card', '.contact-link',
      '[role="button"]', '[tabindex]'
    ].join(',');

    document.querySelectorAll(interactiveSelectors).forEach(function (el) {
      el.addEventListener('mouseenter', function () {
        gsap.to(cursorRing, {
          scale: 1.8,
          borderColor: '#8B5CF6',
          borderWidth: '1px',
          duration: 0.35,
          ease: 'power2.out'
        });
        gsap.to(cursorDot, {
          scale: 0.4,
          background: '#00E5FF',
          duration: 0.25,
          ease: 'power2.out'
        });
      }, { passive: true });

      el.addEventListener('mouseleave', function () {
        gsap.to(cursorRing, {
          scale: 1,
          borderColor: 'rgba(139,92,246,.5)',
          borderWidth: '2px',
          duration: 0.35,
          ease: 'power2.out'
        });
        gsap.to(cursorDot, {
          scale: 1,
          background: '#8B5CF6',
          duration: 0.25,
          ease: 'power2.out'
        });
      }, { passive: true });
    });

    // Pressed/click feedback
    document.addEventListener('mousedown', function () {
      gsap.to(cursorRing, { scale: 0.9, duration: 0.12, ease: 'power1.in' });
      gsap.to(cursorDot, { scale: 1.3, duration: 0.12, ease: 'power1.in' });
    }, { passive: true });

    document.addEventListener('mouseup', function () {
      gsap.to(cursorRing, { scale: 1, duration: 0.25, ease: 'elastic.out(1,0.6)' });
      gsap.to(cursorDot, { scale: 1, duration: 0.25, ease: 'elastic.out(1,0.6)' });
    }, { passive: true });
  }

  // =========================================
  // 3. SCROLL PROGRESS BAR
  // =========================================

  function initScrollProgress(gsap, ScrollTrigger) {
    const progressBar = document.getElementById('scroll-progress');
    if (!progressBar || !ScrollTrigger) return;

    ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: function (self) {
        gsap.set(progressBar, {
          scaleX: self.progress,
          transformOrigin: 'left center'
        });
      }
    });
  }

  // =========================================
  // 4. NAVBAR — scroll-triggered shrink & shadow
  // =========================================

  function initNavbarScroll(gsap) {
    const navbar = document.getElementById('navbar') || document.querySelector('.navbar');
    if (!navbar) return;

    let lastScroll = 0;
    let ticking = false;

    function handleScroll() {
      const scrollY = window.scrollY;

      if (scrollY > 80) {
        navbar.classList.add('navbar-scrolled');
      } else {
        navbar.classList.remove('navbar-scrolled');
      }

      // Auto-hide on scroll down, reveal on scroll up
      if (scrollY > lastScroll && scrollY > 200) {
        gsap.to(navbar, { y: '-100%', duration: 0.4, ease: 'power2.inOut', overwrite: 'auto' });
      } else {
        gsap.to(navbar, { y: '0%', duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
      }

      lastScroll = scrollY;
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(handleScroll);
        ticking = true;
      }
    }, { passive: true });
  }

  // =========================================
  // 5. HERO SECTION — ENTRANCE ANIMATION
  // =========================================

  function initHeroEntrance(gsap) {
    // Guard: skip if no hero elements present
    if (!document.querySelector('.hero-title, .hero-label')) return;

    const tl = gsap.timeline({ delay: 0.2 });

    tl
      .from('.hero-label', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'transform'
      })
      .from('.hero-title .name-line', {
        y: 70,
        opacity: 0,
        duration: 0.9,
        stagger: 0.18,
        ease: 'power4.out',
        clearProps: 'transform'
      }, '-=0.35')
      .from('.hero-subtitle', {
        y: 25,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out'
      }, '-=0.45')
      .from('.hero-description', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out'
      }, '-=0.35')
      .from('.hero-bio', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out'
      }, '-=0.4')
      .from('.hero-buttons .btn', {
        y: 24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.18,
        ease: 'power3.out',
        clearProps: 'transform'
      }, '-=0.35')
      .from('.hero-visual', {
        x: 50,
        opacity: 0,
        duration: 1.1,
        ease: 'power3.out'
      }, 0.3)
      .from('.scroll-hint', {
        opacity: 0,
        y: 10,
        duration: 0.6,
        ease: 'power2.out'
      }, '+=0.5');

    // Idle bounce on scroll hint arrow
    const scrollHint = document.querySelector('.scroll-hint');
    if (scrollHint) {
      gsap.to(scrollHint, {
        y: 8,
        duration: 1.2,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: 2
      });
    }
  }

  // =========================================
  // 6. TEXT SCRAMBLE EFFECT
  // =========================================

  function initScrambleEffect(gsap) {
    const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*';

    function scrambleText(element, finalText, duration) {
      if (!element || !finalText) return;
      const fps = 60;
      const totalFrames = Math.round(duration * fps);
      let frame = 0;

      const id = setInterval(function () {
        const progress = frame / totalFrames;
        element.textContent = finalText
          .split('')
          .map(function (char, i) {
            if (char === ' ') return ' ';
            if (i / finalText.length < progress) return char;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('');

        frame++;
        if (frame > totalFrames) {
          element.textContent = finalText;
          clearInterval(id);
        }
      }, 1000 / fps);
    }

    // Scramble hero subtitle on hover (after page load)
    setTimeout(function () {
      const subtitle = document.querySelector('.hero-subtitle');
      if (!subtitle) return;
      const originalText = subtitle.textContent || 'DEVELOPER. CREATOR. PROBLEM SOLVER.';
      subtitle.addEventListener('mouseenter', function () {
        scrambleText(subtitle, originalText, 0.9);
      }, { passive: true });

      // Also scramble the nav logo
      const navLogo = document.querySelector('.nav-logo');
      if (navLogo) {
        const logoText = navLogo.textContent || 'MB';
        navLogo.addEventListener('mouseenter', function () {
          scrambleText(navLogo, logoText, 0.5);
        }, { passive: true });
      }
    }, 2500);
  }

  // =========================================
  // 7. ABOUT SECTION
  // =========================================

  function initAboutSection(gsap, ScrollTrigger) {
    if (!ScrollTrigger || !document.querySelector('#about')) return;

    ScrollTrigger.create({
      trigger: '#about',
      start: 'top 78%',
      once: true,
      onEnter: function () {
        const tl = gsap.timeline();

        tl
          .from('.about-portraits-showcase, .about-image', {
            x: -60,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
          })
          .from('.portrait-card--secondary', {
            scale: 0.85,
            opacity: 0,
            duration: 0.8,
            ease: 'back.out(1.7)'
          }, '-=0.5')
          .from('.about-label', {
            y: 20,
            opacity: 0,
            duration: 0.55,
            ease: 'power2.out'
          }, '-=0.65')
          .from('.about-heading', {
            y: 35,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out'
          }, '-=0.45')
          .from('.about-text', {
            y: 22,
            opacity: 0,
            duration: 0.65,
            stagger: 0.18,
            ease: 'power2.out'
          }, '-=0.45')
          .from('.about-stats .stat-item', {
            y: 25,
            opacity: 0,
            duration: 0.55,
            stagger: 0.12,
            ease: 'power2.out'
          }, '-=0.35');

        // Glow pulse on the about image
        const img = document.querySelector('.about-image');
        if (img) {
          gsap.to(img, {
            filter: 'drop-shadow(0 0 24px rgba(139,92,246,.6))',
            duration: 2.5,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
            delay: 1
          });
        }
      }
    });
  }

  // =========================================
  // 8. SKILLS SECTION
  // =========================================

  function initSkillsSection(gsap, ScrollTrigger) {
    if (!ScrollTrigger || !document.querySelector('#skills')) return;

    ScrollTrigger.create({
      trigger: '#skills',
      start: 'top 80%',
      once: true,
      onEnter: function () {
        gsap.from('.skill-bento-card, .skill-category', {
          y: 40,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity'
        });

        gsap.from('.skill-item', {
          scale: 0.85,
          opacity: 0,
          duration: 0.4,
          stagger: 0.025,
          ease: 'back.out(1.5)',
          delay: 0.25,
          clearProps: 'transform,opacity'
        });
      }
    });

    // Interactive hover ripple on skill items
    document.querySelectorAll('.skill-item').forEach(function (item) {
      item.addEventListener('mouseenter', function () {
        gsap.to(item, {
          y: -4,
          scale: 1.07,
          duration: 0.25,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      }, { passive: true });

      item.addEventListener('mouseleave', function () {
        gsap.to(item, {
          y: 0,
          scale: 1,
          duration: 0.35,
          ease: 'elastic.out(1,.6)',
          overwrite: 'auto'
        });
      }, { passive: true });
    });
  }

  // =========================================
  // 9. PROJECTS SECTION — CINEMATIC REVEALS + 3D TILT
  // =========================================

  function initProjectsSection(gsap, ScrollTrigger) {
    if (!document.querySelector('#projects')) return;

    const projectCards = document.querySelectorAll('.project-card');

    if (ScrollTrigger) {
      projectCards.forEach(function (card, i) {
        const fromX = i % 2 === 0 ? -65 : 65;

        ScrollTrigger.create({
          trigger: card,
          start: 'top 88%',
          once: true,
          onEnter: function () {
            const tl = gsap.timeline();

            tl.from(card, {
              x: fromX,
              opacity: 0,
              duration: 0.9,
              ease: 'power3.out',
              clearProps: 'transform,opacity'
            });

            const num = card.querySelector('.project-number');
            const cat = card.querySelector('.project-category');
            const title = card.querySelector('.project-title');
            const desc = card.querySelector('.project-desc, .project-description');
            const tech = card.querySelector('.project-tech, .tech-tags');
            const btn = card.querySelector('.btn, .project-link');

            if (num)   tl.from(num,   { opacity: 0, x: 20,  duration: 0.45, ease: 'power2.out', clearProps: 'transform,opacity' }, '-=0.55');
            if (cat)   tl.from(cat,   { opacity: 0, y: 15,  duration: 0.45, ease: 'power2.out', clearProps: 'transform,opacity' }, '-=0.4');
            if (title) tl.from(title, { opacity: 0, y: 15,  duration: 0.45, ease: 'power2.out', clearProps: 'transform,opacity' }, '-=0.35');
            if (desc)  tl.from(desc,  { opacity: 0, y: 12,  duration: 0.45, ease: 'power2.out', clearProps: 'transform,opacity' }, '-=0.3');
            if (tech)  tl.from(tech,  { opacity: 0, y: 10,  duration: 0.4,  ease: 'power2.out', clearProps: 'transform,opacity' }, '-=0.25');
            if (btn)   tl.from(btn,   { opacity: 0, scale: .9, duration: 0.4, ease: 'back.out(1.7)', clearProps: 'transform,opacity' }, '-=0.2');
          }
        });
      });
    }

    // 3-D tilt on desktop
    if (window.innerWidth > 768) {
      projectCards.forEach(function (card) {
        card.addEventListener('mousemove', function (e) {
          const rect = card.getBoundingClientRect();
          const relX = (e.clientX - rect.left) / rect.width  - 0.5;
          const relY = (e.clientY - rect.top)  / rect.height - 0.5;

          gsap.to(card, {
            rotateY: relX * 10,
            rotateX: relY * -8,
            transformPerspective: 1200,
            duration: 0.5,
            ease: 'power2.out',
            overwrite: 'auto'
          });

          // Subtle inner glow that follows the mouse
          const glow = card.querySelector('.card-glow, .project-glow');
          if (glow) {
            gsap.to(glow, {
              x: relX * 60,
              y: relY * 60,
              opacity: 0.4,
              duration: 0.5,
              ease: 'power2.out'
            });
          }
        }, { passive: true });

        card.addEventListener('mouseleave', function () {
          gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.8,
            ease: 'elastic.out(1,.55)',
            overwrite: 'auto'
          });

          const glow = card.querySelector('.card-glow, .project-glow');
          if (glow) {
            gsap.to(glow, { opacity: 0, duration: 0.4 });
          }
        }, { passive: true });
      });
    }
  }

  // =========================================
  // 10. JOURNEY / TIMELINE SECTION
  // =========================================

  function initJourneySection(gsap, ScrollTrigger) {
    if (!ScrollTrigger || !document.querySelector('#journey')) return;

    ScrollTrigger.create({
      trigger: '#journey',
      start: 'top 85%',
      once: true,
      onEnter: function () {
        // Ensure timeline items are visible
        gsap.set('.timeline-item', { opacity: 1 });

        const timelineLine = document.querySelector('.timeline-line, .timeline::before');
        if (timelineLine) {
          gsap.from(timelineLine, {
            scaleY: 0,
            transformOrigin: 'top center',
            duration: 1.2,
            ease: 'power2.inOut'
          });
        }

        gsap.from('.timeline-item', {
          x: -40,
          opacity: 0,
          duration: 0.8,
          stagger: 0.22,
          ease: 'power3.out',
          clearProps: 'transform'
        });

        gsap.from('.timeline-dot', {
          scale: 0,
          opacity: 0,
          duration: 0.5,
          stagger: 0.22,
          ease: 'back.out(2)',
          delay: 0.15
        });

        gsap.from('.timeline-content', {
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.22,
          ease: 'power2.out',
          delay: 0.25,
          clearProps: 'transform'
        });
      }
    });
  }

  // =========================================
  // 11. PHILOSOPHY / VALUES SECTION
  // =========================================

  function initPhilosophySection(gsap, ScrollTrigger) {
    if (!ScrollTrigger || !document.querySelector('#philosophy, .philosophy-section')) return;

    const trigger = document.querySelector('#philosophy') || document.querySelector('.philosophy-section');

    ScrollTrigger.create({
      trigger: trigger,
      start: 'top 85%',
      once: true,
      onEnter: function () {
        // Animate all cards together to maintain identical vertical alignment
        gsap.from('.philosophy-card', {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform'
        });

        gsap.from('.philosophy-card .philosophy-icon', {
          scale: 0,
          rotation: 180,
          opacity: 0,
          duration: 0.6,
          ease: 'back.out(1.7)',
          delay: 0.25,
          clearProps: 'transform'
        });

        gsap.from('.philosophy-card .philosophy-step, .philosophy-card .philosophy-text', {
          y: 12,
          opacity: 0,
          duration: 0.5,
          ease: 'power2.out',
          delay: 0.35,
          clearProps: 'transform'
        });
      }
    });

    // Subtle float animation on philosophy icons when idle
    document.querySelectorAll('.philosophy-icon').forEach(function (icon, i) {
      gsap.to(icon, {
        y: -6,
        duration: 2 + i * 0.3,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: i * 0.4
      });
    });
  }

  // =========================================
  // 12. CONTACT SECTION
  // =========================================

  function initContactSection(gsap, ScrollTrigger) {
    if (!ScrollTrigger || !document.querySelector('#contact')) return;

    ScrollTrigger.create({
      trigger: '#contact',
      start: 'top 80%',
      once: true,
      onEnter: function () {
        const tl = gsap.timeline();

        tl
          .from('.contact-section .section-title, .contact-section h2', {
            y: 45,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out'
          })
          .from('.contact-section .section-subtitle, .contact-section .section-desc', {
            y: 22,
            opacity: 0,
            duration: 0.65,
            ease: 'power2.out'
          }, '-=0.45')
          .from('.contact-link', {
            x: -35,
            opacity: 0,
            duration: 0.65,
            stagger: 0.16,
            ease: 'power3.out'
          }, '-=0.35')
          .from('.form-group', {
            y: 22,
            opacity: 0,
            duration: 0.55,
            stagger: 0.11,
            ease: 'power2.out'
          }, '-=0.35')
          .from('.form-submit, .contact-form .btn', {
            scale: 0.9,
            opacity: 0,
            duration: 0.5,
            ease: 'back.out(1.7)'
          }, '-=0.2');
      }
    });

    // Form field focus glow
    document.querySelectorAll('.form-group input, .form-group textarea').forEach(function (field) {
      field.addEventListener('focus', function () {
        gsap.to(field, {
          boxShadow: '0 0 0 2px rgba(139,92,246,.55)',
          duration: 0.25,
          ease: 'power2.out'
        });
      }, { passive: true });

      field.addEventListener('blur', function () {
        gsap.to(field, {
          boxShadow: '0 0 0 0px rgba(139,92,246,0)',
          duration: 0.3,
          ease: 'power2.out'
        });
      }, { passive: true });
    });
  }

  // =========================================
  // 13. SECTION TITLE REVEALS (generic)
  // =========================================

  function initSectionTitleReveals(gsap, ScrollTrigger) {
    if (!ScrollTrigger) return;

    document.querySelectorAll('.section-title').forEach(function (title) {
      ScrollTrigger.create({
        trigger: title,
        start: 'top 92%',
        once: true,
        onEnter: function () {
          gsap.from(title, {
            y: 55,
            opacity: 0,
            skewY: 4,
            duration: 1.05,
            ease: 'power3.out',
            clearProps: 'skewY'
          });
        }
      });
    });

    // Section numbers
    document.querySelectorAll('.section-number').forEach(function (num) {
      ScrollTrigger.create({
        trigger: num,
        start: 'top 92%',
        once: true,
        onEnter: function () {
          gsap.from(num, {
            x: -30,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out'
          });
        }
      });
    });
  }

  // =========================================
  // 14. SECTION ACTIVE CLASS
  // =========================================

  function initSectionActiveClass(gsap, ScrollTrigger) {
    if (!ScrollTrigger) return;

    document.querySelectorAll('.section').forEach(function (section) {
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: function () { section.classList.add('section-active'); },
        onLeave: function () { section.classList.remove('section-active'); },
        onEnterBack: function () { section.classList.add('section-active'); },
        onLeaveBack: function () { section.classList.remove('section-active'); }
      });
    });
  }

  // =========================================
  // 15. HERO MOUSE PARALLAX
  // =========================================

  function initHeroMouseParallax(gsap) {
    const heroSection = document.querySelector('.hero-section');
    if (!heroSection || window.innerWidth <= 768) return;

    heroSection.addEventListener('mousemove', function (e) {
      const rect = heroSection.getBoundingClientRect();
      const x = clamp((e.clientX - rect.left) / rect.width  - 0.5, -0.5, 0.5);
      const y = clamp((e.clientY - rect.top)  / rect.height - 0.5, -0.5, 0.5);

      gsap.to('.hero-content', {
        x: x * 18,
        y: y * 12,
        duration: 1.1,
        ease: 'power2.out',
        overwrite: 'auto'
      });

      gsap.to('.hero-visual', {
        x: x * -22,
        y: y * -14,
        duration: 1.1,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    }, { passive: true });

    heroSection.addEventListener('mouseleave', function () {
      gsap.to(['.hero-content', '.hero-visual'], {
        x: 0,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        overwrite: 'auto'
      });
    }, { passive: true });
  }

  // =========================================
  // 16. STAT COUNTER ANIMATION
  // =========================================

  function initStatCounters(gsap, ScrollTrigger) {
    if (!ScrollTrigger) return;

    const stats = document.querySelectorAll('.stat-number[data-count], .stat-item');
    if (!stats.length) return;

    ScrollTrigger.create({
      trigger: '.about-stats',
      start: 'top 90%',
      once: true,
      onEnter: function () {
        gsap.from('.stat-number, .stat-label', {
          opacity: 0,
          y: 22,
          duration: 0.65,
          stagger: 0.12,
          ease: 'power2.out'
        });

        // Count-up for elements that have a data-count attribute
        document.querySelectorAll('.stat-number[data-count]').forEach(function (el) {
          const target = parseFloat(el.getAttribute('data-count')) || 0;
          const suffix = el.getAttribute('data-suffix') || el.textContent.replace(/[0-9.]/g, '');
          const obj = { val: 0 };

          gsap.to(obj, {
            val: target,
            duration: 2,
            ease: 'power2.out',
            delay: 0.3,
            onUpdate: function () {
              el.textContent = (Number.isInteger(target)
                ? Math.round(obj.val)
                : obj.val.toFixed(1)) + suffix;
            }
          });
        });
      }
    });
  }

  // =========================================
  // 17. PARALLAX BACKGROUND LAYERS
  // =========================================

  function initParallaxBackgrounds(gsap, ScrollTrigger) {
    if (!ScrollTrigger) return;

    gsap.utils.toArray('.section').forEach(function (section) {
      const bg = section.querySelector('.section-bg, .bg-layer, .section-parallax-bg');
      if (!bg) return;

      gsap.to(bg, {
        yPercent: 25,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    });

    // Generic CSS variable parallax for sections that use it
    gsap.utils.toArray('.section').forEach(function (section) {
      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: function (self) {
          section.style.setProperty('--parallax-y', (self.progress * 40 - 20) + 'px');
        }
      });
    });
  }

  // =========================================
  // 18. FLOATING AMBIENT ORBS
  // =========================================

  function initFloatingOrbs(gsap) {
    function createOrb(container, overrides) {
      const opts = Object.assign({
        minSize: 180,
        maxSize: 360,
        colors: ['#8B5CF6', '#00E5FF'],
        opacity: 0.07,
        blur: 70,
        count: 1
      }, overrides || {});

      const size = opts.minSize + Math.random() * (opts.maxSize - opts.minSize);
      const color = opts.colors[Math.floor(Math.random() * opts.colors.length)];

      const orb = document.createElement('div');
      orb.setAttribute('aria-hidden', 'true');
      orb.style.cssText = [
        'position:absolute',
        'border-radius:50%',
        'pointer-events:none',
        'z-index:0',
        'will-change:transform',
        'filter:blur(' + opts.blur + 'px)',
        'opacity:' + opts.opacity,
        'width:' + size + 'px',
        'height:' + size + 'px',
        'background:' + color,
        'left:' + (10 + Math.random() * 80) + '%',
        'top:' + (10 + Math.random() * 80) + '%',
        'transform:translate(-50%,-50%)'
      ].join(';');

      container.appendChild(orb);

      // Drift animation
      gsap.to(orb, {
        x: (Math.random() - 0.5) * 120,
        y: (Math.random() - 0.5) * 120,
        duration: 9 + Math.random() * 7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: Math.random() * 3
      });

      // Slow opacity pulse
      gsap.to(orb, {
        opacity: opts.opacity * 0.4,
        duration: 4 + Math.random() * 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: Math.random() * 2
      });
    }

    const heroSec = document.querySelector('.hero-section');
    const contactSec = document.querySelector('.contact-section');
    const aboutSec = document.querySelector('.about-section');

    if (heroSec) {
      for (let i = 0; i < 4; i++) createOrb(heroSec, { opacity: 0.07 });
    }
    if (contactSec) {
      for (let i = 0; i < 3; i++) createOrb(contactSec, { opacity: 0.06 });
    }
    if (aboutSec) {
      for (let i = 0; i < 2; i++) createOrb(aboutSec, { opacity: 0.04, blur: 90, minSize: 250, maxSize: 500 });
    }
  }

  // =========================================
  // 19. BUTTON / LINK MAGNETIC EFFECT (desktop)
  // =========================================

  function initMagneticElements(gsap) {
    if (window.innerWidth <= 768) return;

    document.querySelectorAll('.btn-primary, .btn.btn-primary, .nav-logo').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top  - rect.height / 2;

        gsap.to(el, {
          x: x * 0.35,
          y: y * 0.35,
          duration: 0.4,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      }, { passive: true });

      el.addEventListener('mouseleave', function () {
        gsap.to(el, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: 'elastic.out(1,.6)',
          overwrite: 'auto'
        });
      }, { passive: true });
    });
  }

  // =========================================
  // ENTRY POINT
  // =========================================

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAnimations);
  } else {
    // DOM is already ready
    initAnimations();
  }

  // Also run magnetic effect after DOM is ready (safe to call twice — idempotent selectors)
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      if (!prefersReducedMotion && window.gsap) initMagneticElements(window.gsap);
    });
  } else {
    if (!prefersReducedMotion && window.gsap) initMagneticElements(window.gsap);
  }

})();
