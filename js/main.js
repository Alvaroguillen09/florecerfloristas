/* ============================================================
   FLORECERFLORISTAS — main.js
   ============================================================ */

'use strict';

/* -------- Scroll Progress Bar -------- */
const scrollBar = document.getElementById('scroll-progress');

function updateScrollProgress() {
  if (!scrollBar) return;
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  scrollBar.style.width = docHeight > 0 ? (scrollTop / docHeight * 100) + '%' : '0%';
}

/* -------- Navigation -------- */
const nav = document.getElementById('main-nav');

function updateNav() {
  if (!nav) return;
  nav.classList.toggle('scrolled', window.scrollY > 40);
}

/* Active nav link */
function setActiveNavLink() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(link => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === path);
  });
}

/* Mobile burger */
const burger = document.querySelector('.nav__burger');
const drawer = document.querySelector('.nav__drawer');

function toggleDrawer() {
  if (!burger || !drawer) return;
  const isOpen = drawer.classList.toggle('open');
  burger.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
  burger.setAttribute('aria-expanded', String(isOpen));
}

function closeDrawer() {
  if (!drawer || !burger) return;
  drawer.classList.remove('open');
  burger.classList.remove('open');
  document.body.style.overflow = '';
  burger.setAttribute('aria-expanded', 'false');
}

/* -------- Scroll-triggered Reveal -------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: '0px 0px -48px 0px' }
);

function initReveal() {
  document.querySelectorAll('.reveal, .reveal--left, .reveal--right, .reveal--scale').forEach(el => {
    revealObserver.observe(el);
  });
}

/* -------- Cookie Banner -------- */
function initCookieBanner() {
  const banner = document.getElementById('cookie-banner');
  const acceptBtn = document.getElementById('cookie-accept');
  const rejectBtn = document.getElementById('cookie-reject');

  if (!banner) return;

  if (!localStorage.getItem('florecer_cookies')) {
    setTimeout(() => banner.classList.add('show'), 1500);
  }

  function dismissBanner() {
    banner.classList.remove('show');
    setTimeout(() => banner.remove(), 500);
  }

  acceptBtn?.addEventListener('click', () => {
    localStorage.setItem('florecer_cookies', 'accepted');
    dismissBanner();
  });

  rejectBtn?.addEventListener('click', () => {
    localStorage.setItem('florecer_cookies', 'rejected');
    dismissBanner();
  });
}

/* -------- FAQ Accordion -------- */
function initFAQ() {
  document.querySelectorAll('.faq-item__q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item.open').forEach(el => {
        if (el !== item) el.classList.remove('open');
      });

      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });
}

/* -------- FAQ Sidebar Navigation -------- */
function initFAQNav() {
  const navItems = document.querySelectorAll('.faq-nav__item');
  const groups = document.querySelectorAll('.faq-group');

  if (!navItems.length) return;

  navItems.forEach((item, i) => {
    item.addEventListener('click', () => {
      navItems.forEach(n => n.classList.remove('active'));
      item.classList.add('active');
      groups[i]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* -------- Catalog / Gallery Filters -------- */
function initFilters() {
  document.querySelectorAll('[data-filter-group]').forEach(group => {
    const btns = group.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll('[data-filter]');

    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const val = btn.dataset.filterVal || 'all';

        items.forEach(item => {
          if (val === 'all' || item.dataset.filter === val) {
            item.removeAttribute('data-hidden');
          } else {
            item.dataset.hidden = 'true';
          }
        });
      });
    });
  });
}

/* -------- Lightbox -------- */
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  const closeBtn = lightbox.querySelector('.lightbox__close');
  const content = lightbox.querySelector('.lightbox__content');

  document.querySelectorAll('[data-lightbox]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const imgSrc = trigger.dataset.lightboxImg;
      const cls = trigger.dataset.lightbox;
      const label = trigger.dataset.lightboxLabel || '';

      if (imgSrc) {
        content.innerHTML = `<figure style="margin:0;text-align:center">
          <img src="${imgSrc}" alt="${label}" style="max-width:90vw;max-height:82vh;object-fit:contain;border-radius:8px;display:block;margin:auto" />
          ${label ? `<figcaption style="margin-top:.75rem;font-size:.875rem;color:rgba(255,255,255,.7);font-family:sans-serif">${label}</figcaption>` : ''}
        </figure>`;
      } else {
        content.innerHTML = `<div class="img-ph ${cls}" style="width:70vw;max-width:900px;height:70vh;">
          <div class="img-ph__label">${label}</div>
        </div>`;
      }

      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { content.innerHTML = ''; }, 300);
  }

  closeBtn?.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
  });
}

/* -------- Contact / Wedding Form -------- */
function initForms() {
  document.querySelectorAll('.js-form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      form.querySelectorAll('[required]').forEach(field => {
        field.classList.remove('error');
        if (!field.value.trim()) {
          field.classList.add('error');
          valid = false;
        }
        if (field.type === 'email' && field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
          field.classList.add('error');
          valid = false;
        }
      });

      if (!valid) return;

      const submitBtn = form.querySelector('[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg> Enviando...';

      setTimeout(() => {
        form.style.display = 'none';
        const success = form.closest('.form-wrapper')?.querySelector('.form-success') || form.nextElementSibling;
        if (success) success.classList.add('show');
        else {
          submitBtn.innerHTML = '✓ ¡Mensaje enviado!';
          submitBtn.style.background = 'var(--sage)';
        }
      }, 1200);
    });
  });
}

/* -------- Animated number counters -------- */
function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  const duration = 1800;
  const start = performance.now();

  function update(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target);
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

function initCounters() {
  const counterObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll('[data-count]').forEach(el => {
    counterObserver.observe(el);
  });
}

/* -------- Smooth scroll for hash links -------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      closeDrawer();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* -------- WhatsApp pre-filled message -------- */
function initWhatsApp() {
  const waLinks = document.querySelectorAll('.wa-link');
  const phone = '34686685202';

  waLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const msg = link.dataset.msg || 'Hola, me gustaría hacer un pedido.';
      link.href = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
    });
  });
}

/* -------- Init everything -------- */
function init() {
  updateNav();
  updateScrollProgress();
  setActiveNavLink();
  initReveal();
  initCookieBanner();
  initFAQ();
  initFAQNav();
  initFilters();
  initLightbox();
  initForms();
  initCounters();
  initSmoothScroll();
  initWhatsApp();

  burger?.addEventListener('click', toggleDrawer);

  document.querySelectorAll('.nav__drawer-link').forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  window.addEventListener('scroll', () => {
    updateNav();
    updateScrollProgress();
  }, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
