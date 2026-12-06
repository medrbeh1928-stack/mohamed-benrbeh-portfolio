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

    if (new URLSearchParams(window.location.search).get('sent') === '1') {
      showStatus('success', 'Votre message a été transmis. Lors du premier envoi, confirmez l’adresse depuis l’email de vérification FormSubmit.');
      window.history.replaceState(null, '', window.location.pathname + window.location.hash);
    }
    
    form.addEventListener('submit', function(e) {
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
        e.preventDefault();
        showStatus('error', 'Veuillez remplir tous les champs avant de continuer.');
        return;
      }
      
      if (!isValidEmail(email)) {
        e.preventDefault();
        showStatus('error', 'Veuillez saisir une adresse email valide.');
        return;
      }
      
      nameInput.value = name;
      emailInput.value = email;
      subjectInput.value = subject;
      messageInput.value = message;
      document.getElementById('form-email-subject').value = '[Portfolio] ' + subject + ' — ' + name;
      document.getElementById('form-reply-to').value = email;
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
