/* =========================================================
   أسرار السلطانة — أقسام صفحة هبوط "بوكس الألوفيرا"
   الصقه في: صفحة الهبوط ← التخصيص ← JavaScript
   لا يحمّل أي سكربت خارجي، ولا يلمس أكواد التتبع.
   أزرار الأقسام تضغط زر الشراء الأصلي في سلة، فتبقى أحداث
   التتبع (GA4 / GTM / البكسلات) كما هي.
   ========================================================= */
(function () {
  'use strict';

  /* ---------- الإعدادات: عدّل هنا فقط ---------- */
  var B = 'https://cdn.jsdelivr.net/gh/Turki711i/img_tur@60aab3098caf900ee9e28be7a5f6c0fa8f3306fa/sultanah/aloe/';
  var CONFIG = {
    // رقم صفحة الهبوط (آخر رقم في الرابط) ورقم منتج البوكس
    landingIds: ['1877159826'],
    productIds: ['1721311367'],
    // روابط الصور (مستضافة على GitHub عبر jsDelivr)
    img: {
      group:  B + 'aloe-group.webp',
      before: B + 'aloe-before.webp',
      after:  B + 'aloe-after.webp',
      p1: B + 'aloe-piece-1.webp',   p2: B + 'aloe-piece-2.webp',  p3: B + 'aloe-piece-3.webp',
      p4: B + 'aloe-piece-4.webp', p5: B + 'aloe-piece-5.webp', p6: B + 'aloe-piece-6.webp',
      p7: B + 'aloe-piece-7.webp'
    },
    customers: '250' // عدد العملاء الحقيقي لهذا البوكس
  };
  /* --------------------------------------------- */

  var ID = 'ssl-aloe-landing';

  function onAloePage() {
    var path = decodeURIComponent(location.pathname);
    var isLanding = path.indexOf('/pages/lp') !== -1 && CONFIG.landingIds.some(function (id) { return path.indexOf(id) !== -1; });
    var isProduct = CONFIG.productIds.some(function (id) { return path.indexOf('p' + id) !== -1; });
    return isLanding || isProduct;
  }

  var G = '#B08D4C';
  function icon(d) {
    return '<svg aria-hidden="true" viewBox="0 0 54 54" fill="none" stroke="' + G + '" stroke-width="1.8">' + d + '</svg>';
  }
  var I = {
    drop: icon('<path d="M27 7C27 7 13 23 13 33a14 14 0 0 0 28 0C41 23 27 7 27 7Z"/><path d="M20 34a7 7 0 0 0 7 7"/>'),
    leaf: icon('<path d="M27 48V20"/><path d="M27 30c-10-2-14-10-14-18 9 0 14 6 14 14"/><path d="M27 26c9-1 14-8 14-16-9 0-14 6-14 13"/>'),
    foam: icon('<circle cx="20" cy="30" r="9"/><circle cx="34" cy="22" r="7"/><circle cx="36" cy="38" r="5"/><circle cx="16" cy="14" r="3.5"/>'),
    wind: icon('<path d="M8 22h26a6 6 0 1 0-6-6"/><path d="M8 32h34a6 6 0 1 1-6 6"/><path d="M8 42h14"/>'),
    hair: icon('<path d="M14 46c0-16 4-30 13-38 9 8 13 22 13 38"/><path d="M22 46c0-12 2-22 5-28"/><path d="M32 46c0-12-2-22-5-28"/>'),
    box:  icon('<path d="M8 18h38v28H8z"/><path d="M5 11h44v7H5z"/><path d="M27 11v35"/>'),
    truck: icon('<path d="M5 14h28v24H5z"/><path d="M33 22h9l7 8v8H33z"/><circle cx="14" cy="40" r="4.5"/><circle cx="40" cy="40" r="4.5"/>'),
    ret:  icon('<path d="M14 20h22a10 10 0 0 1 0 20H18"/><path d="M20 12l-8 8 8 8"/>'),
    chat: icon('<path d="M8 12h38v24H22l-10 8v-8H8z"/><path d="M17 22h20M17 28h12"/>'),
    sun:  icon('<circle cx="27" cy="27" r="9"/><path d="M27 6v6M27 42v6M6 27h6M42 27h6M12 12l4 4M38 38l4 4M42 12l-4 4M16 38l-4 4"/>')
  };
  var KEY = function (bg, hole) {
    hole = hole || '#5E1A26';
    return '<svg class="ssl-key" aria-hidden="true" viewBox="0 0 40 54"><circle cx="20" cy="20" r="19" fill="' + bg + '" stroke="' + G + '" stroke-width="1.5"/><circle cx="20" cy="17" r="6.2" fill="' + hole + '"/><path d="M16.3 20 L13.8 33.5 H26.2 L23.7 20Z" fill="' + hole + '"/></svg>';
  };
  var RULE = '<div class="ssl-rule" aria-hidden="true"><i></i><b></b><i></i></div>';

  function card(ic, h, p) { return '<div class="ssl-card">' + I[ic] + '<h3>' + h + '</h3><p>' + p + '</p></div>'; }
  function row(k, us, them) { return '<tr><td>' + k + '</td><td class="us">' + us + '<span class="ssl-ok" aria-hidden="true">✓</span></td><td class="them">' + them + '</td></tr>'; }
  function head(eb, h, s) { return '<p class="ssl-eb">' + eb + '</p><h2 class="ssl-h">' + h + '</h2>' + (s ? '<p class="ssl-s">' + s + '</p>' : ''); }
  function ri(img, k, h, p) { return '<div class="ssl-ri"><img src="' + img + '" alt="' + h + '" loading="lazy"><div><small>' + k + '</small><h3>' + h + '</h3><p>' + p + '</p></div></div>'; }
  function arch(src, alt) { return '<div class="ssl-arch"><img src="' + src + '" alt="' + alt + '" loading="lazy"></div>'; }
  var CTA = '<button type="button" class="ssl-btn" data-ssl-cta>اطلبيه لخزانتكِ</button>';

  function build() {
    var m = CONFIG.img;
    return '' +
    /* 1 الفوائد */
    '<section class="ssl-sec" aria-labelledby="ssl-h1">' + head('لماذا تحبّه السلطانات؟', '<span id="ssl-h1">فوائد بوكس الألوفيرا</span>', 'عناية متكاملة بخلاصة الألوفيرا') +
      KEY('#FAF4EB') + arch(m.group, 'بوكس الألوفيرا المتكامل 7 قطع') +
      '<div class="ssl-grid">' + card('drop', 'ترطيب يدوم', 'يمنح البشرة إحساساً بالنعومة والانتعاش') + card('foam', 'رغوة غنية', 'تنظيف لطيف برغوة كثيفة من أول استخدام') + card('wind', 'رائحة هادئة', 'بدون روائح قوية أو مزعجة') + card('hair', 'شعر ناعم', 'شامبو وبلسم يتركان الشعر سهل التسريح') + card('leaf', 'بخلاصة الألوفيرا', 'مكوّن معروف بلطفه على البشرة') + card('box', 'روتين كامل', '7 قطع للشعر والبشرة والجسم في بوكس واحد') + '</div>' + CTA + '</section>' +

    /* 2 قبل وبعد */
    '<section class="ssl-sec">' + head('تجربة عميلة حقيقية', 'الفرق يتكلّم بنفسه', 'نعومة وترطيب واضح لليدين مع الاستخدام المنتظم') +
      '<div class="ssl-ba"><figure class="b1"><img src="' + m.before + '" alt="يد العميلة قبل الاستخدام" loading="lazy"><figcaption>قبل</figcaption></figure><figure class="b2"><img src="' + m.after + '" alt="يد العميلة بعد الاستخدام" loading="lazy"><figcaption>بعد</figcaption></figure></div>' +
      '<p class="ssl-note">صورة عميلة حقيقية نُشرت بإذنها · النتائج تختلف من شخص لآخر</p></section>' +

    /* 3 الثقة */
    '<section class="ssl-sec ssl-dark"><p class="ssl-eb">ثقة نعتزّ بها</p><div class="ssl-big">+' + CONFIG.customers + '</div><h2 class="ssl-h">سلطانة اختارت بوكس الألوفيرا</h2><p class="ssl-s">وانضمّت لخزانة السلطانة</p>' +
      '<div class="ssl-pills"><span>شحن عبر أرامكس</span><span>دفع آمن</span><span>دعم عبر واتساب</span></div>' +
      '<button type="button" class="ssl-btn" data-ssl-cta>كوني السلطانة التالية</button></section>' +

    /* 4 البوكس أم القطع منفصلة */
    '<section class="ssl-sec">' + head('مقارنة', 'البوكس أم القطع منفصلة؟', 'ليش السلطانة تختار البوكس') +
      '<table class="ssl-tbl"><thead><tr><th scope="col"><span class="sr-only" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">المعيار</span></th><th scope="col" class="us">بوكس الألوفيرا</th><th scope="col">قطع منفصلة</th></tr></thead><tbody>' +
      row('عدد الطلبات', 'طلب واحد', 'عدة طلبات') + row('الشحن', 'شحنة واحدة', 'أكثر من شحنة') + row('تناسق الروتين', 'روتين متناسق', 'منتجات من مصادر مختلفة') + row('الوقت والبحث', 'كل شيء جاهز', 'بحث ومقارنة لكل قطعة') + row('للإهداء', 'بوكس جاهز يليق بهدية', 'يحتاج تجميع وتغليف') + row('عدد القطع', '7 قطع', 'حسب ما تجمعين') +
      '</tbody></table></section>' +

    /* 5 مقابل المنتجات العادية */
    '<section class="ssl-sec">' + head('مقارنة', 'بوكسنا مقابل المنتجات العادية', '') +
      '<table class="ssl-tbl"><thead><tr><th scope="col"></th><th scope="col" class="us">بوكس الألوفيرا</th><th scope="col">منتجات عادية</th></tr></thead><tbody>' +
      row('المكوّن الأساسي', 'خلاصة الألوفيرا', 'يختلف من منتج لآخر') + row('الرائحة', 'هادئة وغير مزعجة', 'قد تكون قوية') + row('الرغوة', 'غنية وكثيفة', 'تختلف') + row('التغطية', 'شعر + بشرة + جسم', 'منتج لكل استخدام') + row('شكل العبوات', 'متناسقة بطابع واحد', 'متفرقة') + row('مختارة ومجرّبة', 'جرّبناها قبل ما نبيعها', '—') +
      '</tbody></table><p class="ssl-note">المقارنة عامة ولا تشير إلى علامة تجارية بعينها</p></section>' +

    /* 6 الروتين */
    '<section class="ssl-sec">' + head('طريقة الاستخدام', 'روتين السلطانة اليومي', 'كل قطعة في مكانها الصحيح') +
      '<div class="ssl-rt">' + ri(m.p1, 'للشعر · الخطوة 1', 'الشامبو', 'دلّكيه على الشعر المبلل ثم اشطفيه') + ri(m.p7, 'للشعر · الخطوة 2', 'البلسم', 'وزّعيه على الأطراف دقيقتين ثم اشطفيه') + ri(m.p6, 'للجسم', 'الشاور جل', 'رغوة غنية لاستحمام منعش يومياً') + ri(m.p3, 'للوجه والجسم', 'الصابونة', 'تنظيف لطيف برغوة كثيفة') + ri(m.p5, 'للبشرة · نهاراً', 'الجل المرطّب', 'طبقة خفيفة على بشرة نظيفة') + ri(m.p4, 'للبشرة · مساءً', 'الكريم الليلي', 'قبل النوم على وجه نظيف') + '</div>' +
      '<p class="ssl-note">الغسول النسائي للاستخدام الخارجي فقط · اتبعي التعليمات على العبوة</p></section>' +

    /* 7 لماذا الألوفيرا */
    '<section class="ssl-sec">' + head('مكوّن السرّ', 'لماذا الألوفيرا؟', 'نبتة عرفتها النساء منذ قرون في طقوس الجمال') +
      '<div class="ssl-grid ssl-grid-3">' + card('drop', 'ترطيب', 'جل الألوفيرا غني بالماء ويمنح إحساساً بالترطيب') + card('leaf', 'لطف', 'معروفة بأنها لطيفة على البشرة في الاستخدام اليومي') + card('sun', 'انتعاش', 'إحساس منعش ومريح بعد الاستخدام') + '</div></section>' +

    /* 8 تجربة صاحبة المتجر */
    '<section class="ssl-sec">' + head('تجربة صاحبة المتجر', 'اختيار السلطانة', 'جرّبت كل قطعة بنفسها قبل ما تضيفها للخزانة') +
      '<figure class="ssl-q"><blockquote>البوكس المفضّل عندي. طبيعي، ورغوته كثيرة، وما فيه ريحة مزعجة.</blockquote><figcaption><cite>— شريكة أسرار السلطانة</cite></figcaption></figure></section>' +

    /* 9 الهدية */
    '<section class="ssl-sec ssl-dark">' + head('فكرة هدية', 'هدية تليق بسلطانة', 'لأمّكِ، لأختكِ، لصديقتكِ… أو لكِ أنتِ') +
      KEY('#5E1A26', '#D9BC7F') + arch(m.group, 'بوكس الألوفيرا كهدية') +
      '<button type="button" class="ssl-btn" data-ssl-cta>أهديها خزانة السلطانة</button></section>' +

    /* 10 الشحن والإرجاع */
    '<section class="ssl-sec">' + head('اطلبي وأنتِ مطمئنة', 'الشحن والإرجاع', 'تجربة شراء واضحة من الطلب حتى باب بيتكِ') +
      '<div class="ssl-grid ssl-grid-3">' + card('truck', 'الشحن', 'عبر أرامكس لجميع مناطق المملكة') + card('ret', 'الإرجاع', 'خلال 7 أيام حسب سياسة الاسترجاع') + card('chat', 'الدعم', 'نسعد بخدمتكِ عبر واتساب') + '</div>' +
      '<p class="ssl-note">المنتجات المفتوحة أو المستخدمة تخضع لشروط سياسة الاسترجاع</p>' + RULE + '</section>';
  }

  /* مكان الإدراج */
  function findAnchor() {
    var main = document.querySelector('main');
    // صفحة الهبوط: بعد معرض صور المنتج
    if (main) {
      var blocks = main.children;
      for (var i = 0; i < blocks.length; i++) {
        if (blocks[i].querySelector('[component-name="images-gallery"]')) return { el: blocks[i], pos: 'afterend' };
      }
    }
    // صفحة المنتج: قبل "منتجات مشابهة"
    var related = document.querySelector('.container--product-details .s-before-related');
    if (related) return { el: related, pos: 'beforebegin' };
    var details = document.querySelector('.container--product-details');
    if (details) return { el: details, pos: 'afterend' };
    if (main) return { el: main, pos: 'afterbegin' };
    return null;
  }

  /* زر الشراء الأصلي في سلة (عشان التتبع يبقى كما هو) */
  function nativeBuyButton() {
    var btns = document.querySelectorAll('main button, salla-add-product-button button, .buy-button');
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      if (b.closest('#' + ID)) continue;
      if (/اشتر|أضف للسلة|إضافة للسلة/.test(b.textContent || '') && b.offsetParent !== null) return b;
    }
    return null;
  }

  function onCta(label) {
    try { (window.dataLayer = window.dataLayer || []).push({ event: 'ssl_cta_click', ssl_cta: label }); } catch (e) {}
    var b = nativeBuyButton();
    if (b) { b.click(); return; }
    var target = document.querySelector('salla-add-product-button, form.product-form');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function mount() {
    if (!onAloePage() || document.getElementById(ID)) return;
    var a = findAnchor();
    if (!a) return;
    var wrap = document.createElement('div');
    wrap.id = ID;
    wrap.className = 'ssl';
    wrap.setAttribute('dir', 'rtl');
    wrap.innerHTML = build(); // محتوى ثابت مكتوب هنا فقط، بدون أي مدخلات من المستخدم
    a.el.insertAdjacentElement(a.pos, wrap);
    wrap.addEventListener('click', function (e) {
      var c = e.target.closest('[data-ssl-cta]');
      if (c) { e.preventDefault(); onCta(c.textContent.trim()); }
    });
  }

  // صفحة الهبوط تُبنى بـ React وقد تعيد رسم المحتوى بعد التحميل،
  // فنراقب الصفحة ونعيد تركيب الأقسام إذا انمسحت (فحص خفيف ومؤجّل)
  var pending = false;
  function ensure() {
    if (pending) return;
    pending = true;
    setTimeout(function () {
      pending = false;
      try { if (!document.getElementById(ID)) mount(); } catch (e) { /* لا نكسر الصفحة أبداً */ }
    }, 50);
  }
  function start() {
    ensure();
    if (window.MutationObserver && document.body) {
      new MutationObserver(ensure).observe(document.body, { childList: true, subtree: true });
    }
    // احتياط إضافي أول 20 ثانية
    var n = 0, t = setInterval(function () { ensure(); if (++n >= 20) clearInterval(t); }, 1000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
