import { initRouter } from './router.js';
import { initQuoteManager } from './quoteManager.js';
import { initCatalogueManager } from './catalogueManager.js';

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Custom Luxury Cursor
  initCustomCursor();

  // Initialize Sticky Nav Behavior
  initStickyHeader();

  // Initialize Mobile Navigation Toggle
  initMobileNav();

  // Initialize Counter Animations
  initCounters();

  // Initialize Quote Manager System
  initQuoteManager();

  // Initialize Catalogue Downloader
  initCatalogueManager();

  // Initialize Client-Side Router
  initRouter();
});

function initCustomCursor() {
  const dot = document.querySelector('.custom-cursor-dot');
  const ring = document.querySelector('.custom-cursor-ring');

  if (!dot || !ring) return;

  window.addEventListener('mousemove', (e) => {
    const { clientX: x, clientY: y } = e;
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    
    ring.animate({
      left: `${x}px`,
      top: `${y}px`
    }, { duration: 250, fill: 'forwards' });
  });

  document.querySelectorAll('a, button, .category-card, .product-card').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

function initStickyHeader() {
  const header = document.querySelector('.header-sticky');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
  });
}

function initMobileNav() {
  const toggle = document.querySelector('.mobile-toggle');
  const menu = document.querySelector('.nav-menu');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    menu.classList.toggle('active');
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => menu.classList.remove('active'));
  });
}

function initCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target') || '0', 10);
        if (!target) return;

        let count = 0;
        const speed = target / 50;
        const update = () => {
          count += speed;
          if (count < target) {
            el.innerText = Math.ceil(count) + '+';
            setTimeout(update, 30);
          } else {
            el.innerText = target + '+';
          }
        };
        update();
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-number').forEach(num => observer.observe(num));
}
