/* ==========================================================================
   HySI Lab — Interactive Controls (Zero External Dependencies)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Drawer
  const menuBtn = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-site-nav]');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open', !expanded);
    });
  }

  // 2. Translucent Header Adaptation over Full-Viewport Cosmic Hero
  const header = document.querySelector('.site-header');
  const hero = document.querySelector('.hero-section');
  if (header && hero && document.body.classList.contains('page-home')) {
    const syncHeaderTone = () => {
      const threshold = Math.max(80, hero.offsetHeight - 84);
      header.classList.toggle('is-scrolled', window.scrollY >= threshold);
    };
    window.addEventListener('scroll', syncHeaderTone, { passive: true });
    window.addEventListener('resize', syncHeaderTone, { passive: true });
    syncHeaderTone();
  }

  // 2b. Dazzling Cosmic Starfield, Stardust & Shooting Stars Canvas + Subtle Ring Parallax
  const starCanvas = document.querySelector('[data-cosmos-canvas]');
  if (starCanvas && hero) {
    const ctx = starCanvas.getContext('2d');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ringsLayer = hero.querySelector('.hero-rings-layer');
    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars = [];
    let motes = [];
    let meteors = [];
    let nextMeteorAt = performance.now() + 1800;
    let targetPx = 0;
    let targetPy = 0;
    let curPx = 0;
    let curPy = 0;
    let heroVisible = true;

    const palette = ['#ffffff', '#dcebff', '#b9d8ff', '#ffe8be', '#dfd2ff'];

    const initField = () => {
      const rect = hero.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      starCanvas.width = Math.max(1, Math.floor(width * dpr));
      starCanvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const starCount = Math.min(150, Math.max(70, Math.floor((width * height) / 11000)));
      stars = Array.from({ length: starCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() < 0.14 ? 1.4 + Math.random() * 1.1 : 0.55 + Math.random() * 0.95,
        flare: i < 14,
        color: palette[Math.floor(Math.random() * palette.length)],
        phase: Math.random() * Math.PI * 2,
        speed: 0.7 + Math.random() * 1.8,
        baseAlpha: 0.25 + Math.random() * 0.55,
      }));

      motes = Array.from({ length: 34 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.9 + Math.random() * 1.9,
        vx: 0.12 + Math.random() * 0.24,
        vy: -(0.06 + Math.random() * 0.16),
        alpha: 0.12 + Math.random() * 0.28,
        color: Math.random() < 0.45 ? '#ffe4b5' : '#9ec8ff',
      }));
    };

    const spawnMeteor = () => {
      const startX = width * (0.28 + Math.random() * 0.65);
      const startY = height * (0.04 + Math.random() * 0.36);
      const angle = (22 + Math.random() * 18) * (Math.PI / 180);
      const speed = 11 + Math.random() * 7;
      meteors.push({
        x: startX,
        y: startY,
        vx: -Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: 95 + Math.random() * 90,
        life: 0,
        maxLife: 38 + Math.random() * 24,
      });
    };

    const drawFrame = (now) => {
      ctx.clearRect(0, 0, width, height);
      const t = now * 0.001;

      // Twinkling stars + 4-point optical flares
      for (const s of stars) {
        const twinkle = 0.5 + 0.5 * Math.sin(t * s.speed + s.phase);
        const a = Math.min(1, s.baseAlpha + twinkle * 0.55);
        ctx.globalAlpha = a;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.flare && twinkle > 0.45) {
          const arm = s.r * (4.2 + twinkle * 3.8);
          ctx.strokeStyle = s.color;
          ctx.lineWidth = 0.7;
          ctx.globalAlpha = a * 0.65;
          ctx.beginPath();
          ctx.moveTo(s.x - arm, s.y);
          ctx.lineTo(s.x + arm, s.y);
          ctx.moveTo(s.x, s.y - arm);
          ctx.lineTo(s.x, s.y + arm);
          ctx.stroke();
        }
      }

      // Drifting cosmic stardust motes
      for (const m of motes) {
        if (!reducedMotion) {
          m.x += m.vx;
          m.y += m.vy;
          if (m.x > width + 10) m.x = -10;
          if (m.y < -10) m.y = height + 10;
        }
        ctx.globalAlpha = m.alpha;
        ctx.fillStyle = m.color;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Occasional graceful shooting stars
      if (!reducedMotion) {
        if (now >= nextMeteorAt && meteors.length < 2) {
          spawnMeteor();
          nextMeteorAt = now + 3200 + Math.random() * 4200;
        }
        for (let i = meteors.length - 1; i >= 0; i -= 1) {
          const met = meteors[i];
          met.x += met.vx;
          met.y += met.vy;
          met.life += 1;
          const progress = met.life / met.maxLife;
          const alpha = Math.sin(Math.min(1, progress) * Math.PI) * 0.92;
          const mag = Math.hypot(met.vx, met.vy) || 1;
          const tailX = met.x - (met.vx / mag) * met.len;
          const tailY = met.y - (met.vy / mag) * met.len;

          const grad = ctx.createLinearGradient(met.x, met.y, tailX, tailY);
          grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
          grad.addColorStop(0.35, `rgba(182, 220, 255, ${alpha * 0.6})`);
          grad.addColorStop(1, 'rgba(182, 220, 255, 0)');

          ctx.globalAlpha = 1;
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(met.x, met.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          if (met.life >= met.maxLife) {
            meteors.splice(i, 1);
          }
        }

        // Smooth subtle parallax on cosmic star-rings
        if (ringsLayer) {
          curPx += (targetPx - curPx) * 0.05;
          curPy += (targetPy - curPy) * 0.05;
          ringsLayer.style.transform = `translate3d(${curPx.toFixed(2)}px, ${curPy.toFixed(2)}px, 0)`;
        }
      }

      ctx.globalAlpha = 1;
      if (!reducedMotion && heroVisible) {
        requestAnimationFrame(drawFrame);
      }
    };

    initField();
    window.addEventListener('resize', initField, { passive: true });
    if (!reducedMotion) {
      hero.addEventListener('pointermove', (e) => {
        const rect = hero.getBoundingClientRect();
        targetPx = ((e.clientX - rect.left) / rect.width - 0.5) * -18;
        targetPy = ((e.clientY - rect.top) / rect.height - 0.5) * -12;
      }, { passive: true });
      hero.addEventListener('pointerleave', () => {
        targetPx = 0;
        targetPy = 0;
      }, { passive: true });

      const obs = new IntersectionObserver((entries) => {
        const wasVisible = heroVisible;
        heroVisible = entries[0]?.isIntersecting ?? true;
        if (heroVisible && !wasVisible) {
          requestAnimationFrame(drawFrame);
        }
      });
      obs.observe(hero);
      requestAnimationFrame(drawFrame);
    } else {
      drawFrame(performance.now());
    }
  }

  // 3. Homepage News Archive Toggle
  const newsToggle = document.querySelector('[data-news-toggle]');
  const newsLedger = document.querySelector('[data-news-ledger]');
  if (newsToggle && newsLedger) {
    newsToggle.addEventListener('click', () => {
      const expanded = newsLedger.classList.toggle('expanded');
      newsToggle.textContent = expanded
        ? 'Show fewer updates'
        : 'Show earlier news (2024–2025)';
    });
  }

  // 4. Research Publications Filtering & Search
  const pubSearch = document.querySelector('[data-pub-search]');
  const yearBtns = document.querySelectorAll('[data-year-filter]');
  const topicBtns = document.querySelectorAll('[data-topic-filter]');
  const pubItems = document.querySelectorAll('.pub-item');
  const pubGroups = document.querySelectorAll('.pub-year-group');
  const pubCountEl = document.querySelector('[data-pub-count]');

  if (pubItems.length > 0) {
    let activeYear = 'all';
    let activeTopic = 'all';
    let query = '';

    const applyPubFilters = () => {
      let visibleCount = 0;
      pubItems.forEach((item) => {
        const itemYear = item.getAttribute('data-year') || '';
        const itemTopics = (item.getAttribute('data-topics') || '').split(',');
        const text = item.textContent.toLowerCase();

        const matchYear =
          activeYear === 'all' ||
          (activeYear === 'earlier' ? Number(itemYear) <= 2022 : itemYear === activeYear);
        const matchTopic = activeTopic === 'all' || itemTopics.includes(activeTopic);
        const matchQuery = !query || text.includes(query);

        const show = matchYear && matchTopic && matchQuery;
        item.style.display = show ? '' : 'none';
        if (show) visibleCount += 1;
      });

      pubGroups.forEach((group) => {
        const anyVisible = Array.from(group.querySelectorAll('.pub-item')).some(
          (el) => el.style.display !== 'none'
        );
        group.style.display = anyVisible ? '' : 'none';
      });

      if (pubCountEl) {
        pubCountEl.textContent = String(visibleCount);
      }
    };

    yearBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        yearBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeYear = btn.getAttribute('data-year-filter') || 'all';
        applyPubFilters();
      });
    });

    topicBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        topicBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeTopic = btn.getAttribute('data-topic-filter') || 'all';
        applyPubFilters();
      });
    });

    if (pubSearch) {
      pubSearch.addEventListener('input', (e) => {
        query = e.target.value.trim().toLowerCase();
        applyPubFilters();
      });
    }
  }

  // 5. Blog Category Filter
  const blogBtns = document.querySelectorAll('[data-blog-filter]');
  const blogCards = document.querySelectorAll('[data-blog-cat]');
  if (blogBtns.length > 0 && blogCards.length > 0) {
    blogBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        blogBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.getAttribute('data-blog-filter') || 'all';
        blogCards.forEach((card) => {
          const cardCat = card.getAttribute('data-blog-cat') || '';
          card.style.display = cat === 'all' || cardCat === cat ? '' : 'none';
        });
      });
    });
  }

  // 6. Article Reading Progress Bar
  const progressBar = document.querySelector('.read-progress');
  if (progressBar) {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progressBar.style.width = pct + '%';
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }
});
