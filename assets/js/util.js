/* ============================================================
   هفت‌سبز — ابزارهای عمومی
   ============================================================ */
window.HS = window.HS || {};

HS.U = (function () {
  'use strict';

  const nf = new Intl.NumberFormat('fa-IR');
  const nf1 = new Intl.NumberFormat('fa-IR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  const toFa = (n) => nf.format(Math.round(Number(n) || 0));
  const toFa1 = (n) => nf1.format(Number(n) || 0);
  const money = (n) => toFa(n) + ' تومان';
  const grams = (n) => toFa(n) + ' گرم';

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function el(tag, attrs, html) {
    const n = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      if (k === 'class') n.className = attrs[k];
      else if (k === 'dataset') Object.assign(n.dataset, attrs[k]);
      else n.setAttribute(k, attrs[k]);
    }
    if (html != null) n.innerHTML = html;
    return n;
  }

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, (c) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
  }

  function debounce(fn, wait) {
    let t;
    return function (...a) { clearTimeout(t); t = setTimeout(() => fn.apply(this, a), wait || 200); };
  }

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const round = (n, step) => Math.round(n / step) * step;

  function code(prefix) {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let s = '';
    for (let i = 0; i < 4; i++) s += chars[Math.floor(Math.random() * chars.length)];
    return (prefix || 'HS') + '-' + s;
  }

  function orderCode() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, '0');
    return 'HS' + String(d.getFullYear()).slice(2) + p(d.getMonth() + 1) + p(d.getDate()) + '-' + Math.floor(Math.random() * 9000 + 1000);
  }

  /* ---------- toast ---------- */
  let toastBox;
  function toast(title, sub, kind) {
    if (!toastBox) toastBox = document.getElementById('toasts');
    if (!toastBox) return;
    const icons = { ok: 'i-check', info: 'i-leaf', err: 'i-close', cart: 'i-cart' };
    const t = el('div', { class: 'toast' + (kind === 'err' ? ' err' : '') },
      '<svg><use href="#' + (icons[kind] || icons.ok) + '"/></svg>' +
      '<div><b>' + esc(title) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</div>');
    toastBox.appendChild(t);
    requestAnimationFrame(() => t.classList.add('show'));
    setTimeout(() => {
      t.classList.remove('show');
      setTimeout(() => t.remove(), 500);
    }, kind === 'err' ? 4200 : 3000);
  }

  /* ---------- storage ---------- */
  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
  }

  /* ---------- scroll lock ---------- */
  let locks = 0;
  function lockScroll(on) {
    locks = Math.max(0, locks + (on ? 1 : -1));
    const body = document.body;
    if (locks) {
      // اگر اسکرول‌بار حذف شود، عرض جبران می‌کنیم تا صفحه جابه‌جا نشود
      const gap = window.innerWidth - document.documentElement.clientWidth;
      body.style.overflow = 'hidden';
      body.style.paddingInlineEnd = gap > 0 ? gap + 'px' : '';
    } else {
      body.style.overflow = '';
      body.style.paddingInlineEnd = '';
    }
  }

  function mq(q) {
    if (window.matchMedia) return window.matchMedia(q);
    return { matches: false, addEventListener() {}, removeEventListener() {}, addListener() {} };
  }
  function prefersReduced() { return mq('(prefers-reduced-motion: reduce)').matches; }
  function finePointer() { return mq('(pointer:fine)').matches; }

  /* ---------- count up ---------- */
  function countUp(node, to, dur) {
    const start = performance.now();
    const from = 0;
    const d = dur || 1400;
    function tick(now) {
      const p = clamp((now - start) / d, 0, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      node.textContent = toFa(Math.round(lerp(from, to, eased)));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- stars ---------- */
  function stars(n) {
    let out = '<span class="stars" aria-hidden="true">';
    for (let i = 0; i < 5; i++) out += '<svg viewBox="0 0 24 24"><use href="#i-star"/></svg>';
    out += '</span>';
    return out;
  }

  return { toFa, toFa1, money, grams, $, $$, el, esc, debounce, clamp, lerp, round, code, orderCode, toast, read, write, lockScroll, prefersReduced, finePointer, mq, countUp, stars };
})();
