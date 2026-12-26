/* ============================================================
   هفت‌سبز — وضعیت فروشگاه: سبد، علاقه‌مندی، کد تخفیف
   ============================================================ */
window.HS = window.HS || {};

HS.Store = (function () {
  'use strict';
  const U = HS.U;
  const D = HS.DATA;
  const KEY = 'haftsabz.v1';

  const state = {
    cart: [],
    favs: [],
    coupon: null
  };

  const listeners = [];
  const emit = (type, payload) => listeners.forEach((fn) => fn(type, payload, state));

  /* ---------- persist ---------- */
  function load() {
    const saved = U.read(KEY, null);
    if (saved) {
      if (Array.isArray(saved.cart)) state.cart = saved.cart.filter((l) => l && l.key && l.qty > 0);
      if (Array.isArray(saved.favs)) state.favs = saved.favs.filter((x) => typeof x === 'string');
      if (saved.coupon && D.COUPONS[saved.coupon]) state.coupon = saved.coupon;
    }
  }
  function save() {
    U.write(KEY, { cart: state.cart, favs: state.favs, coupon: state.coupon });
  }

  /* ---------- helpers ---------- */
  function priceFor(product, weight) {
    if (product.fixedPrice) return product.fixedPrice;
    const w = weight || product.weight;
    return U.round((product.per100 * w) / 100, 1000);
  }

  function productById(id) {
    return D.PRODUCTS.find((p) => p.id === id) || null;
  }

  const keyFor = (kind, ref, weight) => kind + ':' + ref + ':' + (weight || 0);

  /* ---------- cart ---------- */
  function add(line) {
    const existing = state.cart.find((l) => l.key === line.key);
    if (existing) existing.qty += line.qty;
    else state.cart.push(line);
    save();
    emit('cart:add', line);
    return line;
  }

  function addProduct(product, weight, qty) {
    const w = weight || product.weight;
    const line = {
      key: keyFor('p', product.id, w),
      kind: 'product',
      ref: product.id,
      name: product.name,
      sub: w ? U.grams(w) : 'بسته‌ی هدیه',
      img: product.img,
      unit: priceFor(product, w),
      weight: w,
      qty: qty || 1
    };
    return add(line);
  }

  function addMix(mix) {
    const line = {
      key: keyFor('m', mix.ref, mix.weight),
      kind: 'mix',
      ref: mix.ref,
      name: mix.name,
      sub: mix.sub,
      img: mix.img || null,
      unit: mix.price,
      weight: mix.weight,
      qty: 1,
      colors: mix.colors || null
    };
    return add(line);
  }

  function remove(key) {
    state.cart = state.cart.filter((l) => l.key !== key);
    save();
    emit('cart:change');
  }

  function setQty(key, qty) {
    const line = state.cart.find((l) => l.key === key);
    if (!line) return;
    line.qty = U.clamp(qty, 1, 20);
    save();
    emit('cart:change');
  }

  function clearCart() {
    state.cart = [];
    state.coupon = null;
    save();
    emit('cart:change');
  }

  function count() {
    return state.cart.reduce((s, l) => s + l.qty, 0);
  }

  /* ---------- totals ---------- */
  function totals() {
    const subtotal = state.cart.reduce((s, l) => s + l.unit * l.qty, 0);
    let discount = 0;
    let couponLabel = '';
    if (state.coupon && D.COUPONS[state.coupon]) {
      const c = D.COUPONS[state.coupon];
      discount = c.type === 'percent' ? Math.round((subtotal * c.value) / 100) : Math.min(c.value, subtotal);
      couponLabel = c.label;
    }
    const afterDiscount = Math.max(0, subtotal - discount);
    const shipping = !state.cart.length || afterDiscount >= D.FREE_SHIP ? 0 : D.SHIP_COST;
    return {
      subtotal,
      discount,
      couponLabel,
      shipping,
      total: afterDiscount + shipping,
      freeLeft: Math.max(0, D.FREE_SHIP - afterDiscount)
    };
  }

  /* ---------- coupon ---------- */
  function applyCoupon(raw) {
    const code = String(raw || '').trim().toUpperCase();
    if (!code) return { ok: false, msg: 'کد تخفیف را بنویس.' };
    if (!D.COUPONS[code]) return { ok: false, msg: 'این کد معتبر نیست. «SABZ10» را امتحان کن.' };
    if (!state.cart.length) return { ok: false, msg: 'اول چیزی به سبد اضافه کن.' };
    state.coupon = code;
    save();
    emit('cart:change');
    return { ok: true, msg: D.COUPONS[code].label + ' اعمال شد.' };
  }
  function clearCoupon() {
    state.coupon = null;
    save();
    emit('cart:change');
  }

  /* ---------- favs ---------- */
  function toggleFav(id) {
    const i = state.favs.indexOf(id);
    if (i > -1) state.favs.splice(i, 1);
    else state.favs.push(id);
    save();
    emit('fav:change', id);
    return i === -1;
  }
  const isFav = (id) => state.favs.indexOf(id) > -1;

  /* ---------- init ---------- */
  load();

  return {
    state, on: (fn) => listeners.push(fn), productById, priceFor, keyFor,
    addProduct, addMix, remove, setQty, clearCart, count, totals,
    applyCoupon, clearCoupon, toggleFav, isFav, save
  };
})();
