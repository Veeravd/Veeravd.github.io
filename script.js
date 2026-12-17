(() => {
  'use strict';

  /**
   * Verified GitHub repository & aggregate facts from @researcher's inspection
   * of https://github.com/Veeravd (4 featured public repositories).
   */
  const VERIFIED_PORTFOLIO_DATA = {
    aggregates: {
      featuredRepos: 4,
      totalPublicRepos: 7,
      totalFiles: 86,
      pythonFiles: 39,
      notebookFiles: 22,
      otherFiles: 25,
      totalStars: 3,
      codeFilesTotal: 61,
      pythonFileSharePct: 63.9,
      notebookFileSharePct: 36.1,
      totalLanguageBytes: 11703476,
      pythonBytes: 603002,
      pythonBytePct: 5.15,
      notebookBytes: 11100474,
      notebookBytePct: 94.85,
      note: 'Data-Science .ipynb files include 10.59 MB of embedded notebook outputs.'
    },
    repos: [
      {
        name: 'Automated-insulin-delivery',
        shortName: 'Automated-insulin-delivery',
        url: 'https://github.com/Veeravd/Automated-insulin-delivery',
        stars: 1,
        updated: '2026-12-17',
        totalFiles: 30,
        pythonFiles: 15,
        notebookFiles: 1,
        otherFiles: 14,
        languageSummary: 'Jupyter Notebook 62.72% · Python 37.28%',
        highlight:
          '50 T1D subjects (AZT1D + HUPA-UCM); RandomForest 30-min glycemic zone acc 91.50% (ROC-AUC 0.9712); XGBoost scenario risk acc 91.73% (ROC-AUC 0.9883).'
      },
      {
        name: 'enhanced-longitudinal-brain-tumor-segmentation',
        shortName: 'enhanced-longitudinal-brain-tumor-segmentation',
        url: 'https://github.com/Veeravd/enhanced-longitudinal-brain-tumor-segmentation',
        stars: 1,
        updated: '2026-12-15',
        totalFiles: 30,
        pythonFiles: 23,
        notebookFiles: 0,
        otherFiles: 7,
        languageSummary: 'Python 100.0% (294,365 B)',
        highlight:
          'TCGA-LGG MRI (110 patients, 3,929 slices); HybridCNNTransformerUNet Dice 0.8470 (mean slice 0.8983, IoU 0.7347); ConvLSTM2d future Dice 0.9485 (progression acc 0.9952).'
      },
      {
        name: 'Data-Science',
        shortName: 'Data-Science',
        url: 'https://github.com/Veeravd/Data-Science',
        stars: 1,
        updated: '2026-12-08',
        totalFiles: 22,
        pythonFiles: 0,
        notebookFiles: 21,
        otherFiles: 1,
        languageSummary: 'Jupyter Notebook 100.0% (10,586,098 B)',
        highlight:
          '21 Jupyter Notebooks covering EDA, Hypothesis Testing, Supervised/Unsupervised ML, XGBoost/LightGBM, Neural Networks, RNN, NLP, Time Series, and RecSys.'
      },
      {
        name: 'YouTube_transcripter',
        shortName: 'YouTube_transcripter',
        url: 'https://github.com/Veeravd/YouTube_transcripter',
        stars: 0,
        updated: '2026-12-13',
        totalFiles: 4,
        pythonFiles: 1,
        notebookFiles: 0,
        otherFiles: 3,
        languageSummary: 'Python 100.0% (2,941 B)',
        highlight:
          'Streamlit RAG Q&A using youtube-transcript-api, CharacterTextSplitter (1000/200), gemini-embedding-001, FAISS, and ChatGoogleGenerativeAI.'
      }
    ]
  };

  const SVG_NS = 'http://www.w3.org/2000/svg';

  /**
   * Creates a DOM element with optional className, text, and attributes.
   */
  function createEl(tag, options = {}) {
    const el = document.createElement(tag);
    if (options.className) {
      el.className = options.className;
    }
    if (options.text !== undefined) {
      el.textContent = options.text;
    }
    if (options.attrs) {
      Object.entries(options.attrs).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          el.setAttribute(key, String(value));
        }
      });
    }
    return el;
  }

  /**
   * Creates an SVG element with attributes.
   */
  function createSvgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        el.setAttribute(key, String(value));
      }
    });
    return el;
  }

  /**
   * Builds a horizontal stacked SVG bar sized to fit .analytics-bar-track.
   */
  function createStackedBarSvg(segments, totalScale, ariaLabel) {
    const width = 320;
    const height = 8;

    const svg = createSvgEl('svg', {
      viewBox: `0 0 ${width} ${height}`,
      width: '100%',
      height: '100%',
      preserveAspectRatio: 'none',
      role: 'img',
      'aria-label': ariaLabel
    });
    svg.style.display = 'block';
    svg.style.width = '100%';
    svg.style.height = '100%';

    let currentX = 0;
    segments.forEach((seg) => {
      if (!seg.value || totalScale <= 0) {
        return;
      }
      const segWidth = Math.max(3, (seg.value / totalScale) * width);
      const clampedWidth = Math.min(width - currentX, segWidth);
      if (clampedWidth <= 0) {
        return;
      }
      svg.appendChild(
        createSvgEl('rect', {
          x: currentX.toFixed(2),
          y: 0,
          width: clampedWidth.toFixed(2),
          height,
          fill: seg.color
        })
      );
      currentX += clampedWidth;
    });

    return svg;
  }

  /**
   * 1. Mobile Navigation Toggle
   */
  function initMobileNav() {
    const toggleBtn = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const header = document.querySelector('.site-header');

    if (!toggleBtn || !navMenu) {
      return;
    }

    const navLinks = Array.from(navMenu.querySelectorAll('.nav-link'));

    function setMenuOpen(isOpen) {
      navMenu.classList.toggle('is-open', isOpen);
      toggleBtn.classList.toggle('is-open', isOpen);
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    }

    toggleBtn.addEventListener('click', () => {
      const currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!currentlyOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        setMenuOpen(false);
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        toggleBtn.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (
        toggleBtn.getAttribute('aria-expanded') === 'true' &&
        header &&
        !header.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && toggleBtn.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
      }
    });
  }

  /**
   * 2. Scroll-Spy Highlighting Active Navigation Link
   */
  function initScrollSpy() {
    const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
    if (navLinks.length === 0) {
      return;
    }

    const linkBySectionId = new Map();
    const sections = [];

    navLinks.forEach((link) => {
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') {
        return;
      }
      const section = document.getElementById(hash.slice(1));
      if (section) {
        linkBySectionId.set(section.id, link);
        sections.push(section);
      }
    });

    if (sections.length === 0) {
      return;
    }

    function setActiveLink(sectionId) {
      navLinks.forEach((link) => {
        const isMatch = linkBySectionId.get(sectionId) === link;
        link.classList.toggle('is-active', isMatch);
        if (isMatch) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    function isAtPageBottom() {
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      return docHeight - scrollBottom <= 24;
    }

    function updateActiveByScrollPosition() {
      if (isAtPageBottom()) {
        setActiveLink(sections[sections.length - 1].id);
        return;
      }

      const headerOffset = 120;
      let activeId = sections[0].id;
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= headerOffset) {
          activeId = section.id;
        }
      }
      setActiveLink(activeId);
    }

    if ('IntersectionObserver' in window) {
      const visibleRatios = new Map();

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              visibleRatios.set(entry.target.id, entry.intersectionRatio);
            } else {
              visibleRatios.delete(entry.target.id);
            }
          });

          if (isAtPageBottom()) {
            setActiveLink(sections[sections.length - 1].id);
            return;
          }

          if (visibleRatios.size > 0) {
            let bestId = null;
            let bestScore = -1;
            sections.forEach((section) => {
              const ratio = visibleRatios.get(section.id);
              if (ratio !== undefined && ratio > bestScore) {
                bestScore = ratio;
                bestId = section.id;
              }
            });
            if (bestId) {
              setActiveLink(bestId);
              return;
            }
          }

          updateActiveByScrollPosition();
        },
        {
          rootMargin: '-20% 0px -55% 0px',
          threshold: [0.1, 0.25, 0.5, 0.75]
        }
      );

      sections.forEach((section) => observer.observe(section));
    }

    let scrollTicking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (!scrollTicking) {
          window.requestAnimationFrame(() => {
            updateActiveByScrollPosition();
            scrollTicking = false;
          });
          scrollTicking = true;
        }
      },
      { passive: true }
    );

    updateActiveByScrollPosition();
  }

  /**
   * 3. Smooth Scroll-Reveal Animations
   */
  function initScrollReveal() {
    const revealEls = Array.from(document.querySelectorAll('.reveal'));
    if (revealEls.length === 0) {
      return;
    }

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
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
      {
        threshold: 0.08,
        rootMargin: '0px 0px -32px 0px'
      }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /**
   * 4. Interactive Skills Filter
   */
  function initSkillsFilter() {
    const filterButtons = Array.from(document.querySelectorAll('.filter-btn[data-filter]'));
    const skillTags = Array.from(document.querySelectorAll('.skill-tag[data-category]'));

    if (filterButtons.length === 0 || skillTags.length === 0) {
      return;
    }

    function applyFilter(selectedFilter) {
      filterButtons.forEach((btn) => {
        const isActive = btn.dataset.filter === selectedFilter;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });

      skillTags.forEach((tag) => {
        const matches = selectedFilter === 'all' || tag.dataset.category === selectedFilter;
        tag.classList.toggle('is-hidden', !matches);
        tag.setAttribute('aria-hidden', String(!matches));
      });
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter || 'all';
        applyFilter(filter);
      });
    });

    const initialActive = filterButtons.find((btn) => btn.classList.contains('is-active'));
    applyFilter(initialActive ? initialActive.dataset.filter : 'all');
  }

  /**
   * Fallback clipboard copy for non-secure contexts (e.g., file:// preview).
   */
  function fallbackCopyText(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();

    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    }
    document.body.removeChild(textarea);
    return copied;
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        return fallbackCopyText(text);
      }
    }
    return fallbackCopyText(text);
  }

  /**
   * 5. Copy-to-Clipboard Buttons
   */
  function initCopyButtons() {
    const copyButtons = Array.from(document.querySelectorAll('.copy-btn[data-copy]'));
    if (copyButtons.length === 0) {
      return;
    }

    const timers = new WeakMap();

    copyButtons.forEach((btn) => {
      const originalLabel = btn.textContent.trim() || 'Copy';
      btn.dataset.originalLabel = originalLabel;

      btn.addEventListener('click', async () => {
        const value = btn.dataset.copy;
        if (!value) {
          return;
        }

        const existingTimer = timers.get(btn);
        if (existingTimer) {
          window.clearTimeout(existingTimer);
        }

        const success = await copyToClipboard(value);
        if (success) {
          btn.textContent = 'Copied!';
          btn.classList.add('is-copied');
          btn.setAttribute('data-copied', 'true');
        } else {
          btn.textContent = 'Copy failed';
          btn.classList.remove('is-copied');
          btn.removeAttribute('data-copied');
        }

        const timerId = window.setTimeout(() => {
          btn.textContent = btn.dataset.originalLabel || 'Copy';
          btn.classList.remove('is-copied');
          btn.removeAttribute('data-copied');
          timers.delete(btn);
        }, 2000);

        timers.set(btn, timerId);
      });
    });
  }

  /**
   * 6. Print / Save Resume Button
   */
  function initPrintResume() {
    const printBtn = document.getElementById('print-resume-btn');
    if (!printBtn) {
      return;
    }

    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  /**
   * 7. Contact Form Validation & Mailto Draft Builder
   */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const subjectInput = document.getElementById('contact-subject');
    const messageInput = document.getElementById('contact-message');
    const statusEl = document.getElementById('form-status');

    if (!form || !nameInput || !emailInput || !subjectInput || !messageInput || !statusEl) {
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setStatus(text, type) {
      statusEl.textContent = text;
      statusEl.classList.toggle('is-error', type === 'error');
      statusEl.classList.toggle('is-success', type === 'success');
    }

    function clearFieldErrors() {
      [nameInput, emailInput, subjectInput, messageInput].forEach((field) => {
        field.removeAttribute('aria-invalid');
      });
    }

    [nameInput, emailInput, subjectInput, messageInput].forEach((field) => {
      field.addEventListener('input', () => {
        field.removeAttribute('aria-invalid');
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      clearFieldErrors();

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const subject = subjectInput.value.trim();
      const message = messageInput.value.trim();

      if (!name) {
        nameInput.setAttribute('aria-invalid', 'true');
        setStatus('Please enter your name before opening the email draft.', 'error');
        nameInput.focus();
        return;
      }

      if (!email || !emailPattern.test(email)) {
        emailInput.setAttribute('aria-invalid', 'true');
        setStatus('Please enter a valid email address.', 'error');
        emailInput.focus();
        return;
      }

      if (!subject) {
        subjectInput.setAttribute('aria-invalid', 'true');
        setStatus('Please enter a subject for your email.', 'error');
        subjectInput.focus();
        return;
      }

      if (!message) {
        messageInput.setAttribute('aria-invalid', 'true');
        setStatus('Please enter a message before opening the email draft.', 'error');
        messageInput.focus();
        return;
      }

      const formattedBody = [
        `Name: ${name}`,
        `Email: ${email}`,
        '',
        message
      ].join('\n');

      const mailtoUrl =
        `mailto:veeradusyanth18@gmail.com` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(formattedBody)}`;

      setStatus(
        'Opening your default email client with a pre-filled draft to veeradusyanth18@gmail.com.',
        'success'
      );

      window.location.href = mailtoUrl;
    });
  }

  /**
   * Helper for subtle inline metadata caption in analytics cards.
   */
  function createSubNote(text) {
    const p = createEl('p', { text });
    p.style.fontSize = '0.76rem';
    p.style.color = 'var(--text-muted)';
    p.style.lineHeight = '1.45';
    return p;
  }

  /**
   * 8. Portfolio Data Analysis Renderer (#analytics-charts)
   * Renders strictly verified GitHub metrics from @researcher's post (#8)
   * using the .analytics-* layout classes in style.css.
   */
  function renderPortfolioAnalytics() {
    const container = document.getElementById('analytics-charts');
    if (!container) {
      return;
    }

    container.replaceChildren();
    const { aggregates, repos } = VERIFIED_PORTFOLIO_DATA;
    const panels = createEl('div', { className: 'analytics-panels' });

    // Card 1: Repository File Composition (SVG Stacked Horizontal Bar Chart)
    const repoFilesCard = createEl('section', {
      className: 'analytics-card',
      attrs: { 'aria-label': 'Repository file composition' }
    });
    repoFilesCard.appendChild(
      createEl('h4', { className: 'analytics-card-title', text: 'Repository File Composition (86 Files)' })
    );

    const maxRepoFiles = Math.max(...repos.map((repo) => repo.totalFiles));
    const repoBarList = createEl('div', { className: 'analytics-bar-list' });

    repos.forEach((repo) => {
      const item = createEl('div', { className: 'analytics-bar-item' });

      const meta = createEl('div', { className: 'analytics-bar-meta' });
      const labelLink = createEl('a', {
        className: 'analytics-bar-label',
        text: repo.name,
        attrs: {
          href: repo.url,
          target: '_blank',
          rel: 'noopener noreferrer'
        }
      });
      const valText = `${repo.totalFiles} files (${repo.pythonFiles} .py · ${repo.notebookFiles} .ipynb · ${repo.otherFiles} other)`;
      meta.appendChild(labelLink);
      meta.appendChild(createEl('span', { className: 'analytics-bar-value', text: `${repo.totalFiles} files` }));

      const track = createEl('div', { className: 'analytics-bar-track' });
      track.appendChild(
        createStackedBarSvg(
          [
            { value: repo.pythonFiles, color: '#38bdf8' },
            { value: repo.notebookFiles, color: '#818cf8' },
            { value: repo.otherFiles, color: '#64748b' }
          ],
          maxRepoFiles,
          `${repo.name}: ${valText}`
        )
      );

      item.appendChild(meta);
      item.appendChild(track);
      item.appendChild(
        createSubNote(
          `${valText} · ${repo.stars} ${repo.stars === 1 ? 'star' : 'stars'} · Updated ${repo.updated}`
        )
      );
      repoBarList.appendChild(item);
    });

    repoFilesCard.appendChild(repoBarList);
    repoFilesCard.appendChild(
      createSubNote('Bar segments: Cyan = .py, Indigo = .ipynb, Slate = config/docs/assets.')
    );
    panels.appendChild(repoFilesCard);

    // Card 2: Code File Mix vs. GitHub /languages Byte Mix
    const mixCard = createEl('section', {
      className: 'analytics-card',
      attrs: { 'aria-label': 'Code file mix and GitHub language byte mix' }
    });
    mixCard.appendChild(
      createEl('h4', { className: 'analytics-card-title', text: 'Code Count vs. GitHub Byte Mix' })
    );

    const mixList = createEl('div', { className: 'analytics-bar-list' });

    const mixRows = [
      {
        label: 'Code File Mix (61 code files)',
        value: `${aggregates.pythonFileSharePct}% .py · ${aggregates.notebookFileSharePct}% .ipynb`,
        segments: [
          { value: aggregates.pythonFileSharePct, color: '#38bdf8' },
          { value: aggregates.notebookFileSharePct, color: '#818cf8' }
        ],
        aria: `Code file mix: Python ${aggregates.pythonFileSharePct}%, Jupyter Notebook ${aggregates.notebookFileSharePct}%`,
        note: `${aggregates.pythonFiles} Python (.py) vs. ${aggregates.notebookFiles} Jupyter Notebook (.ipynb) across 4 repos.`
      },
      {
        label: 'GitHub /languages Bytes (11,703,476 B)',
        value: `${aggregates.pythonBytePct}% .py · ${aggregates.notebookBytePct}% .ipynb`,
        segments: [
          { value: aggregates.pythonBytePct, color: '#38bdf8' },
          { value: aggregates.notebookBytePct, color: '#818cf8' }
        ],
        aria: `GitHub languages byte mix: Python ${aggregates.pythonBytePct}% (603,002 B), Jupyter Notebook ${aggregates.notebookBytePct}% (11,100,474 B)`,
        note: `603,002 B Python vs. 11,100,474 B Jupyter Notebook. ${aggregates.note}`
      }
    ];

    mixRows.forEach((row) => {
      const item = createEl('div', { className: 'analytics-bar-item' });
      const meta = createEl('div', { className: 'analytics-bar-meta' });
      meta.appendChild(createEl('span', { className: 'analytics-bar-label', text: row.label }));
      meta.appendChild(createEl('span', { className: 'analytics-bar-value', text: row.value }));

      const track = createEl('div', { className: 'analytics-bar-track' });
      track.appendChild(createStackedBarSvg(row.segments, 100, row.aria));

      item.appendChild(meta);
      item.appendChild(track);
      item.appendChild(createSubNote(row.note));
      mixList.appendChild(item);
    });

    mixCard.appendChild(mixList);
    mixCard.appendChild(
      createSubNote(
        `Profile context: ${aggregates.featuredRepos} featured projects shown out of ${aggregates.totalPublicRepos} public repos on github.com/Veeravd.`
      )
    );
    panels.appendChild(mixCard);

    // Card 3: Verified Model & Evaluation Metrics (from READMEs)
    const modelMetricsCard = createEl('section', {
      className: 'analytics-card',
      attrs: { 'aria-label': 'Verified model evaluation metrics' }
    });
    modelMetricsCard.appendChild(
      createEl('h4', {
        className: 'analytics-card-title',
        text: 'Verified Model Benchmarks (Repo READMEs)'
      })
    );

    const benchList = createEl('div', { className: 'analytics-bar-list' });
    [
      {
        label: 'AID · XGBoost Scenario Risk Acc',
        value: '91.73% (AUC 0.9883)',
        pct: 91.73
      },
      {
        label: 'AID · RandomForest 30-min Zone Acc',
        value: '91.50% (AUC 0.9712)',
        pct: 91.5
      },
      {
        label: 'Brain MRI · ConvLSTM2d Future Dice',
        value: '0.9485 (Prog Acc 99.52%)',
        pct: 94.85
      },
      {
        label: 'Brain MRI · CNN-Transformer Slice Dice',
        value: '0.8983 (Overall 0.8470)',
        pct: 89.83
      }
    ].forEach((metric) => {
      const item = createEl('div', { className: 'analytics-bar-item' });
      const meta = createEl('div', { className: 'analytics-bar-meta' });
      meta.appendChild(createEl('span', { className: 'analytics-bar-label', text: metric.label }));
      meta.appendChild(createEl('span', { className: 'analytics-bar-value', text: metric.value }));

      const track = createEl('div', { className: 'analytics-bar-track' });
      const fill = createEl('div', { className: 'analytics-bar-fill' });
      fill.style.width = `${metric.pct}%`;
      track.appendChild(fill);

      item.appendChild(meta);
      item.appendChild(track);
      benchList.appendChild(item);
    });

    modelMetricsCard.appendChild(benchList);
    modelMetricsCard.appendChild(
      createSubNote(
        'Metrics documented in Automated-insulin-delivery (50 T1D subjects, GroupKFold) and enhanced-longitudinal-brain-tumor-segmentation (TCGA-LGG, 110 patients).'
      )
    );
    panels.appendChild(modelMetricsCard);

    // Card 4: Verified Technical Scope Across All 4 Repos
    const scopeCard = createEl('section', {
      className: 'analytics-card',
      attrs: { 'aria-label': 'Verified repository technical scope' }
    });
    scopeCard.appendChild(
      createEl('h4', { className: 'analytics-card-title', text: 'Verified Technical Scope by Repo' })
    );

    const scopeList = createEl('ul', { className: 'analytics-bar-list' });
    repos.forEach((repo) => {
      const li = createEl('li', { className: 'analytics-bar-item' });
      const titleRow = createEl('div', { className: 'analytics-bar-meta' });
      titleRow.appendChild(
        createEl('span', { className: 'analytics-bar-label', text: repo.shortName })
      );
      titleRow.appendChild(
        createEl('span', { className: 'analytics-bar-value', text: repo.updated })
      );
      li.appendChild(titleRow);
      li.appendChild(createSubNote(repo.highlight));
      scopeList.appendChild(li);
    });

    scopeCard.appendChild(scopeList);
    panels.appendChild(scopeCard);
    container.appendChild(panels);
  }

  /**
   * 9. Resume Preview Modal Controller
   */
  function initResumeModal() {
    const openBtn = document.getElementById('open-resume-modal-btn');
    const modal = document.getElementById('resume-modal');
    const closeBtn = document.getElementById('close-resume-modal-btn');

    if (!openBtn || !modal || !closeBtn) {
      return;
    }

    const backdrop = modal.querySelector('.resume-modal-backdrop');
    const dialog = modal.querySelector('.resume-modal-dialog');
    const printButtons = Array.from(modal.querySelectorAll('.modal-print-btn'));
    const focusableSelector =
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

    let lastFocusedElement = null;

    function isModalOpen() {
      return !modal.hidden;
    }

    function openModal() {
      const activeEl = document.activeElement;
      lastFocusedElement =
        activeEl instanceof HTMLElement &&
        activeEl !== document.body &&
        activeEl !== document.documentElement
          ? activeEl
          : openBtn;
      modal.hidden = false;
      modal.removeAttribute('hidden');
      document.body.classList.add('modal-open');
      openBtn.setAttribute('aria-expanded', 'true');
      if (dialog) {
        dialog.scrollTop = 0;
      }
      closeBtn.focus();
    }

    function closeModal() {
      if (!isModalOpen()) {
        return;
      }
      modal.hidden = true;
      modal.setAttribute('hidden', '');
      document.body.classList.remove('modal-open');
      openBtn.setAttribute('aria-expanded', 'false');
      const targetFocus = lastFocusedElement && document.contains(lastFocusedElement)
        ? lastFocusedElement
        : openBtn;
      targetFocus.focus();
    }

    openBtn.setAttribute('aria-expanded', 'false');
    openBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);

    if (backdrop) {
      backdrop.addEventListener('click', closeModal);
    }

    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });

    printButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        window.print();
      });
    });

    document.addEventListener('keydown', (event) => {
      if (!isModalOpen()) {
        return;
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key === 'Tab') {
        const focusables = Array.from(modal.querySelectorAll(focusableSelector)).filter(
          (el) => el.offsetParent !== null
        );
        if (focusables.length === 0) {
          return;
        }
        const firstEl = focusables[0];
        const lastEl = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === firstEl) {
          event.preventDefault();
          lastEl.focus();
        } else if (!event.shiftKey && document.activeElement === lastEl) {
          event.preventDefault();
          firstEl.focus();
        }
      }
    });
  }

  function initPortfolio() {
    initMobileNav();
    initScrollSpy();
    initScrollReveal();
    initSkillsFilter();
    initCopyButtons();
    initPrintResume();
    initContactForm();
    renderPortfolioAnalytics();
    initResumeModal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPortfolio);
  } else {
    initPortfolio();
  }
})();
