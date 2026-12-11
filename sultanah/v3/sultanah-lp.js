/* =========================================================
   أسرار السلطانة — صفحة هبوط "بوكس الألوفيرا" · الإصدار 3
   الصقه في: صفحة الهبوط ← التخصيص ← JavaScript
   - لا يحمّل أي سكربت خارجي، ولا يلمس أكواد التتبع (GTM / GA4 / البكسلات).
   - أزرار "اطلبي" تنقل لنموذج الطلب الأصلي في سلة، فتبقى أحداث الشراء كما هي.
   - منتجات المتجر تُجلب حيّة من سلة، والإضافة للسلة عبر سلة نفسها.
   - أحداث dataLayer المضافة: ssl_cta_click، ssl_voice_play، ssl_xs_click، ssl_xs_add
   ========================================================= */
(function () {
  'use strict';

  /* ===================== الإعدادات ===================== */
  var CONFIG = {
    landingIds: ['1877159826'],          // رقم صفحة الهبوط
    productId: '1721311367',             // رقم منتج البوكس (يُستثنى من "أكملي خزانتكِ")
    price: 286.35,                       // يُستبدل تلقائياً بالسعر الحي من سلة
    rating: { value: 4.94, count: 239, source: 'من تقييمات منتجنا على انستقرام' },
    customers: 250,
    returns: 'الاسترجاع خلال 24 ساعة',
    installments: { count: 4, force: false }, // force: true لإظهار البنر قبل تفعيل تابي/تمارا (للمعاينة فقط)
    assets: 'https://cdn.jsdelivr.net/gh/Turki711i/img_tur@12b3c4de01ceb5be33462dc2b3e3f554720dbdf3/sultanah/'
  };
  /* ===================================================== */

  var ID = 'ssl-aloe-landing';
  var A = CONFIG.assets;
  var G = '#B08D4C';

  function onPage() {
    var p = decodeURIComponent(location.pathname);
    return p.indexOf('/pages/lp') !== -1 && CONFIG.landingIds.some(function (id) { return p.indexOf(id) !== -1; });
  }
  function cfg(k) { try { return window.salla && salla.config ? salla.config.get(k) : null; } catch (e) { return null; } }
  function track(ev, data) {
    try { var o = { event: ev }; for (var k in data) o[k] = data[k]; (window.dataLayer = window.dataLayer || []).push(o); } catch (e) {}
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function num(n) { var v = Number(n); if (!isFinite(v)) return ''; return (Math.round(v * 100) / 100).toFixed(2).replace(/\.00$/, ''); }
  function money(n) { return num(n) + ' ر.س'; }
  function moneyH(n) { return num(n) + '<span class="sx-cur">ر.س</span>'; }
  function amt(p) { return p == null ? null : (p.amount != null ? Number(p.amount) : Number(p)); }
  function ic(d, w) { return '<svg viewBox="0 0 54 54" fill="none" stroke="' + G + '" stroke-width="' + (w || 1.8) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  var STAR = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z"/></svg>';
  var KEY = function (bg, hole) { return '<svg class="sx-key" viewBox="0 0 40 54" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="' + bg + '" stroke="' + G + '" stroke-width="1.5"/><circle cx="20" cy="17" r="6.2" fill="' + hole + '"/><path d="M16.3 20 13.8 33.5h12.4L23.7 20Z" fill="' + hole + '"/></svg>'; };
  var I = {
    drop: '<path d="M27 7S13 23 13 33a14 14 0 0 0 28 0C41 23 27 7 27 7Z"/><path d="M20 34a7 7 0 0 0 7 7"/>',
    foam: '<circle cx="20" cy="30" r="9"/><circle cx="34" cy="22" r="7"/><circle cx="36" cy="38" r="5"/><circle cx="16" cy="14" r="3.5"/>',
    wind: '<path d="M8 22h26a6 6 0 1 0-6-6"/><path d="M8 32h34a6 6 0 1 1-6 6"/><path d="M8 42h14"/>',
    hair: '<path d="M14 46c0-16 4-30 13-38 9 8 13 22 13 38"/><path d="M22 46c0-12 2-22 5-28M32 46c0-12-2-22-5-28"/>',
    leaf: '<path d="M27 48V20"/><path d="M27 30c-10-2-14-10-14-18 9 0 14 6 14 14"/><path d="M27 26c9-1 14-8 14-16-9 0-14 6-14 13"/>',
    box: '<path d="M8 18h38v28H8z"/><path d="M5 11h44v7H5zM27 11v35"/>',
    truck: '<path d="M5 14h28v24H5z"/><path d="M33 22h9l7 8v8H33z"/><circle cx="14" cy="40" r="4.5"/><circle cx="40" cy="40" r="4.5"/>',
    ret: '<path d="M14 20h22a10 10 0 0 1 0 20H18"/><path d="M20 12l-8 8 8 8"/>',
    heart: '<path d="M27 44S9 33 9 21a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 12-18 23-18 23Z"/>'
  };

  /* ===================== البيانات ===================== */
  var PERKS = [
    ['drop', 'ترطيب يدوم', 'نعومة وانتعاش للبشرة'],
    ['foam', 'رغوة غنية', 'تنظيف لطيف من أول استخدام'],
    ['wind', 'رائحة هادئة', 'بدون روائح مزعجة'],
    ['hair', 'شعر ناعم', 'سهل التسريح بعد البلسم'],
    ['leaf', 'خلاصة الألوفيرا', 'لطيفة على البشرة يومياً'],
    ['box', 'روتين كامل', '7 قطع في بوكس واحد']
  ];
  var PIECES = [
    ['الشامبو', 'للشعر · 300 مل', 'دلّكيه على الشعر المبلل ثم اشطفيه، ويترك الشعر ناعماً ولامعاً.', ['يومياً', 'الخطوة 1'], 1],
    ['البلسم', 'للشعر · 300 مل', 'وزّعيه على الأطراف دقيقتين ثم اشطفيه لتسريح أسهل.', ['بعد الشامبو', 'الخطوة 2'], 7],
    ['الشاور جل', 'للجسم · 300 مل', 'رغوة غنية لاستحمام منعش بإحساس ناعم.', ['يومياً'], 6],
    ['الصابونة', 'للوجه والجسم · 50 غ', 'تنظيف لطيف برغوة كثيفة.', ['صباحاً ومساءً'], 3],
    ['الجل المرطّب', 'للبشرة · 50 مل', 'طبقة خفيفة على بشرة نظيفة لترطيب سريع الامتصاص.', ['نهاراً'], 5],
    ['الكريم الليلي', 'للبشرة · 90 مل', 'قبل النوم على وجه نظيف لإحساس بالترطيب حتى الصباح.', ['مساءً'], 4],
    ['الغسول النسائي', 'للمنطقة الحساسة · 120 غ', 'تنظيف لطيف للاستخدام الخارجي فقط، اتبعي تعليمات العبوة.', ['حسب الحاجة'], 2]
  ];
  var VOICES = [
    { av: 'ن', name: 'نوري التويجري', cap: 'سلطانة تكلّمت عن تجربة', dur: '0:16', src: 'voices/voice-1.mp3', w: [86,58,25,53,95,46,48,68,63,47,25,81,86,55,91,49,74,67,62,67,53,25,55,66,53,43,47,38] },
    { av: 'ن', name: 'نجلا', cap: 'سلطانة خانها التعبير :)', dur: '0:08', src: 'voices/voice-2.mp3', w: [92,95,61,64,56,35,62,85,43,40,25,25,81,79,33,60,56,64,68,62,51,59,56,46,66,42,25,25] }
  ];
  var COMPARE = [
    [['', 'بوكس الألوفيرا', 'قطع منفصلة'], ['الطلب', 'طلب واحد', 'عدة طلبات'], ['الشحن', 'شحنة واحدة', 'أكثر من شحنة'], ['الروتين', 'متناسق', 'مصادر مختلفة'], ['للإهداء', 'جاهز كهدية', 'يحتاج تجميع']],
    [['', 'بوكس الألوفيرا', 'منتجات عادية'], ['المكوّن', 'خلاصة الألوفيرا', 'يختلف'], ['الرائحة', 'هادئة', 'قد تكون قوية'], ['التغطية', 'شعر + بشرة + جسم', 'منتج لكل استخدام'], ['مجرّبة', 'جرّبناها قبل البيع', '—']]
  ];
  // تصنيف منتجات المتجر في "أكملي خزانتكِ"
  var GROUPS = [
    { key: 'care', label: 'أكملي روتينكِ', match: /العناية|عناية/ },
    { key: 'towel', label: 'مناشف السلطانة', match: /المناشف|منشفة|مناشف/ },
    { key: 'acc', label: 'هدايا وإكسسوارات', match: /الإكسسوارات|عقد|لؤلؤة/ }
  ];

  /* ===================== القالب ===================== */
  function markup(st) {
    var logo = st.logo ? '<img src="' + esc(st.logo) + '" alt="' + esc(st.name || 'أسرار السلطانة') + '" width="120" height="46">' : '<span>' + esc(st.name || 'أسرار السلطانة') + '</span>';
    var stars = ''; for (var s = 0; s < 5; s++) stars += STAR;
    var R = CONFIG.rating;

    return '' +
    '<div class="sx-in sx-top">' +
      '<a class="sx-logo" href="' + esc(st.url) + '" aria-label="الانتقال إلى متجر أسرار السلطانة">' + logo + '</a>' +
      '<a class="sx-shop" href="' + esc(st.url) + '">تسوّقي المتجر</a>' +
    '</div>' +

    '<nav class="sx-tabs" aria-label="أقسام الصفحة"><div class="sx-row">' +
      '<a href="#sx-perks" class="on">المزايا</a><a href="#sx-inside">داخل البوكس</a><a href="#sx-ba">قبل وبعد</a>' +
      '<a href="#sx-voices">أصواتهن</a><a href="#sx-compare">المقارنة</a><a href="#sx-more">أكملي خزانتكِ</a><a href="#sx-faq">الأسئلة</a>' +
      '<a href="#" class="sx-go" data-ssl-cta="tabs">اطلبي الآن</a>' +
    '</div></nav>' +

    '<div class="sx-in"><header class="sx-hero">' +
      '<div class="sx-media">' + KEY('#FAF4EB', '#5E1A26') +
        '<div class="sx-arch"><video data-sx-video muted autoplay loop playsinline preload="auto" poster="' + A + 'video/aloe-box-poster.webp" src="' + A + 'video/aloe-box-loop.mp4" aria-label="بوكس الألوفيرا المتكامل بقطعه السبع" disablepictureinpicture></video></div></div>' +
      '<div class="sx-copy">' +
        '<p class="sx-eb">من خزانة السلطانة</p>' +
        '<h1>بوكس الألوفيرا المتكامل</h1>' +
        '<div class="sx-rate"><span class="sx-stars">' + stars + '</span><b>' + R.value + '</b><span>(' + R.count + ' تقييم)</span><small>' + esc(R.source) + '</small></div>' +
        '<p class="sx-lead">سبع قطع لعنايتكِ من الشعر حتى القدم، بخلاصة الألوفيرا ورائحة هادئة.</p>' +
        '<div class="sx-buyrow">' +
          '<div class="sx-price"><span data-sx-price>' + num(CONFIG.price) + '</span><span class="sx-cur">ر.س</span><small>شامل الضريبة</small></div>' +
          '<div class="sx-inst-mini" data-sx-instmini hidden></div>' +
          '<a href="#" class="sx-btn" data-ssl-cta="hero">اطلبي البوكس الآن</a>' +
        '</div>' +
        '<div class="sx-trust">' +
          '<span>' + ic(I.heart, 3) + '+' + CONFIG.customers + ' سلطانة اختارته</span>' +
          '<span>' + ic(I.truck, 3) + 'شحن أرامكس</span>' +
          '<span>' + ic(I.ret, 3) + esc(CONFIG.returns) + '</span>' +
        '</div>' +
      '</div>' +
    '</header>' +

    '<section class="sx-inst" data-sx-inst hidden aria-label="الدفع بالتقسيط"></section>' +

    '<section class="sx-sec" id="sx-perks"><p class="sx-eb">لماذا تحبّه السلطانات؟</p><h2 class="sx-h2">ستّ مزايا في لمسة</h2>' +
      '<div class="sx-snap sx-perks">' + PERKS.map(function (p) { return '<div class="sx-perk">' + ic(I[p[0]]) + '<h3>' + p[1] + '</h3><p>' + p[2] + '</p></div>'; }).join('') + '</div></section>' +

    '<section class="sx-sec" id="sx-inside"><p class="sx-eb">داخل الخزانة</p><h2 class="sx-h2">اختاري قطعة وتعرّفي عليها</h2>' +
      '<div class="sx-pick" role="group" aria-label="قطع البوكس">' + PIECES.map(function (p, i) {
        return '<button class="sx-pk" type="button" aria-pressed="' + (i === 0) + '" data-i="' + i + '"><img src="' + A + 'aloe/aloe-piece-' + p[4] + '.webp" alt="" loading="lazy"><span>' + p[0] + '</span></button>';
      }).join('') + '</div><div class="sx-stage" aria-live="polite"></div></section>' +

    '<section class="sx-sec" id="sx-ba"><div class="sx-ba-grid"><div>' +
      '<p class="sx-eb">تجربة عميلة حقيقية</p><h2 class="sx-h2">اسحبي وشوفي الفرق</h2>' +
      '<p class="sx-lead">نعومة وترطيب واضح لليدين مع الاستخدام المنتظم.</p>' +
      '<p class="sx-note">صورة عميلة نُشرت بإذنها · النتائج تختلف من شخص لآخر</p></div>' +
      '<div class="sx-cmp" data-sx-cmp>' +
        '<img src="' + A + 'aloe/aloe-after.webp" alt="يد العميلة بعد الاستخدام" loading="lazy">' +
        '<img class="sx-top-img" src="' + A + 'aloe/aloe-before.webp" alt="يد العميلة قبل الاستخدام" loading="lazy">' +
        '<div class="sx-bar"></div><div class="sx-knob" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 6-6 6 6 6M15 6l6 6-6 6"/></svg></div>' +
        '<span class="sx-tag sx-tl">بعد</span><span class="sx-tag sx-tr">قبل</span>' +
        '<input type="range" min="0" max="100" value="50" aria-label="مقارنة قبل وبعد">' +
      '</div></div></section>' +

    '<section class="sx-sec" id="sx-voices"><p class="sx-eb">بأصواتهن</p><h2 class="sx-h2">همسات السلطانات</h2><p class="sx-lead">تجارب حقيقية بأصوات عميلاتنا.</p>' +
      '<div class="sx-snap sx-voices">' + VOICES.map(function (v, i) {
        return '<div class="sx-vc" data-i="' + i + '"><div class="sx-who"><div class="sx-av">' + v.av + '</div><div><div class="sx-nm">' + v.name + '</div><div class="sx-ct">' + v.cap + '</div></div></div>' +
          '<div class="sx-pl"><button class="sx-play" type="button" aria-label="تشغيل تسجيل ' + v.name + '"></button><div class="sx-wave">' +
          v.w.map(function (h) { return '<i style="height:' + h + '%"></i>'; }).join('') + '</div><span class="sx-dur">' + v.dur + '</span></div>' +
          '<audio preload="metadata" src="' + A + v.src + '"></audio></div>';
      }).join('') +
      '<div class="sx-quote"><p class="sx-eb">تجربة صاحبة المتجر</p><blockquote>“البوكس المفضّل عندي. طبيعي، ورغوته كثيرة، وما فيه ريحة مزعجة.”</blockquote><cite>شريكة أسرار السلطانة</cite></div>' +
      '</div></section>' +

    '<section class="sx-sec" id="sx-compare"><p class="sx-eb">قارني بنفسكِ</p><h2 class="sx-h2">ليش البوكس؟</h2>' +
      '<div class="sx-seg" role="tablist"><button role="tab" type="button" aria-selected="true" data-m="0">مقابل القطع منفصلة</button><button role="tab" type="button" aria-selected="false" data-m="1">مقابل المنتجات العادية</button></div>' +
      '<div class="sx-ctab" role="tabpanel"></div><p class="sx-note">المقارنة عامة ولا تشير إلى علامة تجارية بعينها</p></section>' +

    '<section class="sx-sec sx-xs" id="sx-more" hidden><p class="sx-eb">من نفس الخزانة</p><h2 class="sx-h2">أكملي خزانتكِ</h2>' +
      '<p class="sx-lead">قطع مختارة من متجرنا تكمّل روتين البوكس، أو تليق كهدية معه.</p>' +
      '<div class="sx-chips" role="group" aria-label="أقسام المتجر"></div><div class="sx-snap sx-pcs"></div>' +
      '<div class="sx-xs-foot"><a class="sx-ghost" href="' + esc(st.url) + '" data-sx-xs="all">تسوّقي المتجر كاملاً ←</a></div></section>' +

    '<section class="sx-sec" id="sx-faq"><p class="sx-eb">قبل ما تطلبين</p><h2 class="sx-h2">أسئلة سريعة</h2><div class="sx-acc">' +
      '<details><summary>كم يوصل الطلب؟</summary><p>نشحن عبر أرامكس لجميع مناطق المملكة، ويصلكِ رقم التتبع برسالة بعد الشحن.</p></details>' +
      '<details><summary>هل أقدر أسترجع الطلب؟</summary><p>' + esc(CONFIG.returns) + ' من الاستلام، حسب سياسة الاسترجاع في المتجر.</p></details>' +
      '<details data-sx-faqinst hidden><summary>هل أقدر أقسّط؟</summary><p data-sx-faqinsttext></p></details>' +
      '<details><summary>هل يناسب كهدية؟</summary><p>نعم، القطع السبع تجي في بوكس واحد جاهز للإهداء.</p></details>' +
      '<details><summary>كيف أستخدم الغسول النسائي؟</summary><p>للاستخدام الخارجي فقط، واتبعي التعليمات المكتوبة على العبوة.</p></details>' +
    '</div></section>' +

    '<section class="sx-gift">' + KEY('#5E1A26', '#D9BC7F') + '<h2>هدية تليق بسلطانة</h2><p>لأمّكِ، لأختكِ، لصديقتكِ… أو لكِ أنتِ</p>' +
      '<a href="#" class="sx-btn gold" data-ssl-cta="gift">أهديها خزانة السلطانة</a></section>' +

    '<footer class="sx-foot"><a href="' + esc(st.url) + '" aria-label="الانتقال إلى المتجر">' + (st.logo ? '<img src="' + esc(st.logo) + '" alt="' + esc(st.name || '') + '" loading="lazy">' : '') + '</a><b>لكلّ سلطانة سرّ</b></footer>' +
    '</div>' +
    '<div class="sx-toast" role="status" aria-live="polite"></div>';
  }

  /* ===================== السلوك ===================== */
  function init(root, st) {
    var $ = function (s) { return root.querySelector(s); };
    var $$ = function (s) { return Array.prototype.slice.call(root.querySelectorAll(s)); };
    var toastEl = $('.sx-toast'), tt;
    function toast(html) { toastEl.innerHTML = html; toastEl.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove('on'); }, 3200); }
    function smooth() { return !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
    function scrollToEl(el, off) { window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - (off || 64), behavior: smooth() ? 'smooth' : 'auto' }); }

    /* زر الطلب ← نموذج الطلب الأصلي في سلة */
    function goBuy(src) {
      track('ssl_cta_click', { ssl_cta: src });
      var form = document.querySelector('.s-block--fast-checkout');
      if (form && form.offsetHeight > 0) { scrollToEl(form, 20); return; }
      var bs = document.querySelectorAll('main button, .buy-button');
      for (var i = 0; i < bs.length; i++) {
        var b = bs[i];
        if (b.closest('#' + ID)) continue;
        if (/اشتر|اطلب|أضف للسلة|إضافة للسلة/.test(b.textContent || '') && b.offsetParent !== null) { b.click(); return; }
      }
    }
    root.addEventListener('click', function (e) {
      var c = e.target.closest('[data-ssl-cta]');
      if (c) { e.preventDefault(); goBuy(c.getAttribute('data-ssl-cta')); }
    });

    /* السعر الحي + التقسيط */
    var price = CONFIG.price;
    function renderInst() {
      var pays = cfg('store.settings.payments') || [];
      var prov = [];
      if (pays.indexOf('tabby') !== -1 || CONFIG.installments.force) prov.push('تابي');
      if (pays.indexOf('tamara') !== -1 || CONFIG.installments.force) prov.push('تمارا');
      if (!prov.length) return;
      var n = CONFIG.installments.count, part = money(price / n), partH = moneyH(price / n);
      var when = ['اليوم', 'بعد شهر', 'بعد شهرين', 'بعد 3 أشهر'];
      var box = $('[data-sx-inst]');
      box.innerHTML = '<div><p class="sx-eb" style="color:#D9BC7F">ادفعي على راحتكِ</p><h2>قسّميها على ' + n + ' دفعات بدون فوائد</h2>' +
        '<p>ادفعي ' + part + ' اليوم، والباقي على ' + (n - 1) + ' أشهر.</p><div class="sx-prov">' + prov.map(function (p) { return '<span>' + p + '</span>'; }).join('') + '</div></div>' +
        '<div><div class="sx-plan">' + when.slice(0, n).map(function (w, i) { return '<div><i>' + (i + 1) + '</i><b>' + partH + '</b><small>' + w + '</small></div>'; }).join('') + '</div>' +
        '<p class="sx-note">اختاري ' + prov.join(' أو ') + ' عند الدفع. الخطط النهائية حسب أهليتكِ وشروط مزوّد الخدمة.</p></div>';
      box.hidden = false;
      var mini = $('[data-sx-instmini]');
      mini.innerHTML = 'أو ' + n + ' دفعات بـ <b>' + part + '</b> مع ' + prov.join(' و');
      mini.hidden = false;
      var fq = $('[data-sx-faqinst]');
      $('[data-sx-faqinsttext]').textContent = 'نعم، اختاري ' + prov.join(' أو ') + ' عند الدفع وقسّمي المبلغ على ' + n + ' دفعات بدون فوائد، حسب أهليتكِ.';
      fq.hidden = false;
    }
    try {
      if (window.salla && salla.api && salla.api.product && salla.api.product.getDetails) {
        salla.api.product.getDetails(CONFIG.productId).then(function (r) {
          var d = r && r.data, p = d && (d.sale_price && d.is_on_sale ? d.sale_price : d.price);
          var v = p && (p.amount != null ? p.amount : p);
          if (v && isFinite(v)) { price = Number(v); $('[data-sx-price]').textContent = num(price); }
        }).catch(function () {}).then(renderInst);
      } else renderInst();
    } catch (e) { renderInst(); }

    /* مقطع البوكس: يشتغل تلقائياً وبلا توقف، ويتوقف فقط وهو خارج الشاشة لتوفير البطارية */
    (function () {
      var v = $('[data-sx-video]'); if (!v) return;
      var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      var saveData = navigator.connection && navigator.connection.saveData;
      v.muted = true; v.defaultMuted = true; v.setAttribute('muted', '');
      if (reduce || saveData) { v.removeAttribute('autoplay'); v.preload = 'none'; return; }
      if (v.readyState === 0) { try { v.load(); } catch (e) {} }
      function play() { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) play(); else v.pause(); }); }, { threshold: 0.15 }).observe(v);
      } else play();
      document.addEventListener('visibilitychange', function () { if (!document.hidden) play(); });
    })();

    /* القطع السبع */
    var pick = $('.sx-pick'), stage = $('.sx-stage');
    function show(i) {
      var p = PIECES[i];
      stage.innerHTML = '<div class="sx-ph"><img src="' + A + 'aloe/aloe-piece-' + p[4] + '.webp" alt="' + p[0] + '"></div><div><small>القطعة ' + (i + 1) + ' من 7 · ' + p[1] + '</small><h3>' + p[0] + '</h3><p>' + p[2] + '</p><div class="sx-when">' + p[3].map(function (w) { return '<span>' + w + '</span>'; }).join('') + '</div></div>';
      $$('.sx-pk').forEach(function (b, k) { b.setAttribute('aria-pressed', k === i); });
    }
    pick.addEventListener('click', function (e) { var b = e.target.closest('.sx-pk'); if (b) show(+b.getAttribute('data-i')); });
    show(0);

    /* قبل وبعد: سحب أفقي فقط، والتمرير العمودي يبقى للصفحة */
    var cmp = $('[data-sx-cmp]'), rng = cmp.querySelector('input'), drag = null;
    function setP() { cmp.style.setProperty('--p', (100 - rng.value) + '%'); }
    function fromX(x) { var r = cmp.getBoundingClientRect(); rng.value = 100 - Math.min(100, Math.max(0, (x - r.left) / r.width * 100)); setP(); }
    rng.addEventListener('input', setP); setP();
    cmp.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, y: e.clientY, on: e.pointerType === 'mouse' }; if (drag.on) { fromX(e.clientX); try { cmp.setPointerCapture(e.pointerId); } catch (x) {} } });
    cmp.addEventListener('pointermove', function (e) {
      if (!drag) return;
      if (!drag.on) { var dx = Math.abs(e.clientX - drag.x), dy = Math.abs(e.clientY - drag.y); if (dx > 8 && dx > dy) { drag.on = true; try { cmp.setPointerCapture(e.pointerId); } catch (x) {} } else if (dy > 8) { drag = null; return; } }
      if (drag && drag.on) fromX(e.clientX);
    });
    ['pointerup', 'pointercancel'].forEach(function (t) { cmp.addEventListener(t, function () { drag = null; }); });

    /* الأصوات: تسجيل واحد في نفس الوقت */
    var PLAY = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
    var PAUSE = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
    var cards = $$('.sx-vc');
    function fmt(s) { return Math.floor(s / 60) + ':' + ('0' + Math.floor(s % 60)).slice(-2); }
    cards.forEach(function (c) {
      var a = c.querySelector('audio'), btn = c.querySelector('.sx-play'), d = c.querySelector('.sx-dur'), bars = c.querySelectorAll('.sx-wave i');
      btn.innerHTML = PLAY;
      function paint(f) { var n = Math.round(f * bars.length); for (var k = 0; k < bars.length; k++) bars[k].classList.toggle('on', k < n); }
      a.addEventListener('timeupdate', function () { if (a.duration) { paint(a.currentTime / a.duration); d.textContent = fmt(a.duration - a.currentTime); } });
      a.addEventListener('ended', function () { btn.innerHTML = PLAY; paint(0); if (a.duration) d.textContent = fmt(a.duration); });
      a.addEventListener('pause', function () { btn.innerHTML = PLAY; });
      btn.addEventListener('click', function () {
        if (a.paused) {
          cards.forEach(function (o) { var oa = o.querySelector('audio'); if (oa !== a && !oa.paused) oa.pause(); });
          var p = a.play(); if (p && p.then) p.then(function () { btn.innerHTML = PAUSE; track('ssl_voice_play', { ssl_voice: c.querySelector('.sx-nm').textContent }); }).catch(function () { toast('ما قدرنا نشغّل التسجيل'); });
        } else a.pause();
      });
    });

    /* المقارنة */
    var ct = $('.sx-ctab'), segs = $$('.sx-seg button');
    function draw(m) {
      ct.innerHTML = COMPARE[m].map(function (r, i) { return '<div class="sx-cr' + (i ? '' : ' h') + '"><div class="k">' + r[0] + '</div><div class="u">' + r[1] + '</div><div class="t">' + r[2] + '</div></div>'; }).join('');
      segs.forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-m') == m); });
    }
    segs.forEach(function (b) { b.addEventListener('click', function () { draw(+b.getAttribute('data-m')); }); });
    draw(0);

    /* أكملي خزانتكِ: منتجات المتجر الحية */
    function loadMore() {
      if (!(window.salla && salla.api && salla.api.product && salla.api.product.fetch)) return;
      salla.api.product.fetch({ source: 'latest', limit: 30 }).then(function (r) {
        var list = ((r && r.data) || []).filter(function (p) { return String(p.id) !== CONFIG.productId && p.is_available !== false; });
        if (!list.length) return;
        list.forEach(function (p) {
          var cat = (p.category && p.category.name) || '', nm = p.name || '';
          p._g = 'other';
          for (var k = 0; k < GROUPS.length; k++) if (GROUPS[k].match.test(cat) || GROUPS[k].match.test(nm)) { p._g = GROUPS[k].key; break; }
        });
        var groups = GROUPS.filter(function (g) { return list.some(function (p) { return p._g === g.key; }); });
        var chips = $('.sx-chips'), grid = $('.sx-pcs');
        chips.innerHTML = groups.map(function (g, i) { return '<button type="button" aria-pressed="' + (i === 0) + '" data-g="' + g.key + '">' + g.label + '</button>'; }).join('') +
          '<button type="button" aria-pressed="false" data-g="all">الكل</button>';
        function card(p) {
          var img = (p.image && (p.image.url || p.image)) || (p.thumbnail) || '';
          var pr = amt(p.price);
          var sale = p.is_on_sale && p.sale_price ? amt(p.sale_price) : null;
          return '<div class="sx-pc"><a class="sx-pimg" href="' + esc(p.url) + '" data-sx-xs="' + esc(p.id) + '"><img src="' + esc(img) + '" alt="' + esc(p.name) + '" loading="lazy"></a>' +
            '<div class="sx-pb"><a class="sx-pn" href="' + esc(p.url) + '" data-sx-xs="' + esc(p.id) + '">' + esc(p.name) + '</a>' +
            '<div class="sx-pp">' + moneyH(sale || pr) + '</div>' +
            '<button type="button" data-sx-add="' + esc(p.id) + '" data-sx-name="' + esc(p.name) + '">أضيفيها للسلة</button></div></div>';
        }
        function showG(key) {
          var pick = key === 'all' ? list : list.filter(function (p) { return p._g === key; });
          // الأرخص أولاً داخل "أكملي روتينكِ" لأنها إضافات سريعة مع البوكس
          if (key === 'care') pick = pick.slice().sort(function (a, b) { return (amt(a.price) || 0) - (amt(b.price) || 0); });
          grid.innerHTML = pick.slice(0, 10).map(card).join('');
          Array.prototype.forEach.call(chips.children, function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-g') === key); });
          grid.scrollLeft = 0;
        }
        chips.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) showG(b.getAttribute('data-g')); });
        root.addEventListener('click', function (e) {
          var l = e.target.closest('[data-sx-xs]'); if (l) track('ssl_xs_click', { ssl_xs: l.getAttribute('data-sx-xs') });
          var b = e.target.closest('[data-sx-add]'); if (!b) return;
          var pid = b.getAttribute('data-sx-add'), nm = b.getAttribute('data-sx-name');
          b.disabled = true; b.textContent = 'جاري الإضافة…';
          salla.cart.addItem({ id: pid, quantity: 1 }).then(function () {
            b.textContent = 'أُضيفت ✓';
            track('ssl_xs_add', { ssl_xs: pid });
            toast('أُضيفت "' + esc(nm) + '" لسلتكِ <a href="' + esc(st.url) + 'cart">عرض السلة</a>');
            setTimeout(function () { b.disabled = false; b.textContent = 'أضيفيها للسلة'; }, 2500);
          }).catch(function () { b.disabled = false; b.textContent = 'أضيفيها للسلة'; toast('تعذّرت الإضافة، جرّبي من صفحة المنتج'); });
        });
        showG(groups.length ? groups[0].key : 'all');
        $('.sx-xs').hidden = false;
        watchTabs();
      }).catch(function () {});
    }
    loadMore();

    /* التبويبات: تتبع القسم الظاهر بدون تحريك الصفحة */
    var io;
    function watchTabs() {
      var tabs = $$('.sx-tabs a[href^="#sx-"]'), row = $('.sx-tabs .sx-row');
      var secs = tabs.map(function (a) { return root.querySelector(a.getAttribute('href')); });
      if (io) io.disconnect();
      if (!('IntersectionObserver' in window)) return;
      io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          var i = secs.indexOf(e.target); if (i < 0 || tabs[i].classList.contains('on')) return;
          tabs.forEach(function (t, k) { t.classList.toggle('on', k === i); });
          var t = tabs[i]; row.scrollTo({ left: t.offsetLeft - (row.clientWidth - t.offsetWidth) / 2, behavior: 'auto' });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      secs.forEach(function (s) { if (s && !s.hidden) io.observe(s); });
    }
    root.querySelector('.sx-tabs').addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#sx-"]'); if (!a) return;
      e.preventDefault(); var el = root.querySelector(a.getAttribute('href')); if (el && !el.hidden) scrollToEl(el, 60);
    });
    watchTabs();
  }

  /* ===================== التركيب ===================== */
  function findAnchor() {
    var main = document.querySelector('main');
    if (!main) return null;
    for (var i = 0; i < main.children.length; i++) {
      if (main.children[i].querySelector && main.children[i].querySelector('[component-name="images-gallery"]')) return { el: main.children[i], pos: 'afterend' };
    }
    return { el: main, pos: 'afterbegin' };
  }
  function mount() {
    if (!onPage() || document.getElementById(ID)) return;
    var a = findAnchor(); if (!a) return;
    var st = { logo: cfg('store.logo'), name: cfg('store.name') || 'أسرار السلطانة', url: cfg('store.url') || (location.origin + '/') };
    if (st.url.slice(-1) !== '/') st.url += '/';
    var root = document.createElement('div');
    root.id = ID; root.setAttribute('dir', 'rtl');
    root.innerHTML = markup(st); // محتوى ثابت؛ بيانات سلة تمر عبر esc()
    a.el.insertAdjacentElement(a.pos, root);
    init(root, st);
  }
  var pending = false;
  function ensure() {
    if (pending) return; pending = true;
    setTimeout(function () { pending = false; try { if (!document.getElementById(ID)) mount(); } catch (e) { /* لا نكسر الصفحة أبداً */ } }, 50);
  }
  function start() {
    ensure();
    if (window.MutationObserver && document.body) new MutationObserver(ensure).observe(document.body, { childList: true, subtree: true });
    var n = 0, t = setInterval(function () { ensure(); if (++n >= 20) clearInterval(t); }, 1000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
