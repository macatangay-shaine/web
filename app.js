(() => {
  'use strict';

  const PROJECT_DATA = {
    cvlab: {
      tag: 'CASE STUDY 01 · SOLE AUTHOR',
      title: 'CVLAB.106 — PURRCEPTION.SHEYN',
      summary:
        'A zero-build browser computer vision lab portfolio covering 7 CSST106 modules (image manipulation, edge detection, histogram equalization, feature detection, PCA & eigenfaces, YOLO11 detection, and segmentation) with live OpenCV.js processing.',
      role: 'Sole Designer & Developer (37 commits, GitHub Actions CI/CD)',
      stack: 'HTML5, CSS3, Vanilla JS, OpenCV.js, GitHub Pages',
      jump: '#case-study-01',
      live: 'https://macatangay-shaine.github.io/cvlab-106-purrception-sheyn/'
    },
    edrms: {
      tag: 'CASE STUDY 02 · FULL-STACK CONTRIBUTOR',
      title: 'EDUCATIONAL RMS',
      summary:
        'Campus room scheduling, equipment management, and capacity simulation platform. Built the end-to-end notification engine (Django signals, 4 alert types, REST APIs, React navbar bell), booking modify/history APIs, password reset flow, and saturation comparison UI.',
      role: 'Full-Stack Contributor (14 upstream commits on somarjez/educational-rms)',
      stack: 'React 19, Vite, Zustand, Axios, Django 6, DRF, PostgreSQL',
      jump: '#case-study-02',
      live: 'https://educational-rms.vercel.app'
    },
    shembot: {
      tag: 'CASE STUDY 03 · UI/UX CONSOLE LEAD',
      title: 'SHEMBOT v2 — CROWD COUNTER',
      summary:
        'Privacy-preserving, on-device browser people counter running MediaPipe EfficientDet-Lite0 + PoseLandmarker locally with zero frame uploads. Redesigned the camera console interface and normalized desktop dashboard density across 7 merged upstream PRs.',
      role: 'UI/UX & Front-End Contributor (7 merged PRs to kristel1016/Shembot-v.2)',
      stack: 'JavaScript, HTML5, CSS3, MediaPipe TFLite, Python / ONNX',
      jump: '#case-study-03',
      live: 'https://macatangay-shaine.github.io/Shembot-v.2/'
    },
    verdantia: {
      tag: 'CASE STUDY 04 · ML + KRR CAPSTONE',
      title: 'VERDANTIA — SMART GARDENING',
      summary:
        'Academic capstone for EcoCats G10 pairing a scikit-learn crop recommendation model with rule-based plant health reasoning inside a multi-screen Flask web app featuring NPK status pills, tooltips, and LocalStorage profiles.',
      role: 'Lead UI/UX & Flask Integrator (12 commits)',
      stack: 'Python, Flask, scikit-learn, NumPy, Pandas, HTML/CSS/JS',
      jump: '#case-study-04',
      live: 'https://github.com/macatangay-shaine/Final-Project-ML-KRR-1AY2526---Verdantia---EcoCats---G10'
    }
  };

  // Current year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobile navigation drawer
  const menuToggle = document.querySelector('.menu-toggle');
  const primaryNav = document.getElementById('primary-nav');

  const setMenuOpen = (open) => {
    if (!menuToggle || !primaryNav) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    primaryNav.classList.toggle('is-open', open);
  };

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
  }

  // Case study filter tabs
  const filterButtons = document.querySelectorAll('.filter-pill');
  const caseCards = document.querySelectorAll('.case-spread');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      caseCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) {
          card.classList.add('is-visible');
        }
      });
    });
  });

  // Quick-inspect modal
  const modalBackdrop = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalTag = document.getElementById('modal-tag');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalRole = document.getElementById('modal-role');
  const modalStack = document.getElementById('modal-stack');
  const modalJump = document.getElementById('modal-jump');
  const modalLive = document.getElementById('modal-live');
  let lastTrigger = null;

  const openModal = (key, triggerEl) => {
    const data = PROJECT_DATA[key];
    if (!data || !modalBackdrop) return;

    lastTrigger = triggerEl || null;
    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalRole.textContent = data.role;
    modalStack.textContent = data.stack;
    modalJump.setAttribute('href', data.jump);
    modalLive.setAttribute('href', data.live);

    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  };

  const closeModal = () => {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  };

  document.querySelectorAll('.card-expand-btn').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.project, btn));
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modalJump) {
    modalJump.addEventListener('click', () => {
      // Reset filter to All so the target case study is always visible when jumped to
      const allBtn = document.querySelector('.filter-pill[data-filter="all"]');
      if (allBtn) allBtn.click();
      closeModal();
    });
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (event) => {
      if (event.target === modalBackdrop) closeModal();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModal();
      setMenuOpen(false);
    }
  });

  // Copy email micro-interaction
  const copyBtn = document.getElementById('copy-email-btn');
  const copyStatus = document.getElementById('copy-status');

  if (copyBtn && copyStatus) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || '';
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement('input');
          temp.value = email;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          temp.remove();
        }
        copyStatus.textContent = `Copied ${email} to clipboard.`;
      } catch {
        copyStatus.textContent = `Email: ${email}`;
      }
    });
  }

  // Scroll reveal animation
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
