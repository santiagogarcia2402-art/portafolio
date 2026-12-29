(() => {
  'use strict';

  const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

  /* ========================================================================
     1. Exact Full-Width Hero Title Fit (PORTAFOLIO)
     ======================================================================== */
  document.querySelectorAll('[data-fit-width]').forEach((el) => {
    let lastW = 0;
    const fit = () => {
      const parent = el.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      if (!w || w === lastW) return;
      lastW = w;
      el.style.fontSize = '100px';
      const measured = el.getBoundingClientRect().width;
      if (measured > 0) {
        const target = Math.min(260, Math.max(38, (100 * (w * 0.992)) / measured));
        el.style.fontSize = `${target.toFixed(2)}px`;
      }
    };

    if ('ResizeObserver' in window) {
      new ResizeObserver(fit).observe(el.parentElement);
    } else {
      window.addEventListener('resize', fit);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        lastW = 0;
        fit();
      });
    }
    fit();
  });

  /* ========================================================================
     2. Fail-Safe Hero Entrance Release
     ======================================================================== */
  const appearEls = document.querySelectorAll('.appear');
  if (reduceMotionQuery.matches) {
    appearEls.forEach((el) => el.classList.add('is-in'));
  } else {
    appearEls.forEach((el) => {
      el.addEventListener('animationend', (e) => {
        if (e.target === el) el.classList.add('is-in');
      });
    });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const running = [...appearEls].some((el) =>
          (el.getAnimations ? el.getAnimations() : []).some(
            (a) => a.playState === 'running' || a.playState === 'finished'
          )
        );
        if (!running) appearEls.forEach((el) => el.classList.add('is-in'));
      });
    });
  }

  /* ========================================================================
     3. Editorial Header Contrast Inversion & Full-Screen Menu
     ======================================================================== */
  const header = document.getElementById('site-header');
  const servicesSection = document.getElementById('servicios');
  const menuToggle = document.getElementById('menu-toggle');
  const navOverlay = document.getElementById('nav-overlay');

  if (menuToggle && navOverlay) {
    const isMenuOpen = () => document.body.classList.contains('menu-open');
    const setMenuOpen = (open) => {
      document.body.classList.toggle('menu-open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute(
        'aria-label',
        open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
      );
      const labelSpan = menuToggle.querySelector('span');
      if (labelSpan) labelSpan.textContent = open ? 'CERRAR' : 'MENÚ';
      navOverlay.inert = !open;
      if (open) {
        navOverlay.querySelector('a')?.focus({ preventScroll: true });
      }
    };

    menuToggle.addEventListener('click', () => setMenuOpen(!isMenuOpen()));
    navOverlay.addEventListener('click', (e) => {
      if (e.target.closest('a') || e.target === navOverlay) {
        setMenuOpen(false);
      }
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isMenuOpen()) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);

    if (servicesSection && !document.body.classList.contains('menu-open')) {
      const hRect = header.getBoundingClientRect();
      const sRect = servicesSection.getBoundingClientRect();
      const probeY = hRect.top + hRect.height * 0.55;
      header.classList.toggle('on-light', sRect.top <= probeY && sRect.bottom >= probeY);
    } else {
      header.classList.remove('on-light');
    }
  }

  /* ========================================================================
     4. Magnetic Portrait Effect
     ======================================================================== */
  const magnetWrap = document.getElementById('magnet-wrap');
  const magnetInner = document.getElementById('magnet-inner');

  if (magnetWrap && magnetInner && finePointerQuery.matches && !reduceMotionQuery.matches) {
    const PADDING = 150;
    const STRENGTH = 3.2;
    let active = false;
    let rafId = 0;
    let mx = 0;
    let my = 0;

    const updateMagnet = () => {
      rafId = 0;
      const r = magnetWrap.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = mx - cx;
      const dy = my - cy;

      if (Math.abs(dx) < r.width / 2 + PADDING && Math.abs(dy) < r.height / 2 + PADDING) {
        if (!active) {
          active = true;
          magnetInner.style.transition = 'transform 0.3s ease-out';
        }
        magnetInner.style.transform = `translate3d(${(dx / STRENGTH).toFixed(1)}px, ${(dy / STRENGTH).toFixed(1)}px, 0)`;
      } else if (active) {
        active = false;
        magnetInner.style.transition = 'transform 0.6s ease-in-out';
        magnetInner.style.transform = 'translate3d(0, 0, 0)';
      }
    };

    window.addEventListener(
      'mousemove',
      (e) => {
        mx = e.clientX;
        my = e.clientY;
        if (!rafId) rafId = requestAnimationFrame(updateMagnet);
      },
      { passive: true }
    );

    window.addEventListener('mouseleave', () => {
      if (active) {
        active = false;
        magnetInner.style.transition = 'transform 0.6s ease-in-out';
        magnetInner.style.transform = 'translate3d(0, 0, 0)';
      }
    });
  }

  /* ========================================================================
     5. Double Opposing Scroll Marquee (100% Real Assets)
     ======================================================================== */
  const MARQUEE_ROW_1 = [
    { src: 'assets/img/gm-logo.png', alt: 'G&M Gestión Legal — Logotipo institucional', imgClass: 'marquee-tile__img--contain', bg: '#082a46' },
    { src: 'assets/img/gm-home.png', alt: 'G&M Gestión Legal — Vista principal', imgClass: 'marquee-tile__img--contain', bg: '#082a46' },
    { src: 'assets/img/logo.png', alt: 'QuickPlay — Logotipo oficial', imgClass: 'marquee-tile__img--contain', bg: '#070807' },
    { src: 'assets/img/image%20(11).png', alt: 'Nakawé — Ruta Suativa', imgClass: 'marquee-tile__img--top', bg: '#070709' },
  ];

  const MARQUEE_ROW_2 = [
    { src: 'assets/img/quick3.png', alt: 'QuickPlay — Vista grilla', imgClass: 'marquee-tile__img--contain', bg: '#070807' },
    { src: 'assets/img/gm-2.png', alt: 'G&M Gestión Legal — Vista escritorio secundaria', imgClass: 'marquee-tile__img--contain', bg: '#082a46' },
    { src: 'assets/img/image%20(6).png', alt: 'Nakawé — Caminata Ecológica', imgClass: 'marquee-tile__img--top', bg: '#070709' },
    { src: 'assets/img/image%20(4).png', alt: 'QuickPlay — Vista recomendaciones', imgClass: 'marquee-tile__img--contain', bg: '#070807' },
  ];

  const marqueeSection = document.getElementById('marquee-section');
  const marqueeRow1 = document.getElementById('marquee-row-1');
  const marqueeRow2 = document.getElementById('marquee-row-2');

  function buildMarqueeRow(items, container) {
    if (!container) return;
    const frag = document.createDocumentFragment();
    for (let copy = 0; copy < 3; copy++) {
      items.forEach((item) => {
        const tile = document.createElement('div');
        tile.className = 'marquee-tile';
        if (item.bg) tile.style.backgroundColor = item.bg;
        if (copy > 0) tile.setAttribute('aria-hidden', 'true');

        const img = document.createElement('img');
        img.className = `marquee-tile__img${item.imgClass ? ` ${item.imgClass}` : ''}`;
        img.src = item.src;
        img.alt = copy === 0 ? item.alt : '';
        img.loading = 'lazy';
        img.decoding = 'async';
        tile.appendChild(img);
        frag.appendChild(tile);
      });
    }
    container.appendChild(frag);
  }

  buildMarqueeRow(MARQUEE_ROW_1, marqueeRow1);
  buildMarqueeRow(MARQUEE_ROW_2, marqueeRow2);

  function updateMarquee() {
    if (!marqueeSection || !marqueeRow1 || !marqueeRow2 || reduceMotionQuery.matches) return;
    const rect = marqueeSection.getBoundingClientRect();
    const offset = (window.innerHeight - rect.top) * 0.28;
    marqueeRow1.style.transform = `translate3d(calc(-33.333% + ${offset.toFixed(1)}px), 0, 0)`;
    marqueeRow2.style.transform = `translate3d(calc(-33.333% - ${offset.toFixed(1)}px), 0, 0)`;
  }

  /* ========================================================================
     6. Character-by-Character Scroll Opacity Reveal (Sobre mí)
     ======================================================================== */
  const aboutTextEl = document.getElementById('about-animated-text');
  let aboutChars = [];

  if (aboutTextEl) {
    const plain = aboutTextEl.textContent.replace(/\s+/g, ' ').trim();
    const srSpan = document.createElement('span');
    srSpan.className = 'sr-only';
    srSpan.textContent = plain;

    const visualWrap = document.createElement('span');
    visualWrap.setAttribute('aria-hidden', 'true');

    const words = plain.split(' ');
    words.forEach((word, wi) => {
      const wordSpan = document.createElement('span');
      wordSpan.className = 'char-word';
      for (const ch of word) {
        const letterSpan = document.createElement('span');
        letterSpan.className = 'char-letter';
        letterSpan.textContent = ch;
        wordSpan.appendChild(letterSpan);
        aboutChars.push(letterSpan);
      }
      visualWrap.appendChild(wordSpan);
      if (wi < words.length - 1) {
        visualWrap.appendChild(document.createTextNode(' '));
      }
    });

    aboutTextEl.textContent = '';
    aboutTextEl.append(srSpan, visualWrap);
  }

  function updateAboutChars() {
    if (!aboutTextEl || !aboutChars.length) return;
    if (reduceMotionQuery.matches) {
      aboutChars.forEach((el) => {
        el.style.opacity = '1';
      });
      return;
    }

    const rect = aboutTextEl.getBoundingClientRect();
    const vh = window.innerHeight;
    const start = vh * 0.84;
    const end = vh * 0.24;
    const totalHeight = rect.height + (start - end);
    const progress = Math.max(0, Math.min(1, (start - rect.top) / Math.max(1, totalHeight)));

    const total = aboutChars.length;
    for (let i = 0; i < total; i++) {
      const charProgress = i / total;
      const charStart = Math.max(0, charProgress - 0.1);
      const charEnd = Math.min(1, charProgress + 0.05);
      let opacity;
      if (progress <= charStart) opacity = 0.2;
      else if (progress >= charEnd) opacity = 1;
      else opacity = 0.2 + (0.8 * (progress - charStart)) / (charEnd - charStart);
      aboutChars[i].style.opacity = opacity.toFixed(3);
    }
  }

  /* ========================================================================
     7. Subtle Horizontal Parallax for SERVICIOS + Sticky Project Cards Scale
     ======================================================================== */
  const servicesHeading = document.getElementById('services-heading');
  const projectsStack = document.getElementById('projects-stack');
  const projectStackCards = [...document.querySelectorAll('.project-stack-card')];
  const stickyDesktopQuery = window.matchMedia('(min-width: 960px) and (min-height: 700px)');

  function updateServicesParallax() {
    if (!servicesSection || !servicesHeading || reduceMotionQuery.matches) return;
    const rect = servicesSection.getBoundingClientRect();
    const vh = window.innerHeight;
    if (rect.bottom < 0 || rect.top > vh) return;
    const progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
    const shiftX = (progress - 0.5) * 44;
    servicesHeading.style.transform = `translate3d(${shiftX.toFixed(1)}px, 0, 0)`;
  }

  function updateProjectStack() {
    if (!projectsStack || !projectStackCards.length) return;
    if (reduceMotionQuery.matches || !stickyDesktopQuery.matches) {
      projectStackCards.forEach((card) => {
        card.style.transform = '';
      });
      return;
    }

    const rect = projectsStack.getBoundingClientRect();
    const scrollable = Math.max(1, projectsStack.scrollHeight - window.innerHeight);
    const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
    const total = projectStackCards.length;

    projectStackCards.forEach((card, index) => {
      const rangeStart = index / total;
      const targetScale = 1 - (total - 1 - index) * 0.03;
      let scale;
      if (progress <= rangeStart) {
        scale = 1;
      } else {
        scale = 1 - (1 - targetScale) * ((progress - rangeStart) / (1 - rangeStart));
      }
      scale = Math.max(targetScale, Math.min(1, scale));
      card.style.transform = `scale(${scale.toFixed(4)})`;
    });
  }

  let scrollTicking = false;
  function onScrollFrame() {
    scrollTicking = false;
    updateHeaderState();
    updateMarquee();
    updateAboutChars();
    updateServicesParallax();
    updateProjectStack();
  }

  const scheduleScroll = () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(onScrollFrame);
    }
  };

  window.addEventListener('scroll', scheduleScroll, { passive: true });
  window.addEventListener('resize', scheduleScroll);
  onScrollFrame();

  const revealEls = document.querySelectorAll('[data-reveal]');
  if (reduceMotionQuery.matches || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-in'));
  } else {
    const revealIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            revealIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' }
    );
    revealEls.forEach((el) => revealIO.observe(el));
  }

  /* ========================================================================
     7b. Interactive Subtle Dot Field Canvas in SERVICIOS (#F4F1EA)
     ======================================================================== */
  const dotsCanvas = document.getElementById('services-dots');
  if (dotsCanvas && servicesSection) {
    const ctx = dotsCanvas.getContext('2d');
    const SPACING = 46;
    const RADIUS = 128;
    const PUSH = 22;
    let dots = [];
    let width = 0;
    let height = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let pointerInside = false;
    let dotsVisible = false;
    let dotsRaf = 0;

    function buildDots() {
      const rect = servicesSection.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dotsCanvas.width = width * dpr;
      dotsCanvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const cols = Math.ceil(width / SPACING);
      const rows = Math.ceil(height / SPACING);
      const offX = (width - (cols - 1) * SPACING) / 2;
      const offY = (height - (rows - 1) * SPACING) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ox = offX + c * SPACING;
          const oy = offY + r * SPACING;
          dots.push({ ox, oy, x: ox, y: oy, vx: 0, vy: 0 });
        }
      }
      drawDotsOnce();
    }

    function drawDotsOnce() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const disp = Math.hypot(d.x - d.ox, d.y - d.oy);
        const t = Math.min(1, disp / PUSH);
        ctx.fillStyle = t > 0.08
          ? `rgba(114, 0, 0, ${(0.16 + t * 0.24).toFixed(3)})`
          : 'rgba(7, 7, 9, 0.14)';
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.45 + t * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function stepDots() {
      dotsRaf = 0;
      let moving = false;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let tx = d.ox;
        let ty = d.oy;

        if (pointerInside) {
          const dx = d.ox - pointerX;
          const dy = d.oy - pointerY;
          const dist = Math.hypot(dx, dy);
          if (dist > 0.01 && dist < RADIUS) {
            const force = (1 - dist / RADIUS) ** 2 * PUSH;
            tx = d.ox + (dx / dist) * force;
            ty = d.oy + (dy / dist) * force;
          }
        }

        d.vx = (d.vx + (tx - d.x) * 0.14) * 0.76;
        d.vy = (d.vy + (ty - d.y) * 0.14) * 0.76;
        d.x += d.vx;
        d.y += d.vy;

        if (Math.abs(d.vx) > 0.03 || Math.abs(d.vy) > 0.03 || Math.abs(tx - d.x) > 0.08 || Math.abs(ty - d.y) > 0.08) {
          moving = true;
        }
      }

      drawDotsOnce();
      if ((moving || pointerInside) && dotsVisible) {
        dotsRaf = requestAnimationFrame(stepDots);
      }
    }

    const requestDotsFrame = () => {
      if (!dotsRaf && dotsVisible && finePointerQuery.matches && !reduceMotionQuery.matches) {
        dotsRaf = requestAnimationFrame(stepDots);
      }
    };

    if (finePointerQuery.matches && !reduceMotionQuery.matches) {
      servicesSection.addEventListener(
        'pointermove',
        (e) => {
          const rect = servicesSection.getBoundingClientRect();
          pointerX = e.clientX - rect.left;
          pointerY = e.clientY - rect.top;
          pointerInside = true;
          requestDotsFrame();
        },
        { passive: true }
      );

      servicesSection.addEventListener('pointerleave', () => {
        pointerInside = false;
        pointerX = -9999;
        pointerY = -9999;
        requestDotsFrame();
      });
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(
        ([entry]) => {
          dotsVisible = entry.isIntersecting;
          if (dotsVisible) drawDotsOnce();
        },
        { threshold: 0.01 }
      ).observe(servicesSection);
    } else {
      dotsVisible = true;
    }

    if ('ResizeObserver' in window) {
      new ResizeObserver(buildDots).observe(servicesSection);
    } else {
      window.addEventListener('resize', buildDots);
    }
    buildDots();
  }

  // Pause off-screen autoplaying videos for performance
  const pageVideos = [...document.querySelectorAll('.reel-frame video')];
  if (reduceMotionQuery.matches) {
    pageVideos.forEach((v) => {
      v.removeAttribute('autoplay');
      v.pause();
    });
  } else if ('IntersectionObserver' in window && pageVideos.length) {
    const videoIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const vid = entry.target;
          if (entry.isIntersecting) {
            vid.play().catch(() => {});
          } else {
            vid.pause();
          }
        });
      },
      { threshold: 0.15 }
    );
    pageVideos.forEach((v) => videoIO.observe(v));
  }

  /* ========================================================================
     8. Editorial Case Study Modal (All 4 Projects — Native <dialog>)
     ======================================================================== */
  const CASES = [
    {
      id: 'gm',
      meta: 'CASO 01 // BRANDING · IDENTIDAD VISUAL · WEB EN PRODUCCIÓN',
      title: 'G&M Gestión Legal S.A.S.',
      lead: 'Construcción integral de identidad de marca (monograma GM, tipografía editorial y paleta institucional) y desarrollo del sitio web corporativo desplegado en Vercel.',
      role: 'Rol: Diseño de identidad visual, desarrollo front-end y despliegue en Vercel.',
      cta: { label: 'Visitar sitio en vivo →', href: 'https://gm-gestion-legal.vercel.app/' },
      swatches: [
        { hex: '#082a46', name: 'Azul marino principal' },
        { hex: '#ccb354', name: 'Dorado de acento' },
      ],
      cols: [
        {
          heading: 'Identidad de Marca',
          text: 'Monograma «GM» en dorado (#ccb354) sobre fondo azul marino oscuro (#082a46), integrando simbología jurídica e institucional junto con una jerarquía tipográfica editorial de alto contraste.',
        },
        {
          heading: 'Sitio Web en Producción',
          text: 'Arquitectura de información, diseño 100 % responsive y desarrollo front-end en HTML, CSS y JavaScript desplegado en Vercel, orientado a facilitar el contacto directo por WhatsApp y correo.',
        },
      ],
      galleryClass: 'gm',
      media: [
        { type: 'img', src: 'assets/img/gm-logo.png', cap: 'Logotipo / Identidad institucional', bg: '#082a46', figClass: 'gm-modal-top gm-modal-logo' },
        { type: 'img', src: 'assets/img/gm-home.png', cap: 'Vista escritorio principal', bg: '#082a46', figClass: 'gm-modal-top' },
        { type: 'img', src: 'assets/img/gm-2.png', cap: 'Vista escritorio secundaria', bg: '#082a46', figClass: 'gm-modal-wide' },
        { type: 'img', src: 'assets/img/gm-respo.png', cap: 'Vista móvil responsive 1', bg: '#082a46', figClass: 'gm-modal-phone' },
        { type: 'img', src: 'assets/img/gm-respo2.png', cap: 'Vista móvil responsive 2', bg: '#082a46', figClass: 'gm-modal-phone' },
      ],
    },
    {
      id: 'quickplay',
      meta: 'CASO 02 // BRANDING · IDENTIDAD VISUAL · UX/UI · PROTOTIPO',
      title: 'QuickPlay',
      lead: 'Construcción integral de identidad de marca desde cero (logotipo, paleta de alto contraste en amarillo, negro y blanco hueso, y sistema visual) junto con el prototipo UX/UI que recomienda videojuegos según el tiempo semanal disponible (2H, 6H, 15H+).',
      role: 'Rol: Branding, dirección visual y prototipado interactivo en Figma.',
      cta: {
        label: 'Ver prototipo en Figma →',
        href: 'https://www.figma.com/proto/ikFDzVA7LcrRYB8jirYChm?node-id=0-1&t=iFcuNgpwkoLhrsOB-6',
      },
      swatches: [
        { hex: '#f9da12', name: 'Amarillo QuickPlay' },
        { hex: '#070807', name: 'Negro base' },
        { hex: '#f7f7f7', name: 'Blanco lectura' },
      ],
      cols: [
        {
          heading: 'Identidad de Marca desde Cero',
          text: 'Creación integral del logotipo oficial, sistema cromático en alto contraste, iconografía y piezas promocionales coherentes para producto digital.',
        },
        {
          heading: 'Prototipo UX/UI',
          text: 'Filtros rápidos por duración semanal (2H, 6H, 15H+), arquitectura de tarjetas escaneable y vistas adaptadas a escritorio y móvil diseñadas en Figma.',
        },
      ],
      galleryClass: 'quickplay',
      media: [
        { type: 'img', src: 'assets/img/logo.png', cap: 'Logotipo oficial e identidad de marca', bg: '#070807', figClass: 'qp-modal-logo' },
        { type: 'img', src: 'assets/img/image%20(12).png', cap: 'Interfaz principal', bg: '#070807', figClass: 'qp-modal-wide' },
        { type: 'img', src: 'assets/img/image%20(4).png', cap: 'Filtros por duración', bg: '#070807', figClass: 'qp-modal-wide' },
        { type: 'img', src: 'assets/img/image%20(3).png', cap: 'Sistema de tarjetas UX/UI', bg: '#070807', figClass: 'qp-modal-wide' },
        { type: 'img', src: 'assets/img/quick3.png', cap: 'Vista escritorio / grilla', bg: '#070807', figClass: 'qp-modal-wide' },
        { type: 'img', src: 'assets/img/POSTER%20QUICKPLAY%20(1).png', cap: 'Póster QuickPlay', bg: '#070807', figClass: 'qp-modal-tall' },
        { type: 'img', src: 'assets/img/quickrespo2.png', cap: 'Vista móvil 01', bg: '#070807', figClass: 'qp-modal-tall' },
        { type: 'img', src: 'assets/img/quickrespo3.png', cap: 'Vista móvil 02', bg: '#070807', figClass: 'qp-modal-tall' },
        { type: 'img', src: 'assets/img/image%20(5).png', cap: 'Aplicación vertical', bg: '#070807', figClass: 'qp-modal-tall' },
      ],
    },
    {
      id: 'motion',
      meta: 'CASO 03 // MOTION GRAPHICS · 53.250 VISTAS ACUMULADAS',
      title: 'Motion Graphics y Edición de Video',
      lead: 'Producción de piezas verticales y edición dinámica para redes sociales —tanto de temática deportiva como de otros sectores— enfocadas en ritmo, composición y retención. Las 3 piezas destacadas acumulan 53.250 vistas orgánicas en TikTok.',
      cta: { label: 'Ver en TikTok →', href: 'https://www.tiktok.com/@operevisive7' },
      cols: [
        {
          heading: 'Concepto y Producción',
          text: 'Composición visual de alto impacto en Adobe Photoshop integrada con animación dinámica, ritmo de corte y tipografía cinética en Adobe After Effects.',
        },
        {
          heading: 'Impacto Orgánico',
          text: '53.250 vistas acumuladas entre las 3 piezas publicadas en formato vertical 9:16 diseñado para retención en TikTok y video corto.',
        },
      ],
      galleryClass: 'three',
      media: [
        { type: 'video', src: 'assets/video/america%20final.mp4', cap: '01 // América Final' },
        { type: 'video', src: 'assets/video/flu%20vs%20amer_4.mp4', cap: '02 // Flu vs América' },
        { type: 'video', src: 'assets/video/ame%20vs%20san.mp4', cap: '03 // América vs Santa Fe' },
      ],
    },
    {
      id: 'nakawe',
      meta: 'CASO 04 // SOCIAL MEDIA DESIGN · PROYECTO FREELANCE',
      title: 'Nakawé — Aventura Extrema',
      lead: 'Sistematización de contenido visual para Instagram adaptándome a una identidad de marca heredada para una empresa de turismo de aventura.',
      role: 'Rol: Diseño de piezas y sistematización visual de grillas para Instagram.',
      cols: [
        {
          heading: 'Contexto y Desafío',
          text: 'Organizar material fotográfico variado (senderismo, parapente, caminatas ecológicas y talleres culturales) en piezas con estructura, tipografía y jerarquía consistentes sin perder la energía de cada ruta.',
        },
        {
          heading: 'Enfoque',
          text: 'Estandarización de grillas para feed, lectura clara en pantalla móvil y coherencia visual sostenida entre publicaciones.',
        },
      ],
      galleryClass: 'nakawe',
      media: [
        { type: 'img', src: 'assets/img/1.png', cap: 'Viaja con nosotros', figClass: 'nk-modal-top' },
        { type: 'img', src: 'assets/img/image%20(6).png', cap: 'Caminata Ecológica', figClass: 'nk-modal-top' },
        { type: 'img', src: 'assets/img/image%20(11).png', cap: 'Ruta Suativa', figClass: 'nk-modal-top' },
        { type: 'img', src: 'assets/img/image%20(10).png', cap: 'Caminata Ecológica', figClass: 'nk-modal-bot' },
        { type: 'img', src: 'assets/img/image%20(9).png', cap: 'Laguna del Alar', figClass: 'nk-modal-bot' },
        { type: 'img', src: 'assets/img/image%20(7).png', cap: 'Taller Muisca', figClass: 'nk-modal-bot' },
        { type: 'img', src: 'assets/img/3.png', cap: 'Cuevas del Edén', figClass: 'nk-modal-bot' },
      ],
    },
  ];

  const caseModal = document.getElementById('case-modal');
  const caseModalMeta = document.getElementById('case-modal-meta');
  const caseModalBody = document.getElementById('case-modal-body');
  const casePrevBtn = document.getElementById('case-prev');
  const caseNextBtn = document.getElementById('case-next');
  const caseCloseBtn = document.getElementById('case-close');

  let activeCaseIdx = 0;

  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
      return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
  }

  function pauseModalVideos() {
    if (!caseModalBody) return;
    caseModalBody.querySelectorAll('video').forEach((v) => {
      try {
        v.pause();
      } catch {
        // Ignore pause error
      }
    });
  }

  async function closeCaseModal() {
    if (!caseModal || !caseModal.open) return;
    pauseModalVideos();
    if (!supportsTopLayerExit()) {
      caseModal.setAttribute('data-closing', '');
      const anims = caseModal.getAnimations ? caseModal.getAnimations({ subtree: true }) : [];
      if (anims.length > 0) {
        await Promise.race([
          Promise.allSettled(anims.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 380)),
        ]);
      }
      if (!caseModal.hasAttribute('data-closing')) return;
      caseModal.removeAttribute('data-closing');
    }
    caseModal.close();
  }

  function renderCaseModal(index) {
    const item = CASES[index];
    if (!item || !caseModalBody || !caseModalMeta) return;
    pauseModalVideos();
    activeCaseIdx = index;
    caseModalMeta.textContent = item.meta;

    const swatchesHtml = item.swatches
      ? `<div class="work-swatches" style="margin-top:16px">
           ${item.swatches
             .map(
               (sw) =>
                 `<button type="button" class="editorial-swatch" data-copy-hex="${sw.hex}">
                    <span class="editorial-swatch__bar" style="background:${sw.hex}"></span>
                    <span class="editorial-swatch__code">${sw.hex}</span>
                    <span class="editorial-swatch__name">${sw.name}</span>
                  </button>`
             )
             .join('')}
         </div>`
      : '';

    const ctaHtml = item.cta
      ? `<div class="case-dialog__cta-row">
           <a class="btn-solid btn-solid--bone" href="${item.cta.href}" target="_blank" rel="noopener">
             <span>${item.cta.label.replace(/\s*→$/, '')}</span>
             <span class="btn-arrow" aria-hidden="true">→</span>
           </a>
         </div>`
      : '';

    const colsHtml = item.cols
      .map(
        (col) => `
          <div class="case-dialog__col">
            <h2>${col.heading}</h2>
            <p>${col.text}</p>
          </div>`
      )
      .join('');

    const mediaHtml = item.media
      .map((m) => {
        if (m.type === 'video') {
          const autoAttr = reduceMotionQuery.matches ? '' : ' autoplay';
          return `<figure>
                    <video${autoAttr} muted loop playsinline controls preload="metadata" aria-label="${m.cap}">
                      <source src="${m.src}" type="video/mp4">
                    </video>
                    <figcaption>${m.cap}</figcaption>
                  </figure>`;
        }
        const figCls = m.figClass ? ` class="${m.figClass}"` : '';
        const bgStyle = m.bg ? ` style="background:${m.bg}"` : '';
        return `<figure${figCls}>
                  <img src="${m.src}" alt="${m.cap}" loading="lazy" decoding="async"${bgStyle}>
                  <figcaption>${m.cap}</figcaption>
                </figure>`;
      })
      .join('');

    const roleHtml = item.role
      ? `<p class="work-band__deliverable" style="margin-top:10px">${item.role}</p>`
      : '';

    caseModalBody.innerHTML = `
      <div>
        <h1 class="case-dialog__title" id="case-modal-title">${item.title}</h1>
        <p class="case-dialog__lead">${item.lead}</p>
        ${roleHtml}
        ${swatchesHtml}
        ${ctaHtml}
      </div>
      <div class="case-dialog__cols">${colsHtml}</div>
      <div class="case-dialog__gallery case-dialog__gallery--${item.galleryClass}">${mediaHtml}</div>
    `;

    bindSwatchCopy(caseModalBody);
    caseModalBody.scrollTop = 0;
  }

  function openCaseById(id) {
    const idx = CASES.findIndex((c) => c.id === id);
    if (idx === -1 || !caseModal) return;
    renderCaseModal(idx);
    if (!caseModal.open) {
      caseModal.removeAttribute('data-closing');
      caseModal.showModal();
    }
  }

  document.querySelectorAll('[data-open-case]').forEach((el) => {
    el.addEventListener('click', () => openCaseById(el.dataset.openCase));
    if (el.tagName !== 'BUTTON' && el.tagName !== 'A') {
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openCaseById(el.dataset.openCase);
        }
      });
    }
  });

  if (casePrevBtn) {
    casePrevBtn.addEventListener('click', () => {
      renderCaseModal((activeCaseIdx - 1 + CASES.length) % CASES.length);
    });
  }

  if (caseNextBtn) {
    caseNextBtn.addEventListener('click', () => {
      renderCaseModal((activeCaseIdx + 1) % CASES.length);
    });
  }

  if (caseCloseBtn) {
    caseCloseBtn.addEventListener('click', () => closeCaseModal());
  }

  if (caseModal) {
    caseModal.addEventListener('cancel', (event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        closeCaseModal();
      } else {
        pauseModalVideos();
      }
    });

    caseModal.addEventListener('close', () => {
      pauseModalVideos();
      caseModal.returnValue = '';
    });

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = caseModal.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      caseModal.addEventListener('pointerdown', (e) => {
        pressedOutside = outside(e);
      });
      caseModal.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e)) closeCaseModal();
        pressedOutside = false;
      });
    }
  }

  /* ========================================================================
     9. Copy Helpers (Email + Interactive Swatches)
     ======================================================================== */
  const copyStatus = document.getElementById('copy-status');

  async function copyTextSafe(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return;
      } catch {
        // Fall through to execCommand fallback
      }
    }
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    const ok = document.execCommand('copy');
    temp.remove();
    if (!ok) throw new Error('Copy failed');
  }

  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    const labelEl = copyBtn.querySelector('.btn-copy__label');
    let resetTimer = 0;

    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.copy || 'santiagogarcia2402@gmail.com';
      try {
        await copyTextSafe(email);
        copyBtn.classList.add('is-copied');
        if (labelEl) labelEl.textContent = '¡CORREO COPIADO!';
        if (copyStatus) copyStatus.textContent = `Correo ${email} copiado al portapapeles.`;
        clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          copyBtn.classList.remove('is-copied');
          if (labelEl) labelEl.textContent = 'COPIAR CORREO';
        }, 2400);
      } catch {
        if (copyStatus) copyStatus.textContent = `Correo: ${email}`;
      }
    });
  }

  function bindSwatchCopy(root) {
    root.querySelectorAll('[data-copy-hex]').forEach((swatch) => {
      if (swatch.dataset.copyBound) return;
      swatch.dataset.copyBound = '1';
      let timer = 0;
      const codeEl = swatch.querySelector('.editorial-swatch__code');
      const originalHex = swatch.dataset.copyHex;

      swatch.addEventListener('click', async () => {
        try {
          await copyTextSafe(originalHex);
          swatch.classList.add('is-copied');
          if (codeEl) codeEl.textContent = 'COPIADO';
          if (copyStatus) copyStatus.textContent = `Color ${originalHex} copiado al portapapeles.`;
          clearTimeout(timer);
          timer = window.setTimeout(() => {
            swatch.classList.remove('is-copied');
            if (codeEl) codeEl.textContent = originalHex;
          }, 1500);
        } catch {
          if (copyStatus) copyStatus.textContent = `Color ${originalHex}`;
        }
      });
    });
  }

  bindSwatchCopy(document);
})();
