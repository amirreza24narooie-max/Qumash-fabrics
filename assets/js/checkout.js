/* ============================================================
   هفت‌سبز — تسویه‌حساب سه‌مرحله‌ای
   ============================================================ */
window.HS = window.HS || {};

HS.Checkout = (function () {
  'use strict';
  const U = HS.U, D = HS.DATA, Store = HS.Store;
  const $ = U.$;

  const co = {
    step: 1,
    done: false,
    data: { name: '', phone: '', city: '', address: '', postal: '', note: '', ship: 'post', pay: 'online' }
  };

  const SHIP_OPTIONS = [
    { id: 'post', label: 'پست پیشتاز', days: '۲ تا ۴ روز کاری', cost: -1 },
    { id: 'express', label: 'پیک موتوری اصفهان', days: 'همان روز تا ۶ ساعت', cost: 90000 },
    { id: 'pickup', label: 'تحویل حضوری', days: 'فروشگاه چهارباغ، اصفهان', cost: 0 }
  ];

  function shipCost() {
    const t = Store.totals();
    const base = Math.max(0, t.subtotal - t.discount);
    if (co.data.ship === 'post') return base >= D.FREE_SHIP ? 0 : D.SHIP_COST;
    const o = SHIP_OPTIONS.find((s) => s.id === co.data.ship);
    return o ? o.cost : 0;
  }

  function grandTotal() {
    const t = Store.totals();
    return Math.max(0, t.subtotal - t.discount) + shipCost();
  }

  /* ---------- markup ---------- */
  function summaryHTML() {
    const t = Store.totals();
    const lines = Store.state.cart.map((l) => {
      const media = l.img
        ? '<img src="' + l.img + '" alt="">'
        : '<div class="cl-swatch" style="width:36px;height:40px">' + (l.colors || ['#4E7A34']).map((c) => '<span style="background:' + c + '"></span>').join('') + '</div>';
      return '<div class="co-line">' + media +
        '<div><b>' + U.esc(l.name) + '</b><span>' + U.esc(l.sub) + ' · ' + U.toFa(l.qty) + ' عدد</span></div>' +
        '<span class="co-price">' + U.money(l.unit * l.qty) + '</span></div>';
    }).join('');
    return '<aside class="co-summary">' +
      '<h3>خلاصه‌ی سفارش</h3>' +
      '<div class="co-lines">' + lines + '</div>' +
      '<dl class="co-totals">' +
        '<div><dt>جمع کالاها</dt><dd>' + U.money(t.subtotal) + '</dd></div>' +
        (t.discount ? '<div><dt>تخفیف' + (t.couponLabel ? ' (' + U.esc(t.couponLabel) + ')' : '') + '</dt><dd class="off" style="color:var(--green)">−' + U.money(t.discount) + '</dd></div>' : '') +
        '<div><dt>ارسال</dt><dd>' + (shipCost() ? U.money(shipCost()) : 'رایگان') + '</dd></div>' +
        '<div class="grand"><dt>قابل پرداخت</dt><dd>' + U.money(grandTotal()) + '</dd></div>' +
      '</dl></aside>';
  }

  function stepsHTML() {
    const names = ['اطلاعات گیرنده', 'شیوه‌ی ارسال', 'پرداخت'];
    return '<div class="co-steps">' + names.map((n, i) => {
      const num = i + 1;
      const cls = num === co.step ? 'is-on' : num < co.step ? 'done' : '';
      return '<span class="co-step ' + cls + '"><b>' + (num < co.step ? '✓' : U.toFa(num)) + '</b>' + n + '</span>' +
        (i < 2 ? '<span class="co-step-sep"></span>' : '');
    }).join('') + '</div>';
  }

  function stepOne() {
    const d = co.data;
    return '<div class="co-form">' +
      '<h3>به کجا و به نام چه کسی بفرستیم؟</h3>' +
      '<div class="field-row">' +
        '<div class="field"><label for="coName">نام و نام خانوادگی</label><input id="coName" value="' + U.esc(d.name) + '" placeholder="مثلاً مریم رضایی" autocomplete="name"><span class="err">نام را کامل بنویس.</span></div>' +
        '<div class="field"><label for="coPhone">شماره موبایل</label><input id="coPhone" value="' + U.esc(d.phone) + '" placeholder="۰۹۱۲۳۴۵۶۷۸۹" inputmode="numeric" autocomplete="tel" dir="ltr"><span class="err">شماره باید با ۰۹ شروع شود و ۱۱ رقم باشد.</span></div>' +
      '</div>' +
      '<div class="field-row">' +
        '<div class="field"><label for="coCity">شهر</label><input id="coCity" value="' + U.esc(d.city) + '" placeholder="اصفهان" autocomplete="address-level2"><span class="err">شهر را بنویس.</span></div>' +
        '<div class="field"><label for="coPostal">کد پستی (اختیاری)</label><input id="coPostal" value="' + U.esc(d.postal) + '" placeholder="۸۱۴۳۹۵۴۱۲۳" inputmode="numeric" dir="ltr"><span class="err"></span></div>' +
      '</div>' +
      '<div class="field"><label for="coAddress">نشانی کامل</label><input id="coAddress" value="' + U.esc(d.address) + '" placeholder="خیابان، کوچه، پلاک، واحد" autocomplete="street-address"><span class="err">نشانی را کمی کامل‌تر بنویس.</span></div>' +
      '</div>';
  }

  function stepTwo() {
    const d = co.data;
    return '<div class="co-form">' +
      '<h3>چطور برسد؟</h3>' +
      '<div class="radio-list">' + SHIP_OPTIONS.map((o) => {
        const cost = o.id === 'post' ? (Math.max(0, Store.totals().subtotal - Store.totals().discount) >= D.FREE_SHIP ? 0 : D.SHIP_COST) : o.cost;
        return '<label class="radio-card"><input type="radio" name="ship" value="' + o.id + '"' + (d.ship === o.id ? ' checked' : '') + '>' +
          '<span style="margin:0"><b>' + o.label + '</b><br><span style="font-size:10.5px;color:var(--muted);margin:0">' + o.days + '</span></span>' +
          '<span>' + (cost ? U.money(cost) : 'رایگان') + '</span></label>';
      }).join('') + '</div>' +
      '<div class="field"><label for="coNote">یادداشت برای ما (اختیاری)</label><textarea id="coNote" rows="3" placeholder="مثلاً: بسته را به نگهبان ساختمان بدهید.">' + U.esc(d.note) + '</textarea></div>' +
      '<p style="font-size:11px;color:var(--muted);line-height:1.9">همه‌ی بسته‌ها در پاکت کاغذیِ زیست‌تخریب‌پذیر و بدون پلاستیک ارسال می‌شوند.</p>' +
      '</div>';
  }

  function stepThree() {
    const d = co.data;
    const pays = [
      { id: 'online', label: 'پرداخت آنلاین (زرین‌پال)', note: 'امن‌ترین روش' },
      { id: 'card', label: 'کارت به کارت', note: 'شماره کارت بعد از ثبت سفارش پیامک می‌شود' },
      { id: 'cod', label: 'پرداخت در محل', note: 'فقط اصفهان' }
    ];
    return '<div class="co-form">' +
      '<h3>پرداخت</h3>' +
      '<div class="radio-list">' + pays.map((p) =>
        '<label class="radio-card"><input type="radio" name="pay" value="' + p.id + '"' + (d.pay === p.id ? ' checked' : '') + '>' +
        '<span style="margin:0"><b>' + p.label + '</b><br><span style="font-size:10.5px;color:var(--muted);margin:0">' + p.note + '</span></span></label>'
      ).join('') + '</div>' +
      '<div class="field"><label>یادآوری</label><div style="font-size:11.5px;line-height:2;color:var(--ink-soft);background:var(--paper-2);border-radius:12px;padding:12px 14px">' +
        'گیرنده: <b>' + (U.esc(d.name) || '—') + '</b> · ' + (U.esc(d.city) || '—') + '<br>' +
        'موبایل: <b dir="ltr">' + (U.esc(d.phone) || '—') + '</b><br>' +
        'نشانی: ' + (U.esc(d.address) || '—') +
      '</div></div>' +
      '<p style="font-size:11px;color:var(--muted)">با ثبت سفارش، شرایط بازگشت ۷ روزه و ضمانت عطر را می‌پذیرید.</p>' +
      '</div>';
  }

  function render() {
    const dlg = $('#checkoutModal');
    const box = $('#checkoutInner');
    if (!dlg || !box) return;
    const body = co.step === 1 ? stepOne() : co.step === 2 ? stepTwo() : stepThree();
    box.innerHTML =
      '<button class="pmodal-close" data-close aria-label="بستن"><svg><use href="#i-close"/></svg></button>' +
      '<div class="co-head"><div><h2>تکمیل سفارش</h2>' + stepsHTML() + '</div></div>' +
      '<div class="co-body">' + body + summaryHTML() + '</div>' +
      '<div class="co-nav">' +
        (co.step > 1 ? '<button class="back" data-back><svg style="width:13px;height:13px;stroke:currentColor;fill:none;stroke-width:2;transform:rotate(180deg)"><use href="#i-arrow"/></svg> مرحله‌ی قبل</button>' : '<span></span>') +
        '<button class="btn btn-primary" data-next>' + (co.step === 3 ? 'ثبت نهایی سفارش' : 'ادامه') + ' <svg><use href="#i-arrow"/></svg></button>' +
      '</div>';
    bind();
  }

  function collect() {
    const g = (id) => { const e = $(id); return e ? e.value.trim() : ''; };
    if ($('#coName')) co.data.name = g('#coName');
    if ($('#coPhone')) co.data.phone = g('#coPhone').replace(/[۰-۹]/g, (c) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/[\s-]/g, '');
    if ($('#coCity')) co.data.city = g('#coCity');
    if ($('#coAddress')) co.data.address = g('#coAddress');
    if ($('#coPostal')) co.data.postal = g('#coPostal');
    if ($('#coNote')) co.data.note = g('#coNote');
  }

  function validate() {
    let ok = true;
    const check = (sel, cond) => {
      const field = $(sel);
      if (!field) return;
      const wrap = field.closest('.field');
      const bad = !cond(field.value.trim());
      wrap.classList.toggle('has-err', bad);
      field.classList.toggle('is-bad', bad);
      if (bad) ok = false;
    };
    check('#coName', (v) => v.length >= 3);
    check('#coPhone', (v) => /^09\d{9}$/.test(v.replace(/[۰-۹]/g, (c) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/[\s-]/g, '')));
    check('#coCity', (v) => v.length >= 2);
    check('#coAddress', (v) => v.length >= 10);
    if (!ok) U.toast('چند فیلد نیاز به اصلاح دارد', 'فیلدهای قرمز را کامل کن.', 'err');
    return ok;
  }

  function bind() {
    const box = $('#checkoutInner');
    if (!box) return;

    U.$$('input[name="ship"]', box).forEach((r) => r.addEventListener('change', () => {
      collect();
      co.data.ship = r.value;
      render();
    }));
    U.$$('input[name="pay"]', box).forEach((r) => r.addEventListener('change', () => {
      co.data.pay = r.value;
    }));

    const back = box.querySelector('[data-back]');
    if (back) back.addEventListener('click', () => { collect(); co.step = Math.max(1, co.step - 1); render(); });

    const next = box.querySelector('[data-next]');
    if (next) next.addEventListener('click', () => {
      if (co.step === 1) {
        collect();
        if (!validate()) return;
        co.step = 2;
        render();
      } else if (co.step === 2) {
        collect();
        co.step = 3;
        render();
      } else {
        placeOrder();
      }
    });

    const close = box.querySelector('[data-close]');
    if (close) close.addEventListener('click', closeModal);
  }

  function placeOrder() {
    const code = U.orderCode();
    const total = grandTotal();
    const name = co.data.name;
    co.done = true;
    const dlgEl = $('#checkoutModal');
    if (dlgEl) dlgEl.classList.add('is-done');
    U.write('haftsabz.lastOrder', { code, total, name, at: Date.now() });

    const box = $('#checkoutInner');
    const dlg = $('#checkoutModal');
    if (!box) return;
    box.innerHTML =
      '<button class="pmodal-close" data-close aria-label="بستن"><svg><use href="#i-close"/></svg></button>' +
      '<div class="co-done">' +
        '<div class="tick"><svg><use href="#i-check"/></svg></div>' +
        '<h2>' + U.esc(name.split(' ')[0]) + ' جان، سفارشت ثبت شد ✦</h2>' +
        '<p>میکس‌ها با ترازوی کالیبره وزن و در پاکت کاغذی بسته‌بندی می‌شوند. جزئیات سفارش برایت پیامک شد.</p>' +
        '<span class="co-code"><svg><use href="#i-copy"/></svg> ' + code + ' <button data-copy style="font-size:10px;color:var(--muted)">کپی</button></span>' +
        '<p class="co-eta"><svg><use href="#i-truck"/></svg> ' + (co.data.ship === 'express' ? 'امروز تا ۶ ساعت دیگر دستت است.' : co.data.ship === 'pickup' ? 'از فردا در فروشگاه چهارباغ آماده است.' : 'بین ۲ تا ۴ روز کاری به دستت می‌رسد.') + '</p>' +
        '<p style="font-size:12.5px;color:var(--ink-soft)">مبلغ: <b>' + U.money(total) + '</b> · ' + (co.data.pay === 'cod' ? 'پرداخت در محل' : co.data.pay === 'card' ? 'کارت به کارت' : 'پرداخت آنلاین') + '</p>' +
        '<button class="btn btn-primary" data-continue style="margin-top:8px">ادامه‌ی خرید <svg><use href="#i-arrow"/></svg></button>' +
      '</div>';

    const copy = box.querySelector('[data-copy]');
    if (copy) copy.addEventListener('click', () => {
      navigator.clipboard && navigator.clipboard.writeText(code);
      U.toast('کد سفارش کپی شد', code, 'ok');
    });
    const cont = box.querySelector('[data-continue]');
    if (cont) cont.addEventListener('click', closeModal);
    const close = box.querySelector('[data-close]');
    if (close) close.addEventListener('click', closeModal);

    Store.clearCart();
    HS.UI.renderCart();
    leafBurst(box.querySelector('.co-done'));
    if (dlg) dlg.addEventListener('close', reset, { once: true });
  }

  function leafBurst(host) {
    if (!host || U.prefersReduced()) return;
    const glyphs = ['🌿', '🍃', '✦', '🌱'];
    for (let i = 0; i < 16; i++) {
      const s = document.createElement('span');
      s.className = 'co-leaf';
      s.textContent = glyphs[i % glyphs.length];
      s.style.left = (10 + Math.random() * 80) + '%';
      s.style.animationDelay = (Math.random() * 0.8) + 's';
      s.style.fontSize = (10 + Math.random() * 14) + 'px';
      host.appendChild(s);
      setTimeout(() => s.remove(), 3200);
    }
  }

  function reset() {
    co.step = 1;
    co.done = false;
    co.data = { name: '', phone: '', city: '', address: '', postal: '', note: '', ship: 'post', pay: 'online' };
    const dlg = $('#checkoutModal');
    if (dlg) dlg.classList.remove('is-done');
    U.lockScroll(false);
  }

  function open() {
    const dlg = $('#checkoutModal');
    if (!dlg) return;
    if (!Store.state.cart.length) { U.toast('سبد خالی است', 'اول یک سبزی انتخاب کن.', 'err'); return; }
    if (co.done) reset();
    render();
    if (!dlg.open) dlg.showModal();
    U.lockScroll(true);
    dlg.addEventListener('click', (e) => { if (e.target === dlg) closeModal(); });
    dlg.addEventListener('cancel', () => { U.lockScroll(false); });
  }

  function closeModal() {
    const dlg = $('#checkoutModal');
    if (dlg && dlg.open) dlg.close();
    U.lockScroll(false);
  }

  return { open, closeModal, reset };
})();
