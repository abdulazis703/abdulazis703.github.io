/* ============================================================
   ABDUL AZIS — PREMIUM CV WEBSITE
   script.js
   Vanilla JS — Modular, Clean, Production-grade
   ============================================================ */

'use strict';

/* ============================================================
   SKILL DATA
   ============================================================ */
const SKILL_DATA = {
  pm: {
    bars: [
      { name: 'Agile / Scrum',     pct: 92 },
      { name: 'Sprint Planning',   pct: 88 },
      { name: 'Risk Management',   pct: 80 },
      { name: 'SDLC',              pct: 85 },
      { name: 'Budgeting',         pct: 75 },
      { name: 'Stakeholder Mgmt',  pct: 82 },
    ],
    tags: ['Kanban', 'Waterfall', 'OKR', 'Resource Allocation', 'Roadmapping', 'Milestone Tracking']
  },
  tools: {
    bars: [
      { name: 'Figma',        pct: 87 },
      { name: 'Jira / Trello', pct: 91 },
      { name: 'SQL',          pct: 78 },
      { name: 'Git',          pct: 82 },
      { name: 'HTML / CSS',   pct: 85 },
      { name: 'Mermaid.js',   pct: 70 },
    ],
    tags: ['Power BI', 'Notion', 'Miro', 'VS Code', 'Postman', 'Google Workspace']
  },
  analysis: {
    bars: [
      { name: 'UX Research',     pct: 84 },
      { name: 'Data Analytics',  pct: 79 },
      { name: 'Visualization',   pct: 82 },
    ],
    tags: ['Usability Testing', 'Persona Mapping', 'A/B Testing', 'Heatmap Analysis', 'Survey Design']
  },
  lang: {
    bars: [
      { name: 'Indonesia', pct: 100 },
      { name: 'Inggris',   pct: 78  },
      { name: 'Korea',     pct: 45  },
    ],
    tags: ['Native Speaker', 'Professional Working', 'Elementary']
  }
};

/* ============================================================
   TYPING ANIMATION
   ============================================================ */
const TypingAnimator = (() => {
  const phrases = [
    'Mahasiswa Sistem Informasi',
    'Project Manager IT',
    'UI/UX Enthusiast',
    'Data Analytics Learner',
    'Smart City Innovator'
  ];
  let phraseIdx = 0, charIdx = 0, isDeleting = false;

  function tick() {
    const el = document.getElementById('typing-text');
    if (!el) return;

    const current = phrases[phraseIdx];
    el.textContent = isDeleting
      ? current.substring(0, charIdx--)
      : current.substring(0, charIdx++);

    let delay = isDeleting ? 45 : 80;

    if (!isDeleting && charIdx > current.length) {
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && charIdx < 0) {
      charIdx = 0;
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      delay = 300;
    }
    setTimeout(tick, delay);
  }

  return { init: () => setTimeout(tick, 2200) };
})();

/* ============================================================
   LOADER WITH INTEGRATED WATERFALL REVEAL
   ============================================================ */
const Loader = (() => {
  function init() {
    const loader = document.getElementById('loader');
    const waterfall = document.getElementById('waterfall-curtain');
    
    if (!loader) return;
    document.body.style.overflow = 'hidden';

    window.addEventListener('load', () => {
      setTimeout(() => {
        // 1. Tambahkan class fade-out/hidden ke loader bawaan Anda
        loader.classList.add('hidden');
        loader.style.opacity = '0';
        loader.style.transition = 'opacity 0.4s ease';
        
        // 2. Jalankan animasi air terjun saat loader menghilang
        if (waterfall) {
          waterfall.classList.add('animate');
        }

        // 3. Picu animasi bagian Hero tepat setelah tirai mulai bergerak jatuh
        setTimeout(() => {
          document.body.style.overflow = '';
          document.querySelectorAll('#hero .reveal-up, #hero .reveal-fade')
            .forEach(el => el.classList.add('in'));
        }, 300);

        // 4. Bersihkan DOM sepenuhnya agar tidak mengganggu navigasi/klik halaman
        setTimeout(() => {
          loader.style.display = 'none';
          if (waterfall) waterfall.style.display = 'none';
        }, 1200);

      }, 2000); // Durasi penahanan loader di awal (2 detik)
    });
  }
  return { init };
})();

/* ============================================================
   AWWWARDS LEVEL NEXT-GEN INTERACTIVE CURSOR ENGINE
   ============================================================ */
