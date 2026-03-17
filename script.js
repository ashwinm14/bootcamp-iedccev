/* ============================================
   IEDC BOOTCAMP — JavaScript (3D + Scroll + Theme)
   ============================================ */

// ─── Preloader ───
window.addEventListener('load', () => {
  const preloader = document.querySelector('.preloader');
  const fill = document.getElementById('progress-fill');
  const percent = document.getElementById('progress-percent');

  if (fill) fill.style.width = '100%';
  if (percent) percent.textContent = '100%';

  setTimeout(() => {
    if (preloader) preloader.classList.add('hidden');
  }, 1200);
});

// Simulate loading progress
document.addEventListener('DOMContentLoaded', () => {
  const fill = document.getElementById('progress-fill');
  const percent = document.getElementById('progress-percent');
  if (fill && percent) {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 20 + 5;
      if (progress > 90) { clearInterval(interval); return; }
      fill.style.width = progress + '%';
      percent.textContent = Math.floor(progress) + '%';
    }, 200);
  }
});

// ─── Theme Toggle ───
const themeToggle = document.getElementById('theme-toggle');
const body = document.documentElement;

function setTheme(theme) {
  body.setAttribute('data-theme', theme);
  localStorage.setItem('iedc-theme', theme);
}

// Load saved theme
const savedTheme = localStorage.getItem('iedc-theme') || 'dark';
setTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = body.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  });
}

// ─── Navbar Scroll Effect ───
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }
});

// ─── Mobile Menu ───
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// ─── Custom Cursor ───
function initCustomCursor() {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  // Check for touch device
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  // Smooth trailing ring
  function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover effect on interactive elements
  const hoverTargets = document.querySelectorAll('a, button, .theme-toggle, .menu-toggle, input, .track-card, .about-card, .speaker-card, .hero-cta');
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => {
      dot.classList.add('hovering');
      ring.classList.add('hovering');
    });
    el.addEventListener('mouseleave', () => {
      dot.classList.remove('hovering');
      ring.classList.remove('hovering');
    });
  });

  // Click effect
  document.addEventListener('mousedown', () => {
    dot.classList.add('clicking');
    ring.classList.add('clicking');
  });
  document.addEventListener('mouseup', () => {
    dot.classList.remove('clicking');
    ring.classList.remove('clicking');
  });

  // Hide when mouse leaves window
  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity = '1';
    ring.style.opacity = '0.5';
  });
}

// ─── Three.js 3D Hero Background ───
function initHero3D() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 30;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Create floating 3D shapes
  const shapes = [];
  const geometries = [
    new THREE.IcosahedronGeometry(1, 0),
    new THREE.OctahedronGeometry(1, 0),
    new THREE.TorusGeometry(0.7, 0.3, 8, 16),
    new THREE.TetrahedronGeometry(1, 0),
    new THREE.DodecahedronGeometry(0.8, 0),
    new THREE.TorusKnotGeometry(0.6, 0.2, 64, 8),
  ];

  const colors = [0x6c3beb, 0xe94583, 0x1de9b6, 0x6c3beb, 0xe94583, 0x1de9b6];

  for (let i = 0; i < 40; i++) {
    const geoIndex = Math.floor(Math.random() * geometries.length);
    const material = new THREE.MeshPhongMaterial({
      color: colors[geoIndex],
      transparent: true,
      opacity: 0.35,
      wireframe: Math.random() > 0.4,
      shininess: 100,
    });

    const mesh = new THREE.Mesh(geometries[geoIndex], material);
    const scale = Math.random() * 1.5 + 0.3;
    mesh.scale.set(scale, scale, scale);
    mesh.position.set(
      (Math.random() - 0.5) * 50,
      (Math.random() - 0.5) * 40,
      (Math.random() - 0.5) * 30
    );
    mesh.rotation.set(
      Math.random() * Math.PI,
      Math.random() * Math.PI,
      Math.random() * Math.PI
    );

    shapes.push({
      mesh,
      rotSpeed: { x: (Math.random() - 0.5) * 0.015, y: (Math.random() - 0.5) * 0.015 },
      floatSpeed: Math.random() * 0.005 + 0.002,
      floatOffset: Math.random() * Math.PI * 2,
    });

    scene.add(mesh);
  }

  // Lights
  const light1 = new THREE.PointLight(0x6c3beb, 2, 100);
  light1.position.set(15, 15, 15);
  scene.add(light1);

  const light2 = new THREE.PointLight(0xe94583, 2, 100);
  light2.position.set(-15, -10, 10);
  scene.add(light2);

  const light3 = new THREE.PointLight(0x1de9b6, 1.5, 100);
  light3.position.set(0, 20, -15);
  scene.add(light3);

  scene.add(new THREE.AmbientLight(0xffffff, 0.3));

  // Mouse parallax
  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  // Animation loop
  let time = 0;
  function animate() {
    requestAnimationFrame(animate);
    time += 0.01;

    shapes.forEach((s) => {
      s.mesh.rotation.x += s.rotSpeed.x;
      s.mesh.rotation.y += s.rotSpeed.y;
      s.mesh.position.y += Math.sin(time + s.floatOffset) * s.floatSpeed;
    });

    // Camera responds to mouse
    camera.position.x += (mouseX * 3 - camera.position.x) * 0.03;
    camera.position.y += (-mouseY * 2 - camera.position.y) * 0.03;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  }
  animate();

  // Resize handler
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

