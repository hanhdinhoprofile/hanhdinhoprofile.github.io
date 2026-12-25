/**
 * ============================================================
 * HANH DINH PORTFOLIO — INTERACTIONS & UI CONTROLLER
 * Vanilla ES6+, zero dependencies (uses Lucide icons CDN).
 * Hỗ trợ song ngữ VI (mặc định) / EN và Dark / Light mode.
 * ============================================================
 */
(function () {
  'use strict';

  const CONFIG = window.PORTFOLIO_CONFIG || {};
  const PROJECTS = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  const I18N = window.PORTFOLIO_I18N || {};

  const THEME_STORAGE_KEY = 'hd-theme';
  const LANG_STORAGE_KEY = 'hd-lang';
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  let currentLang = getSavedLang();
  let currentProjectFilter = 'all';
  let openModalProjectId = null;

  // Utility helpers
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function getSavedLang() {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'en' ? 'en' : 'vi';
    } catch (e) {
      return 'vi';
    }
  }

  function dict(lang = currentLang) {
    return I18N[lang] || I18N.vi || {};
  }

  function lookup(path, lang = currentLang) {
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), dict(lang));
  }

  function getLocalizedProject(project) {
    if (currentLang === 'en' && project.en) {
      return {
        ...project,
        description: project.en.description || project.description,
        imageAlt: project.en.imageAlt || project.imageAlt,
        categoryLabel: project.en.categoryLabel || project.categoryLabel,
        role: project.en.role || project.role,
        details: {
          ...(project.details || {}),
          ...(project.en.details || {})
        }
      };
    }
    return project;
  }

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
    $$('[data-bind]').forEach((el) => {
      const key = el.getAttribute('data-bind');
      if (CONFIG[key]) {
        el.textContent = CONFIG[key];
      }
    });

    const badge = $('#availability-badge');
    if (badge) {
      badge.hidden = !CONFIG.showAvailabilityBadge;
    }

    const email = CONFIG.email || '';
    const phone = CONFIG.phone || '';
    const phoneHref = phone.replace(/[^\d+]/g, '');
    const emailLink = $('#contact-email-link');
    if (emailLink) {
      emailLink.textContent = email || lookup('contact.notConfigured') || 'Chưa cấu hình';
      if (email) {
        emailLink.setAttribute('href', `mailto:${email}`);
      } else {
        emailLink.removeAttribute('href');
      }
    }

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
          if (!el.dataset.boundUnconfigured) {
            el.dataset.boundUnconfigured = 'true';
            el.addEventListener('click', (e) => {
              e.preventDefault();
              showToast(lookup('toasts.emailUnconfigured'));
            });
          }
        }
        return;
      }

      if (key === 'phone') {
        const phoneLabelEl = $('[data-social-label="phone"]');
        if (phone && phoneHref) {
          el.setAttribute('href', `tel:${phoneHref}`);
          el.removeAttribute('data-unconfigured');
          if (phoneLabelEl) phoneLabelEl.textContent = phone;
        } else {
          el.removeAttribute('href');
          el.setAttribute('data-unconfigured', 'true');
          if (phoneLabelEl) phoneLabelEl.textContent = lookup('contact.notConfiguredHint') || 'Chưa cấu hình (config.js)';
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
        if (labelEl) labelEl.textContent = lookup('contact.notConfiguredHint') || 'Chưa cấu hình (config.js)';
        if (!el.dataset.boundUnconfigured) {
          el.dataset.boundUnconfigured = 'true';
          const notify = (e) => {
            e.preventDefault();
            const niceName = key.charAt(0).toUpperCase() + key.slice(1);
            const fn = lookup('toasts.socialUnconfigured');
            showToast(typeof fn === 'function' ? fn(niceName) : `${niceName} not configured.`);
          };
          el.addEventListener('click', notify);
          el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') notify(e);
          });
        }
      }
    });

    const yearEl = $('#current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    updateFormNote();
  }

  function updateFormNote() {
    const formNote = $('#contact-form-note');
    if (!formNote) return;
    const email = CONFIG.email || '';
    const htmlFn = lookup('contact.formNotePlaceholderHtml');
    const htmlText = CONFIG.isEmailPlaceholder && typeof htmlFn === 'function'
      ? htmlFn(escapeHtml(email))
      : lookup('contact.formNoteHtml') || '';
    formNote.innerHTML = `<i data-lucide="info" aria-hidden="true"></i><span>${htmlText}</span>`;
  }

  /* ========== LANGUAGE SWITCHER (VI / EN) ========== */
  let rerenderProjectsFn = null;
  let updateModalContentFn = null;

  function applyLanguage(lang, persist = true) {
    currentLang = lang === 'en' ? 'en' : 'vi';
    document.documentElement.setAttribute('lang', currentLang);

    if (persist) {
      try {
        localStorage.setItem(LANG_STORAGE_KEY, currentLang);
      } catch (e) {}
    }

    // Update <title> & meta description
    const metaTitle = lookup('meta.title');
    if (metaTitle) document.title = metaTitle;
    const metaDesc = $('meta[name="description"]');
    if (metaDesc) {
      const desc = lookup('meta.description');
      if (desc) metaDesc.setAttribute('content', desc);
    }

    // Text content bindings
    $$('[data-i18n]').forEach((el) => {
      const val = lookup(el.getAttribute('data-i18n'));
      if (typeof val === 'string') {
        el.textContent = val;
      }
    });

    // Placeholder bindings
    $$('[data-i18n-placeholder]').forEach((el) => {
      const val = lookup(el.getAttribute('data-i18n-placeholder'));
      if (typeof val === 'string') {
        el.setAttribute('placeholder', val);
      }
    });

    // Aria-label bindings
    $$('[data-i18n-aria]').forEach((el) => {
      const val = lookup(el.getAttribute('data-i18n-aria'));
      if (typeof val === 'string') {
        el.setAttribute('aria-label', val);
      }
    });

    // Alt text bindings
    $$('[data-i18n-alt]').forEach((el) => {
      const val = lookup(el.getAttribute('data-i18n-alt'));
      if (typeof val === 'string') {
        el.setAttribute('alt', val);
      }
    });

    // Keep job period synced cleanly in VI/EN
    const periodEl = $('[data-bind="currentJobPeriod"]');
    if (periodEl) {
      const cfgPeriod = CONFIG.currentJobPeriod || '';
      if (currentLang === 'en' && cfgPeriod.includes('Hiện tại')) {
        periodEl.textContent = cfgPeriod
          .replace('[Tháng/Năm bắt đầu]', '[Start Month/Year]')
          .replace('năm kinh nghiệm', 'years experience')
          .replace('Hiện tại', 'Present');
      } else {
        periodEl.textContent = cfgPeriod || lookup('exp.jobPeriodFallback');
      }
    }

    // Update unconfigured social labels
    const socials = CONFIG.socials || {};
    $$('[data-social-label]').forEach((labelEl) => {
      const key = labelEl.getAttribute('data-social-label');
      if (key === 'phone') {
        labelEl.textContent = CONFIG.phone || lookup('contact.notConfiguredHint');
        return;
      }
      if (!socials[key]) {
        labelEl.textContent = lookup('contact.notConfiguredHint');
      }
    });

    // Update active state on VI / EN switcher controls (header & mobile drawer)
    $$('[data-lang-option]').forEach((btn) => {
      const active = btn.getAttribute('data-lang-option') === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    // Sync theme toggle aria-label in active language
    updateThemeAria();

    // Update mailto note
    updateFormNote();

    // Refresh any currently visible validation messages
    $$('#contact-form .is-invalid').forEach((input) => {
      const id = input.id.replace('contact-', '');
      const errEl = $(`#error-${id}`);
      const msg = lookup(`validation.${id}`);
      if (errEl && msg) errEl.textContent = msg;
    });

    // Re-render project cards and modal (if open)
    if (typeof rerenderProjectsFn === 'function') {
      rerenderProjectsFn(currentProjectFilter);
    }
    if (openModalProjectId && typeof updateModalContentFn === 'function') {
      updateModalContentFn(openModalProjectId);
    }

    refreshIcons();
  }

  function initLanguage() {
    $$('[data-lang-option]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.getAttribute('data-lang-option');
        if (nextLang && nextLang !== currentLang) {
          applyLanguage(nextLang, true);
        }
      });
    });
  }

  /* ========== THEME SWITCHER ========== */
  function updateThemeAria() {
    const toggleBtn = $('#theme-toggle');
    if (!toggleBtn) return;
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const label = lookup(isLight ? 'aria.themeToDark' : 'aria.themeToLight');
    if (label) {
      toggleBtn.setAttribute('aria-label', label);
      toggleBtn.setAttribute('title', label);
    }
  }

  function initTheme() {
    const toggleBtn = $('#theme-toggle');
    const metaTheme = $('#meta-theme-color');

    function setTheme(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      if (metaTheme) {
        metaTheme.setAttribute('content', theme === 'light' ? '#F4F7FA' : '#070B10');
      }
      updateThemeAria();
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

    const initial = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    setTheme(initial);
  }

  /* ========== HEADER, SCROLL PROGRESS & ACTIVE SECTION ========== */
  function initNavigation() {
    const header = $('#site-header');
    const progressBar = $('#scroll-progress-bar');
    const floatingTopBtn = $('#floating-top-btn');
    const floatingTopProgress = $('#floating-top-progress');
    const ringCircumference = 2 * Math.PI * 22;
    const navLinks = $$('.nav-link, .mobile-nav-link');
    const sections = $$('main section[id]');

    function onScroll() {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

      if (header) {
        header.classList.toggle('is-scrolled', scrollY > 18);
      }
      if (progressBar) {
        progressBar.style.width = `${pct}%`;
      }
      if (floatingTopBtn) {
        floatingTopBtn.classList.toggle('is-visible', scrollY > 360);
      }
      if (floatingTopProgress) {
        floatingTopProgress.style.strokeDashoffset = `${ringCircumference * (1 - pct / 100)}`;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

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
        setDrawer(!drawer.classList.contains('is-open'));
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

    const backToTop = $('#back-to-top');
    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
    if (floatingTopBtn) {
      floatingTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* ========== SCROLL REVEAL & MOTION POLISH ========== */
  function initMotionPolish() {
    // Assign stagger indices to hero pills & social icons for cascading load entrance
    $$('.hero-solutions__list .solution-pill').forEach((el, i) => {
      el.style.setProperty('--i', String(i));
    });
    $$('.social-row .social-btn').forEach((el, i) => {
      el.style.setProperty('--i', String(i));
    });

    // Apply directional reveal variants for cinematic scroll entrances
    $$('.about-bio, .timeline').forEach((el) => el.classList.add('reveal--left'));
    $$('.about-media, .about-facts').forEach((el) => el.classList.add('reveal--right'));
    $$('.contact-shell, .service-visual').forEach((el) => el.classList.add('reveal--zoom'));

    // Subtle cursor-following emerald spotlight on interactive cards (desktop only)
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const spotlightCards = $$('.skill-card, .service-card, .fact-item, .timeline-card, .contact-card');
      spotlightCards.forEach((card) => {
        card.addEventListener(
          'pointermove',
          (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            card.style.setProperty('--mx', `${x.toFixed(1)}%`);
            card.style.setProperty('--my', `${y.toFixed(1)}%`);
          },
          { passive: true }
        );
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
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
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
        btn.setAttribute('aria-expanded', mobileQuery.matches ? String(card.classList.contains('is-open')) : 'true');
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
    const modal = $('#project-modal');

    if (!grid) return;

    let lastTriggerEl = null;
    let stackRafId = null;

    function updateStackDepth() {
      stackRafId = null;
      const items = $$('.project-stack-item', grid);
      if (!items.length) return;

      const baseTop = parseFloat(getComputedStyle(items[0]).top) || 88;
      const stepPx = items.length > 1
        ? Math.max((parseFloat(getComputedStyle(items[1]).top) || baseTop + 20) - baseTop, 10)
        : 20;

      const gridRect = grid.getBoundingClientRect();
      const padBottom = parseFloat(getComputedStyle(grid).paddingBottom) || 0;
      const contentBottom = gridRect.bottom - padBottom;

      const stickyTops = items.map((item, idx) => parseFloat(getComputedStyle(item).top) || baseTop + idx * stepPx);
      const rects = items.map((item) => item.getBoundingClientRect());
      const heights = items.map((item, idx) => item.offsetHeight || rects[idx].height || 360);

      // Keep the entire stacked deck locked in order as it exits upward past the container bottom
      let exitBottom = 0;
      for (let i = 0; i < items.length; i += 1) {
        exitBottom = Math.max(exitBottom, stickyTops[i] + heights[i]);
      }
      const exitShift = Math.max(0, exitBottom - contentBottom);
      const exitYs = items.map((_, i) => {
        if (exitShift <= 0) return 0;
        const desiredTop = stickyTops[i] - exitShift;
        return Math.min(0, desiredTop - rects[i].top);
      });

      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      for (let i = 0; i < items.length; i += 1) {
        const card = $('.project-card', items[i]);
        if (!card) continue;

        card.style.setProperty('--stack-exit', `${exitYs[i].toFixed(2)}px`);

        if (reduceMotion) {
          card.style.setProperty('--stack-scale', '1');
          card.style.setProperty('--stack-dim', '0');
          continue;
        }

        let coveredDepth = 0;
        const visualTopI = rects[i].top + exitYs[i];
        const visualBottomI = visualTopI + heights[i];
        const travel = Math.max(heights[i] - stepPx, 120);

        for (let j = i + 1; j < items.length; j += 1) {
          const visualTopJ = rects[j].top + exitYs[j];
          const stickyTopJ = stickyTops[j];
          // Progress from 0 (when card j starts overlapping card i) to 1 (when card j hits its sticky offset)
          if (visualTopJ < visualBottomI) {
            const p = (visualBottomI - visualTopJ) / Math.max(visualBottomI - stickyTopJ, travel);
            coveredDepth += Math.max(0, Math.min(1, p));
          }
        }

        const scale = 1 - Math.min(coveredDepth * 0.015, 0.1);
        const dim = Math.min(coveredDepth * 0.05, 0.28);
        card.style.setProperty('--stack-scale', scale.toFixed(4));
        card.style.setProperty('--stack-dim', dim.toFixed(3));
      }
    }

    function scheduleStackUpdate() {
      if (stackRafId !== null) return;
      stackRafId = window.requestAnimationFrame(updateStackDepth);
    }

    function renderProjects(filter) {
      currentProjectFilter = filter;
      const filtered = filter === 'all'
        ? PROJECTS
        : PROJECTS.filter((p) => Array.isArray(p.categories) && p.categories.includes(filter));

      if (!filtered.length) {
        grid.innerHTML = `<div class="projects-empty">${escapeHtml(lookup('projects.empty'))}</div>`;
        return;
      }

      const demoLabel = lookup('projects.demoBtn');

      grid.innerHTML = filtered
        .map((rawProject, idx) => {
          const project = getLocalizedProject(rawProject);
          const num = String(idx + 1).padStart(2, '0');
          const overview = (project.details && project.details.overview) || project.description;
          const highlights = (project.details && project.details.highlights) || [];

          const highlightsHtml = highlights.length
            ? `<ul class="project-card__highlights">${highlights
                .map((item) => `<li><i data-lucide="check-circle-2" aria-hidden="true"></i><span>${escapeHtml(item)}</span></li>`)
                .join('')}</ul>`
            : '';

          const demoBtn = project.demoUrl
            ? `<a href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener noreferrer" class="project-action-btn project-action-btn--primary" aria-label="${escapeHtml(demoLabel)} ${escapeHtml(project.title)}"><i data-lucide="external-link" aria-hidden="true"></i><span>${escapeHtml(demoLabel)}</span></a>`
            : '';

          const githubBtn = project.githubUrl
            ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="project-action-btn project-action-btn--subtle" aria-label="GitHub ${escapeHtml(project.title)}"><i data-lucide="github" aria-hidden="true"></i><span>GitHub</span></a>`
            : '';

          const actionsHtml = `<div class="project-card__actions">
            <button type="button" class="project-action-btn" data-open-modal="${escapeHtml(project.id)}" aria-haspopup="dialog">
              ${escapeHtml(lookup('projects.detailBtn'))} <i data-lucide="arrow-up-right" aria-hidden="true"></i>
            </button>${demoBtn}${githubBtn}
          </div>`;

          return `
            <article class="project-stack-item is-entering" style="--stack-idx: ${idx}; animation-delay: ${Math.min(idx * 45, 270)}ms" data-project-id="${escapeHtml(project.id)}">
              <div class="project-card">
                <button type="button" class="project-card__peek" data-scroll-stack="${idx}" aria-label="${escapeHtml(project.title)}">
                  <span class="project-card__num">${num}</span>
                  <span class="project-card__peek-title">${escapeHtml(project.title)}</span>
                  <span class="project-card__peek-cat">${escapeHtml(project.categoryLabel || '')}</span>
                </button>
                <div class="project-card__layout">
                  <div class="project-card__body">
                    <p class="project-card__category">${escapeHtml(project.categoryLabel || '')}</p>
                    <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
                    <p class="project-card__desc">${escapeHtml(overview)}</p>
                    ${highlightsHtml}
                    ${actionsHtml}
                  </div>
                  <div class="project-card__media">
                    <img
                      src="${escapeHtml(project.image)}"
                      alt="${escapeHtml(project.imageAlt || project.title)}"
                      width="800"
                      height="450"
                      loading="${idx < 2 ? 'eager' : 'lazy'}"
                      decoding="async"
                    >
                  </div>
                </div>
              </div>
            </article>
          `;
        })
        .join('');

      refreshIcons();
      scheduleStackUpdate();
    }

    rerenderProjectsFn = renderProjects;

    window.addEventListener('scroll', scheduleStackUpdate, { passive: true });
    window.addEventListener('resize', scheduleStackUpdate, { passive: true });

    grid.addEventListener('click', (e) => {
      const peekBtn = e.target.closest('[data-scroll-stack]');
      if (!peekBtn) return;
      const idx = Number(peekBtn.getAttribute('data-scroll-stack'));
      const items = $$('.project-stack-item', grid);
      if (Number.isNaN(idx) || idx < 0 || idx >= items.length) return;

      const gridRect = grid.getBoundingClientRect();
      const gridTopDoc = gridRect.top + window.scrollY;
      const gap = parseFloat(getComputedStyle(grid).rowGap) || 0;
      let naturalOffset = 0;
      for (let k = 0; k < idx; k += 1) {
        naturalOffset += items[k].offsetHeight + gap;
      }
      const itemStickyTop = parseFloat(getComputedStyle(items[idx]).top) || 88;
      const targetScrollY = Math.max(0, gridTopDoc + naturalOffset - itemStickyTop);
      window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
    });

    if (filterContainer) {
      $$('.filter-btn', filterContainer).forEach((btn) => {
        btn.addEventListener('click', () => {
          const filter = btn.getAttribute('data-filter') || 'all';
          if (filter === currentProjectFilter) return;
          $$('.filter-btn', filterContainer).forEach((b) => {
            const active = b === btn;
            b.classList.toggle('active', active);
            b.setAttribute('aria-pressed', String(active));
          });
          renderProjects(filter);
        });
      });
    }

    function populateModal(projectId) {
      const rawProject = PROJECTS.find((p) => p.id === projectId);
      if (!rawProject || !modal) return false;
      const project = getLocalizedProject(rawProject);

      const img = $('#modal-image');
      img.src = project.image;
      img.alt = project.imageAlt || project.title;

      $('#modal-category').textContent = project.categoryLabel || '';
      $('#modal-role').textContent = project.role || '';
      $('#modal-title').textContent = project.title;
      $('#modal-desc').textContent = (project.details && project.details.overview) || project.description;

      const highlights = (project.details && project.details.highlights) || [];
      $('#modal-highlights').innerHTML = highlights
        .map((item) => `<li><i data-lucide="check-circle-2" aria-hidden="true"></i>${escapeHtml(item)}</li>`)
        .join('');

      $('#modal-tech').innerHTML = (project.technologies || []).map((t) => `<li>${escapeHtml(t)}</li>`).join('');

      const note = $('#modal-disclaimer');
      note.textContent = project.details?.note || '';
      note.hidden = !note.textContent;
      $('#modal-role').hidden = !project.role;

      const actionsEl = $('#modal-actions');
      const demoAction = project.demoUrl
        ? `<a href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary"><span>${escapeHtml(lookup('projects.modalDemoLive'))}</span><i data-lucide="external-link" aria-hidden="true"></i></a>`
        : '';

      const repoAction = project.githubUrl
        ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-glass"><i data-lucide="github" aria-hidden="true"></i><span>${escapeHtml(lookup('projects.modalRepoLive'))}</span></a>`
        : '';

      actionsEl.innerHTML = demoAction + repoAction;
      const inquiry = document.createElement('a');
      inquiry.className = 'btn btn-primary';
      inquiry.href = CONFIG.socials.zalo;
      inquiry.target = '_blank';
      inquiry.rel = 'noopener';
      inquiry.textContent = lookup('client.similar');
      actionsEl.append(inquiry);
      refreshIcons();
      return true;
    }

    updateModalContentFn = populateModal;

    function openModal(projectId, trigger) {
      if (!populateModal(projectId)) return;
      openModalProjectId = projectId;
      lastTriggerEl = trigger || document.activeElement;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-locked');
      const closeBtn = $('.modal__close', modal);
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      if (!modal || !modal.classList.contains('is-open')) return;
      openModalProjectId = null;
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
        showToast(lookup('toasts.emailUnconfigured'), 'error');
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
          label.textContent = lookup('contact.copied');
          setTimeout(() => (label.textContent = lookup('contact.copy')), 1800);
        }
        const fn = lookup('toasts.emailCopied');
        showToast(typeof fn === 'function' ? fn(email) : email);
      } else {
        const fn = lookup('toasts.emailCopyFail');
        showToast(typeof fn === 'function' ? fn(email) : email, 'error');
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
      message: $('#contact-message')
    };

    const errors = {
      name: $('#error-name'),
      email: $('#error-email'),
      message: $('#error-message')
    };

    function setError(key, msg) {
      if (fields[key]) fields[key].classList.toggle('is-invalid', Boolean(msg));
      if (errors[key]) errors[key].textContent = msg || '';
    }

    function validateField(key) {
      const val = fields[key] ? fields[key].value.trim() : '';
      if (key === 'name' && val.length < 2) {
        setError(key, lookup('validation.name'));
        return false;
      }
      if (key === 'email' && !EMAIL_REGEX.test(val)) {
        setError(key, lookup('validation.email'));
        return false;
      }
      if (key === 'message' && val.length < 10) {
        setError(key, lookup('validation.message'));
        return false;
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
        showToast(lookup('validation.checkForm'), 'error');
        return;
      }

      const targetEmail = CONFIG.email;
      if (!targetEmail) {
        showToast(lookup('toasts.emailReceiverUnconfigured'), 'error');
        return;
      }

      const name = fields.name.value.trim();
      const senderEmail = fields.email.value.trim();
      const subject = lookup('client.subject');
      const message = fields.message.value.trim();

      const greetFn = lookup('mail.greeting');
      const mailBody = [
        typeof greetFn === 'function' ? greetFn(CONFIG.brandName || 'Hạnh Đinho') : `Hi ${CONFIG.brandName || 'Hanh Dinh'},`,
        '',
        message,
        '',
        '---',
        `${lookup('mail.sender')}: ${name}`,
        `${lookup('mail.senderEmail')}: ${senderEmail}`
      ].join('\n');

      const mailtoUrl = `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(
        `[Portfolio] ${subject}`
      )}&body=${encodeURIComponent(mailBody)}`;

      window.location.href = mailtoUrl;
      showToast(lookup('toasts.openingMail'));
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
    initMotionPolish();
    initScrollReveal();
    initHeroParticles();
    initLanguage();
    applyLanguage(currentLang, false);
  });
})();