const Cursor = (() => {
  // Koordinat Target (Posisi Mouse Sebenarnya)
  let mouse = { x: 0, y: 0 };
  
  // Koordinat Ter-interpolasi (Menggunakan Spring/Lerp Easing)
  let innerPos = { x: 0, y: 0 };
  let outerPos = { x: 0, y: 0 };
  let spotlightPos = { x: 0, y: 0 };
  
  // Variabel Hitung Kecepatan & Akselerasi (Velocity & Angle)
  let lastMouse = { x: 0, y: 0 };
  let velocity = 0;
  let angle = 0;
  let scrollTimeout;
  
  // DOM Elements
  let container, inner, outer, plasma, spotlight, label, labelText, canvas, ctx;
  let particlesArray = [];
  
  // Mengunci Target Magnetic Target Aktif
  let magneticTarget = null;
  let isHoveringSpecial = false;

  // Konfigurasi Easing (Semakin kecil nilainya = semakin terasa liquid & tertinggal halus)
  const LERP_INNER = 0.28;
  const LERP_OUTER = 0.075; // Menghasilkan efek inertia lag yang premium pada outer blob
  const LERP_SPOTLIGHT = 0.04; // Gerakan backlight sangat sinematik dan lambat

  class SubtleParticle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.size = Math.random() * 1.5 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.6;
      this.speedY = (Math.random() - 0.5) * 0.6;
      this.opacity = 0.5;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.opacity -= 0.008; // Perlahan memudar singkat
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = '#34d399';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function handleParticles() {
    // Generate particle hanya jika mouse bergerak cukup cepat (Subtle Aura)
    if (velocity > 3 && particlesArray.length < 25) {
      particlesArray.push(new SubtleParticle(outerPos.x, outerPos.y));
    }
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
      particlesArray[i].draw();
      if (particlesArray[i].opacity <= 0) {
        particlesArray.splice(i, 1);
        i--;
      }
    }
  }

  function init() {
    // Cek apakah touch device (Mobile/Tablet) -> Jangan jalankan cursor custom
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

    container = document.getElementById('nextgen-cursor');
    if (!container) return;

    inner = container.querySelector('.ng-cursor-inner');
    outer = container.querySelector('.ng-cursor-outer');
    plasma = container.querySelector('.ng-cursor-plasma');
    spotlight = container.querySelector('.ng-cursor-spotlight');
    label = container.querySelector('.ng-cursor-label');
    labelText = container.querySelector('.ng-cursor-label-text');
    canvas = document.getElementById('ng-cursor-particle-canvas');
    
    if (canvas) {
      ctx = canvas.getContext('2d');
      resizeCanvas();
      window.addEventListener('resize', resizeCanvas);
    }

    // Set posisi awal di tengah layar agar tidak kaget saat pertama masuk
    mouse.x = window.innerWidth / 2;
    mouse.y = window.innerHeight / 2;
    innerPos = { ...mouse };
    outerPos = { ...mouse };
    spotlightPos = { ...mouse };

    // Event Listeners
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', () => container.classList.add('is-clicked'));
    window.addEventListener('mouseup', () => container.classList.remove('is-clicked'));
    window.addEventListener('scroll', onScroll);

    setupHoverInteractions();
    
    // Mulai Loop Animasi Performa Tinggi (60fps GPU Accelerated)
    requestAnimationFrame(renderLoop);
  }

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function onMouseMove(e) {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }

  function onScroll() {
    container.classList.add('is-scrolling');
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      container.classList.remove('is-scrolling');
    }, 150);
  }

  function setupHoverInteractions() {
    // 1. Standard Premium Hover (Buttons, Nav items, Anchor links)
    const standardHoverElements = document.querySelectorAll('a, button, .theme-toggle, .nav__link');
    standardHoverElements.forEach(el => {
      // Pasang efek magnetik halus jika element berukuran kecil/sedang
      if(el.classList.contains('nav__link') || el.tagName === 'BUTTON' || el.classList.contains('theme-toggle')) {
        el.classList.add('ng-magnetic-item');
      }

      el.addEventListener('mouseenter', (e) => {
        container.classList.add('is-hovered');
        if (el.classList.contains('ng-magnetic-item')) {
          magneticTarget = e.currentTarget;
        }
        
        // Atur dimensi capsule mengikuti ukuran elemen yang di-hover
        const rect = el.getBoundingClientRect();
        const padding = 12;
        plasma.style.width = `${rect.width + padding}px`;
        plasma.style.height = `${rect.height + padding}px`;
      });

      el.addEventListener('mouseleave', () => {
        container.classList.remove('is-hovered');
        magneticTarget = null;
        // Kembalikan ke ukuran dasar liquid circle
        plasma.style.width = '100%';
        plasma.style.height = '100%';
        el.style.transform = 'translate3d(0px, 0px, 0px)';
      });
    });

    // 2. Project Preview Card Hover Mode ("View Project")
    const projectCards = document.querySelectorAll('.project-card, .timeline__card, .glass-card');
    projectCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        container.classList.add('is-project');
        if(labelText) labelText.textContent = 'View';
        
        // Efek Tilting Card interaktif halus
        card.style.transition = 'transform 0.4s cubic-bezier(0.1, 0.8, 0.2, 1)';
      });

      card.addEventListener('mousemove', (e) => {
        // Subtle Card Tilting Physics berdasarkan posisi cursor di dalam card
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width/2;
        const y = e.clientY - rect.top - rect.height/2;
        card.style.transform = `perspective(1000px) rotateX(${-y * 0.03}deg) rotateY(${x * 0.03}deg) translateY(-5px)`;
      });

      card.addEventListener('mouseleave', () => {
        container.classList.remove('is-project');
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      });
    });
  }

  function renderLoop() {
    // 1. Hitung Velocity & Gerak Arah (Untuk Efek Blob Stretch)
    const dx = mouse.x - lastMouse.x;
    const dy = mouse.y - lastMouse.y;
    
    // Kalkulasi Easing Physics dasar
    velocity = Math.min(Math.sqrt(dx * dx + dy * dy), 120); 
    angle = Math.atan2(dy, dx) * (180 / Math.PI);

    lastMouse.x = mouse.x;
    lastMouse.y = mouse.y;

    // 2. Handle Snapping Sistem Magnetik jika target dikunci
    let targetX = mouse.x;
    let targetY = mouse.y;

    if (magneticTarget) {
      const rect = magneticTarget.getBoundingClientRect();
      const elemCenterX = rect.left + rect.width / 2;
      const elemCenterY = rect.top + rect.height / 2;

      // Tarik posisi pusat cursor mendekati pusat elemen (Magnetic Intensity 45%)
      targetX = elemCenterX + (mouse.x - elemCenterX) * 0.45;
      targetY = elemCenterY + (mouse.y - elemCenterY) * 0.45;

      // Berikan feedback visual balik ke elemen (Elemen ikut tertarik sedikit ke arah mouse)
      magneticTarget.style.transform = `translate3d(${(mouse.x - elemCenterX) * 0.25}px, ${(mouse.y - elemCenterY) * 0.25}px, 0px)`;
    }

    // 3. Aplikasikan Formula Easing Lerp Terpisah (Multi-Layer Easing)
    innerPos.x += (mouse.x - innerPos.x) * LERP_INNER;
    innerPos.y += (mouse.y - innerPos.y) * LERP_INNER;

    outerPos.x += (targetX - outerPos.x) * LERP_OUTER;
    outerPos.y += (targetY - outerPos.y) * LERP_OUTER;

    spotlightPos.x += (mouse.x - spotlightPos.x) * LERP_SPOTLIGHT;
    spotlightPos.y += (mouse.y - spotlightPos.y) * LERP_SPOTLIGHT;

    // 4. Transformasikan Posisi via Hardware Acceleration (Translate3d)
    inner.style.transform = `translate3d(${innerPos.x}px, ${innerPos.y}px, 0px)`;
    spotlight.style.transform = `translate3d(${spotlightPos.x}px, ${spotlightPos.y}px, 0px)`;
    
    if (container.classList.contains('is-project')) {
      label.style.transform = `translate3d(${outerPos.x}px, ${outerPos.y}px, 0px)`;
    }

    // 5. Efek Deformasi Organik (Stretching Blob saat ditarik cepat)
    if (!container.classList.contains('is-hovered') && !container.classList.contains('is-project')) {
      const scaleX = 1 + (velocity * 0.0045);
      const scaleY = 1 - (velocity * 0.003);
      outer.style.transform = `translate3d(${outerPos.x}px, ${outerPos.y}px, 0px) rotate(${angle}deg) scale(${scaleX}, ${scaleY})`;
    } else {
      // Jika sedang hovering element, hilangkan rotasi agar posisi capsule tidak miring
      outer.style.transform = `translate3d(${outerPos.x}px, ${outerPos.y}px, 0px) rotate(0deg) scale(1)`;
    }

    // 6. Jalankan Render Canvas Fluid Particle
    if (ctx) handleParticles();

    // Loop tanpa henti secara efisien
    requestAnimationFrame(renderLoop);
  }

  return { init };
})();

