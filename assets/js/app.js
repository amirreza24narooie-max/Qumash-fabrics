/* ============================================================
   هفت‌سبز — راه‌اندازی
   ============================================================ */
(function () {
  'use strict';
  const U = HS.U, D = HS.DATA;
  const $ = U.$, $$ = U.$$;

  /* ---------- ارزش‌ها ---------- */
  function renderValues() {
    const box = $('#valueGrid');
    if (!box) return;
    box.innerHTML = D.VALUES.map((v, i) =>
      '<article class="value-card" data-reveal style="transition-delay:' + (i * 60) + 'ms">' +
        '<em>' + v.mark + '</em>' +
        '<span class="value-ico"><svg><use href="#' + v.icon + '"/></svg></span>' +
        '<b>' + U.esc(v.title) + '</b>' +
        '<p>' + U.esc(v.text) + '</p>' +
      '</article>'
    ).join('');
  }

  /* ---------- قصه ---------- */
  function renderTimeline() {
    const box = $('#timeline');
    if (!box) return;
    box.innerHTML = D.TIMELINE.map((t) =>
      '<li class="tl-item">' +
        '<span class="tl-step">' + U.esc(t.step) + '</span>' +
        '<h3>' + U.esc(t.title) + '</h3>' +
        '<p>' + U.esc(t.text) + '</p>' +
      '</li>'
    ).join('');
  }

  /* ---------- دستورها ---------- */
  function renderRecipes() {
    const box = $('#recipeGrid');
    if (!box) return;
    box.innerHTML = D.RECIPES.map((r, i) =>
      '<article class="recipe-card" data-recipe="' + r.id + '" data-reveal style="transition-delay:' + (i * 50) + 'ms">' +
        '<span class="rc-num">' + U.toFa(i + 1) + '</span>' +
        '<h3>' + U.esc(r.title) + '</h3>' +
        '<p>' + U.esc(r.note) + '</p>' +
        '<div class="rc-meta">' +
          '<span><svg><use href="#i-clock"/></svg>' + U.toFa(r.minutes) + ' دقیقه</span>' +
          '<span><svg><use href="#i-heart"/></svg>' + U.toFa(r.people) + ' نفر</span>' +
        '</div>' +
        '<button class="rc-link" data-recipe-open="' + r.id + '">دیدن دستور <svg><use href="#i-arrow"/></svg></button>' +
      '</article>'
    ).join('');

    U.$$('[data-recipe-open]', box).forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      openRecipe(b.dataset.recipeOpen);
    }));
    U.$$('.recipe-card', box).forEach((c) => c.addEventListener('click', () => openRecipe(c.dataset.recipe)));
  }

  function openRecipe(id) {
    const r = D.RECIPES.find((x) => x.id === id);
    const dlg = $('#recipeModal');
    const box = $('#recipeModalInner');
    if (!r || !dlg || !box) return;
    const dish = D.DISHES.find((d) => d.id === r.dish);
    box.innerHTML =
      '<button class="pmodal-close" data-close aria-label="بستن"><svg><use href="#i-close"/></svg></button>' +
      '<div class="pd-body" style="padding:clamp(22px,3.4vw,38px)">' +
        '<span class="pd-cat">دستورِ هفت‌سبز</span>' +
        '<h2 class="pd-title">' + U.esc(r.title) + '</h2>' +
        '<p class="pd-desc">' + U.esc(r.note) + '</p>' +
        '<div class="pd-tags"><span>' + U.toFa(r.people) + ' نفر</span><span>' + U.toFa(r.minutes) + ' دقیقه</span><span>' + U.esc(dish ? dish.name : '') + '</span></div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:8px" class="rc-cols">' +
          '<div><h3 style="font-size:13px;margin-bottom:8px">مواد لازم</h3><ul style="display:grid;gap:6px;font-size:12.5px;color:var(--ink-soft)">' +
            r.ingredients.map((x) => '<li style="display:flex;gap:7px"><span style="color:var(--gold)">✦</span>' + U.esc(x) + '</li>').join('') +
          '</ul></div>' +
          '<div><h3 style="font-size:13px;margin-bottom:8px">مرحله به مرحله</h3><ol style="display:grid;gap:9px;font-size:12.5px;color:var(--ink-soft)">' +
            r.steps.map((s, i) => '<li style="display:flex;gap:8px"><b style="color:var(--green);font-weight:700;flex:0 0 auto">' + U.toFa(i + 1) + '.</b><span>' + U.esc(s) + '</span></li>').join('') +
          '</ol></div>' +
        '</div>' +
        '<div class="pd-buy" style="margin-top:14px">' +
          '<button class="btn btn-primary" id="recipeMix"><svg><use href="#i-sparkle"/></svg> سبزیِ این دستور را بساز</button>' +
          '<span style="font-size:11.5px;color:var(--muted)">سبزی‌یار، وزن را برای ' + U.toFa(r.people) + ' نفر حساب می‌کند.</span>' +
        '</div>' +
      '</div>';
    dlg.showModal();
    U.lockScroll(true);
    box.querySelector('[data-close]').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); }, { once: true });
    dlg.addEventListener('close', () => U.lockScroll(false), { once: true });
    const mix = box.querySelector('#recipeMix');
    if (mix) mix.addEventListener('click', () => {
      dlg.close();
      HS.Studio.makeDish(r.dish);
    });
  }

  /* ---------- نظرها ---------- */
  function renderVoices() {
    const track = $('#voicesTrack');
    const dots = $('#voicesDots');
    if (!track) return;
    track.innerHTML = D.VOICES.map((v) =>
      '<article class="voice-card">' +
        U.stars(v.stars) +
        '<p>' + U.esc(v.text) + '</p>' +
        '<div class="voice-who"><span class="avatar">' + U.esc(v.name.charAt(0)) + '</span>' +
          '<div><b>' + U.esc(v.name) + '</b><span>' + U.esc(v.city) + ' · خریدار هفت‌سبز</span></div></div>' +
      '</article>'
    ).join('');

    const viewport = track.parentElement;
    // جابه‌جایی فقط داخل نوار نظرها انجام می‌شود؛ هرگز صفحه را اسکرول نمی‌کند
    const goTo = (i) => {
      const card = track.children[i];
      if (!card) return;
      const vr = viewport.getBoundingClientRect();
      const cr = card.getBoundingClientRect();
      const delta = (cr.left - vr.left) - (vr.width - cr.width) / 2;
      viewport.scrollTo({ left: viewport.scrollLeft + delta, behavior: U.prefersReduced() ? 'auto' : 'smooth' });
    };

    if (dots) {
      dots.innerHTML = D.VOICES.map((_, i) => '<button class="vdot' + (i === 0 ? ' is-on' : '') + '" data-i="' + i + '" aria-label="نظر ' + U.toFa(i + 1) + '"></button>').join('');
      U.$$('.vdot', dots).forEach((d) => d.addEventListener('click', () => goTo(Number(d.dataset.i))));
    }

    let idx = 0;
    viewport.addEventListener('scroll', U.debounce(() => {
      const cards = Array.from(track.children);
      const box = viewport.getBoundingClientRect();
      const center = box.left + box.width / 2;
      let best = 0, bestD = Infinity;
      cards.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const d = Math.abs((r.left + r.width / 2) - center);
        if (d < bestD) { bestD = d; best = i; }
      });
      idx = best;
      if (dots) U.$$('.vdot', dots).forEach((d, i) => d.classList.toggle('is-on', i === best));
    }, 110));

    // پخش آرام — فقط وقتی بخش نظرها روی صفحه دیده می‌شود
    let timer = null, visible = false, paused = false;
    function start() {
      if (timer || U.prefersReduced() || !visible || paused) return;
      timer = setInterval(() => {
        idx = (idx + 1) % D.VOICES.length;
        goTo(idx);
      }, 6000);
    }
    function stop() { if (timer) clearInterval(timer); timer = null; }

    viewport.addEventListener('pointerenter', () => { paused = true; stop(); });
    viewport.addEventListener('pointerleave', () => { paused = false; start(); });
    viewport.addEventListener('focusin', () => { paused = true; stop(); });
    viewport.addEventListener('focusout', () => { paused = false; start(); });
    viewport.addEventListener('touchstart', () => { stop(); setTimeout(start, 9000); }, { passive: true });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          visible = e.isIntersecting;
          if (visible) start(); else stop();
        });
      }, { threshold: 0.3 }).observe(track.parentElement.parentElement);
    } else {
      visible = true;
      start();
    }
  }

  /* ---------- راه‌اندازی ---------- */
  function boot() {
    renderValues();
    renderTimeline();
    renderRecipes();
    renderVoices();

    HS.UI.initTheme();
    HS.UI.initChrome();
    HS.UI.bindCart();
    HS.Catalog.init();
    HS.Studio.init();
    HS.Hero.init();
    HS.UI.initReveal();
    HS.UI.initCursor();
    HS.UI.renderFav();
    HS.UI.syncFavButtons();

    // آدرس‌های داخلی: اسکرول نرم با هدر ثابت
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute('href') || '#';
      const id = href.slice(1);
      // هر پرشِ ناگهانی مرورگر را می‌گیریم؛ حتی لینک‌های خالی مثل href="#"
      e.preventDefault();
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      target.scrollIntoView({ behavior: U.prefersReduced() ? 'auto' : 'smooth', block: 'start' });
      try { if (history.replaceState) history.replaceState(null, '', '#' + id); } catch (err) { /* file:// */ }
    });

    // پیام خوش‌آمد برای کسانی که قبلاً سبد داشته‌اند
    if (HS.Store.state.cart.length) {
      setTimeout(() => U.toast('سبدت را نگه داشته‌ایم', U.toFa(HS.Store.count()) + ' قلم کالا منتظر توست.', 'info'), 1400);
    }

    document.documentElement.classList.add('is-ready');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
