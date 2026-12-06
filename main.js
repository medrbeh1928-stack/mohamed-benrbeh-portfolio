// main.js — Main Application Controller for Mohamed Benrbeh Portfolio

(function() {
  'use strict';
  
  // =====================
  // CONTACT FORM LOGIC
  // =====================
  function initContactForm() {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const subjectInput = document.getElementById('contact-subject');
      const messageInput = document.getElementById('contact-message');
      
      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const subject = subjectInput ? subjectInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';
      
      // Validation
      if (!name || !email || !subject || !message) {
        showStatus('error', 'Veuillez remplir tous les champs avant de continuer.');
        return;
      }
      
      if (!isValidEmail(email)) {
        showStatus('error', 'Veuillez saisir une adresse email valide.');
        return;
      }
      
      // Build mailto fallback
      const mailtoLink = 'mailto:medrbeh1928@gmail.com'
        + '?subject=' + encodeURIComponent('[Portfolio] ' + subject + ' — ' + name)
        + '&body=' + encodeURIComponent(
            'Name: ' + name + '\n'
          + 'Email: ' + email + '\n\n'
          + 'Message:\n' + message
        );
      
      window.location.href = mailtoLink;
      showStatus('success', 'Votre application de messagerie va préparer un email. Vérifiez-le puis envoyez-le pour terminer.');
      form.reset();
    });
    
    function showStatus(type, msg) {
      if (!status) return;
      status.textContent = msg;
      status.className = 'form-status ' + type;
      status.style.display = 'block';
      setTimeout(function() {
        status.style.display = 'none';
      }, 7000);
    }
    
    function isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
    
    // Live feedback on blur
    form.querySelectorAll('input, textarea').forEach(function(field) {
      field.addEventListener('blur', function() {
        if (this.required && !this.value.trim()) {
          this.style.borderColor = 'rgba(239, 68, 68, 0.6)';
        } else if (this.type === 'email' && !isValidEmail(this.value)) {
          this.style.borderColor = 'rgba(239, 68, 68, 0.6)';
        } else {
          this.style.borderColor = 'rgba(139, 92, 246, 0.3)';
        }
      });
      
      field.addEventListener('focus', function() {
        this.style.borderColor = '#00E5FF';
      });
    });
  }
  
  // =====================
  // SCROLL PROGRESS BAR (fallback if GSAP trigger unmounted)
  // =====================
  function initScrollProgress() {
    const progressBar = document.getElementById('scroll-progress');
    if (!progressBar) return;
    
    window.addEventListener('scroll', function() {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        progressBar.style.width = Math.min(100, Math.max(0, progress)) + '%';
      }
    }, { passive: true });
  }

  // =====================
  // REDUCED MOTION PREFERENCE
  // =====================
  function checkReducedMotion() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.add('reduced-motion');
    }
  }
  
  // =====================
  // INITIALIZE APP
  // =====================
  function init() {
    checkReducedMotion();
    initScrollProgress();
    initContactForm();
    
    console.log('%cMohamed Benrbeh | Next-Gen 3D Developer Portfolio', 'color: #8B5CF6; font-weight: bold; font-size: 14px;');
    console.log('%cDeveloper. Creator. Problem Solver.', 'color: #00E5FF; font-size: 12px;');
  }
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