/* ============================================================
   MOUSE-FOLLOW GLOW ORB
   ============================================================ */
const MouseGlow = (() => {
  function init() {
    const orb = document.createElement('div');
    orb.id = 'mouse-glow';
    document.body.appendChild(orb);

    let lastX = -9999, lastY = -9999;
    let ticking = false;

    document.addEventListener('mousemove', e => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (!ticking) {
        requestAnimationFrame(() => {
          orb.style.left = lastX + 'px';
          orb.style.top  = lastY + 'px';
          ticking = false;
        });
        ticking = true;
      }
    });
  }
  return { init };
})();

/* ============================================================
   NAVBAR
   ============================================================ */
const Navbar = (() => {
  let lastScroll = 0;

  function init() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    // Scroll shrink
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      navbar.classList.toggle('scrolled', y > 50);
      lastScroll = y;
    }, { passive: true });

    // Active nav spy
    const sections = document.querySelectorAll('section[id]');
    const navLinks  = document.querySelectorAll('.nav-link');

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.section === entry.target.id);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach(s => observer.observe(s));

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', e => {
        const id = link.getAttribute('href').slice(1);
        const target = document.getElementById(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        // Close mobile menu
        closeMobileMenu();
      });
    });
  }

  function closeMobileMenu() {
    const menu   = document.getElementById('mobile-menu');
    const toggle = document.getElementById('menu-toggle');
    if (!menu || !toggle) return;
    menu.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  return { init };
})();

/* ============================================================
   MOBILE MENU
   ============================================================ */
const MobileMenu = (() => {
  function init() {
    const toggle = document.getElementById('menu-toggle');
    const menu   = document.getElementById('mobile-menu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      menu.setAttribute('aria-hidden', String(!isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }
  return { init };
})();

/* ============================================================
   THEME TOGGLE
   ============================================================ */
const ThemeToggle = (() => {
  const KEY = 'cv-theme';

  function apply(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(KEY, theme);
  }

  function init() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;

    const saved = localStorage.getItem(KEY) || 'dark';
    apply(saved);

    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      apply(current === 'dark' ? 'light' : 'dark');
    });
  }

  return { init };
})();