// ─── GSAP ScrollTrigger Animations ───
function initScrollAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  // 3D Reveal for sections
  document.querySelectorAll('.reveal-3d').forEach((el, i) => {
    gsap.fromTo(el,
      { opacity: 0, rotateX: 8, y: 60, transformPerspective: 800 },
      {
        opacity: 1, rotateX: 0, y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
        delay: i * 0.1,
      }
    );
  });

  // Left reveal
  document.querySelectorAll('.reveal-left').forEach((el) => {
    gsap.fromTo(el,
      { opacity: 0, rotateY: 10, x: -80, transformPerspective: 800 },
      {
        opacity: 1, rotateY: 0, x: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  });

  // Right reveal
  document.querySelectorAll('.reveal-right').forEach((el) => {
    gsap.fromTo(el,
      { opacity: 0, rotateY: -10, x: 80, transformPerspective: 800 },
      {
        opacity: 1, rotateY: 0, x: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  });

  // Hero parallax on scroll
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    gsap.to(heroContent, {
      y: 150,
      opacity: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }

  // Timeline items
  document.querySelectorAll('.timeline-item').forEach((item, i) => {
    gsap.fromTo(item,
      { opacity: 0, x: -40, rotateY: -8, transformPerspective: 800 },
      {
        opacity: 1, x: 0, rotateY: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
        delay: i * 0.15,
      }
    );
  });

  // Section titles - 3D flip in
  document.querySelectorAll('.section-header').forEach((header) => {
    gsap.fromTo(header,
      { opacity: 0, rotateX: -20, y: 40, transformPerspective: 600 },
      {
        opacity: 1, rotateX: 0, y: 0,
        duration: 1,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: header,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      }
    );
  });

  // Stats counter animation
  document.querySelectorAll('.stat-number').forEach((el) => {
    const target = parseInt(el.getAttribute('data-count')) || 0;
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      onEnter: () => {
        gsap.to(el, {
          innerText: target,
          duration: 2,
          snap: { innerText: 1 },
          ease: 'power2.out',
          onUpdate: function () {
            el.innerText = Math.floor(parseFloat(el.innerText)) + (el.getAttribute('data-suffix') || '');
          },
        });
      },
      once: true,
    });
  });

  // Cards stagger with 3D depth
  document.querySelectorAll('.about-card, .track-card, .speaker-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, scale: 0.9, rotateY: 15, transformPerspective: 800 },
      {
        opacity: 1, scale: 1, rotateY: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
        delay: (i % 3) * 0.15,
      }
    );
  });

  // Register box 3D entrance
  const registerBox = document.querySelector('.register-box');
  if (registerBox) {
    gsap.fromTo(registerBox,
      { opacity: 0, scale: 0.85, rotateX: 12, transformPerspective: 800 },
      {
        opacity: 1, scale: 1, rotateX: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: registerBox,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  }
}

// ─── Vanilla Tilt for cards ───
function initTiltCards() {
  if (typeof VanillaTilt === 'undefined') return;

  VanillaTilt.init(document.querySelectorAll('.about-card, .track-card, .speaker-card, .register-box'), {
    max: 8,
    speed: 400,
    glare: true,
    'max-glare': 0.15,
    perspective: 800,
  });
}

// ─── Floating Particles ───
function createParticles() {
  const overlay = document.querySelector('.particles-overlay');
  if (!overlay) return;

  for (let i = 0; i < 25; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
    particle.style.animationDelay = (Math.random() * 10) + 's';
    particle.style.width = (Math.random() * 4 + 2) + 'px';
    particle.style.height = particle.style.width;

    const colors = ['var(--accent-1)', 'var(--accent-2)', 'var(--accent-3)'];
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];

    overlay.appendChild(particle);
  }
}

// ─── Smooth Scroll for nav links ───
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─── Floating Countdown Timer ───
function initCountdown() {
  const eventDate = new Date('2026-03-28T09:00:00').getTime();
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-mins');
  const secsEl = document.getElementById('cd-secs');
  const closeBtn = document.getElementById('countdown-close');
  const countdown = document.getElementById('floating-countdown');

  if (!daysEl || !countdown) return;

  // Close button
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      countdown.classList.add('hidden');
    });
  }

  function update() {
    const now = Date.now();
    const diff = eventDate - now;

    if (diff <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minsEl.textContent = '00';
      secsEl.textContent = '00';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minsEl.textContent = String(mins).padStart(2, '0');
    secsEl.textContent = String(secs).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

// ─── Init Everything ───
document.addEventListener('DOMContentLoaded', () => {
  initHero3D();
  createParticles();
  initCountdown();
  initCustomCursor();

  // Wait for GSAP to load
  setTimeout(() => {
    initScrollAnimations();
    initTiltCards();
  }, 100);
});
