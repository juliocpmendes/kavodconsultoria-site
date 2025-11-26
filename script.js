// ===================================================
// script.js — Kavôd Assessoria e Consultoria
// Versão completa: navegação, animações, interações
// ===================================================

(function () {
  'use strict';

  /* -----------------------
     Helper: safe query
  -----------------------*/
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* -----------------------
     Header shadow on scroll
  -----------------------*/
  const header = $('.site-header');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 50);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* -----------------------
     Responsive menu (hamburger)
  -----------------------*/
  const headerWrap = $('.header-wrap');
  const mainNavUl = $('.main-nav ul');
  if (headerWrap && mainNavUl) {
    const navToggle = document.createElement('button');
    navToggle.className = 'nav-toggle';
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menu');
    navToggle.innerHTML = '☰';

    headerWrap.insertBefore(navToggle, headerWrap.querySelector('.main-nav'));

    navToggle.addEventListener('click', () => {
      const open = mainNavUl.classList.toggle('open');
      navToggle.classList.toggle('active', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // Close menu when clicking outside (mobile)
    document.addEventListener('click', (e) => {
      if (!mainNavUl.classList.contains('open')) return;
      const path = e.composedPath ? e.composedPath() : (e.path || []);
      if (!path.includes(mainNavUl) && !path.includes(navToggle)) {
        mainNavUl.classList.remove('open');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* -----------------------
     Smooth scroll for internal anchors
  -----------------------*/
  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      const target = href ? document.querySelector(href) : null;
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // close mobile menu if open
        if (mainNavUl && mainNavUl.classList.contains('open')) mainNavUl.classList.remove('open');
      }
    });
  });

  /* -----------------------
     Intersection Observer for fade/slide animations
  -----------------------*/
  const animateObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, { threshold: 0.12 });

  // observe elements
  $$('[class*="fade-in"], [class*="slide-"]').forEach(el => animateObserver.observe(el));

  /* -----------------------
     Toggle detalhe-servico (smooth)
  -----------------------*/
  window.toggleDetalhe = function toggleDetalhe(id) {
    const selected = document.getElementById(id);
    if (!selected) return;
    const all = $$('.detalhe-servico');
    all.forEach(el => {
      if (el !== selected) el.classList.remove('open');
    });
    selected.classList.toggle('open');
    // scroll into view if opening on small screens
    if (selected.classList.contains('open')) {
      setTimeout(() => {
        selected.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 220);
    }
  };

  /* -----------------------
     CTA tracking placeholders (WhatsApp, eBook)
  -----------------------*/
  $$('a[href*="wa.me"]').forEach(a => {
    a.addEventListener('click', () => {
      try {
        // Future: integrate with GA4 or Tag Manager
        console.log('WhatsApp CTA clicked:', a.href);
      } catch (e) { /* no-op */ }
    });
  });

  /* -----------------------
     Accessibility: keyboard navigation for menu
  -----------------------*/
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (mainNavUl && mainNavUl.classList.contains('open')) {
        mainNavUl.classList.remove('open');
      }
    }
  });

  /* -----------------------
     Lazy load images (simple)
  -----------------------*/
  $$('img[data-src]').forEach(img => {
    const loadImg = () => {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            loadImg();
            io.unobserve(img);
          }
        });
      });
      io.observe(img);
    } else {
      loadImg();
    }
  });

})();
