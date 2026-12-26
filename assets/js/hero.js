/* ============================================================
   هفت‌سبز — هیرو: برگ‌های شناور روی بوم + پارالاکس
   ============================================================ */
window.HS = window.HS || {};

HS.Hero = (function () {
  'use strict';
  const U = HS.U;

  function initCanvas() {
    const cv = document.getElementById('heroCanvas');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const reduce = U.prefersReduced();
    let w = 0, h = 0, dpr = 1, leaves = [], raf = null, running = true;

    const COLORS = ['rgba(92,124,68,.55)', 'rgba(185,134,44,.5)', 'rgba(124,145,96,.45)', 'rgba(220,184,113,.42)'];

    function resize() {
      const r = cv.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(14, Math.min(40, Math.round((w * h) / 34000)));
      leaves = Array.from({ length: count }, () => spawn(true));
    }

    function spawn(initial) {
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : -20 - Math.random() * 60,
        r: 2 + Math.random() * 5,
        vx: (Math.random() - 0.5) * 0.18,
        vy: 0.12 + Math.random() * 0.3,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.012,
        sway: Math.random() * Math.PI * 2,
        swayAmp: 0.3 + Math.random() * 0.7,
        color: COLORS[Math.floor(Math.random() * COLORS.length)]
      };
    }

    function drawLeaf(l) {
      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.rotate(l.rot);
      ctx.fillStyle = l.color;
      ctx.beginPath();
      // برگِ ساده: دو کمان
      ctx.ellipse(0, 0, l.r * 0.55, l.r * 1.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      leaves.forEach((l) => {
        l.sway += 0.008;
        l.x += l.vx + Math.sin(l.sway) * l.swayAmp * 0.22;
        l.y += l.vy;
        l.rot += l.vr;
        if (l.y > h + 30 || l.x < -40 || l.x > w + 40) {
          Object.assign(l, spawn(false), { x: Math.random() * w, y: -24 });
        }
        drawLeaf(l);
      });
      raf = requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener('resize', U.debounce(resize, 220));
    document.addEventListener('visibilitychange', () => {
      running = !document.hidden;
      if (running) { cancelAnimationFrame(raf); frame(); }
    });

    if (reduce) {
      // فقط چند برگ ثابت
      leaves.forEach(drawLeaf);
      return;
    }

    // مکث وقتی هیرو از دید خارج است
    const hero = document.getElementById('home');
    if ('IntersectionObserver' in window && hero) {
      new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !running) { running = true; frame(); }
          else if (!e.isIntersecting) { running = false; cancelAnimationFrame(raf); }
        });
      }, { threshold: 0 }).observe(hero);
    }
    frame();
  }

  function initTilt() {
    const host = document.querySelector('[data-tilt]');
    const frameEl = host && host.querySelector('.arch-frame');
    if (!host || !frameEl || !U.finePointer() || U.prefersReduced()) return;

    host.addEventListener('mousemove', (e) => {
      const r = host.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      frameEl.style.transform = 'rotateY(' + (px * -7) + 'deg) rotateX(' + (py * 6) + 'deg) translateZ(0)';
      const seals = host.querySelector('.float-seal');
      if (seals) seals.style.marginLeft = px * -10 + 'px';
    });
    host.addEventListener('mouseleave', () => { frameEl.style.transform = ''; });
  }

  function init() {
    initCanvas();
    initTilt();
  }

  return { init };
})();
