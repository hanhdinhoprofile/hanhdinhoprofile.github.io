/**
 * ============================================================
 * HANH DINH PORTFOLIO — INTERACTIONS & UI CONTROLLER
 * Vanilla ES6+, zero dependencies (uses Lucide icons CDN).
 * ============================================================
 */
(function () {
  'use strict';

  const CONFIG = window.PORTFOLIO_CONFIG || {};
  const PROJECTS = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];

  const THEME_STORAGE_KEY = 'hd-theme';
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Utility helpers
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function stripProtocol(url) {
    return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  }

  /* ========== TOAST NOTIFICATION ========== */
  function showToast(message, type = 'info') {
    const region = $('#toast-region');
    if (!region) return;

    const toast = document.createElement('div');
    toast.className = `toast${type === 'error' ? ' toast--error' : ''}`;
    toast.setAttribute('role', 'status');
    toast.innerHTML = `<span class="toast__dot" aria-hidden="true"></span><span>${escapeHtml(message)}</span>`;
    region.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('is-leaving');
      toast.addEventListener('animationend', () => toast.remove(), { once: true });
    }, 3400);
  }

  /* ========== BIND CONFIG DATA ========== */
  function applyConfigBindings() {
    // Simple text binds
    $$('[data-bind]').forEach((el) => {
      const key = el.getAttribute('data-bind');
      if (CONFIG[key]) {
        el.textContent = CONFIG[key];
      }
    });

    // Optional availability badge (only when explicitly enabled in config.js)
    const badge = $('#availability-badge');
    if (badge) {
      badge.hidden = !CONFIG.showAvailabilityBadge;
    }

    // CV links
    if (CONFIG.cvPath) {
      $$('[data-bind-cv]').forEach((link) => {
        link.setAttribute('href', CONFIG.cvPath);
      });
    }

    // Email links & labels
    const email = CONFIG.email || '';
    const emailLink = $('#contact-email-link');
    if (emailLink) {
      emailLink.textContent = email || 'Chưa cấu hình';
      if (email) {
        emailLink.setAttribute('href', `mailto:${email}`);
      } else {
        emailLink.removeAttribute('href');
      }
    }

    // Social links (no dead href="#" allowed!)
    const socials = CONFIG.socials || {};
    $$('[data-social]').forEach((el) => {
      const key = el.getAttribute('data-social');
      if (key === 'email') {
        if (email) {
          el.setAttribute('href', `mailto:${email}`);
          el.removeAttribute('data-unconfigured');
        } else {
          el.removeAttribute('href');
          el.setAttribute('data-unconfigured', 'true');
          el.addEventListener('click', (e) => {
            e.preventDefault();
            showToast('Email chưa được cấu hình. Hãy cập nhật trong assets/js/config.js.');
          });
        }
        return;
      }

      const url = socials[key];
      const labelEl = $(`[data-social-label="${key}"]`);
      if (url && /^https?:\/\//i.test(url)) {
        el.setAttribute('href', url);
        el.removeAttribute('data-unconfigured');
        if (labelEl) labelEl.textContent = stripProtocol(url);
      } else {
        el.removeAttribute('href');
        el.setAttribute('role', 'button');
        el.setAttribute('tabindex', '0');
        el.setAttribute('data-unconfigured', 'true');
        if (labelEl) labelEl.textContent = 'Chưa cấu hình (config.js)';
        const notify = (e) => {
          e.preventDefault();
          const niceName = key.charAt(0).toUpperCase() + key.slice(1);
          showToast(`${niceName} chưa được cấu hình. Hãy điền đường dẫn trong assets/js/config.js.`);
        };
        el.addEventListener('click', notify);
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') notify(e);
        });
      }
    });

    // Dynamic copyright year
    const yearEl = $('#current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    // Contact form placeholder notice
    const formNote = $('#contact-form-note');
    if (formNote && CONFIG.isEmailPlaceholder) {
      formNote.innerHTML = `<i data-lucide="info" aria-hidden="true"></i><span>Biểu mẫu dùng <code>mailto:</code> để mở ứng dụng email mặc định. Email hiện là dữ liệu mẫu (<code>${escapeHtml(email)}</code>) — hãy thay bằng email thật trong <code>assets/js/config.js</code>.</span>`;
    }
  }

  /* ========== THEME SWITCHER ========== */
  function initTheme() {
    const toggleBtn = $('#theme-toggle');
    const metaTheme = $('#meta-theme-color');

    function setTheme(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      if (metaTheme) {
        metaTheme.setAttribute('content', theme === 'light' ? '#F4F7FA' : '#070B10');
      }
      if (toggleBtn) {
        toggleBtn.setAttribute(
          'aria-label',
          theme === 'light' ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng'
        );
      }
      try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch (e) {}
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        setTheme(current === 'dark' ? 'light' : 'dark');
      });
    }

    // Keep meta label synced on init
    const initial = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    setTheme(initial);
  }

  /* ========== HEADER, SCROLL PROGRESS & ACTIVE SECTION ========== */
  function initNavigation() {
    const header = $('#site-header');
    const progressBar = $('#scroll-progress-bar');
    const navLinks = $$('.nav-link, .mobile-nav-link');
    const sections = $$('main section[id], #experience, #services');

    // Sticky & progress bar
    function onScroll() {
      const scrollY = window.scrollY;
      if (header) {
        header.classList.toggle('is-scrolled', scrollY > 18);
      }
      if (progressBar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
        progressBar.style.width = `${pct}%`;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Active section observer
    if ('IntersectionObserver' in window) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('data-section') === id);
            });
          });
        },
        { rootMargin: '-32% 0px -56% 0px', threshold: 0 }
      );
      sections.forEach((sec) => {
        if (sec.id) sectionObserver.observe(sec);
      });
    }

    // Mobile drawer
    const menuToggle = $('#menu-toggle');
    const drawer = $('#mobile-drawer');
    const drawerBackdrop = $('#mobile-drawer-backdrop');
    const drawerClose = $('#mobile-drawer-close');

    function setDrawer(open) {
      if (!drawer || !menuToggle) return;
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      menuToggle.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('is-locked', open);
    }

    if (menuToggle) {
      menuToggle.addEventListener('click', () => {
        const isOpen = drawer.classList.contains('is-open');
        setDrawer(!isOpen);
      });
    }
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', () => setDrawer(false));
    if (drawerClose) drawerClose.addEventListener('click', () => setDrawer(false));

    $$('.mobile-nav-link, [data-mobile-close]').forEach((el) => {
      el.addEventListener('click', () => setDrawer(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
        setDrawer(false);
      }
    });

    // Back to top button
    const backToTop = $('#back-to-top');
    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* ========== SCROLL REVEAL ========== */
  function initScrollReveal() {
    const items = $$('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ========== SKILLS ACCORDION (MOBILE) ========== */
  function initSkillsAccordion() {
    const cards = $$('[data-skill-card]');
    const mobileQuery = window.matchMedia('(max-width: 767px)');

    function syncAria() {
      cards.forEach((card) => {
        const btn = $('.skill-card__header', card);
        if (!btn) return;
        if (mobileQuery.matches) {
          btn.setAttribute('aria-expanded', String(card.classList.contains('is-open')));
        } else {
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    }

    cards.forEach((card) => {
      const btn = $('.skill-card__header', card);
      if (!btn) return;
      btn.addEventListener('click', () => {
        if (!mobileQuery.matches) return;
        const willOpen = !card.classList.contains('is-open');
        cards.forEach((other) => {
          other.classList.remove('is-open');
          const otherBtn = $('.skill-card__header', other);
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });
        if (willOpen) {
          card.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });

    if (mobileQuery.addEventListener) {
      mobileQuery.addEventListener('change', syncAria);
    }
    syncAria();
  }

  /* ========== PROJECTS RENDERING, FILTERING, CAROUSEL & MODAL ========== */
  function initProjects() {
    const grid = $('#projects-grid');
    const filterContainer = $('#project-filters');
    const prevBtn = $('#projects-prev');
    const nextBtn = $('#projects-next');
    const dotsContainer = $('#projects-dots');
    const modal = $('#project-modal');

    if (!grid) return;

    let currentFilter = 'all';
    let lastTriggerEl = null;

    function renderProjects(filter) {
      currentFilter = filter;
      const filtered = filter === 'all'
        ? PROJECTS
        : PROJECTS.filter((p) => Array.isArray(p.categories) && p.categories.includes(filter));

      if (!filtered.length) {
        grid.innerHTML = `<div class="projects-empty">Chưa có dự án nào trong nhóm này. Hãy bổ sung vào <code>assets/js/projects.js</code>.</div>`;
        updateCarouselDots(0);
        return;
      }

      grid.innerHTML = filtered
        .map((project, idx) => {
          const tags = (project.technologies || [])
            .map((t) => `<li class="project-tech-tag">${escapeHtml(t)}</li>`)
            .join('');

          const demoBtn = project.demoUrl
            ? `<a href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener noreferrer" class="project-action-btn project-action-btn--subtle" aria-label="Live Demo ${escapeHtml(project.title)}"><i data-lucide="external-link" aria-hidden="true"></i><span>Demo</span></a>`
            : '';

          const githubBtn = project.githubUrl
            ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="project-action-btn project-action-btn--subtle" aria-label="Mã nguồn GitHub ${escapeHtml(project.title)}"><i data-lucide="github" aria-hidden="true"></i></a>`
            : '';

          return `
            <article class="project-card is-entering" style="animation-delay: ${idx * 65}ms" data-project-id="${escapeHtml(project.id)}">
              <button type="button" class="project-card__media" data-open-modal="${escapeHtml(project.id)}" aria-label="Xem chi tiết dự án ${escapeHtml(project.title)}">
                <img
                  src="${escapeHtml(project.image)}"
                  alt="${escapeHtml(project.imageAlt || project.title)}"
                  width="640"
                  height="360"
                  loading="lazy"
                  decoding="async"
                >
                <span class="project-card__expand" aria-hidden="true">
                  <i data-lucide="arrow-up-right"></i>
                </span>
              </button>
              <div class="project-card__body">
                <p class="project-card__category">${escapeHtml(project.categoryLabel || '')}</p>
                <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
                <p class="project-card__desc">${escapeHtml(project.description)}</p>
                <p class="project-card__role">${escapeHtml(project.role || '')}</p>
                <ul class="project-card__tech" aria-label="Công nghệ sử dụng">${tags}</ul>
                <div class="project-card__actions">
                  <button type="button" class="project-action-btn project-action-btn--primary" data-open-modal="${escapeHtml(project.id)}">
                    <span>Chi tiết</span>
                    <i data-lucide="eye" aria-hidden="true"></i>
                  </button>
                  ${demoBtn}
                  ${githubBtn}
                </div>
              </div>
            </article>
          `;
        })
        .join('');

      refreshIcons();
      grid.scrollLeft = 0;
      updateCarouselDots(filtered.length);
    }

    function updateCarouselDots(count) {
      if (!dotsContainer) return;
      if (count <= 1) {
        dotsContainer.innerHTML = '';
        return;
      }
      dotsContainer.innerHTML = Array.from({ length: count })
        .map(
          (_, i) =>
            `<button type="button" class="carousel-dot${i === 0 ? ' is-active' : ''}" data-slide="${i}" aria-label="Chuyển tới dự án ${i + 1}"></button>`
        )
        .join('');

      $$('.carousel-dot', dotsContainer).forEach((dot) => {
        dot.addEventListener('click', () => {
          const idx = Number(dot.getAttribute('data-slide'));
          const card = $$('.project-card', grid)[idx];
          if (card) {
            grid.scrollTo({ left: card.offsetLeft - grid.offsetLeft, behavior: 'smooth' });
          }
        });
      });
    }

    // Sync active dot on horizontal scroll (mobile)
    grid.addEventListener(
      'scroll',
      () => {
        const cards = $$('.project-card', grid);
        if (!cards.length || !dotsContainer) return;
        const center = grid.scrollLeft + grid.clientWidth / 2;
        let closestIdx = 0;
        let minDist = Infinity;
        cards.forEach((card, i) => {
          const cardCenter = card.offsetLeft + card.offsetWidth / 2;
          const dist = Math.abs(cardCenter - center);
          if (dist < minDist) {
            minDist = dist;
            closestIdx = i;
          }
        });
        $$('.carousel-dot', dotsContainer).forEach((dot, i) => {
          dot.classList.toggle('is-active', i === closestIdx);
        });
      },
      { passive: true }
    );

    // Carousel arrows
    function scrollCarousel(dir) {
      const card = $('.project-card', grid);
      const step = card ? card.offsetWidth + 16 : 300;
      grid.scrollBy({ left: dir * step, behavior: 'smooth' });
    }
    if (prevBtn) prevBtn.addEventListener('click', () => scrollCarousel(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => scrollCarousel(1));

    // Filter buttons
    if (filterContainer) {
      $$('.filter-btn', filterContainer).forEach((btn) => {
        btn.addEventListener('click', () => {
          const filter = btn.getAttribute('data-filter') || 'all';
          if (filter === currentFilter) return;
          $$('.filter-btn', filterContainer).forEach((b) => {
            const active = b === btn;
            b.classList.toggle('active', active);
            b.setAttribute('aria-pressed', String(active));
          });
          renderProjects(filter);
        });
      });
    }

    // Modal open/close
    function openModal(projectId, trigger) {
      const project = PROJECTS.find((p) => p.id === projectId);
      if (!project || !modal) return;

      lastTriggerEl = trigger || document.activeElement;
      const img = $('#modal-image');
      img.src = project.image;
      img.alt = project.imageAlt || project.title;

      $('#modal-category').textContent = project.categoryLabel || '';
      $('#modal-role').textContent = project.role || '';
      $('#modal-title').textContent = project.title;
      $('#modal-desc').textContent = (project.details && project.details.overview) || project.description;

      const highlightsEl = $('#modal-highlights');
      const highlights = (project.details && project.details.highlights) || [];
      highlightsEl.innerHTML = highlights
        .map((item) => `<li><i data-lucide="check-circle-2" aria-hidden="true"></i>${escapeHtml(item)}</li>`)
        .join('');

      const techEl = $('#modal-tech');
      techEl.innerHTML = (project.technologies || []).map((t) => `<li>${escapeHtml(t)}</li>`).join('');

      const disclaimerEl = $('#modal-disclaimer');
      disclaimerEl.textContent =
        (project.details && project.details.note) ||
        'Dữ liệu khởi tạo — vui lòng cập nhật thông tin dự án trong assets/js/projects.js.';

      const actionsEl = $('#modal-actions');
      const demoAction = project.demoUrl
        ? `<a href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary"><span>Xem Live Demo</span><i data-lucide="external-link" aria-hidden="true"></i></a>`
        : `<button type="button" class="btn btn-outline btn-disabled" aria-disabled="true" data-unconfigured-btn="Live Demo"><span>Live Demo — Đang cập nhật</span><i data-lucide="clock" aria-hidden="true"></i></button>`;

      const repoAction = project.githubUrl
        ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-glass"><i data-lucide="github" aria-hidden="true"></i><span>Xem mã nguồn</span></a>`
        : `<button type="button" class="btn btn-glass btn-disabled" aria-disabled="true" data-unconfigured-btn="GitHub Repository"><i data-lucide="github" aria-hidden="true"></i><span>GitHub — Đang cập nhật</span></button>`;

      actionsEl.innerHTML = `${demoAction}${repoAction}`;

      $$('[data-unconfigured-btn]', actionsEl).forEach((b) => {
        b.addEventListener('click', () => {
          showToast(`${b.getAttribute('data-unconfigured-btn')} chưa được gắn link trong assets/js/projects.js.`);
        });
      });

      refreshIcons();
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-locked');

      const closeBtn = $('.modal__close', modal);
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      if (!modal || !modal.classList.contains('is-open')) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-locked');
      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus();
      }
    }

    grid.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-modal]');
      if (trigger) {
        openModal(trigger.getAttribute('data-open-modal'), trigger);
      }
    });

    if (modal) {
      $$('[data-modal-close]', modal).forEach((el) => {
        el.addEventListener('click', closeModal);
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) {
          closeModal();
        }
      });
    }

    renderProjects('all');
  }

  /* ========== COPY EMAIL ========== */
  function initCopyEmail() {
    const copyBtn = $('#copy-email-btn');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', async () => {
      const email = CONFIG.email;
      if (!email) {
        showToast('Email chưa được cấu hình trong assets/js/config.js.', 'error');
        return;
      }

      let copied = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
          copied = true;
        }
      } catch (e) {
        copied = false;
      }

      if (!copied) {
        // Fallback for file:// or non-secure context
        const helper = document.createElement('textarea');
        helper.value = email;
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        try {
          copied = document.execCommand('copy');
        } catch (e) {
          copied = false;
        }
        helper.remove();
      }

      if (copied) {
        const label = $('span', copyBtn);
        if (label) {
          label.textContent = 'Copied!';
          setTimeout(() => (label.textContent = 'Copy'), 1800);
        }
        showToast(`Đã sao chép email: ${email}`);
      } else {
        showToast(`Không thể tự động sao chép. Email: ${email}`, 'error');
      }
    });
  }

  /* ========== CONTACT FORM (VALIDATED MAILTO) ========== */
  function initContactForm() {
    const form = $('#contact-form');
    if (!form) return;

    const fields = {
      name: $('#contact-name'),
      email: $('#contact-email'),
      subject: $('#contact-subject'),
      message: $('#contact-message')
    };

    const errors = {
      name: $('#error-name'),
      email: $('#error-email'),
      subject: $('#error-subject'),
      message: $('#error-message')
    };

    function setError(key, msg) {
      if (fields[key]) fields[key].classList.toggle('is-invalid', Boolean(msg));
      if (errors[key]) errors[key].textContent = msg || '';
    }

    function validateField(key) {
      const val = fields[key] ? fields[key].value.trim() : '';
      if (key === 'name') {
        if (val.length < 2) {
          setError(key, 'Vui lòng nhập họ và tên (tối thiểu 2 ký tự).');
          return false;
        }
      } else if (key === 'email') {
        if (!EMAIL_REGEX.test(val)) {
          setError(key, 'Vui lòng nhập địa chỉ email hợp lệ.');
          return false;
        }
      } else if (key === 'subject') {
        if (val.length < 3) {
          setError(key, 'Vui lòng nhập chủ đề tin nhắn.');
          return false;
        }
      } else if (key === 'message') {
        if (val.length < 10) {
          setError(key, 'Vui lòng nhập nội dung (tối thiểu 10 ký tự).');
          return false;
        }
      }
      setError(key, '');
      return true;
    }

    Object.keys(fields).forEach((key) => {
      if (!fields[key]) return;
      fields[key].addEventListener('blur', () => validateField(key));
      fields[key].addEventListener('input', () => {
        if (fields[key].classList.contains('is-invalid')) {
          validateField(key);
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const valid = Object.keys(fields).map((key) => validateField(key)).every(Boolean);
      if (!valid) {
        const firstInvalid = Object.keys(fields).find((key) => fields[key].classList.contains('is-invalid'));
        if (firstInvalid && fields[firstInvalid]) fields[firstInvalid].focus();
        showToast('Vui lòng kiểm tra lại thông tin đã nhập.', 'error');
        return;
      }

      const targetEmail = CONFIG.email;
      if (!targetEmail) {
        showToast('Email nhận tin chưa được cấu hình trong assets/js/config.js.', 'error');
        return;
      }

      const name = fields.name.value.trim();
      const senderEmail = fields.email.value.trim();
      const subject = fields.subject.value.trim();
      const message = fields.message.value.trim();

      const mailBody = [
        `Xin chào ${CONFIG.brandName || 'Hạnh Đinho'},`,
        '',
        message,
        '',
        '---',
        `Người gửi: ${name}`,
        `Email liên hệ: ${senderEmail}`
      ].join('\n');

      const mailtoUrl = `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(
        `[Portfolio] ${subject}`
      )}&body=${encodeURIComponent(mailBody)}`;

      // Trigger default mail app — never fake server success
      window.location.href = mailtoUrl;
      showToast('Đang mở ứng dụng email mặc định với nội dung bạn đã soạn.');
    });
  }

  /* ========== SUBTLE HERO PARTICLES ========== */
  function initHeroParticles() {
    const canvas = $('#hero-particles');
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = null;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = canvas.width = Math.max(1, Math.floor(rect.width));
      height = canvas.height = Math.max(1, Math.floor(rect.height));
      const count = width < 768 ? 16 : 30;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.6 + 0.6,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        a: Math.random() * 0.45 + 0.15
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const rgb = isLight ? '11, 159, 92' : '56, 229, 140';

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${p.a})`;
        ctx.fill();
      });

      rafId = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        draw();
      }
    });
  }

  /* ========== BOOT ========== */
  document.addEventListener('DOMContentLoaded', () => {
    applyConfigBindings();
    initTheme();
    initNavigation();
    initSkillsAccordion();
    initProjects();
    initCopyEmail();
    initContactForm();
    initScrollReveal();
    initHeroParticles();
    refreshIcons();
  });
})();

