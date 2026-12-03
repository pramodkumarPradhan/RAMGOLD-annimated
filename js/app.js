(function () {
  const DATA = window.RAMGOLD_DATA;
  if (!DATA) return;

  let lenisInstance = null;

  function toMinutes(hhmm) {
    const [h, m] = hhmm.split(':').map(Number);
    return h * 60 + m;
  }

  /* 1. LENIS + GSAP SCROLLTRIGGER + THREE.JS + VARIABLE FLEX */
  function initMotionStack() {
    if (typeof window.Lenis === 'function') {
      lenisInstance = new window.Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
    }

    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      if (lenisInstance) {
        lenisInstance.on('scroll', window.ScrollTrigger.update);
        window.gsap.ticker.add((time) => lenisInstance.raf(time * 1000));
        window.gsap.ticker.lagSmoothing(0);
      }

      window.gsap.from('.collage-center-lockup', {
        y: 26,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });

      window.gsap.from('.stat-row-cell', {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: { trigger: '#stats', start: 'top 82%', once: true },
      });
    } else if (lenisInstance) {
      function raf(t) {
        lenisInstance.raf(t);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const id = link.getAttribute('href');
        const target = id && id.length > 1 ? document.querySelector(id) : null;
        if (!target) return;
        if (lenisInstance) {
          e.preventDefault();
          lenisInstance.scrollTo(target, { offset: -20 });
        }
      });
    });

    const flexWord = document.getElementById('heroFlexWord');
    if (flexWord) {
      const steps = [
        { text: 'FIT', strong: false },
        { text: 'BOLD', strong: true },
        { text: 'STRONG', strong: true },
      ];
      let idx = 0;
      setInterval(() => {
        idx = (idx + 1) % steps.length;
        flexWord.textContent = steps[idx].text;
        flexWord.classList.toggle('is-strong', steps[idx].strong);
      }, 1700);
    }

    initHeroWebGL();
  }

  function initHeroWebGL() {
    const canvas = document.getElementById('heroThreeCanvas');
    if (!canvas || !window.THREE) return;
    try {
      const THREE = window.THREE;
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
      camera.position.set(0, 3.2, 8.2);
      camera.lookAt(0, 0, 0);

      const cols = 36;
      const rows = 20;
      const positions = new Float32Array(cols * rows * 3);
      const colors = new Float32Array(cols * rows * 3);
      const saffron = new THREE.Color('#ff6b00');
      const gold = new THREE.Color('#ffb800');

      let ptr = 0;
      for (let x = 0; x < cols; x++) {
        for (let z = 0; z < rows; z++) {
          positions[ptr * 3] = (x - cols / 2) * 0.44;
          positions[ptr * 3 + 1] = 0;
          positions[ptr * 3 + 2] = (z - rows / 2) * 0.44;
          const c = (x + z) % 3 === 0 ? gold : saffron;
          colors[ptr * 3] = c.r;
          colors[ptr * 3 + 1] = c.g;
          colors[ptr * 3 + 2] = c.b;
          ptr++;
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      const mat = new THREE.PointsMaterial({
        size: 0.068,
        vertexColors: true,
        transparent: true,
        opacity: 0.65,
      });
      const points = new THREE.Points(geo, mat);
      scene.add(points);

      let mx = 0;
      let my = 0;
      window.addEventListener('pointermove', (e) => {
        mx = (e.clientX / window.innerWidth - 0.5) * 0.8;
        my = (e.clientY / window.innerHeight - 0.5) * 0.4;
      });

      function resize() {
        const w = canvas.parentElement.clientWidth;
        const h = canvas.parentElement.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / Math.max(1, h);
        camera.updateProjectionMatrix();
      }
      window.addEventListener('resize', resize);
      resize();

      let t = 0;
      function loop() {
        t += 0.025;
        const pos = geo.getAttribute('position');
        let k = 0;
        for (let x = 0; x < cols; x++) {
          for (let z = 0; z < rows; z++) {
            pos.setY(k, Math.sin(x * 0.35 + t) * 0.42 + Math.cos(z * 0.4 + t * 0.85) * 0.32 - 0.6);
            k++;
          }
        }
        pos.needsUpdate = true;
        points.rotation.y += (mx * 0.35 - points.rotation.y) * 0.04;
        points.rotation.x += (my * 0.25 - points.rotation.x) * 0.04;
        renderer.render(scene, camera);
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);
    } catch (_e) {
      // Graceful fallback
    }
  }

  /* 1A. PHIVE-STYLE SPLIT-CURTAIN OPENING HERO */
  function initCurtainHero() {
    const section = document.getElementById('sec-curtain-hero');
    const topHalf = document.getElementById('curtainTop');
    const bottomHalf = document.getElementById('curtainBottom');
    const copy = document.getElementById('curtainCenterCopy');
    if (!section || !topHalf || !bottomHalf) return;

    function updateCurtain() {
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const raw = Math.max(0, Math.min(1, -rect.top / scrollable));
      const p = 1 - Math.pow(1 - raw, 2);

      const shiftVh = p * 26;
      topHalf.style.transform = `translate3d(0, ${-shiftVh.toFixed(2)}vh, 0)`;
      bottomHalf.style.transform = `translate3d(0, ${shiftVh.toFixed(2)}vh, 0)`;

      if (copy) {
        copy.style.opacity = raw > 0.2 ? String(Math.min(1, (raw - 0.2) * 2.2)) : '0';
        copy.style.transform = `scale(${(0.94 + p * 0.06).toFixed(3)})`;
      }
    }

    window.addEventListener('scroll', updateCurtain, { passive: true });
    updateCurtain();
  }

  /* 1B. PHIVE SCROLL-OUTWARD COLLAGE + ROLLING 25KG PLATE + BOTTOM BAR */
  function initCollageStage() {
    const section = document.getElementById('sec-collage');
    const photos = Array.from(document.querySelectorAll('#collagePhotosLayer .c-photo'));
    const plate = document.getElementById('rollingPlate');
    const menuBtn = document.getElementById('dockMenuBtn');
    const drawer = document.getElementById('dockDrawer');

    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', () => {
        drawer.hidden = !drawer.hidden;
      });
      drawer.querySelectorAll('a, button').forEach((el) => {
        el.addEventListener('click', () => {
          drawer.hidden = true;
        });
      });
    }

    function updateCollage() {
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const raw = Math.max(0, Math.min(1, -rect.top / scrollable));
      // Ease out
      const p = 1 - Math.pow(1 - raw, 2.2);

      photos.forEach((fig) => {
        const tx = Number(fig.dataset.x || 0);
        const ty = Number(fig.dataset.y || 0);
        const rot = Number(fig.dataset.r || 0);
        const xVw = tx * p;
        const yVh = ty * p;
        const scale = 0.38 + 0.64 * p;
        const op = Math.min(1, p * 2.2);
        fig.style.transform = `translate3d(calc(-50% + ${xVw}vw), calc(-50% + ${yVh}vh), 0) rotate(${rot * p}deg) scale(${scale})`;
        fig.style.opacity = String(op);
      });

      if (plate) {
        plate.style.transform = `rotate(${raw * 180}deg)`;
      }
    }

    window.addEventListener('scroll', updateCollage, { passive: true });
    updateCollage();
  }

  /* 1C. FITNESS / GET STRONG ZOOM-THROUGH PORTAL + SCALING VIDEO + 3D FLOATING PLATES */
  function initZoomVideoStage() {
    const section = document.getElementById('sec-zoom-video');
    const portal = document.getElementById('zoomPortalLayer');
    const videoEl = document.querySelector('#sec-zoom-video .zoom-video-el');
    const brushEl = document.getElementById('zoomGetBrush');
    const plateTop = document.getElementById('zoomPlateTop');
    const plateBottom = document.getElementById('zoomPlateBottom');
    const videoBadge = document.getElementById('zoomVideoBadge');
    if (!section || !portal) return;

    function updateZoom() {
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const raw = Math.max(0, Math.min(1, -rect.top / scrollable));

      // Smooth cubic-in zoom through the STRONG cutout portal
      const zoomScale = 1 + Math.pow(raw, 1.85) * 18;
      const portalOpacity = raw < 0.48 ? 1 : Math.max(0, 1 - (raw - 0.48) / 0.24);

      portal.style.transform = `scale(${zoomScale.toFixed(3)})`;
      portal.style.opacity = portalOpacity.toFixed(3);

      // Video grows larger smoothly as user scrolls (0.88 -> 1.14 cinema scale)
      if (videoEl) {
        const vScale = 0.88 + raw * 0.26;
        videoEl.style.transform = `scale(${vScale.toFixed(3)})`;
      }

      if (brushEl) {
        const bScale = 1 + raw * 1.4;
        const bOp = Math.max(0, 1 - raw * 2.1);
        brushEl.style.transform = `rotate(${(-7 + raw * 10).toFixed(1)}deg) scale(${bScale.toFixed(3)})`;
        brushEl.style.opacity = bOp.toFixed(3);
      }

      // 3D perspective plates orbit & scale smoothly on scroll
      if (plateTop) {
        plateTop.style.transform = `perspective(800px) translate3d(${(-raw * 24).toFixed(1)}vw, ${(-raw * 22).toFixed(1)}vh, 0) rotateX(${(raw * 35).toFixed(1)}deg) rotateY(${(-raw * 40).toFixed(1)}deg) rotateZ(${(-20 - raw * 140).toFixed(1)}deg)`;
        plateTop.style.opacity = String(Math.max(0, 1 - raw * 1.55));
      }

      if (plateBottom) {
        const bx = -raw * 56;
        const by = -raw * 34;
        const pScale = 1 + Math.sin(raw * Math.PI) * 0.22;
        const rotZ = 14 + raw * 190;
        const rotY = Math.sin(raw * Math.PI) * 28;
        plateBottom.style.transform = `perspective(800px) translate3d(${bx.toFixed(1)}vw, ${by.toFixed(1)}vh, 0) rotateY(${rotY.toFixed(1)}deg) rotateZ(${rotZ.toFixed(1)}deg) scale(${pScale.toFixed(3)})`;
      }

      if (videoBadge) {
        videoBadge.style.opacity = raw > 0.64 ? '1' : '0';
      }
    }

    window.addEventListener('scroll', updateZoom, { passive: true });
    updateZoom();
  }

  /* 1D. WAVY CLASSES STAGE + FLYING PORTRAIT CARDS */
  function initPhiveClassesStage() {
    const section = document.getElementById('sec-phive-classes');
    const cards = Array.from(document.querySelectorAll('#flyingCardsLayer .fly-card'));
    const ghost = document.querySelector('.wavy-ghost');
    const echo = document.querySelector('.wavy-echo');
    if (!section) return;

    function updateClassesStage() {
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const raw = Math.max(0, Math.min(1, -rect.top / scrollable));

      cards.forEach((card, idx) => {
        // Stagger each card cleanly across [0..1] so left/right cards have wide open breathing space
        const start = idx * 0.21;
        const duration = 0.36;
        const local = Math.max(0, Math.min(1, (raw - start) / duration));
        const yVh = -local * 170;
        card.style.transform = `translate3d(0, ${yVh.toFixed(2)}vh, 0)`;
      });

      if (ghost && echo) {
        const shift = Math.sin(raw * Math.PI * 2) * 14;
        ghost.style.transform = `translateY(${(-22 + shift * 0.6).toFixed(1)}%) scaleY(${(0.52 + raw * 0.2).toFixed(2)})`;
        echo.style.transform = `translateY(${(48 - shift * 0.6).toFixed(1)}%) scaleY(${(0.45 + raw * 0.22).toFixed(2)})`;
      }
    }

    window.addEventListener('scroll', updateClassesStage, { passive: true });
    updateClassesStage();
  }

  /* 1E. ODD-EVEN SOCIAL BUBBLES + STEP-BY-STEP STICKER REVEAL ON SCROLL */
  function initSocialBubbles() {
    const bubbles = Array.from(document.querySelectorAll('#socialBubblesRow .social-bubble'));
    bubbles.forEach((btn) => {
      btn.addEventListener('mouseenter', () => {
        bubbles.forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
      });
      btn.addEventListener('focus', () => {
        bubbles.forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
      });
    });

    const stickerBox = document.querySelector('.join-sticker-box');
    if (!stickerBox) return;
    const stepTop = stickerBox.querySelector('.sticker-top');
    const stepMid = stickerBox.querySelector('.sticker-mid');
    const stepBot = stickerBox.querySelector('.sticker-bot');
    const stepBrush = stickerBox.querySelector('.sticker-brush');

    function updateStickerSteps() {
      const rect = stickerBox.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Progress 0 as sticker enters bottom of viewport -> 1 when centered/upper viewport
      const p = Math.max(0, Math.min(1, (vh * 0.92 - rect.top) / (vh * 0.55)));

      if (stepTop) stepTop.classList.toggle('is-in', p >= 0.08);
      if (stepMid) stepMid.classList.toggle('is-in', p >= 0.3);
      if (stepBot) stepBot.classList.toggle('is-in', p >= 0.52);
      if (stepBrush) stepBrush.classList.toggle('is-in', p >= 0.74);
    }

    window.addEventListener('scroll', updateStickerSteps, { passive: true });
    updateStickerSteps();
  }

  /* 2. LIVE OPEN STATUS */
  function initOpenBadge() {
    const now = new Date();
    const cfg = DATA.hoursByDay[now.getDay()];
    const curMin = now.getHours() * 60 + now.getMinutes();
    const isOpen = !cfg.closed && curMin >= toMinutes(cfg.open) && curMin < toMinutes(cfg.close);

    const badge = document.getElementById('liveClubStatus');
    if (badge) {
      badge.textContent = isOpen ? `Open now · until ${cfg.close}` : `Closed · opens ${cfg.open}`;
      badge.classList.toggle('is-closed', !isOpen);
    }
  }

  /* 3. FLOATING BULLETS (NO-OP IF REMOVED) */
  function initBullets() {
    const container = document.getElementById('bulletsContainer');
    if (!container) return;
    container.innerHTML = '';
    DATA.floatingBullets.forEach((b) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `bullet-pill tone-${b.tone}`;
      btn.innerHTML = `<span>${b.label}</span><small>${b.zone}</small>`;
      btn.addEventListener('click', () => {
        const clubsEl = document.getElementById('clubs');
        if (lenisInstance) lenisInstance.scrollTo(clubsEl, { offset: -20 });
        else clubsEl.scrollIntoView({ behavior: 'smooth' });
      });
      container.appendChild(btn);
    });
  }

  /* 4. WHAT YOU CAN FIND AT RAMGOLD GYM */
  function initClubSpaces() {
    const listEl = document.getElementById('clubSpacesList');
    const mainPhoto = document.getElementById('spaceMainPhoto');
    const subPhoto = document.getElementById('spaceSubPhoto');
    const captionEl = document.getElementById('spaceMainCaption');
    const tagEl = document.getElementById('spaceTag');
    const hoursEl = document.getElementById('spaceHours');
    const summaryEl = document.getElementById('spaceSummary');

    let activeId = DATA.findAtClub[0].id;

    function selectSpace(space) {
      activeId = space.id;
      listEl.querySelectorAll('.rollhover-btn').forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.id === space.id);
      });
      mainPhoto.src = space.image;
      mainPhoto.alt = space.name;
      subPhoto.src = space.secondaryImage;
      captionEl.textContent = space.name;
      tagEl.textContent = space.tag;
      hoursEl.textContent = space.hours;
      summaryEl.textContent = space.summary;
    }

    listEl.innerHTML = '';
    DATA.findAtClub.forEach((space) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `rollhover-btn ${space.id === activeId ? 'is-active' : ''}`;
      btn.dataset.id = space.id;
      btn.innerHTML = `
        <span class="rollhover-label">${space.name}</span>
        <span class="rollhover-arrow">↗</span>
      `;
      btn.addEventListener('mouseenter', () => selectSpace(space));
      btn.addEventListener('click', () => selectSpace(space));
      listEl.appendChild(btn);
    });

    selectSpace(DATA.findAtClub[0]);
  }

  /* 5. MORPHING WORDS + STATISTICS TABLE */
  function initStatsAndMorph() {
    const table = document.getElementById('statisticsTable');
    table.innerHTML = '';
    DATA.statistics.forEach((stat) => {
      const cell = document.createElement('div');
      cell.className = 'stat-row-cell';
      cell.innerHTML = `
        <strong>${stat.value}</strong>
        <span class="unit">${stat.unit}</span>
        <p>${stat.label}</p>
      `;
      table.appendChild(cell);
    });

    const leftWord = document.getElementById('morphWordLeft');
    const rightWord = document.getElementById('morphWordRight');
    const pairs = [
      ['RAM', 'GOLD'],
      ['IRON', 'FORM'],
      ['POWER', 'GRIND'],
    ];
    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % pairs.length;
      leftWord.style.opacity = '0.25';
      rightWord.style.opacity = '0.25';
      setTimeout(() => {
        leftWord.textContent = pairs[idx][0];
        rightWord.textContent = pairs[idx][1];
        leftWord.style.opacity = '1';
        rightWord.style.opacity = '1';
      }, 220);
    }, 2600);
  }

  /* 5B. MEMBERSHIP PRICING (MONTHLY ₹2,000, 3M ₹5,400, YEARLY ₹18,000) */
  function initPricing(openModalFn) {
    const grid = document.getElementById('pricingGrid');
    if (!grid || !DATA.pricingPlans) return;
    grid.innerHTML = '';

    DATA.pricingPlans.forEach((plan) => {
      const card = document.createElement('article');
      card.className = `pricing-card plan-${plan.tone}`;
      card.innerHTML = `
        <div>
          <div class="pricing-top-row">
            <span class="pricing-badge">${plan.badge}</span>
            <span class="pricing-savings">${plan.savings}</span>
          </div>
          <h3 class="pricing-title">${plan.title}</h3>
          <div class="pricing-amount-row">
            ${plan.oldPrice ? `<span class="pricing-old">${plan.oldPrice}</span>` : ''}
            <span class="pricing-price">${plan.price}</span>
            <span class="pricing-period">${plan.period}</span>
          </div>
          <div class="pricing-effective">${plan.effective}</div>
          <ul class="pricing-features">
            ${plan.features.map((f) => `<li>✓ ${f}</li>`).join('')}
          </ul>
        </div>
        <button type="button" class="${plan.tone === 'dark' ? 'btn-orange' : 'btn-ember'} full-width">
          ${plan.cta} →
        </button>
      `;
      card.querySelector('button').addEventListener('click', () => {
        openModalFn(`${plan.title} (${plan.price})`);
      });
      grid.appendChild(card);
    });
  }

  /* 6. CLASSES FILTER + COLOR-CODED CLASS CARDS */
  function initClasses(openModalFn) {
    const filtersEl = document.getElementById('classFilters');
    const gridEl = document.getElementById('classesGrid');
    if (!filtersEl || !gridEl) return;
    const categories = [
      { id: 'all', label: 'All' },
      { id: 'strength', label: 'Strength & Hypertrophy' },
      { id: 'cardio', label: 'Conditioning & Boxing' },
      { id: 'recovery', label: 'Sauna & Recovery' },
    ];
    let activeCat = 'all';

    function renderFilters() {
      filtersEl.innerHTML = '';
      categories.forEach((cat) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `filter-pill ${cat.id === activeCat ? 'is-active' : ''}`;
        btn.textContent = cat.label;
        btn.addEventListener('click', () => {
          activeCat = cat.id;
          renderFilters();
          renderCards();
        });
        filtersEl.appendChild(btn);
      });
    }

    function renderCards() {
      gridEl.innerHTML = '';
      const filtered =
        activeCat === 'all'
          ? DATA.classes
          : DATA.classes.filter((c) => c.category === activeCat);

      filtered.forEach((cls) => {
        const card = document.createElement('article');
        card.className = `class-card tone-${cls.tone}`;
        card.innerHTML = `
          <div class="class-card-img-wrap">
            <img src="${cls.image}" alt="${cls.title}" loading="lazy" />
            <span class="class-card-badge">${cls.badge}</span>
          </div>
          <div class="class-card-body">
            <h3>${cls.title}</h3>
            <div class="class-meta">${cls.coach} • ${cls.duration}</div>
            <p class="class-desc">${cls.desc}</p>
            <div class="class-card-foot">
              <span>${cls.schedule}</span>
              <button type="button" class="class-book-btn">Book →</button>
            </div>
          </div>
        `;
        card.querySelector('.class-book-btn').addEventListener('click', () => {
          openModalFn(cls.title);
        });
        gridEl.appendChild(card);
      });
    }

    renderFilters();
    renderCards();
  }

  /* 7. SOCIAL GALLERY (NO-OP IF REMOVED) */
  function initSocials() {
    const grid = document.getElementById('socialGrid');
    if (!grid) return;
    grid.innerHTML = '';
    DATA.socialGallery.forEach((item) => {
      const tile = document.createElement('div');
      tile.className = 'social-tile';
      tile.innerHTML = `
        <img src="${item.image}" alt="${item.caption}" loading="lazy" />
        <div class="social-overlay">
          <strong>${item.handle}</strong>
          <span>${item.caption}</span>
        </div>
      `;
      grid.appendChild(tile);
    });
  }

  /* 8. BOTTOM DOCK ACTIVE SECTION HIGHLIGHT */
  function initBottomDock() {
    const dockLinks = Array.from(document.querySelectorAll('.bottom-dock .dock-link'));
    const sections = dockLinks
      .map((l) => document.querySelector(l.getAttribute('href')))
      .filter(Boolean);

    function onScroll() {
      const pos = window.scrollY + window.innerHeight * 0.4;
      let currentIdx = 0;
      sections.forEach((sec, idx) => {
        if (sec.offsetTop <= pos) currentIdx = idx;
      });
      dockLinks.forEach((l, idx) => l.classList.toggle('is-active', idx === currentIdx));
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* 9. SCHEDULE A VISIT MODAL */
  function initVisitModal() {
    const modal = document.getElementById('visitModal');
    const closeBtn = document.getElementById('closeVisitModal');
    const doneBtn = document.getElementById('doneVisitModal');
    const spaceSelect = document.getElementById('visitSpace');
    const dateInput = document.getElementById('visitDate');
    const chipsWrap = document.getElementById('visitTimeChips');
    const closedAlert = document.getElementById('visitClosedAlert');
    const form = document.getElementById('visitBookingForm');
    const formState = document.getElementById('visitFormState');
    const successState = document.getElementById('visitSuccessState');

    const options = [
      ...DATA.pricingPlans.map((p) => `Plan: ${p.title} (${p.price} ${p.period})`),
      ...DATA.findAtClub.map((s) => `${s.name} (Gym Tour + Trial)`),
      ...DATA.classes.map((c) => `Class: ${c.title} (${c.coach})`),
    ];
    spaceSelect.innerHTML = options.map((o) => `<option value="${o}">${o}</option>`).join('');

    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.value = `${yyyy}-${mm}-${dd}`;
    dateInput.min = dateInput.value;

    let selectedSlot = DATA.timeSlots[4];

    function renderSlots() {
      const chosen = new Date(`${dateInput.value}T12:00:00`);
      const cfg = DATA.hoursByDay[chosen.getDay()];
      const openMin = toMinutes(cfg.open);
      const closeMin = toMinutes(cfg.close);
      const isToday = dateInput.value === dateInput.min;
      const nowMin = new Date().getHours() * 60 + new Date().getMinutes();

      if (chosen.getDay() === 0 || chosen.getDay() === 6) {
        closedAlert.hidden = false;
        closedAlert.textContent = `Weekend gym hours (${cfg.label}) — late evening slots unavailable.`;
      } else {
        closedAlert.hidden = true;
      }

      chipsWrap.innerHTML = '';
      let firstOpen = null;
      DATA.timeSlots.forEach((slot) => {
        const sMin = toMinutes(slot);
        const disabled =
          cfg.closed || sMin < openMin || sMin >= closeMin - 30 || (isToday && sMin <= nowMin);
        if (!disabled && !firstOpen) firstOpen = slot;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.disabled = disabled;
        btn.className = `visit-chip ${selectedSlot === slot && !disabled ? 'is-selected' : ''}`;
        btn.textContent = slot;
        btn.addEventListener('click', () => {
          selectedSlot = slot;
          renderSlots();
        });
        chipsWrap.appendChild(btn);
      });

      const hasSelected = Array.from(chipsWrap.children).some((b) =>
        b.classList.contains('is-selected')
      );
      if (!hasSelected) {
        selectedSlot = firstOpen;
        if (firstOpen) {
          const match = Array.from(chipsWrap.children).find((b) => b.textContent === firstOpen);
          if (match) match.classList.add('is-selected');
        }
      }
    }

    function openModal(prefillLabel) {
      formState.hidden = false;
      successState.hidden = true;
      if (prefillLabel) {
        const match = Array.from(spaceSelect.options).find((opt) =>
          opt.value.toLowerCase().includes(prefillLabel.toLowerCase())
        );
        if (match) spaceSelect.value = match.value;
      }
      renderSlots();
      modal.hidden = false;
    }

    document.querySelectorAll('[data-open-visit]').forEach((trigger) => {
      trigger.addEventListener('click', () => openModal());
    });

    closeBtn.addEventListener('click', () => (modal.hidden = true));
    doneBtn.addEventListener('click', () => (modal.hidden = true));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.hidden = true;
    });
    dateInput.addEventListener('change', renderSlots);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('visitName').value.trim();
      const email = document.getElementById('visitEmail').value.trim();
      if (!name || !email || !selectedSlot) return;

      document.getElementById('visitPassCode').textContent = `RG-${Math.floor(
        1000 + Math.random() * 8999
      )}`;
      document.getElementById(
        'visitSuccessSummary'
      ).textContent = `${name} • ${spaceSelect.value} on ${dateInput.value} at ${selectedSlot}. Pass sent to ${email}.`;
      formState.hidden = true;
      successState.hidden = false;
    });

    return openModal;
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMotionStack();
    initCurtainHero();
    initCollageStage();
    initZoomVideoStage();
    initPhiveClassesStage();
    initSocialBubbles();
    initOpenBadge();
    initBullets();
    initClubSpaces();
    initStatsAndMorph();
    const openVisitModal = initVisitModal();
    initPricing(openVisitModal);
    initClasses(openVisitModal);
    initSocials();
    initBottomDock();
  });
})();
