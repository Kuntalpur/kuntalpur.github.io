/**
 * Kuntalpur Global Skill Center - Shared Component Loader & UI Interactions
 * Fetches header and footer from single source HTML files (partials/header.html & partials/footer.html)
 */
(function () {
  async function loadPartial(targetId, url) {
    const container = document.getElementById(targetId);
    if (!container) return false;
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status} loading ${url}`);
      container.innerHTML = await response.text();
      return true;
    } catch (err) {
      console.warn(`Could not fetch ${url}:`, err);
      return false;
    }
  }

  function highlightActiveNav() {
    const path = window.location.pathname;
    const currentPage = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
    document.querySelectorAll('[data-page]').forEach((link) => {
      if (link.getAttribute('data-page') === currentPage) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  function initNavigation() {
    const toggle = document.getElementById('nav-toggle');
    const nav = document.getElementById('primary-nav');
    if (toggle && nav) {
      toggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(isOpen));
      });
    }

    // Mobile dropdown toggle
    document.querySelectorAll('.nav-dropdown > .nav-link').forEach((link) => {
      link.addEventListener('click', (e) => {
        if (window.innerWidth <= 860) {
          const parent = link.parentElement;
          if (!parent.classList.contains('open')) {
            e.preventDefault();
            parent.classList.add('open');
          }
        }
      });
    });
  }

  function initFooterYear() {
    const yearEl = document.getElementById('footer-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-count'), 10);
          const suffix = el.getAttribute('data-suffix') || '';
          if (isNaN(target)) return;

          let current = 0;
          const step = Math.max(1, Math.ceil(target / 30));
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              el.textContent = `${target}${suffix}`;
              clearInterval(timer);
            } else {
              el.textContent = `${current}${suffix}`;
            }
          }, 30);
          observer.unobserve(el);
        });
      },
      { threshold: 0.35 }
    );

    counters.forEach((c) => observer.observe(c));
  }

  function initContactForm() {
    const form = document.getElementById('involvement-form');
    const status = document.getElementById('form-status');
    if (!form || !status) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('#full-name')?.value.trim() || 'Friend';
      status.textContent = `Thank you, ${name}! Your interest in the Kuntalpur Global Skill Center has been recorded. For direct coordination with Ganatar or the Kuntalpur community team, please reach out via ganatar.org.`;
      status.style.display = 'block';
      form.reset();
    });
  }

  document.addEventListener('DOMContentLoaded', async () => {
    await Promise.all([
      loadPartial('site-header', 'partials/header.html'),
      loadPartial('site-footer', 'partials/footer.html'),
    ]);
    highlightActiveNav();
    initNavigation();
    initFooterYear();
    initCounters();
    initContactForm();
  });
})();
