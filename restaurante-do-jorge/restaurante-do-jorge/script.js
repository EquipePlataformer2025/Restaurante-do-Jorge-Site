(() => {
  'use strict';

  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

  /* ---------- Menu compacto (celular) ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.querySelector('#site-nav');

  function setMenuOpen(isOpen) {
    if (!navToggle || !siteNav) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    siteNav.classList.toggle('is-open', isOpen);
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      setMenuOpen(navToggle.getAttribute('aria-expanded') !== 'true');
    });
    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenuOpen(false);
  });

  /* ---------- Cardápio ampliado ---------- */
  const menuDialog = document.querySelector('.menu-dialog');
  const zoomButton = document.querySelector('.menu-art__zoom');

  if (menuDialog && zoomButton) {
    zoomButton.addEventListener('click', () => {
      if (typeof menuDialog.showModal === 'function') menuDialog.showModal();
    });

    menuDialog.addEventListener('click', (event) => {
      if (event.target === menuDialog) menuDialog.close();
    });

    menuDialog.addEventListener('close', () => {
      zoomButton.focus();
    });
  }

  /* ---------- Tela de abertura ---------- */
  const introScreen = document.querySelector('.intro-screen');

  function dismissIntro() {
    root.classList.remove('intro-active');
    if (!introScreen) return;

    introScreen.setAttribute('aria-hidden', 'true');
    introScreen.classList.add('is-leaving');
    window.setTimeout(() => introScreen.remove(), 450);
  }

  if (!introScreen) {
    root.classList.remove('intro-active');
  } else if (root.classList.contains('intro-active')) {
    if (prefersReducedMotion) {
      dismissIntro();
    } else {
      introScreen.setAttribute('aria-hidden', 'false');
      window.setTimeout(dismissIntro, 1050);
    }
  }

  /* ---------- Animações de entrada ao rolar a página ---------- */
  const revealGroups = [
    ['.hero__copy > *', 'up'],
    ['.hero__image-wrap', 'right zoom'],
    ['.hero__stamp', 'pop'],
    ['.hero__caption', 'up'],
    ['.intro-band__inner > span', 'up'],
    ['.section-heading > *', 'up'],
    ['.facade-card', 'up zoom'],
    ['.facades__note', 'up'],
    ['.menu-copy > *:not(.menu-categories)', 'up'],
    ['.menu-categories span', 'up'],
    ['.menu-art', 'right zoom'],
    ['.self-media', 'left zoom'],
    ['.self-copy > *:not(.self-highlights)', 'up'],
    ['.self-highlights span', 'up'],
    ['.self-video__copy > *', 'up'],
    ['.self-video__stage', 'right zoom'],
    ['.dessert-art', 'left zoom'],
    ['.dessert-art__stamp', 'pop'],
    ['.dessert-copy > *:not(.dessert-list)', 'up'],
    ['.dessert-list li', 'up'],
    ['.space--main .space__media', 'left zoom'],
    ['.space--reverse .space__media', 'right zoom'],
    ['.space__copy > *', 'up'],
    ['.contact-copy > *:not(.contact-actions)', 'up'],
    ['.contact-link', 'up'],
    ['.address-card', 'up'],
    ['.footer__inner > *', 'fade'],
  ];

  function setupReveal() {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) return;

    const targets = [];
    revealGroups.forEach(([selector, variant]) => {
      document.querySelectorAll(selector).forEach((el) => {
        if (el.classList.contains('reveal')) return;
        el.classList.add('reveal');
        el.dataset.reveal = variant;
        targets.push(el);
      });
    });
    if (!targets.length) return;
    root.classList.add('motion-ready');

    const observer = new IntersectionObserver(
      (entries) => {
        // Elementos que entram juntos aparecem em sequência, na ordem da página.
        const entering = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target)
          .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));

        entering.forEach((el, index) => {
          el.style.setProperty('--reveal-delay', `${Math.min(index, 8) * 90}ms`);
          el.classList.add('is-visible');
          observer.unobserve(el);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' },
    );

    // Com a tela de abertura, espera ela sair para o primeiro bloco animar à vista.
    const startDelay = introScreen && introScreen.isConnected ? 1150 : 0;
    window.setTimeout(() => targets.forEach((el) => observer.observe(el)), startDelay);
  }

  setupReveal();

  /* ---------- Destaque da aba ativa na navegação ---------- */
  const navLinks = Array.from(document.querySelectorAll('.site-nav > a[href^="#"]'));
  if (navLinks.length && 'IntersectionObserver' in window) {
    const linkById = new Map(
      navLinks.map((link) => [link.getAttribute('href').slice(1), link]),
    );

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeLink = linkById.get(entry.target.id);
          if (!activeLink) return;
          navLinks.forEach((link) => {
            const isCurrent = link === activeLink;
            link.classList.toggle('is-active', isCurrent);
            if (isCurrent) {
              link.setAttribute('aria-current', 'location');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 },
    );

    linkById.forEach((_, id) => {
      const section = document.getElementById(id);
      if (section) navObserver.observe(section);
    });
  }

  /* ---------- Vídeo leve (carrega o YouTube apenas ao clicar) ---------- */
  function activateLiteVideo(container) {
    if (!container || container.dataset.activated === 'true') return;
    const videoId = container.dataset.videoId || '';
    if (!/^[\w-]{11}$/.test(videoId)) return;

    const iframe = document.createElement('iframe');
    iframe.className = 'yt-lite__iframe';
    iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0`;
    iframe.title = container.dataset.videoTitle || 'Vídeo do Restaurante do Jorge';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allowFullscreen = true;

    container.dataset.activated = 'true';
    container.replaceChildren(iframe);
  }

  document.querySelectorAll('.yt-lite').forEach((lite) => {
    const trigger = lite.querySelector('.yt-lite__trigger');
    if (trigger) {
      trigger.addEventListener('click', () => activateLiteVideo(lite));
    }

    const thumb = lite.querySelector('.yt-lite__thumb[data-src]');
    if (thumb) {
      const loadThumb = () => {
        if (thumb.dataset.requested) return;
        thumb.dataset.requested = 'true';
        thumb.addEventListener('load', () => {
          if (thumb.naturalWidth > 120) thumb.classList.add('is-loaded');
        });
        thumb.src = thumb.dataset.src;
      };

      if ('IntersectionObserver' in window) {
        const thumbObserver = new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
              thumbObserver.disconnect();
              loadThumb();
            }
          },
          { rootMargin: '240px 0px' },
        );
        thumbObserver.observe(lite);
      }
    }
  });

  document.querySelectorAll('[data-play-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.playTarget);
      if (!target) return;
      activateLiteVideo(target);
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'center',
      });
    });
  });
})();