/* ============================================================
   SCROLL REVEAL (IntersectionObserver)
   ============================================================ */
const ScrollReveal = (() => {
  function init() {
    const els = document.querySelectorAll('.reveal-up, .reveal-fade');

    // Hero elements already triggered after loader
    const nonHero = Array.from(els).filter(el => !el.closest('#hero'));

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    nonHero.forEach(el => observer.observe(el));
  }

  return { init };
})();

/* ============================================================
   COUNTER ANIMATION
   ============================================================ */
const CounterAnimation = (() => {
  function animateCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const start    = performance.now();

    function update(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  function init() {
    const counters = document.querySelectorAll('.counter');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
  }

  return { init };
})();

/* ============================================================
   SKILL BARS (the star of the show!)
   ============================================================ */
const SkillBars = (() => {
  let currentCat = 'pm';
  let barsAnimated = false;

  // Render bar items into DOM
  function renderBars(cat) {
    const container = document.getElementById('bars-container');
    if (!container) return;
    container.innerHTML = '';

    SKILL_DATA[cat].bars.forEach((skill, i) => {
      const item = document.createElement('div');
      item.className = 'skill-item';
      item.innerHTML = `
        <div class="skill-label-row">
          <span class="skill-name">${skill.name}</span>
          <span class="skill-pct" id="skill-pct-${i}">0%</span>
        </div>
        <div class="bar-bg">
          <div class="bar-fill" id="skill-bar-${i}" data-pct="${skill.pct}"></div>
        </div>
      `;
      container.appendChild(item);
    });
  }

  // Animate all bars with stagger
  function animateBars(cat) {
    SKILL_DATA[cat].bars.forEach((skill, i) => {
      setTimeout(() => {
        const bar = document.getElementById(`skill-bar-${i}`);
        const pct = document.getElementById(`skill-pct-${i}`);
        if (!bar || !pct) return;

        // Trigger width transition
        bar.style.width = skill.pct + '%';
        bar.classList.add('animated');
        pct.classList.add('show');

        // Animated number counter
        const target   = skill.pct;
        const duration = 1100;
        const start    = performance.now();

        function tick(now) {
          const elapsed  = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out expo feel
          const eased = 1 - Math.pow(1 - progress, 3);
          pct.textContent = Math.round(eased * target) + '%';
          if (progress < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
      }, i * 90);
    });
  }

  // Render tags with stagger fade-in
  function renderTags(cat) {
    const container = document.getElementById('tags-container');
    if (!container) return;
    container.innerHTML = '';

    SKILL_DATA[cat].tags.forEach((tag, i) => {
      const span = document.createElement('span');
      span.className = 'skill-tag';
      span.textContent = tag;
      container.appendChild(span);
      setTimeout(() => span.classList.add('in'), 500 + i * 70);
    });
  }

  // Switch category
  function switchCat(cat) {
    if (cat === currentCat) return;
    currentCat = cat;

    // Update tab styles
    document.querySelectorAll('.skill-tab').forEach(btn => {
      const isActive = btn.dataset.cat === cat;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    // Re-render and animate
    renderBars(cat);
    renderTags(cat);
    animateBars(cat);
  }

  function init() {
    document.querySelectorAll('.skill-tab').forEach(btn => {
      btn.addEventListener('click', () => switchCat(btn.dataset.cat));
    });

    renderBars('pm');
    renderTags('pm');

    const section = document.getElementById('skills');
    if (!section) return;

    // Trigger AI System Booting & Skill Animation
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !barsAnimated) {
          barsAnimated = true;
          
          // 1. Activate System HUD (Grid, Drop Line, Scanline)
          section.classList.add('system-active');
          
          // 2. Start Data Particles
          initEnergyParticles();

          // 3. Staggered Skill Bar Build-up (Diberi Jeda Kalibrasi)
          setTimeout(() => {
            animateBars(currentCat);
          }, 400); // Delay 400ms memberi efek sistem sedang "booting"
          
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.30 }); // Turunkan threshold sedikit agar lebih responsif

    observer.observe(section);
  }

  // --- SUBTLE DATA PARTICLES LOGIC ---
  function initEnergyParticles() {
    const container = document.getElementById('energy-particles');
    if (!container) return;

    // Batasi particle agar tidak ramai (MAX 15)
    for (let i = 0; i < 15; i++) {
      const particle = document.createElement('div');
      const size = Math.random() * 2 + 1;
      
      particle.style.cssText = `
        position: absolute;
        width: ${size}px; height: ${size}px;
        background: var(--c-emerald-300);
        box-shadow: 0 0 ${size * 3}px var(--c-emerald-300);
        border-radius: 50%;
        top: ${Math.random() * 100}%;
        left: ${Math.random() * 100}%;
        opacity: 0;
        animation: float-data ${Math.random() * 10 + 10}s cubic-bezier(0.34, 1.56, 0.64, 1) infinite;
        animation-delay: ${Math.random() * 5}s;
        pointer-events: none;
      `;
      container.appendChild(particle);
    }

    // Inject Keyframes jika belum ada
    if (!document.getElementById('energy-particle-style')) {
      const style = document.createElement('style');
      style.id = 'energy-particle-style';
      style.textContent = `
        @keyframes float-data {
          0% { transform: translateY(0) translateX(0); opacity: 0; }
          20% { opacity: 0.6; }
          80% { opacity: 0.6; }
          100% { transform: translateY(-80px) translateX(20px); opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }
  }

  return { init };
})();

/* ============================================================
   TIMELINE DIMENSION SHIFT (CINEMATIC ARCHIVE)
   ============================================================ */
const TimelineDimensionShift = (() => {
  // Pengunci isShifted dihapus agar animasi bisa bolak-balik tanpa batas

  function init() {
    const timelineSec = document.getElementById('timeline');
    const skillsSec = document.getElementById('skills');
    const timelineItems = document.querySelectorAll('.timeline__item');
    
    if (!timelineSec) return;

    // 1. Bi-Directional Dimension Shift & System Shutdown Observer
    const portalObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // KONDISI 1: User SCROLL TURUN (Masuk Timeline)
          // Matikan Skill System
          if (skillsSec) skillsSec.classList.add('shutdown-mode');
          
          // Aktifkan lorong Timeline
          timelineSec.classList.add('dimension-active');
          
          // Tembakkan Sweep Cahaya
          setTimeout(() => {
            timelineSec.classList.add('sweep-active');
          }, 400);
        } else {
          // KONDISI 2: User KELUAR area Timeline
          // Cek apakah posisinya KEMBALI KE ATAS (Skills)
          if (entry.boundingClientRect.top > 0) {
            // Cabut class shutdown agar Progress Bar kembali mengisi (Re-Boot)
            if (skillsSec) skillsSec.classList.remove('shutdown-mode');
            
            // Reset state timeline
            timelineSec.classList.remove('dimension-active');
            timelineSec.classList.remove('sweep-active');
          }
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -15% 0px" });

    portalObserver.observe(timelineSec);

    // 2. Staggered Card Reveal & Node Activation
    const itemObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Tambahkan jeda mikro (stagger) berdasarkan indeks elemen jika muncul bersamaan
          setTimeout(() => {
            entry.target.classList.add('is-active');
          }, 100);
          itemObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25, rootMargin: "0px 0px -10% 0px" });

    timelineItems.forEach(item => itemObserver.observe(item));

    // 3. Dynamic Neon Line Growth (Scroll Linked)
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const rect = timelineSec.getBoundingClientRect();
          const viewHeight = window.innerHeight;
          
          // Cek apakah timeline sedang ada di layar
          if (rect.top < viewHeight && rect.bottom > 0) {
            // Kalkulasi seberapa jauh user men-scroll ke dalam timeline
            // (0 = baru masuk, 1 = sudah di ujung bawah)
            const scrollDistance = viewHeight - rect.top;
            const totalHeight = rect.height + viewHeight * 0.2;
            let progress = (scrollDistance / totalHeight) * 100;
            
            // Batasi 0% - 100%
            progress = Math.max(0, Math.min(progress, 100));
            
            // Inject ke CSS Variable untuk garis yang tumbuh mulus
            timelineSec.style.setProperty('--line-progress', `${progress}%`);
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  return { init };
})();

/* ============================================================
   CINEMATIC LIQUID DEPTH MORPH TRANSITION
   ============================================================ */
const LiquidMorphTransition = (() => {
  let currentProgress = 0;
  let targetProgress = 0;
  let isSweeping = false;
  let ticking = false;

  function init() {
    const hero = document.getElementById('hero');
    const about = document.getElementById('about');
    const morphLayer = document.getElementById('liquid-morph');
    
    // Jangan jalankan jika elemen tidak ada atau di mobile (demi performa)
    if (!hero || !about || !morphLayer || window.innerWidth < 768) return;

    function renderLoop() {
      const vh = window.innerHeight;
      const aboutRect = about.getBoundingClientRect();

      // Kalkulasi seberapa jauh About sudah masuk layar
      // 0 = About masih di bawah layar, 1 = About menyentuh atas layar
      let rawProgress = 1 - (aboutRect.top / vh);
      
      // Batasi nilai agar tidak berlebihan
      rawProgress = Math.min(Math.max(rawProgress, 0), 1.2);
      targetProgress = rawProgress;

      // Easing LERP (Linear Interpolation) -> Memberi efek "Lag/Smooth" yang mahal
      currentProgress += (targetProgress - currentProgress) * 0.08;

      // 1. HERO SINKING (Depth Distortion)
      const hScale = 1 - (0.08 * currentProgress);       // Scale down 1 -> 0.92
      const hBlur = 12 * currentProgress;                // Blur up 0px -> 12px
      const hOpacity = 1 - (0.35 * currentProgress);     // Fade out 1 -> 0.65
      const hY = -120 * currentProgress;                 // Mundur ke atas -120px

      // 2. LIQUID MORPH RISING (Bentuk Cairan)
      const mScale = 0.9 + (0.1 * Math.min(currentProgress, 1)); // Membesar ke samping
      const mRadius = 50 - (50 * Math.min(currentProgress, 1));  // Membulat -> Kotak (50% ke 0%)

      // Inject CSS Variables secara real-time (60fps hardware accelerated)
      hero.style.setProperty('--h-scale', hScale.toFixed(4));
      hero.style.setProperty('--h-blur', hBlur.toFixed(2));
      hero.style.setProperty('--h-opacity', hOpacity.toFixed(4));
      hero.style.setProperty('--h-y', hY.toFixed(2));

      morphLayer.style.setProperty('--m-scale', mScale.toFixed(4));
      morphLayer.style.setProperty('--m-radius', mRadius.toFixed(2));

      // 3. AURORA SWEEP TRIGGER
      if (currentProgress > 0.65 && !isSweeping) {
        isSweeping = true;
        morphLayer.classList.add('sweep');
      } else if (currentProgress < 0.2 && isSweeping) {
        // Reset aurora jika user scroll naik lagi ke atas
        isSweeping = false;
        morphLayer.classList.remove('sweep');
      }

      // Hentikan requestAnimationFrame jika sudah stabil untuk hemat CPU
      if (Math.abs(targetProgress - currentProgress) > 0.001) {
        requestAnimationFrame(renderLoop);
      } else {
        ticking = false;
      }
    }

    // Scroll Listener
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(renderLoop);
      }
    }, { passive: true });

    // Initial Kick
    requestAnimationFrame(renderLoop);
  }

  return { init };
})();

/* ============================================================
   RIPPLE EFFECT ON BUTTONS
   ============================================================ */
const RippleEffect = (() => {
  function init() {
    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('click', e => {
        const rect = btn.getBoundingClientRect();
        // Use CSS ::after pseudo via class toggle
        btn.classList.remove('ripple-active');
        void btn.offsetWidth; // reflow
        btn.classList.add('ripple-active');
        setTimeout(() => btn.classList.remove('ripple-active'), 600);
      });
    });
  }

  return { init };
})();

/* ============================================================
   LAZY IMAGE LOADING (fade-in)
   ============================================================ */
const LazyImages = (() => {
  function init() {
    const imgs = document.querySelectorAll('.lazy-img');
    imgs.forEach(img => {
      img.style.opacity = '0';
      img.style.transition = 'opacity 0.6s ease';
    });

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.addEventListener('load', () => { img.style.opacity = '1'; });
          if (img.complete) img.style.opacity = '1';
          observer.unobserve(img);
        }
      });
    }, { threshold: 0.1 });

    imgs.forEach(img => observer.observe(img));
  }

  return { init };
})();

/* ============================================================
   CONTACT FORM
   ============================================================ */
const ContactForm = (() => {
  function init() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn  = form.querySelector('[type="submit"]');
      const span = btn.querySelector('span');

      // Loading state
      btn.disabled = true;
      const orig = span.textContent;
      span.textContent = 'Sending...';

      // Simulate send (replace with real fetch/emailjs)
      setTimeout(() => {
        span.textContent = 'Message Sent ✓';
        btn.style.background = 'linear-gradient(135deg, #065f46, #059669)';
        setTimeout(() => {
          span.textContent = orig;
          btn.disabled = false;
          btn.style.background = '';
          form.reset();
        }, 2500);
      }, 1500);
    });
  }

  return { init };
})();

/* ============================================================
   FOOTER YEAR
   ============================================================ */
function setFooterYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ============================================================
   PARALLAX (subtle hero background grid)
   ============================================================ */
const Parallax = (() => {
  let ticking = false;

  function init() {
    const grid = document.querySelector('.hero__grid-lines');
    if (!grid) return;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const y = window.scrollY;
          grid.style.transform = `translateY(${y * 0.15}px)`;
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  return { init };
})();

/* ============================================================
   PROGRESS BAR — Reading Progress (top of page)
   ============================================================ */
const ReadingProgress = (() => {
  function init() {
    const bar = document.createElement('div');
    bar.style.cssText = `
      position:fixed;top:0;left:0;height:2px;width:0%;
      background:linear-gradient(90deg,#065f46,#34d399);
      z-index:9999;pointer-events:none;
      transition:width 0.1s linear;
    `;
    document.body.appendChild(bar);

    window.addEventListener('scroll', () => {
      const total   = document.documentElement.scrollHeight - window.innerHeight;
      const current = window.scrollY;
      bar.style.width = (total > 0 ? (current / total) * 100 : 0) + '%';
    }, { passive: true });
  }

  return { init };
})();

/* ============================================================
   PARTICLES (subtle floating in hero background)
   ============================================================ */
const Particles = (() => {
  function createParticle(container) {
    const p = document.createElement('div');
    const size = Math.random() * 3 + 1;
    const x    = Math.random() * 100;
    const delay = Math.random() * 8;
    const dur  = Math.random() * 12 + 8;

    p.style.cssText = `
      position:absolute;
      width:${size}px;height:${size}px;
      border-radius:50%;
      background:rgba(52,211,153,${Math.random() * 0.3 + 0.05});
      left:${x}%;
      bottom:-10px;
      animation:particle-rise ${dur}s linear ${delay}s infinite;
      pointer-events:none;
    `;
    container.appendChild(p);
  }

  function init() {
    const hero = document.getElementById('hero');
    if (!hero) return;

    // Inject keyframes once
    if (!document.getElementById('particle-style')) {
      const style = document.createElement('style');
      style.id = 'particle-style';
      style.textContent = `
        @keyframes particle-rise {
          0%   { transform:translateY(0) scale(1); opacity:0; }
          10%  { opacity:1; }
          90%  { opacity:0.3; }
          100% { transform:translateY(-100vh) scale(0.5); opacity:0; }
        }
      `;
      document.head.appendChild(style);
    }

    const container = document.createElement('div');
    container.setAttribute('aria-hidden', 'true');
    container.style.cssText = 'position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0;';
    hero.appendChild(container);

    for (let i = 0; i < 18; i++) createParticle(container);
  }

  return { init };
})();

/* ============================================================
   SPOTLIGHT CURSOR EFFECT (on skills section)
   ============================================================ */
const SpotlightEffect = (() => {
  function init() {
    const skills = document.getElementById('skills');
    if (!skills || window.matchMedia('(pointer: coarse)').matches) return;

    skills.addEventListener('mousemove', e => {
      const rect = skills.getBoundingClientRect();
      const x    = e.clientX - rect.left;
      const y    = e.clientY - rect.top;
      skills.style.setProperty('--spotlight-x', x + 'px');
      skills.style.setProperty('--spotlight-y', y + 'px');
    });

    // Inject spotlight overlay CSS once
    if (!document.getElementById('spotlight-style')) {
      const s = document.createElement('style');
      s.id = 'spotlight-style';
      s.textContent = `
        #skills {
          --spotlight-x: 50%;
          --spotlight-y: 50%;
        }
        #skills::after {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(
            600px circle at var(--spotlight-x) var(--spotlight-y),
            rgba(52, 211, 153, 0.04) 0%,
            transparent 65%
          );
          pointer-events: none;
          z-index: 0;
        }
        #skills > * { position: relative; z-index: 1; }
      `;
      document.head.appendChild(s);
    }
  }

  return { init };
})();

/* ============================================================
   GLASS REFLECTION HOVER (project cards)
   ============================================================ */
const GlassHover = (() => {
  function init() {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    document.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width)  * 100;
        const y = ((e.clientY - rect.top)  / rect.height) * 100;
        card.style.background = `
          radial-gradient(
            120px circle at ${x}% ${y}%,
            rgba(52, 211, 153, 0.08),
            transparent 80%
          ),
          rgba(255,255,255,0.025)
        `;
      });

      card.addEventListener('mouseleave', () => {
        card.style.background = '';
      });
    });
  }

  return { init };
})();

/* ============================================================
   DEBOUNCE UTILITY
   ============================================================ */
function debounce(fn, ms) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}

/* ============================================================
   RESIZE HANDLER
   ============================================================ */
const ResizeHandler = (() => {
  function init() {
    window.addEventListener('resize', debounce(() => {
      // Reinitialize anything layout-dependent if needed
    }, 200));
  }
  return { init };
})();

/* ============================================================
   SMOOTH SECTION REVEAL — clip-path morphing
   ============================================================ */
const SectionMorphReveal = (() => {
  function init() {
    // Inject style
    const style = document.createElement('style');
    style.id = 'morph-style';
    style.textContent = `
      .morph-reveal {
        clip-path: inset(0 0 8% 0);
        opacity: 0;
        transition: clip-path 0.9s cubic-bezier(0.16,1,0.3,1),
                    opacity 0.6s ease;
      }
      .morph-reveal.in {
        clip-path: inset(0 0 0% 0);
        opacity: 1;
      }
    `;
    document.head.appendChild(style);

    // Apply to section headings
    document.querySelectorAll('.section-heading').forEach(h => {
      h.classList.add('morph-reveal');
    });

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    document.querySelectorAll('.morph-reveal').forEach(el => {
      // Don't double-observe hero
      if (!el.closest('#hero')) observer.observe(el);
    });
  }

  return { init };
})();

/* ============================================================
   PAGE TRANSITION OVERLAY (link clicks)
   ============================================================ */
const PageTransition = (() => {
  function init() {
    const overlay = document.getElementById('page-transition');
    if (!overlay) return;

    // External links only
    document.querySelectorAll('a[href^="http"]').forEach(link => {
      link.addEventListener('click', e => {
        if (link.target === '_blank') return; // skip new-tab links
        e.preventDefault();
        const href = link.href;
        overlay.classList.add('active');
        setTimeout(() => { window.location.href = href; }, 350);
      });
    });
  }

  return { init };
})();

/* ============================================================
   PROJECT UNIVERSE DEPLOYMENT (CINEMATIC SHOWCASE)
   ============================================================ */
const ProjectUniverseDeployment = (() => {
  let isDeployed = false;

  function init() {
    const deploymentAnchor = document.getElementById('universe-deployment');
    const portfolioSec = document.getElementById('portfolio');
    const projectCards = document.querySelectorAll('.project-card');
    
    if (!deploymentAnchor || !portfolioSec) return;

    // Tambahkan delay stagger ke masing-masing kartu untuk efek materialize
    projectCards.forEach((card, index) => {
      card.style.transitionDelay = `${index * 0.15}s`; // Stagger 150ms
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !isDeployed) {
          isDeployed = true;
          
          // 1. Tembakkan Beam Vertikal
          deploymentAnchor.classList.add('beam-active');
          
          // 2. Ledakkan Beam Horizontal & Tarik Kamera Maju (Materialize)
          setTimeout(() => {
            deploymentAnchor.classList.add('beam-explode');
            portfolioSec.classList.add('universe-active');
          }, 200); // Sinkronisasi jeda sekuens 200ms anti-delay kosong

          // 3. Bersihkan transition delay setelah animasi masuk selesai
          setTimeout(() => {
            projectCards.forEach(card => {
              card.style.transitionDelay = '0s';
            });
          }, 1500);

          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px 30% 0px" }); // Sensitivitas tinggi anti-blank

    // Observasi anchor beam
    observer.observe(deploymentAnchor);
  }

  return { init };
})();

/* ============================================================
   CERTIFICATIONS ENGINE (CINEMATIC MARQUEE & GLOW)
   ============================================================ */
const CertificationsEngine = (() => {
  function init() {
    const track = document.getElementById('cert-track');
    if (!track) return;

    // 1. Seamless Infinite Marquee Cloning
    // Ambil isi asli HTML, lalu gandakan agar saat berjalan tidak ada ruang kosong
    const originalContent = track.innerHTML;
    track.innerHTML = originalContent + originalContent;

    // 2. Awwwards Style Mouse-Follow Glow on Cards
    // Hanya dieksekusi di perangkat desktop (pointer presisi)
    if (window.matchMedia('(pointer: fine)').matches) {
      const cards = document.querySelectorAll('.cert-card');
      
      cards.forEach(card => {
        card.addEventListener('mousemove', e => {
          const rect = card.getBoundingClientRect();
          // Hitung posisi kursor relatif terhadap ujung kiri atas card
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          
          // Inject koordinat ke CSS Variables untuk dirender oleh radial-gradient
          card.style.setProperty('--mouse-x', `${x}px`);
          card.style.setProperty('--mouse-y', `${y}px`);
        });

        // Reset efek (opsional, tapi bagus untuk performa jika user keluar cepat)
        card.addEventListener('mouseleave', () => {
          card.style.setProperty('--mouse-x', `50%`);
          card.style.setProperty('--mouse-y', `50%`);
        });
      });
    }
  }

  return { init };
})();

/* ============================================================
   23. TESTIMONIALS ENGINE (INFINITE MARQUEE & GLOW REFLECTION)
   ============================================================ */
const TestimonialsEngine = (() => {
  function init() {
    const track = document.getElementById('testi-track');
    if (!track) return;

    // 1. Seamless Loop Setup (Duplikasi Konten Track Dom)
    // Menyalin seluruh node card testimoni agar berjalan tanpa patah/putus saat loop animasi CSS aktif
    const itemsContent = track.innerHTML;
    track.innerHTML = itemsContent + itemsContent;

    // 2. Premium Light Tracking System (Mouse Move Interaction)
    // Efek hanya dieksekusi pada desktop device untuk performa rendering dan efisiensi baterai seluler
    if (window.matchMedia('(pointer: fine)').matches) {
      const cards = document.querySelectorAll('.testi-card');

      cards.forEach(card => {
        card.addEventListener('mousemove', e => {
          const boundingBox = card.getBoundingClientRect();
          // Hitung jarak x dan y kursor relatif terhadap titik koordinat internal box card
          const currentX = e.clientX - boundingBox.left;
          const currentY = e.clientY - boundingBox.top;

          // Kirim data presisi kursor sebagai CSS variable tokens ke engine CSS
          card.style.setProperty('--t-mouse-x', `${currentX}px`);
          card.style.setProperty('--t-mouse-y', `${currentY}px`);
        });

        // Pengaman performa: Mengembalikan koordinat backlight ke pusat card saat kursor menjauh
        card.addEventListener('mouseleave', () => {
          card.style.setProperty('--t-mouse-x', '50%');
          card.style.setProperty('--t-mouse-y', '50%');
        });
      });
    }
  }

  return { init };
})();

/* ============================================================
   MAIN INIT
   ============================================================ */
function init() {
  Loader.init();
  Cursor.init();
  MouseGlow.init();
  ThemeToggle.init();
  Navbar.init();
  MobileMenu.init();
  TypingAnimator.init();
  ScrollReveal.init();
  CounterAnimation.init();
  SkillBars.init();
  TimelineDimensionShift.init();
  ProjectUniverseDeployment.init();
  LiquidMorphTransition.init();
  RippleEffect.init();
  LazyImages.init();
  ContactForm.init();
  Parallax.init();
  ReadingProgress.init();
  Particles.init();
  SpotlightEffect.init();
  GlassHover.init();
  ResizeHandler.init();
  SectionMorphReveal.init();
  PageTransition.init();
  CertificationsEngine.init();
  TestimonialsEngine.init(); /* <-- BOOTING ENGINE TESTIMONIAL MARQUEE & LIGHT REFLECTION */
  setFooterYear();
}

/* Start when DOM is ready (Inisialisasi Tunggal Bersih) */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}