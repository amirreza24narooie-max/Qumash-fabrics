/* ============================================================
   هفت‌سبز — پوسته‌ی رابط: هدر، تم، کشوها، جست‌وجو، سبد، انیمیشن‌ها
   ============================================================ */
window.HS = window.HS || {};

HS.UI = (function () {
  'use strict';
  const U = HS.U, D = HS.DATA, Store = HS.Store;
  const $ = U.$, $$ = U.$$;

  const ui = {
    cartOpen: false,
    favOpen: false,
    searchOpen: false
  };

  /* ============================================================
     تم شب و روز
     ============================================================ */
  function initTheme() {
    const saved = U.read('haftsabz.theme', null);
    const sysDark = U.mq('(prefers-color-scheme: dark)').matches;
    const theme = saved || (sysDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
    updateMeta(theme);
    const btn = $('#themeBtn');
    if (btn) btn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      U.write('haftsabz.theme', next);
      updateMeta(next);
    });
  }
  function updateMeta(theme) {
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', theme === 'dark' ? '#11150E' : '#F7F2E7');
  }

  /* ============================================================
     نوار بالای صفحه + هدر
     ============================================================ */
  function initChrome() {
    const head = $('#siteHeader');
    const bar = $('#scrollProgress');
    const toTop = $('#toTop');

    const onScroll = () => {
      const y = window.scrollY;
      if (head) head.classList.toggle('is-stuck', y > 8);
      if (bar) {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
      }
      if (toTop) toTop.classList.toggle('show', y > 700);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // ticker
    const track = $('#tickerTrack');
    if (track) {
      const items = D.TICKER.concat(D.TICKER);
      track.innerHTML = items.map((t, i) => '<span>' + U.esc(t) + '</span><i>✦</i>').join('');
    }

    // burger
    const burger = $('#burgerBtn');
    const header = $('#siteHeader');
    if (burger && header) {
      burger.addEventListener('click', () => {
        const open = header.classList.toggle('nav-open');
        burger.setAttribute('aria-expanded', String(open));
      });
      $$('.nav-link').forEach((a) => a.addEventListener('click', () => {
        header.classList.remove('nav-open');
        burger.setAttribute('aria-expanded', 'false');
      }));
    }

    // active nav via observer
    const sections = $$('main section[id]');
    const links = $$('.nav-link');
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const id = e.target.id;
          links.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === '#' + id));
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      sections.forEach((s) => obs.observe(s));
    }

    // newsletter
    const form = $('#newsForm');
    if (form) form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = $('#newsEmail');
      const note = $('#newsNote');
      const val = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) {
        U.toast('ایمیل درست نیست', 'یک ایمیل معتبر بنویس تا نامه‌ی سبز برسد.', 'err');
        input.focus();
        return;
      }
      U.write('haftsabz.news', val);
      if (note) {
        note.textContent = 'خوش آمدی! کد تخفیفِ ۱۰٪: SABZ10 — همین حالا در سبد قابل استفاده است.';
        note.classList.add('ok');
      }
      input.value = '';
      U.toast('به نامه‌ی سبز خوش آمدی', 'کد تخفیف SABZ10 برای اولین خرید فعال شد.', 'ok');
    });
  }

  /* ============================================================
     ظاهر شدن با اسکرول
     ============================================================ */
  function initReveal() {
    const els = $$('[data-reveal], .tl-item, .hero-title .line');
    if (!('IntersectionObserver' in window) || U.prefersReduced()) {
      els.forEach((e) => e.classList.add('in'));
      return;
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          obs.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach((e, i) => {
      if (e.classList.contains('line')) e.style.transitionDelay = (0.12 * i) + 's';
      else if (e.hasAttribute('data-reveal')) e.style.transitionDelay = Math.min(i, 6) * 0.05 + 's';
      obs.observe(e);
    });

    // counts
    const stats = $$('.hero-stats dd[data-count]');
    if (stats.length) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          U.countUp(e.target, Number(e.target.dataset.count));
          io.unobserve(e.target);
        });
      }, { threshold: 0.4 });
      stats.forEach((s) => io.observe(s));
    }
  }

  /* ============================================================
     نشانگر ماوس
     ============================================================ */
  function initCursor() {
    const cur = $('#cursor');
    if (!cur || !U.finePointer()) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
    window.addEventListener('mousemove', (e) => {
      tx = e.clientX; ty = e.clientY;
      cur.classList.add('is-on');
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    function loop() {
      cx = U.lerp(cx, tx, 0.18);
      cy = U.lerp(cy, ty, 0.18);
      cur.style.transform = 'translate(' + cx + 'px,' + cy + 'px) translate(-50%,-50%)';
      if (Math.abs(tx - cx) > 0.4 || Math.abs(ty - cy) > 0.4) raf = requestAnimationFrame(loop);
      else raf = null;
    }
    const hot = 'a, button, .pcard, .chip, input, select, .dish, .herb-btn, .recipe-card, .value-card';
    document.addEventListener('mouseover', (e) => {
      cur.classList.toggle('is-hot', !!(e.target.closest && e.target.closest(hot)));
    });
    document.addEventListener('mouseleave', () => cur.classList.remove('is-on'));
  }

  /* ============================================================
     کشوها
     ============================================================ */
  function scrim() { return $('#scrim'); }

  function openCart() {
    closeSearch();
    closeFav();
    const d = $('#cartDrawer');
    if (!d) return;
    renderCart();
    d.classList.add('on');
    d.setAttribute('aria-hidden', 'false');
    scrim().hidden = false;
    requestAnimationFrame(() => scrim().classList.add('on'));
    U.lockScroll(true);
    ui.cartOpen = true;
    const c = $('#cartClose'); if (c) c.focus({ preventScroll: true });
  }
  function closeCart() {
    const d = $('#cartDrawer');
    if (!d || !ui.cartOpen) return;
    d.classList.remove('on');
    d.setAttribute('aria-hidden', 'true');
    U.lockScroll(false);
    ui.cartOpen = false;
    if (!ui.favOpen) hideScrim();
  }
  function openFav() {
    closeCart(); closeSearch();
    const d = $('#favDrawer');
    if (!d) return;
    renderFav();
    d.classList.add('on');
    d.setAttribute('aria-hidden', 'false');
    scrim().hidden = false;
    requestAnimationFrame(() => scrim().classList.add('on'));
    U.lockScroll(true);
    ui.favOpen = true;
  }
  function closeFav() {
    const d = $('#favDrawer');
    if (!d || !ui.favOpen) return;
    d.classList.remove('on');
    d.setAttribute('aria-hidden', 'true');
    U.lockScroll(false);
    ui.favOpen = false;
    if (!ui.cartOpen) hideScrim();
  }
  function hideScrim() {
    const s = scrim();
    if (!s) return;
    s.classList.remove('on');
    setTimeout(() => { if (!ui.cartOpen && !ui.favOpen) s.hidden = true; }, 360);
  }

  /* ============================================================
     جست‌وجوی سریع
     ============================================================ */
  function openSearch() {
    const ov = $('#searchOverlay');
    const input = $('#searchInput');
    if (!ov) return;
    ov.hidden = false;
    requestAnimationFrame(() => ov.classList.add('on'));
    ui.searchOpen = true;
    U.lockScroll(true);
    setTimeout(() => input && input.focus(), 60);
    renderSearch('');
  }
  function closeSearch() {
    const ov = $('#searchOverlay');
    if (!ov || !ui.searchOpen) return;
    ov.classList.remove('on');
    ui.searchOpen = false;
    U.lockScroll(false);
    setTimeout(() => { if (!ui.searchOpen) ov.hidden = true; }, 320);
  }
  function renderSearch(q) {
    const box = $('#searchResults');
    if (!box) return;
    const query = String(q || '').trim();
    const list = D.PRODUCTS.filter((p) => {
      if (!query) return true;
      const hay = (p.name + ' ' + p.tagline + ' ' + p.catLabel + ' ' + (p.ingredients || []).join(' ') + ' ' + p.desc).toLowerCase();
      return hay.includes(query.toLowerCase());
    }).slice(0, 8);
    if (!list.length) {
      box.innerHTML = '<p class="sr-empty">چیزی پیدا نشد. «قورمه» یا «نعناع» را امتحان کن.</p>';
      return;
    }
    box.innerHTML = list.map((p) => {
      const price = p.fixedPrice || Store.priceFor(p, p.weight);
      return '<div class="sr-item" role="button" tabindex="0" data-open="' + p.id + '">' +
        '<img src="' + p.img + '" alt="" loading="lazy">' +
        '<div><b>' + U.esc(p.name) + '</b><span>' + U.esc(p.catLabel) + ' · ' + (p.weight ? U.grams(p.weight) : 'بسته‌ی هدیه') + '</span></div>' +
        '<span class="sr-price">' + U.money(price) + '</span></div>';
    }).join('');
    U.$$('.sr-item', box).forEach((n) => {
      const go = () => { closeSearch(); HS.Catalog.openProduct(n.dataset.open); };
      n.addEventListener('click', go);
      n.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
  }

  /* ============================================================
     سبد خرید
     ============================================================ */
  function renderCart() {
    const box = $('#cartItems');
    if (!box) return;
    const lines = Store.state.cart;
    const countEl = $('#cartCount');
    const n = Store.count();
    if (countEl) {
      countEl.textContent = U.toFa(n);
      countEl.classList.toggle('show', n > 0);
    }
    const meta = $('#cartMeta');
    if (meta) meta.textContent = n ? U.toFa(n) + ' قلم کالا' : 'خالی';

    if (!lines.length) {
      box.innerHTML = '<div class="drawer-empty">' +
        '<svg><use href="#i-cart"/></svg>' +
        '<b>سبدت خالی است</b>' +
        '<p>یک میکس خورشی یا یک شیشه‌ی دست‌ساز، شروع خوبی است.</p>' +
        '<button class="btn btn-primary" data-go="products">دیدن قفسه‌ی سبزی</button></div>';
      const go = $('[data-go="products"]', box);
      if (go) go.addEventListener('click', () => { closeCart(); document.getElementById('products').scrollIntoView({ behavior: 'smooth' }); });
    } else {
      box.innerHTML = lines.map((l) => {
        const media = l.img
          ? '<img src="' + l.img + '" alt="" loading="lazy">'
          : '<div class="cl-swatch">' + (l.colors || ['#4E7A34', '#6E8F3A', '#3F7A4E']).map((c) => '<span style="background:' + c + '"></span>').join('') + '</div>';
        return '<div class="cart-line" data-key="' + U.esc(l.key) + '">' + media +
          '<div class="cl-body"><b>' + U.esc(l.name) + '</b>' +
          '<div class="cl-sub">' + U.esc(l.sub) + '</div>' +
          '<div class="cl-row">' +
            '<span class="qty"><button data-act="minus" aria-label="کم کردن"><svg><use href="#i-minus"/></svg></button>' +
            '<output>' + U.toFa(l.qty) + '</output>' +
            '<button data-act="plus" aria-label="زیاد کردن"><svg><use href="#i-plus"/></svg></button></span>' +
            '<b class="cl-price">' + U.money(l.unit * l.qty) + '</b>' +
          '</div></div>' +
          '<button class="cl-remove" data-act="remove" aria-label="حذف"><svg><use href="#i-trash"/></svg></button>' +
        '</div>';
      }).join('');
    }

    // totals
    const t = Store.totals();
    const set = (id, val) => { const e = $(id); if (e) e.textContent = val; };
    set('#sumItems', U.money(t.subtotal));
    set('#sumShip', t.shipping ? U.money(t.shipping) : 'رایگان');
    set('#sumTotal', U.money(t.total));
    const dRow = $('#discountRow');
    if (dRow) dRow.hidden = !t.discount;
    set('#sumDiscount', '−' + U.money(t.discount));

    // ship bar
    const fill = $('#shipFill');
    const txt = $('#shipText');
    if (fill && txt) {
      const pct = Math.min(100, (t.subtotal / D.FREE_SHIP) * 100);
      fill.style.width = (lines.length ? pct : 0) + '%';
      txt.innerHTML = !lines.length
        ? 'ارسال رایگان برای خرید بالای ' + U.money(D.FREE_SHIP)
        : t.freeLeft > 0
          ? 'با <b>' + U.money(t.freeLeft) + '</b> دیگر، ارسال رایگان می‌شود'
          : 'ارسال این سفارش <b>رایگان</b> است ✦';
    }

    // coupon msg
    const cm = $('#couponMsg');
    if (cm && Store.state.coupon) {
      cm.hidden = false;
      cm.className = 'coupon-msg ok';
      cm.textContent = D.COUPONS[Store.state.coupon].label + ' فعال است.';
    } else if (cm) {
      cm.hidden = true;
    }
  }

  function bindCart() {
    const box = $('#cartItems');
    if (box) box.addEventListener('click', (e) => {
      const lineEl = e.target.closest('.cart-line');
      if (!lineEl) return;
      const key = lineEl.dataset.key;
      const btn = e.target.closest('[data-act]');
      if (!btn) return;
      const cur = Store.state.cart.find((l) => l.key === key);
      if (!cur) return;
      if (btn.dataset.act === 'plus') Store.setQty(key, cur.qty + 1);
      if (btn.dataset.act === 'minus') {
        if (cur.qty <= 1) Store.remove(key);
        else Store.setQty(key, cur.qty - 1);
      }
      if (btn.dataset.act === 'remove') {
        Store.remove(key);
        U.toast('حذف شد', cur.name, 'info');
      }
    });

    const cf = $('#couponForm');
    if (cf) cf.addEventListener('submit', (e) => {
      e.preventDefault();
      const res = Store.applyCoupon($('#couponInput').value);
      const msg = $('#couponMsg');
      if (msg) {
        msg.hidden = false;
        msg.className = 'coupon-msg ' + (res.ok ? 'ok' : 'bad');
        msg.textContent = res.msg;
      }
      if (res.ok) {
        $('#couponInput').value = '';
        U.toast('کد تخفیف اعمال شد', res.msg, 'ok');
      }
    });

    const cartBtn = $('#cartBtn');
    if (cartBtn) cartBtn.addEventListener('click', openCart);
    const cartClose = $('#cartClose');
    if (cartClose) cartClose.addEventListener('click', closeCart);
    const favBtn = $('#favBtn');
    if (favBtn) favBtn.addEventListener('click', openFav);
    const favClose = $('#favClose');
    if (favClose) favClose.addEventListener('click', closeFav);

    const s = scrim();
    if (s) s.addEventListener('click', () => { closeCart(); closeFav(); closeSearch(); });

    const searchBtn = $('#searchBtn');
    if (searchBtn) searchBtn.addEventListener('click', openSearch);
    const searchClose = $('#searchClose');
    if (searchClose) searchClose.addEventListener('click', closeSearch);
    const searchOverlay = $('#searchOverlay');
    if (searchOverlay) searchOverlay.addEventListener('click', (e) => {
      if (e.target === searchOverlay) closeSearch();
    });
    const si = $('#searchInput');
    if (si) si.addEventListener('input', U.debounce((e) => renderSearch(e.target.value), 130));

    const checkoutBtn = $('#checkoutBtn');
    if (checkoutBtn) checkoutBtn.addEventListener('click', () => {
      if (!Store.state.cart.length) {
        U.toast('سبد خالی است', 'اول یک سبزی انتخاب کن.', 'err');
        return;
      }
      closeCart();
      HS.Checkout.open();
    });

    // keyboard
    document.addEventListener('keydown', (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
      if (e.key === 'Escape') {
        if (ui.searchOpen) closeSearch();
        else if (ui.favOpen) closeFav();
        else if (ui.cartOpen) closeCart();
        else {
          U.$$('dialog[open]').forEach((d) => d.close());
        }
      }
      if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
      const busy = ui.cartOpen || ui.favOpen || ui.searchOpen || U.$$('dialog[open]').length > 0;
      if (e.key === '/' && !busy) { e.preventDefault(); openSearch(); }
      if ((e.key === 'c' || e.key === 'C') && !busy) { e.preventDefault(); openCart(); }
    });

    Store.on((type) => {
      if (type === 'cart:change' || type === 'cart:add') renderCart();
      if (type === 'fav:change') { renderFav(); syncFavButtons(); }
    });
    renderCart();
  }

  /* ============================================================
     علاقه‌مندی‌ها
     ============================================================ */
  function renderFav() {
    const box = $('#favItems');
    const meta = $('#favMeta');
    const badge = $('#favCount');
    const n = Store.state.favs.length;
    if (badge) {
      badge.textContent = U.toFa(n);
      badge.classList.toggle('show', n > 0);
    }
    if (meta) meta.textContent = n ? U.toFa(n) + ' سبزی' : 'هنوز چیزی نشان نکردی';
    if (!box) return;
    if (!n) {
      box.innerHTML = '<div class="drawer-empty"><svg><use href="#i-heart"/></svg><b>لیستت خالی است</b>' +
        '<p>روی قلبِ هر سبزی بزن تا برای بعد ذخیره شود.</p></div>';
      return;
    }
    box.innerHTML = Store.state.favs.map((id) => {
      const p = Store.productById(id);
      if (!p) return '';
      const price = p.fixedPrice || Store.priceFor(p, p.weight);
      return '<div class="fav-line" data-id="' + p.id + '">' +
        '<img src="' + p.img + '" alt="" loading="lazy">' +
        '<div><b>' + U.esc(p.name) + '</b><span>' + U.money(price) + '</span></div>' +
        '<button class="btn btn-primary" data-add="' + p.id + '">افزودن</button></div>';
    }).join('');
    U.$$('[data-add]', box).forEach((b) => b.addEventListener('click', () => {
      const p = Store.productById(b.dataset.add);
      if (!p) return;
      Store.addProduct(p, p.weight, 1);
      U.toast('به سبد اضافه شد', p.name, 'cart');
    }));
  }

  function syncFavButtons() {
    U.$$('[data-fav]').forEach((b) => {
      const on = Store.isFav(b.dataset.fav);
      b.classList.toggle('is-fav', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  return {
    initTheme, initChrome, initReveal, initCursor, bindCart,
    openCart, closeCart, openFav, closeFav, openSearch, closeSearch, renderSearch,
    renderCart, renderFav, syncFavButtons
  };
})();
