(() => {
  'use strict';

  const CASE_STUDIES = {
    edrms: {
      tag: 'CASE STUDY // 01 · FULL-STACK SYSTEMS',
      title: 'EDUCATIONAL RMS',
      problem:
        'Campus room scheduling and lab equipment reservations suffered from approval delays, missing status alerts, and zero visibility comparing simulated demand scenarios against actual equipment utilization.',
      role:
        'Full-Stack Contributor (14 commits merged upstream on somarjez/educational-rms): built Django Notification signals (4 alert types), REST APIs, React navbar bell panel, booking modify/history APIs, password reset flow, and saturation comparison UI.',
      stack: 'React 19, Vite, Zustand, Axios, Django 6, Django REST Framework, PostgreSQL',
      outcome:
        'Shipped end-to-end notification, authentication recovery, and simulation audit features live in production.',
      live: 'https://educational-rms.vercel.app',
      repo: 'https://github.com/somarjez/educational-rms'
    },
    shembot: {
      tag: 'CASE STUDY // 02 · EDGE VISION UI',
      title: 'SHEMBOT v2 — CROWD COUNTER',
      problem:
        'Real-time crowd monitoring apps often upload camera streams to remote servers—raising privacy concerns—while cluttered diagnostics fail across mobile and desktop screens.',
      role:
        'UI/UX & Front-End Contributor (7 merged PRs on kristel1016/Shembot-v.2): redesigned the live camera console interface, normalized desktop dashboard density, and authored the About & deployment documentation.',
      stack: 'JavaScript, HTML5, CSS3, MediaPipe EfficientDet-Lite0, PoseLandmarker, Python / ONNX',
      outcome:
        'Privacy-first browser counter processing locally at 31.64 CPU FPS (TFLite path) with zero uploaded camera frames.',
      live: 'https://macatangay-shaine.github.io/Shembot-v.2/',
      repo: 'https://github.com/kristel1016/Shembot-v.2'
    },
    verdantia: {
      tag: 'CASE STUDY // 03 · ML + KRR CAPSTONE',
      title: 'VERDANTIA — SMART GARDENING',
      problem:
        'Home gardeners struggle to interpret raw soil nutrient readings (N, P, K, pH) and weather inputs, while standalone ML classifiers rarely explain plant health conditions.',
      role:
        'Lead UI/UX & Flask Integrator (12 commits, EcoCats Group 10): built multi-screen Flask templates (landing, mode selector, standalone recommendation & advisor views), NPK status badges, tooltips, contextual care tips, and LocalStorage profiles.',
      stack: 'Python 3.10+, Flask, scikit-learn, NumPy, Pandas, Jinja2, HTML/CSS/JS',
      outcome:
        'Unified crop recommendation (crop_model.pkl) and rule-based diagnosis (utils/rules.py) into an approachable academic web app.',
      live: 'https://github.com/macatangay-shaine/Final-Project-ML-KRR-1AY2526---Verdantia---EcoCats---G10',
      repo: 'https://github.com/macatangay-shaine/Final-Project-ML-KRR-1AY2526---Verdantia---EcoCats---G10'
    }
  };

  // Copyright year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobile navigation toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const primaryNav = document.getElementById('primary-nav');

  const setMenuOpen = (open) => {
    if (!menuToggle || !primaryNav) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    primaryNav.classList.toggle('is-open', open);
  };

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!open);
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
  }

  // Case study inspector modal
  const backdrop = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close');
  const modalTag = document.getElementById('modal-tag');
  const modalTitle = document.getElementById('modal-title');
  const modalProblem = document.getElementById('modal-problem');
  const modalRole = document.getElementById('modal-role');
  const modalStack = document.getElementById('modal-stack');
  const modalOutcome = document.getElementById('modal-outcome');
  const modalLive = document.getElementById('modal-live');
  const modalRepo = document.getElementById('modal-repo');
  let lastTrigger = null;

  const openModal = (key, triggerEl) => {
    const study = CASE_STUDIES[key];
    if (!study || !backdrop) return;

    lastTrigger = triggerEl || null;
    modalTag.textContent = study.tag;
    modalTitle.textContent = study.title;
    modalProblem.textContent = study.problem;
    modalRole.textContent = study.role;
    modalStack.textContent = study.stack;
    modalOutcome.textContent = study.outcome;
    modalLive.setAttribute('href', study.live);
    modalRepo.setAttribute('href', study.repo);

    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeModal = () => {
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  };

  document.querySelectorAll('.card-plus-btn').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.project, btn));
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  if (backdrop) {
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) closeModal();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModal();
      setMenuOpen(false);
    }
  });

  // Copy email button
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
        copyStatus.textContent = `Copied ${email}`;
      } catch {
        copyStatus.textContent = `Email: ${email}`;
      }
    });
  }

  // Scroll reveal (progressive enhancement)
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal');
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px 40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
