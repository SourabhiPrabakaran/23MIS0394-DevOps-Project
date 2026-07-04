// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  siteNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Signature crop-hair cursor mark (desktop only, respects reduced motion)
const crophair = document.querySelector('.crophair');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (crophair && window.matchMedia('(hover: hover) and (pointer: fine)').matches && !prefersReducedMotion) {
  window.addEventListener('mousemove', (e) => {
    crophair.style.opacity = '1';
    crophair.style.transform = `translate(${e.clientX - 11}px, ${e.clientY - 11}px)`;
  });
  window.addEventListener('mouseleave', () => {
    crophair.style.opacity = '0';
  });
}

// Contact form (client-side only placeholder — no backend wired up yet)
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
if (form && status) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.textContent = 'Message received — we\u2019ll reply within two working days.';
    form.reset();
  });
}
