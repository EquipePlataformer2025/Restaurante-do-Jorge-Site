const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('#site-nav');

function setMenuOpen(isOpen) {
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
  siteNav.classList.toggle('is-open', isOpen);
}

navToggle.addEventListener('click', () => {
  setMenuOpen(navToggle.getAttribute('aria-expanded') !== 'true');
});

siteNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenuOpen(false);
});

const menuDialog = document.querySelector('.menu-dialog');
document.querySelector('.menu-art__zoom').addEventListener('click', () => {
  if (typeof menuDialog.showModal === 'function') menuDialog.showModal();
});

menuDialog.addEventListener('click', (event) => {
  if (event.target === menuDialog) menuDialog.close();
});

menuDialog.addEventListener('close', () => {
  document.querySelector('.menu-art__zoom').focus();
});

const revealItems = document.querySelectorAll(
  '.hero__copy, .hero__visual, .intro-band__inner > span, .section-heading, .facade-card, .facades__note, .menu-copy, .menu-art, .contact-copy, .address-card',
);
const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

const introScreen = document.querySelector('.intro-screen');

function dismissIntro() {
  if (!introScreen) return;

  introScreen.setAttribute('aria-hidden', 'true');
  introScreen.classList.add('is-leaving');
  document.documentElement.classList.remove('intro-active');
  window.setTimeout(() => introScreen.remove(), 450);
}

if (introScreen && document.documentElement.classList.contains('intro-active')) {
  if (prefersReducedMotion) {
    dismissIntro();
  } else {
    introScreen.setAttribute('aria-hidden', 'false');
    window.setTimeout(dismissIntro, 1050);
  }
}

document.documentElement.classList.add('motion-ready');

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach((item) => item.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -32px 0px' },
  );

  revealItems.forEach((item) => revealObserver.observe(item));
}
