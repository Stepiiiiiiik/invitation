/* ============================================================
   Приглашение — логика
   ============================================================ */
(function () {
  'use strict';

  const scroller = document.querySelector('.scroller');
  const pages = Array.from(document.querySelectorAll('.page'));
  const dots = Array.from(document.querySelectorAll('.dot'));

  /* ---------- Появление элементов при прокрутке ---------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    },
    { threshold: 0.2 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  /* ---------- Подсветка активной точки + запуск салюта ---------- */
  const pageObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        dots.forEach((d) =>
          d.classList.toggle('is-active', d.getAttribute('href') === '#' + id)
        );
      });
    },
    { root: scroller, threshold: 0.55 }
  );
  pages.forEach((p) => pageObserver.observe(p));

  /* ---------- Плавный переход по клику на точку/подсказку ---------- */
  document.querySelectorAll('a[href^="#page"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ============================================================
     САЛЮТ (canvas)
     ============================================================ */
  const canvas = document.querySelector('.fireworks');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let rafId = null;

  const COLORS = ['#d96d8f', '#f4a300', '#7e57c2', '#ff6f91', '#ffd166', '#06d6a0', '#ef476f'];

  function sizeCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  function burst(x, y) {
    const count = 60 + Math.floor(Math.random() * 30);
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count;
      const speed = 2 + Math.random() * 4;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: 0.012 + Math.random() * 0.012,
        color: Math.random() < 0.3 ? COLORS[Math.floor(Math.random() * COLORS.length)] : color,
        size: 2 + Math.random() * 2,
      });
    }
  }

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05;       // гравитация
      p.vx *= 0.99;
      p.life -= p.decay;

      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    particles = particles.filter((p) => p.life > 0);

    if (particles.length > 0) {
      rafId = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function launchFireworks() {
    sizeCanvas();
    let shots = 0;
    const maxShots = 10;
    const interval = setInterval(() => {
      const x = canvas.width * (0.15 + Math.random() * 0.7);
      const y = canvas.height * (0.15 + Math.random() * 0.4);
      burst(x, y);
      if (!rafId) tick();
      if (++shots >= maxShots) clearInterval(interval);
    }, 350);
  }

  window.addEventListener('resize', sizeCanvas);

  /* ---------- Кнопка «Согласиться» ---------- */
  const btn = document.getElementById('agreeBtn');
  const yay = document.getElementById('yay');

  btn.addEventListener('click', () => {
    btn.classList.add('is-hidden');
    yay.classList.add('is-shown');
    launchFireworks();
  });
})();
