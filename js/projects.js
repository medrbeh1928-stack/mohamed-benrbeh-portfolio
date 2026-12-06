// projects.js — Projects Showcase & Modal Controller for Mohamed Benrbeh Portfolio

(function() {
  'use strict';
  
  function initProjects() {
    const modalButtons = document.querySelectorAll('[data-action="modal"], [data-project]');
    let lastFocusedElement = null;
    
    function openModal(projectId) {
      const modal = document.getElementById('modal-' + projectId);
      if (!modal) return;
      
      lastFocusedElement = document.activeElement;
      modal.inert = false;
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      
      const closeBtn = modal.querySelector('.modal-close');
      if (closeBtn) closeBtn.focus();
    }
    
    function closeModal(modal) {
      if (!modal || !modal.classList.contains('active')) return;
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
      modal.inert = true;
      document.body.style.overflow = '';
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
      lastFocusedElement = null;
    }
    
    modalButtons.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        const projectId = this.getAttribute('data-project');
        if (projectId) {
          openModal(projectId);
        }
      });
    });
    
    document.querySelectorAll('[data-modal-close], .modal-close, .modal-overlay').forEach(function(el) {
      el.addEventListener('click', function(e) {
        e.preventDefault();
        const modal = this.closest('.modal');
        closeModal(modal);
      });
    });
    
    // Close on ESC key
    document.addEventListener('keydown', function(e) {
      const activeModal = document.querySelector('.modal.active');
      if (!activeModal) return;

      if (e.key === 'Escape') {
        closeModal(activeModal);
        return;
      }

      if (e.key !== 'Tab') return;

      const focusable = activeModal.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) {
        e.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === activeModal)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProjects);
  } else {
    initProjects();
  }
})();
