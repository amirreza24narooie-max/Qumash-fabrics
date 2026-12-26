/* ============================================================
   هفت‌سبز — آشپزخانه‌ی سبز
   ۱) سبزی‌یار: وزن دقیق سبزی برای هر غذا و هر تعداد نفر
   ۲) آزمایشگاه میکس: شیشه‌ی اختصاصی + پروفایل عطری زنده
   ============================================================ */
window.HS = window.HS || {};

HS.Studio = (function () {
  'use strict';
  const U = HS.U, D = HS.DATA, Store = HS.Store, H = D.HERBS;
  const $ = U.$, $$ = U.$$;

  const state = {
    dish: D.DISHES[0].id,
    servings: 4,
    aroma: 1,
    lab: { jafari: 30, nana: 20 },
    labName: ''
  };

  /* ---------- helpers ---------- */
  function hashCode(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = '';
    let n = Math.abs(h);
    for (let i = 0; i < 4; i++) { out += chars[n % chars.length]; n = Math.floor(n / 9) + 17; }
    return 'HS-' + out;
  }

  function priceOfMap(map) {
    let sum = 0;
    Object.keys(map).forEach((k) => { sum += (map[k] / 100) * H[k].per100; });
    return U.round(sum, 1000);
  }
  function totalOf(map) {
    return Object.keys(map).reduce((s, k) => s + map[k], 0);
  }

  /* ---------- jar ---------- */
  function setJar(node, items, opts) {
    if (!node) return;
    opts = opts || {};
    const total = items.reduce((s, i) => s + i.g, 0);

    if (!total) {
      node.innerHTML =
        '<div class="jar-lid"></div>' +
        '<div class="jar-layers"></div>' +
        '<div class="jar-rim"></div>' +
        '<div class="jar-empty">شیشه خالی است<br>از گیاهان کنار، هر کدام را که خواستی اضافه کن</div>';
      return;
    }

    // ارتفاع هر لایه با حداقل دیداری، سپس نرمال‌سازی و مقیاس با ظرفیت شیشه
    const cap = opts.capacity || 260;
    const fill = Math.min(1, total / cap);
    let pcts = items.map((i) => Math.max((i.g / total) * 100, 6));
    const sum = pcts.reduce((s, p) => s + p, 0);
    pcts = pcts.map((p) => (p / sum) * 100 * fill);

    const layers = items.map((i, idx) =>
      '<div class="jar-layer" data-h="' + pcts[idx].toFixed(2) + '" style="background:' + i.color + '" title="' + U.esc(i.name) + '"></div>'
    ).join('');

    const label = opts.labelTitle
      ? '<div class="jar-label"><b>' + U.esc(opts.labelTitle) + '</b><i>' + U.esc(opts.labelSub || 'HAFT SABZ · SMALL BATCH') + '</i></div>'
      : '';

    node.innerHTML = '<div class="jar-lid"></div><div class="jar-layers">' + layers + '</div><div class="jar-rim"></div>' + label;

    const nodes = U.$$('.jar-layer', node);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        nodes.forEach((n) => { n.style.height = n.dataset.h + '%'; });
      });
    });
  }

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const r = U.clamp((n >> 16) + amt, 0, 255);
    const g = U.clamp(((n >> 8) & 255) + amt, 0, 255);
    const b = U.clamp((n & 255) + amt, 0, 255);
    return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
  }

  function breakdown(rows, target) {
    if (!target) return;
    if (!rows.length) {
      target.innerHTML = '<p style="font-size:11.5px;color:rgba(243,239,226,.4)">هنوز ترکیبی ساخته نشده.</p>';
      return;
    }
    const max = Math.max.apply(null, rows.map((r) => r.g));
    target.innerHTML = rows.map((r) =>
      '<div class="mix-row">' +
        '<span class="mix-dot" style="background:' + r.color + '"></span>' +
        '<span>' + U.esc(r.name) +
          '<span class="mix-bar" style="display:block;margin-top:3px"><span style="width:' + ((r.g / max) * 100) + '%;background:' + r.color + '"></span></span>' +
        '</span>' +
        '<span class="mix-grams">' + U.grams(r.g) + '</span>' +
      '</div>'
    ).join('');
  }

  /* ============================================================
     سبزی‌یار
     ============================================================ */
  function currentDish() {
    return D.DISHES.find((d) => d.id === state.dish) || D.DISHES[0];
  }

  function companionMix() {
    const dish = currentDish();
    const map = {};
    Object.keys(dish.perServing).forEach((k) => {
      const boost = H[k].aromatic ? state.aroma : 1;
      map[k] = Math.max(2, Math.round(dish.perServing[k] * state.servings * boost));
    });
    return map;
  }

  function renderDishes() {
    const box = $('#dishGrid');
    if (!box) return;
    box.innerHTML = D.DISHES.map((d) =>
      '<button class="dish' + (d.id === state.dish ? ' is-on' : '') + '" data-dish="' + d.id + '" role="tab" aria-selected="' + (d.id === state.dish) + '">' +
        '<b>' + U.esc(d.name) + '</b><i>' + U.esc(d.note) + ' · ' + U.esc(d.time) + '</i>' +
      '</button>'
    ).join('');
    U.$$('.dish', box).forEach((b) => b.addEventListener('click', () => {
      state.dish = b.dataset.dish;
      renderDishes();
      renderCompanion();
    }));
  }

  function renderCompanion() {
    const dish = currentDish();
    const map = companionMix();
    const rows = Object.keys(map)
      .map((k) => ({ name: H[k].name, color: H[k].color, g: map[k], id: k }))
      .sort((a, b) => b.g - a.g);
    const total = totalOf(map);
    const price = priceOfMap(map);
    const code = hashCode('dish' + state.dish + state.servings + state.aroma);

    setJar($('#companionJar'), rows, {
      capacity: 280,
      labelTitle: dish.name + ' · ' + U.toFa(state.servings) + ' نفر',
      labelSub: U.grams(total) + ' · ' + code
    });

    const tot = $('#companionTotal');
    if (tot) tot.textContent = U.grams(total);
    const dn = $('#companionDish');
    if (dn) dn.textContent = dish.name + ' · ' + U.toFa(state.servings) + ' نفر';

    breakdown(rows, $('#companionBreakdown'));

    const priceEl = $('#companionPrice');
    if (priceEl) priceEl.textContent = U.toFa(price);
    const unitEl = $('#companionUnit');
    if (unitEl) unitEl.textContent = 'یعنی هر ۱۰۰ گرم حدود ' + U.money(Math.round(price / (total / 100) / 1000) * 1000);

    const codeEl = $('#companionCode');
    if (codeEl) codeEl.textContent = code;

    const adv = $('#dishAdvice');
    if (adv) {
      const perPerson = Math.round(total / state.servings);
      adv.innerHTML = '<b>نکته‌ی آشپزخانه:</b> ' + U.esc(dish.advice) +
        '<br><b>' + U.toFa(state.servings) + ' نفر</b> = ' + U.grams(total) + ' سبزی، یعنی حدود ' +
        U.grams(perPerson) + ' برای هر نفر' +
        (state.aroma > 1.15 ? ' — عطر پرشور، برای ذائقه‌ی سبزی‌دوست.' : state.aroma < 0.85 ? ' — ملایم، برای ذائقه‌های حساس.' : ' — استانداردِ خودمان.') +
        (total > 400 ? '<br><b>یادت باشد:</b> برای دیگِ بزرگ، سبزی را در دو نوبت تفت بده تا بخار، عطرش را نبرد.' : '');
    }

    const num = $('#servingNum');
    if (num) num.textContent = U.toFa(state.servings);
    const scale = $('#servingScale');
    if (scale) scale.style.width = ((state.servings - 2) / 10) * 100 + '%';

    const av = $('#aromaValue');
    if (av) av.textContent = state.aroma < 0.85 ? 'ملایم' : state.aroma < 1.15 ? 'استاندارد' : 'پرشور';

    const addBtn = $('#companionAdd');
    if (addBtn) addBtn.dataset.code = code;
  }

  function bindCompanion() {
    const minus = $('#servingMinus'), plus = $('#servingPlus');
    if (minus) minus.addEventListener('click', () => { state.servings = U.clamp(state.servings - 1, 2, 12); renderCompanion(); });
    if (plus) plus.addEventListener('click', () => { state.servings = U.clamp(state.servings + 1, 2, 12); renderCompanion(); });

    const range = $('#aromaRange');
    if (range) range.addEventListener('input', () => {
      state.aroma = Number(range.value) / 100;
      renderCompanion();
    });

    const add = $('#companionAdd');
    if (add) add.addEventListener('click', () => {
      const dish = currentDish();
      const map = companionMix();
      const rows = Object.keys(map).map((k) => ({ name: H[k].name, color: H[k].color, g: map[k] }));
      const total = totalOf(map);
      const code = hashCode('dish' + state.dish + state.servings + state.aroma);
      Store.addMix({
        ref: 'dish-' + state.dish,
        name: 'میکس ' + dish.name + ' · ' + U.toFa(state.servings) + ' نفر',
        sub: U.grams(total) + ' · ' + code + ' · ساخته‌ی سبزی‌یار',
        price: priceOfMap(map),
        weight: total,
        colors: rows.map((r) => r.color)
      });
      U.toast('میکس ' + dish.name + ' به سبد رفت', U.grams(total) + ' · کد ' + code, 'cart');
    });
  }

  /* ============================================================
     آزمایشگاه میکس
     ============================================================ */
  const AXES = [
    { k: 'aroma', label: 'عطر' },
    { k: 'fresh', label: 'تازگی' },
    { k: 'bitter', label: 'تلخی' },
    { k: 'pungent', label: 'تندی' },
    { k: 'sweet', label: 'شیرینی' }
  ];
  const CX = 110, CY = 112, R = 76;

  const PRESETS = [
    { name: 'میکس ماست و خیار', mix: { nana: 30, tarkhoon: 12, shivid: 10 } },
    { name: 'میکس خورش خانگی', mix: { jafari: 35, gishniz: 20, shanbalileh: 8 } },
    { name: 'میکس دمنوش شب', mix: { avishan: 24, nana: 14 } },
    { name: 'میکس آش زمستانی', mix: { jafari: 24, gishniz: 18, tareh: 18, nana: 10 } },
    { name: 'میکس سبزی خوردن', mix: { jafari: 24, tareh: 14, nana: 14, tarkhoon: 8 } },
    { name: 'میکس کباب و گریل', mix: { avishan: 16, karafs: 12, nana: 10, tarkhoon: 8 } }
  ];
  let presetIdx = -1;

  const point = (i, v) => {
    const ang = (-90 + i * 72) * Math.PI / 180;
    const r = (U.clamp(v, 0, 10) / 10) * R;
    return [CX + Math.cos(ang) * r, CY + Math.sin(ang) * r];
  };

  function buildRadar() {
    const svg = $('#radarChart');
    if (!svg || svg.dataset.ready) return;
    let html = '';
    [2.5, 5, 7.5, 10].forEach((lvl) => {
      const pts = AXES.map((_, i) => point(i, lvl).join(',')).join(' ');
      html += '<polygon class="grid-line' + (lvl === 10 ? ' outer' : '') + '" points="' + pts + '"/>';
    });
    AXES.forEach((a, i) => {
      const [x, y] = point(i, 10);
      html += '<line class="axis" x1="' + CX + '" y1="' + CY + '" x2="' + x + '" y2="' + y + '"/>';
      const lx = CX + Math.cos((-90 + i * 72) * Math.PI / 180) * (R + 26);
      const ly = CY + Math.sin((-90 + i * 72) * Math.PI / 180) * (R + 24) + 3;
      html += '<text x="' + lx + '" y="' + ly + '">' + a.label + '</text>';
    });
    html += '<polygon class="data-area" id="radarArea" points="' + AXES.map((_, i) => point(i, 0).join(',')).join(' ') + '"/>';
    AXES.forEach((a, i) => {
      const [x, y] = point(i, 0);
      html += '<circle class="dot" id="radarDot' + i + '" cx="' + x + '" cy="' + y + '" r="2.6"/>';
    });
    svg.innerHTML = html;
    svg.dataset.ready = '1';
  }

  function updateRadar(values) {
    const area = $('#radarArea');
    if (!area) return;
    area.setAttribute('points', AXES.map((a, i) => point(i, values[i] || 0).join(',')).join(' '));
    AXES.forEach((a, i) => {
      const dot = $('#radarDot' + i);
      if (!dot) return;
      const [x, y] = point(i, values[i] || 0);
      dot.setAttribute('cx', x);
      dot.setAttribute('cy', y);
    });
  }

  function labProfile() {
    const map = state.lab;
    const keys = Object.keys(map).filter((k) => map[k] > 0);
    const total = totalOf(map);
    if (!total) return { values: [0, 0, 0, 0, 0], aroma: 0 };
    const acc = { aroma: 0, fresh: 0, bitter: 0, pungent: 0, sweet: 0 };
    keys.forEach((k) => {
      const w = map[k] / total;
      Object.keys(acc).forEach((a) => { acc[a] += H[k].profile[a] * w; });
    });
    const variety = Math.min(1.6, Math.max(0, keys.length - 1) * 0.4);
    const aroma = U.clamp(acc.aroma + variety, 0, 10);
    return {
      values: [acc.aroma, acc.fresh, acc.bitter, acc.pungent, acc.sweet],
      aroma,
      variety
    };
  }

  function renderPalette() {
    const box = $('#herbPalette');
    if (!box) return;
    box.innerHTML = Object.keys(H).map((k) => {
      const amt = state.lab[k] || 0;
      return '<button class="herb-btn' + (amt ? ' is-on' : '') + '" data-herb="' + k + '" aria-pressed="' + !!amt + '" title="' + U.esc(H[k].note) + '">' +
        '<span class="swatch" style="background:' + H[k].color + '"></span>' +
        '<span><b>' + H[k].name + '</b><i>' + (amt ? U.grams(amt) : H[k].note) + '</i></span>' +
        '<span class="hb-amt">' + (amt ? U.toFa(amt) : '') + '</span>' +
      '</button>';
    }).join('');

    U.$$('.herb-btn', box).forEach((b) => {
      b.addEventListener('click', (e) => {
        const k = b.dataset.herb;
        const cur = state.lab[k] || 0;
        state.lab[k] = e.shiftKey || e.altKey
          ? Math.max(0, cur - 10)
          : (cur >= 60 ? 0 : cur + 10);
        renderLab();
      });
      b.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        const k = b.dataset.herb;
        state.lab[k] = Math.max(0, (state.lab[k] || 0) - 10);
        renderLab();
      });
    });
  }

  function renderLab() {
    const keys = Object.keys(state.lab).filter((k) => state.lab[k] > 0);
    const rows = keys.map((k) => ({ id: k, name: H[k].name, color: H[k].color, g: state.lab[k] })).sort((a, b) => b.g - a.g);
    const total = totalOf(state.lab);
    const price = priceOfMap(state.lab);
    const prof = labProfile();
    const code = hashCode('lab' + JSON.stringify(state.lab));

    renderPalette();

    setJar($('#labJar'), rows, {
      capacity: 120,
      labelTitle: state.labName || (rows.length ? 'میکس اختصاصی' : ''),
      labelSub: total ? U.grams(total) + ' · ' + code : ''
    });

    breakdown(rows, $('#labBreakdown'));

    buildRadar();
    updateRadar(prof.values);
    const ar = $('#labAroma');
    if (ar) ar.textContent = U.toFa1(prof.aroma);

    const pr = $('#labPrice');
    if (pr) pr.textContent = U.toFa(price);
    const wt = $('#labWeight');
    if (wt) wt.textContent = U.grams(total) + (rows.length ? ' · ' + U.toFa(rows.length) + ' گیاه' : '');
    const cd = $('#labCode');
    if (cd) cd.textContent = code;

    const add = $('#labAdd');
    if (add) add.disabled = total === 0;
  }

  function bindLab() {
    const suggest = $('#labSuggest');
    if (suggest) suggest.addEventListener('click', () => {
      presetIdx = (presetIdx + 1) % PRESETS.length;
      const p = PRESETS[presetIdx];
      state.lab = Object.assign({}, p.mix);
      state.labName = p.name;
      const inp = $('#blendName');
      if (inp) inp.value = p.name;
      renderLab();
      U.toast('پیشنهاد آشپزخانه: ' + p.name, 'می‌توانی هر گیاهی را کم یا زیاد کنی.', 'info');
    });

    const clear = $('#labClear');
    if (clear) clear.addEventListener('click', () => {
      state.lab = {};
      state.labName = '';
      const inp = $('#blendName');
      if (inp) inp.value = '';
      renderLab();
    });

    const name = $('#blendName');
    if (name) name.addEventListener('input', () => {
      state.labName = name.value.trim();
      const label = $('.jar-label b', $('#labJar') || document);
      if (label) label.textContent = state.labName || 'میکس اختصاصی';
      else renderLab();
    });

    const add = $('#labAdd');
    if (add) add.addEventListener('click', () => {
      const total = totalOf(state.lab);
      if (!total) {
        U.toast('شیشه خالی است', 'اول یک گیاه انتخاب کن.', 'err');
        return;
      }
      const rows = Object.keys(state.lab).filter((k) => state.lab[k] > 0)
        .map((k) => ({ name: H[k].name, color: H[k].color, g: state.lab[k] }));
      const code = hashCode('lab' + JSON.stringify(state.lab));
      Store.addMix({
        ref: 'lab-' + JSON.stringify(state.lab),
        name: state.labName || 'میکس اختصاصیِ من',
        sub: U.grams(total) + ' · ' + code + ' · میکس آزاد',
        price: priceOfMap(state.lab),
        weight: total,
        colors: rows.map((r) => r.color)
      });
      U.toast('شیشه‌ی اختصاصی‌ات سفارش شد', (state.labName || 'میکس اختصاصی') + ' · ' + U.grams(total) + ' · ' + code, 'cart');
    });
  }

  /* ============================================================
     تب‌ها و راه‌اندازی
     ============================================================ */
  function switchTab(name) {
    U.$$('.studio-tab').forEach((t) => {
      const on = t.dataset.tab === name;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
    });
    const comp = $('#panel-companion'), lab = $('#panel-lab');
    if (comp && lab) {
      comp.classList.toggle('is-active', name === 'companion');
      comp.hidden = name !== 'companion';
      lab.classList.toggle('is-active', name === 'lab');
      lab.hidden = name !== 'lab';
    }
    if (name === 'lab') renderLab();
    if (name === 'companion') renderCompanion();
  }

  function makeDish(dishId) {
    if (D.DISHES.some((d) => d.id === dishId)) {
      state.dish = dishId;
      switchTab('companion');
      renderDishes();
      renderCompanion();
      const el = document.getElementById('studio');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => U.toast('سبزی‌یار آماده است', 'وزن دقیق سبزی برای «' + currentDish().name + '» حساب شد.', 'info'), 500);
    }
  }

  function init() {
    if (!$('#dishGrid')) return;
    U.$$('.studio-tab').forEach((t) => t.addEventListener('click', () => switchTab(t.dataset.tab)));
    renderDishes();
    bindCompanion();
    bindLab();
    renderCompanion();
    renderLab();
  }

  return { init, switchTab, makeDish };
})();
