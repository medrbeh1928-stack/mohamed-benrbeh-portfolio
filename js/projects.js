// projects.js — Projects Showcase & Modal Controller for Mohamed Benrbeh Portfolio

(function() {
  'use strict';
  
  function initProjects() {
    // =====================
    // MODAL OPEN / CLOSE LOGIC
    // =====================
    const modalButtons = document.querySelectorAll('[data-action="modal"], [data-project]');
    
    function openModal(projectId) {
      const modal = document.getElementById('modal-' + projectId);
      if (!modal) return;
      
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      
      const closeBtn = modal.querySelector('.modal-close');
      if (closeBtn) closeBtn.focus();
    }
    
    function closeModal(modal) {
      if (!modal) return;
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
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
    
    // Close on overlay or close button click
    document.querySelectorAll('[data-modal-close], .modal-close, .modal-overlay').forEach(function(el) {
      el.addEventListener('click', function(e) {
        e.preventDefault();
        const modal = this.closest('.modal');
        closeModal(modal);
      });
    });
    
    // Close on ESC key
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        const activeModal = document.querySelector('.modal.active');
        if (activeModal) {
          closeModal(activeModal);
        }
      }
    });
  }
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProjects);
  } else {
    initProjects();
  }
})();
