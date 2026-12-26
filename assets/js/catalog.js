/* ============================================================
   هفت‌سبز — قفسه‌ی محصولات: فیلتر، جست‌وجو، نمای سریع
   ============================================================ */
window.HS = window.HS || {};

HS.Catalog = (function () {
  'use strict';
  const U = HS.U, D = HS.DATA, Store = HS.Store;
  const $ = U.$, $$ = U.$$;

  const view = { cat: 'all', q: '', sort: 'featured', onlyFav: false };
  const CATS = [
    { id: 'all', label: 'همه' },
    { id: 'khoresh', label: 'خورشی' },
    { id: 'polo', label: 'پلویی' },
    { id: 'ash', label: 'آشی' },
    { id: 'single', label: 'تک‌گیاه' },
    { id: 'tea', label: 'دمنوش' },
    { id: 'gift', label: 'هدیه' }
  ];

  const priceOf = (p) => p.fixedPrice || Store.priceFor(p, p.weight);

  /* ---------- chips ---------- */
  function renderChips() {
    const box = $('#filterChips');
    if (!box) return;
    box.innerHTML = CATS.map((c) => {
      const count = c.id === 'all' ? D.PRODUCTS.length : D.PRODUCTS.filter((p) => p.cat === c.id).length;
      return '<button class="chip' + (view.cat === c.id ? ' is-active' : '') + '" role="tab" aria-selected="' + (view.cat === c.id) + '" data-cat="' + c.id + '">' +
        U.esc(c.label) + '<small>' + U.toFa(count) + '</small></button>';
    }).join('');
    U.$$('.chip', box).forEach((btn) => btn.addEventListener('click', () => {
      view.cat = btn.dataset.cat;
      renderChips();
      renderGrid();
    }));
  }

  /* ---------- grid ---------- */
  function filtered() {
    let list = D.PRODUCTS.slice();
    if (view.cat !== 'all') list = list.filter((p) => p.cat === view.cat);
    if (view.onlyFav) list = list.filter((p) => Store.isFav(p.id));
    if (view.q) {
      const q = view.q.toLowerCase();
      list = list.filter((p) => (p.name + ' ' + p.tagline + ' ' + p.catLabel + ' ' + p.ingredients.join(' ') + ' ' + p.desc).toLowerCase().includes(q));
    }
    const s = view.sort;
    if (s === 'cheap') list.sort((a, b) => priceOf(a) - priceOf(b));
    else if (s === 'expensive') list.sort((a, b) => priceOf(b) - priceOf(a));
    else if (s === 'popular') list.sort((a, b) => b.sold - a.sold);
    else if (s === 'new') list.sort((a, b) => b.added - a.added);
    else list.sort((a, b) => D.PRODUCTS.indexOf(a) - D.PRODUCTS.indexOf(b));
    return list;
  }

  function cardHTML(p, i) {
    const price = priceOf(p);
    const weightTxt = p.weight ? U.grams(p.weight) : 'جعبه‌ی هدیه';
    const badge = p.badge
      ? '<span class="badge ' + (p.badgeKind || '') + '">' + U.esc(p.badge) + '</span>'
      : '';
    const fav = Store.isFav(p.id);
    return '<article class="pcard" data-id="' + p.id + '" style="animation-delay:' + (i * 45) + 'ms">' +
      '<div class="pcard-media">' +
        '<div class="pcard-arch"><img src="' + p.img + '" alt="' + U.esc(p.name) + '" loading="lazy" width="1000" height="1000"></div>' +
        '<div class="pcard-badges">' + badge + '</div>' +
        '<div class="pcard-actions">' +
          '<button class="act-btn' + (fav ? ' is-fav' : '') + '" data-fav="' + p.id + '" aria-pressed="' + fav + '" aria-label="علاقه‌مندی">' +
            '<svg><use href="#i-heart"/></svg></button>' +
          '<button class="act-btn" data-open="' + p.id + '" aria-label="نمای سریع"><svg><use href="#i-search"/></svg></button>' +
        '</div>' +
      '</div>' +
      '<div class="pcard-body">' +
        '<div class="pcard-meta"><span class="pcard-cat">' + U.esc(p.catLabel) + '</span>' +
          '<span class="pcard-rate">' + U.stars(p.rating) + U.toFa1(p.rating) + '</span></div>' +
        '<h3 class="pcard-name"><a href="#" data-open="' + p.id + '">' + U.esc(p.name) + '</a></h3>' +
        '<p class="pcard-note">' + U.esc(p.tagline) + '</p>' +
        '<div class="pcard-foot">' +
          '<div class="price"><b>' + U.toFa(price) + '<small>تومان</small></b><i>' + weightTxt + '</i></div>' +
          '<button class="add-btn" data-add="' + p.id + '" aria-label="افزودن به سبد"><svg><use href="#i-plus"/></svg></button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function renderGrid() {
    const grid = $('#productGrid');
    if (!grid) return;
    const list = filtered();
    const empty = $('#emptyState');
    if (empty) empty.hidden = list.length > 0;
    grid.innerHTML = list.map(cardHTML).join('');
    grid.classList.remove('is-fresh');
    void grid.offsetWidth;
    grid.classList.add('is-fresh');
    HS.UI.syncFavButtons();
  }

  function gridHandler(e) {
    const openBtn = e.target.closest('[data-open]');
    const addBtn = e.target.closest('[data-add]');
    const favBtn = e.target.closest('[data-fav]');

    if (favBtn) {
      e.preventDefault();
      const on = Store.toggleFav(favBtn.dataset.fav);
      favBtn.classList.toggle('is-fav', on);
      favBtn.setAttribute('aria-pressed', String(on));
      U.toast(on ? 'به علاقه‌مندی‌ها اضافه شد' : 'از علاقه‌مندی‌ها حذف شد', Store.productById(favBtn.dataset.fav).name, 'info');
      return;
    }
    if (addBtn) {
      e.preventDefault();
      const p = Store.productById(addBtn.dataset.add);
      if (!p) return;
      Store.addProduct(p, p.weight, 1);
      addBtn.classList.add('done');
      addBtn.innerHTML = '<svg><use href="#i-check"/></svg>';
      setTimeout(() => {
        addBtn.classList.remove('done');
        addBtn.innerHTML = '<svg><use href="#i-plus"/></svg>';
      }, 1400);
      U.toast('به سبد اضافه شد', p.name + ' — ' + (p.weight ? U.grams(p.weight) : 'بسته‌ی هدیه'), 'cart');
      return;
    }
    if (openBtn) {
      e.preventDefault();
      openProduct(openBtn.dataset.open);
      return;
    }
  }

  /* ---------- product modal ---------- */
  let modalState = { id: null, weight: null, qty: 1 };

  function openProduct(id) {
    const p = Store.productById(id);
    const dlg = $('#productModal');
    const box = $('#productModalInner');
    if (!p || !dlg || !box) return;
    modalState = { id, weight: p.weights && p.weights.length ? p.weights[Math.min(1, p.weights.length - 1)] : 0, qty: 1 };

    const weightOpts = (p.weights || []).map((w) =>
      '<button class="opt' + (w === modalState.weight ? ' is-on' : '') + '" data-w="' + w + '">' +
        '<b>' + U.grams(w) + '</b><i>' + U.money(Store.priceFor(p, w)) + '</i></button>'
    ).join('');

    box.innerHTML =
      '<button class="pmodal-close" data-close aria-label="بستن"><svg><use href="#i-close"/></svg></button>' +
      '<div class="pd-grid">' +
        '<div class="pd-media">' +
          '<div class="arch"><img src="' + p.img + '" alt="' + U.esc(p.name) + '"></div>' +
          '<div class="pd-stamp"><svg><use href="#i-leaf"/></svg>' + U.esc(p.details.dry) + '</div>' +
        '</div>' +
        '<div class="pd-body">' +
          '<span class="pd-cat">' + U.esc(p.catLabel) + ' · ' + U.esc(p.details.origin) + '</span>' +
          '<h2 class="pd-title">' + U.esc(p.name) + '</h2>' +
          '<div class="pd-rating">' + U.stars(p.rating) + '<b>' + U.toFa1(p.rating) + '</b><span>· ' + U.toFa(p.reviews) + ' نظر · ' + U.toFa(p.sold) + ' فروش</span></div>' +
          '<p class="pd-desc">' + U.esc(p.desc) + '</p>' +
          '<div class="pd-tags">' + p.tags.map((t) => '<span>' + U.esc(t) + '</span>').join('') + '</div>' +
          (weightOpts ? '<div class="pd-options"><span>وزن بسته</span><div class="opt-row">' + weightOpts + '</div></div>' : '') +
          '<div class="pd-buy">' +
            '<div class="pd-price"><b id="pdPrice">' + U.toFa(priceOf(p)) + '<small> تومان</small></b>' +
              '<i>' + (p.weight ? U.grams(p.weights ? modalState.weight : p.weight) + ' · ' + U.esc(p.details.pack) : 'سه شیشه × ۱۰۰ گرم') + '</i></div>' +
            '<div class="pd-actions">' +
              '<span class="qty"><button data-q="-1" aria-label="کم کردن"><svg><use href="#i-minus"/></svg></button>' +
                '<output id="pdQty">۱</output>' +
                '<button data-q="1" aria-label="زیاد کردن"><svg><use href="#i-plus"/></svg></button></span>' +
              '<button class="btn btn-primary" id="pdAdd"><svg><use href="#i-cart"/></svg> افزودن به سبد</button>' +
              '<button class="act-btn' + (Store.isFav(p.id) ? ' is-fav' : '') + '" data-fav="' + p.id + '" aria-label="علاقه‌مندی" style="width:44px;height:44px;flex:0 0 auto"><svg><use href="#i-heart"/></svg></button>' +
            '</div>' +
          '</div>' +
          '<div class="pd-acc">' +
            '<details open><summary>ترکیبات<svg><use href="#i-chevron"/></svg></summary><p>' + p.ingredients.join(' · ') + '</p></details>' +
            '<details><summary>نگهداری<svg><use href="#i-chevron"/></svg></summary><p>' + U.esc(p.details.shelf) + ' — بعد از باز کردن، در شیشه‌ی دربسته و دور از نور نگه دار.</p></details>' +
            '<details><summary>ارسال و مرجوعی<svg><use href="#i-chevron"/></svg></summary><p>ارسال ۲۴ ساعته به سراسر ایران. اگر بوی سبزی راضی‌ات نکرد، تا ۷ روز برگشت می‌پذیریم.</p></details>' +
          '</div>' +
        '</div>' +
      '</div>';

    dlg.showModal();
    U.lockScroll(true);

    const recalc = () => {
      const price = p.fixedPrice || Store.priceFor(p, modalState.weight);
      const priceEl = $('#pdPrice', box);
      if (priceEl) priceEl.innerHTML = U.toFa(price) + '<small> تومان</small>';
      const q = $('#pdQty', box);
      if (q) q.textContent = U.toFa(modalState.qty);
      const addTxt = $('#pdAdd', box);
      if (addTxt) addTxt.innerHTML = '<svg><use href="#i-cart"/></svg> افزودن به سبد · ' + U.money(price * modalState.qty);
    };

    box.onclick = (e) => {
      if (e.target.closest('[data-close]')) { dlg.close(); return; }
      const w = e.target.closest('[data-w]');
      if (w) {
        modalState.weight = Number(w.dataset.w);
        U.$$('.opt', box).forEach((o) => o.classList.toggle('is-on', o === w));
        recalc();
        return;
      }
      const q = e.target.closest('[data-q]');
      if (q) {
        modalState.qty = U.clamp(modalState.qty + Number(q.dataset.q), 1, 12);
        recalc();
        return;
      }
      const fav = e.target.closest('[data-fav]');
      if (fav) {
        const on = Store.toggleFav(p.id);
        fav.classList.toggle('is-fav', on);
        U.toast(on ? 'در علاقه‌مندی‌ها ذخیره شد' : 'از علاقه‌مندی‌ها حذف شد', p.name, 'info');
        return;
      }
      if (e.target.closest('#pdAdd')) {
        for (let i = 0; i < modalState.qty; i++) Store.addProduct(p, p.weights ? modalState.weight : p.weight, 1);
        U.toast('به سبد اضافه شد', modalState.qty > 1 ? U.toFa(modalState.qty) + ' × ' + p.name : p.name, 'cart');
        dlg.close();
      }
    };
    dlg.onclick = (e) => { if (e.target === dlg) dlg.close(); };
    dlg.addEventListener('close', () => { U.lockScroll(false); }, { once: true });
  }

  /* ---------- init ---------- */
  function init() {
    renderChips();
    renderGrid();
    const grid = $('#productGrid');
    if (grid) grid.addEventListener('click', gridHandler);

    const sort = $('#sortSelect');
    if (sort) sort.addEventListener('change', () => { view.sort = sort.value; renderGrid(); });

    const search = $('#catalogSearch');
    if (search) search.addEventListener('input', U.debounce((e) => {
      view.q = e.target.value.trim();
      renderGrid();
    }, 180));

    const favFilter = $('#favFilterBtn');
    if (favFilter) favFilter.addEventListener('click', () => {
      view.onlyFav = !view.onlyFav;
      favFilter.setAttribute('aria-pressed', String(view.onlyFav));
      renderGrid();
    });

    Store.on((type, payload) => {
      if (type === 'fav:change') {
        const btn = $('[data-fav="' + payload + '"]');
        if (btn) btn.classList.toggle('is-fav', Store.isFav(payload));
      }
    });

    const dlg = $('#productModal');
    if (dlg) dlg.addEventListener('cancel', () => U.lockScroll(false));
  }

  return { init, openProduct, renderGrid, priceOf };
})();
