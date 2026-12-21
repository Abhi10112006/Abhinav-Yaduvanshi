/* ==========================================================================
   REFRACTIVE DAYLIGHT MONOGRAPH — INTERACTIONS & OPTICAL MOTION
   Lightweight, dependency-free, respects prefers-reduced-motion.
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Project Slot Data (ready to replace with real case studies)
     ------------------------------------------------------------------------ */
  const PROJECTS = {
    'optical-prism': {
      index: 'Slot 01 — Engineering',
      title: 'Case Study Slot — Systems',
      image: 'assets/plate-obsidian-prism.jpg',
      alt: 'Smoked obsidian glass prism curving light across brushed dark aluminum',
      tags: ['Engineering', 'Architecture', '2026'],
      description:
        'This slot is ready for your flagship engineering build. Replace this summary, image, and metadata with a real project breakdown — the problem you solved, technical decisions, and live links.',
      specs: [
        ['Status', 'Ready for real work'],
        ['Discipline', 'Frontend / Full-Stack'],
        ['Year', '2026'],
        ['Link', 'Add live URL or GitHub repo'],
      ],
    },
    'kinetic-glass': {
      index: 'Slot 02 — Interactive',
      title: 'Case Study Slot — Motion & 3D',
      image: 'assets/plate-kinetic-glass.jpg',
      alt: 'Layered fluted acrylic and borosilicate glass rods over stone and charcoal',
      tags: ['Interactive', 'Motion', 'WebGL'],
      description:
        'Reserved for an interactive visualization, WebGL/canvas study, or scroll-driven storytelling piece. Swap in recordings, live demos, or interactive embeds whenever you launch them.',
      specs: [
        ['Status', 'Ready for real work'],
        ['Discipline', 'Creative Dev / Shaders'],
        ['Year', '2026'],
        ['Link', 'Add live demo link'],
      ],
    },
    'daylight-grid': {
      index: 'Slot 03 — Design',
      title: 'Case Study Slot — Interface Craft',
      image: 'assets/plate-daylight-grid.jpg',
      alt: 'Warm cotton paper sheets, black drafting compass, and solid crystal lens',
      tags: ['Design Systems', 'Typography', 'UI'],
      description:
        'Reserved for a product redesign, component library, or typographic showcase. Ideal for documenting design tokens, grids, and before/after craft notes.',
      specs: [
        ['Status', 'Ready for real work'],
        ['Discipline', 'UI / Visual Systems'],
        ['Year', '2026'],
        ['Link', 'Add Figma or live site'],
      ],
    },
    'hero-monolith': {
      index: 'Slot 04 — Archive',
      title: 'Personal Archive — Open Slot',
      image: 'assets/hero-monolith.jpg',
      alt: 'Clear ribbed optical glass monolith slab on warm matte travertine stone',
      tags: ['Engineering', 'Open Slot', 'Next'],
      description:
        'An open archive entry for your next experiment, tool, or shipped product. Add as many rows as needed — the filter tabs and preview frame update automatically.',
      specs: [
        ['Status', 'Open'],
        ['Discipline', 'Engineering / Product'],
        ['Year', 'Upcoming'],
        ['Link', 'TBD'],
      ],
    },
  };

  /* ------------------------------------------------------------------------
     2. Live IST Clock (Asia/Kolkata)
     ------------------------------------------------------------------------ */
  const istClock = document.getElementById('ist-clock');
  const mobileClock = document.getElementById('mobile-ist-clock');

  function updateClock() {
    try {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(now);
      if (istClock) istClock.textContent = `${formatted} IST`;
      if (mobileClock) mobileClock.textContent = `${formatted} IST`;
    } catch {
      if (istClock) istClock.textContent = 'India · IST';
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  /* ------------------------------------------------------------------------
     3. Adaptive Liquid Glass Dock (Light Paper <-> Dark Obsidian)
     ------------------------------------------------------------------------ */
  const glassDock = document.getElementById('glass-dock');
  const themeSections = Array.from(document.querySelectorAll('[data-nav-theme]'));
  const navLinks = Array.from(document.querySelectorAll('.dock-link'));

  function syncNavTheme() {
    if (!glassDock) return;
    const probeY = 64; // Vertical position behind the floating pill
    let activeTheme = 'light';
    let activeId = null;

    for (const section of themeSections) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > probeY) {
        activeTheme = section.dataset.navTheme || 'light';
        if (section.id) activeId = section.id;
        break;
      }
    }

    glassDock.classList.toggle('is-dark', activeTheme === 'dark');

    navLinks.forEach((link) => {
      const target = link.getAttribute('href')?.replace('#', '');
      link.classList.toggle('is-active', Boolean(activeId && target === activeId));
    });
  }

  window.addEventListener('scroll', syncNavTheme, { passive: true });
  window.addEventListener('resize', syncNavTheme, { passive: true });
  syncNavTheme();

  /* ------------------------------------------------------------------------
     4. Mobile Menu Overlay
     ------------------------------------------------------------------------ */
  const menuBtn = document.getElementById('mobile-menu-toggle');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const mobileLinks = Array.from(document.querySelectorAll('.mobile-link'));

  function setMenuOpen(open) {
    if (!menuBtn || !mobileOverlay) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    mobileOverlay.hidden = !open;
    mobileOverlay.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuBtn && mobileOverlay) {
    menuBtn.addEventListener('click', () => {
      const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });
    mobileLinks.forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Entrance & Scroll Reveals
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(
    document.querySelectorAll('.reveal-line, .reveal-fade, .reveal-scale, .reveal-up')
  );

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));

    // Reveal above-the-fold hero immediately on frame ready
    requestAnimationFrame(() => {
      document.querySelectorAll('.hero .reveal-line, .hero .reveal-fade, .hero .reveal-scale').forEach((el, idx) => {
        setTimeout(() => el.classList.add('is-revealed'), 80 + idx * 95);
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Subtle Hero Optical Plate Parallax
     ------------------------------------------------------------------------ */
  const heroPlate = document.getElementById('hero-plate');
  const heroPlateImg = document.getElementById('hero-plate-img');

  if (!prefersReducedMotion && heroPlate && heroPlateImg) {
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const rect = heroPlate.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < window.innerHeight) {
            const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
            const offset = (progress - 0.5) * 34;
            heroPlateImg.style.transform = `scale(1.06) translateY(${offset.toFixed(2)}px)`;
          }
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     7. Liquid Glass Segmented Filter Tabs (Work Ledger)
     ------------------------------------------------------------------------ */
  const tabsWrap = document.getElementById('work-filter-tabs');
  const tabIndicator = document.getElementById('tab-indicator');
  const tabBtns = Array.from(document.querySelectorAll('.glass-tab'));
  const workRows = Array.from(document.querySelectorAll('.work-row'));

  function positionTabIndicator(activeBtn) {
    if (!tabsWrap || !tabIndicator || !activeBtn) return;
    const wrapRect = tabsWrap.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    tabIndicator.style.width = `${btnRect.width}px`;
    tabIndicator.style.transform = `translateX(${btnRect.left - wrapRect.left - 5}px)`;
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      positionTabIndicator(btn);

      workRows.forEach((row) => {
        const match = filter === 'all' || row.dataset.category === filter;
        row.classList.toggle('is-hidden', !match);
        if (match) row.classList.add('is-revealed');
      });
    });
  });

  window.addEventListener('resize', () => {
    const active = document.querySelector('.glass-tab.is-active');
    positionTabIndicator(active);
  });

  // Initial positioning after font load
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => positionTabIndicator(document.querySelector('.glass-tab.is-active')));
  } else {
    positionTabIndicator(document.querySelector('.glass-tab.is-active'));
  }

  /* ------------------------------------------------------------------------
     8. Pointer-Tracking Preview Plate on Work Ledger Hover
     ------------------------------------------------------------------------ */
  const hoverPreview = document.getElementById('hover-preview');
  const hoverPreviewImg = document.getElementById('hover-preview-img');
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let previewRaf = null;

  function animatePreview() {
    currentX += (targetX - currentX) * 0.14;
    currentY += (targetY - currentY) * 0.14;
    if (hoverPreview) {
      hoverPreview.style.left = `${currentX}px`;
      hoverPreview.style.top = `${currentY}px`;
    }
    if (Math.abs(targetX - currentX) > 0.4 || Math.abs(targetY - currentY) > 0.4) {
      previewRaf = requestAnimationFrame(animatePreview);
    } else {
      previewRaf = null;
    }
  }

  workRows.forEach((row) => {
    row.addEventListener('mouseenter', (e) => {
      if (window.innerWidth <= 960 || !hoverPreview || !hoverPreviewImg) return;
      const data = PROJECTS[row.dataset.project];
      if (!data) return;
      hoverPreviewImg.src = data.image;
      hoverPreviewImg.alt = data.alt;
      targetX = currentX = e.clientX;
      targetY = currentY = e.clientY - 24;
      hoverPreview.style.left = `${currentX}px`;
      hoverPreview.style.top = `${currentY}px`;
      hoverPreview.classList.add('is-visible');
    });

    row.addEventListener('mousemove', (e) => {
      if (window.innerWidth <= 960 || !hoverPreview) return;
      targetX = e.clientX + 24;
      targetY = e.clientY - 24;
      if (!previewRaf) previewRaf = requestAnimationFrame(animatePreview);
    });

    row.addEventListener('mouseleave', () => {
      if (hoverPreview) hoverPreview.classList.remove('is-visible');
    });
  });

  /* ------------------------------------------------------------------------
     9. Case Study Slide-Over Drawer
     ------------------------------------------------------------------------ */
  const drawer = document.getElementById('project-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const drawerClose = document.getElementById('drawer-close');
  const drawerIndex = document.getElementById('drawer-index');
  const drawerImg = document.getElementById('drawer-img');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerTags = document.getElementById('drawer-tags');
  const drawerDesc = document.getElementById('drawer-desc');
  const drawerSpecs = document.getElementById('drawer-specs');
  let lastFocusedEl = null;

  function openDrawer(projectId) {
    const data = PROJECTS[projectId];
    if (!data || !drawer || !backdrop) return;

    lastFocusedEl = document.activeElement;
    drawerIndex.textContent = data.index;
    drawerImg.src = data.image;
    drawerImg.alt = data.alt;
    drawerTitle.textContent = data.title;
    drawerDesc.textContent = data.description;
    drawerTags.innerHTML = data.tags.map((t) => `<span class="tag-pill">${t}</span>`).join('');
    drawerSpecs.innerHTML = data.specs
      .map(
        ([k, v]) =>
          `<div class="drawer-spec-row"><span class="drawer-spec-key">${k}</span><span>${v}</span></div>`
      )
      .join('');

    drawer.hidden = false;
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
      drawerClose?.focus();
    });
  }

  function closeDrawer() {
    if (!drawer || !backdrop || drawer.hidden) return;
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(() => {
      drawer.hidden = true;
      backdrop.hidden = true;
      lastFocusedEl?.focus();
    }, 360);
  }

  workRows.forEach((row) => {
    row.addEventListener('click', () => openDrawer(row.dataset.project));
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDrawer(row.dataset.project);
      }
    });
  });

  drawerClose?.addEventListener('click', closeDrawer);
  backdrop?.addEventListener('click', closeDrawer);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });

  /* ------------------------------------------------------------------------
     10. Obsidian Optical Lab — Specular Sheen & Subtle Tilt Cards
     ------------------------------------------------------------------------ */
  const tiltCards = Array.from(document.querySelectorAll('.tilt-card'));
  tiltCards.forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);

      if (!prefersReducedMotion) {
        const px = (x / rect.width - 0.5) * 2;
        const py = (y / rect.height - 0.5) * 2;
        card.style.transform = `perspective(900px) rotateX(${(-py * 3.5).toFixed(2)}deg) rotateY(${(px * 3.5).toFixed(2)}deg) translateY(-2px)`;
      }
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });

  /* ------------------------------------------------------------------------
     11. Obsidian Chamber — Subtle Ambient Caustic Light Canvas
     Pauses automatically when offscreen or when tab is hidden.
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('caustic-canvas');
  const labSection = document.getElementById('lab');

  if (canvas && labSection && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let time = 0;
    let rafId = null;
    let isVisible = false;

    function resizeCanvas() {
      const rect = labSection.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame() {
      if (!isVisible || document.hidden) {
        rafId = null;
        return;
      }

      time += 0.0045;
      ctx.clearRect(0, 0, width, height);

      // Slow optical light bands — restrained monochrome + whisper of ice cyan & warm amber
      const g1x = width * (0.25 + Math.sin(time * 0.9) * 0.14);
      const g1y = height * (0.3 + Math.cos(time * 0.7) * 0.12);
      const grad1 = ctx.createRadialGradient(g1x, g1y, 10, g1x, g1y, width * 0.45);
      grad1.addColorStop(0, 'rgba(125, 211, 252, 0.14)');
      grad1.addColorStop(0.55, 'rgba(125, 211, 252, 0.03)');
      grad1.addColorStop(1, 'rgba(11, 12, 15, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const g2x = width * (0.78 + Math.cos(time * 0.8) * 0.12);
      const g2y = height * (0.68 + Math.sin(time * 0.65) * 0.14);
      const grad2 = ctx.createRadialGradient(g2x, g2y, 10, g2x, g2y, width * 0.42);
      grad2.addColorStop(0, 'rgba(200, 75, 49, 0.11)');
      grad2.addColorStop(0.55, 'rgba(200, 75, 49, 0.02)');
      grad2.addColorStop(1, 'rgba(11, 12, 15, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      rafId = requestAnimationFrame(drawFrame);
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    const labObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting || false;
        if (isVisible && !rafId) drawFrame();
      },
      { threshold: 0.05 }
    );
    labObserver.observe(labSection);

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && isVisible && !rafId) drawFrame();
    });
  }

  /* ------------------------------------------------------------------------
     12. Liquid Glass Slide-to-Reveal Contact Control + Copy Toast
     ------------------------------------------------------------------------ */
  const slideTrack = document.getElementById('slide-track');
  const slideThumb = document.getElementById('slide-thumb');
  const slideFill = document.getElementById('slide-fill');
  const revealedContact = document.getElementById('revealed-contact');
  const copyBtn = document.getElementById('copy-email-btn');
  const emailLink = document.getElementById('email-link');
  const toast = document.getElementById('toast');

  let toastTimer = null;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add('is-visible'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
      setTimeout(() => (toast.hidden = true), 260);
    }, 2400);
  }

  function unlockContact() {
    if (!slideTrack || !revealedContact) return;
    slideTrack.style.display = 'none';
    revealedContact.hidden = false;
    showToast('Direct contact unlocked');
  }

  if (slideTrack && slideThumb && slideFill) {
    let dragging = false;
    let startX = 0;
    let currentOffset = 0;

    function maxSlide() {
      return Math.max(0, slideTrack.clientWidth - slideThumb.offsetWidth - 10);
    }

    function applyOffset(px) {
      const clamped = Math.max(0, Math.min(px, maxSlide()));
      currentOffset = clamped;
      slideThumb.style.transform = `translateX(${clamped}px)`;
      slideFill.style.width = `${clamped + slideThumb.offsetWidth + 5}px`;
    }

    slideThumb.addEventListener('pointerdown', (e) => {
      dragging = true;
      startX = e.clientX - currentOffset;
      slideThumb.setPointerCapture(e.pointerId);
    });

    slideThumb.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      applyOffset(e.clientX - startX);
    });

    function releaseDrag() {
      if (!dragging) return;
      dragging = false;
      if (currentOffset >= maxSlide() * 0.82) {
        applyOffset(maxSlide());
        setTimeout(unlockContact, 120);
      } else {
        slideThumb.style.transition = 'transform 0.32s cubic-bezier(0.22, 1, 0.36, 1)';
        slideFill.style.transition = 'width 0.32s cubic-bezier(0.22, 1, 0.36, 1)';
        applyOffset(0);
        setTimeout(() => {
          slideThumb.style.transition = '';
          slideFill.style.transition = '';
        }, 340);
      }
    }

    slideThumb.addEventListener('pointerup', releaseDrag);
    slideThumb.addEventListener('pointercancel', releaseDrag);

    // Accessible keyboard activation
    slideThumb.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        unlockContact();
      }
    });
  }

  copyBtn?.addEventListener('click', async () => {
    const email = emailLink?.textContent?.trim() || '';
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = 'Copied';
      showToast('Email copied to clipboard');
      setTimeout(() => (copyBtn.textContent = 'Copy'), 2000);
    } catch {
      showToast('Select email to copy');
    }
  });
})();
