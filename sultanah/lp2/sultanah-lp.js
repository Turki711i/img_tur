/* =========================================================
   أسرار السلطانة — صفحة هبوط "بوكس الألوفيرا" (النسخة التفاعلية)
   الصقه في: صفحة الهبوط ← التخصيص ← JavaScript
   - لا يحمّل أي سكربت خارجي، ولا يلمس أكواد التتبع.
   - أزرار الشراء تضغط زر سلة الأصلي، فتبقى أحداث GA4 / GTM / البكسلات كما هي.
   - يضيف أحداث dataLayer: ssl_cta_click و ssl_voice_play
   ========================================================= */
(function () {
  'use strict';
  var LANDING_IDS = ['1877159826'];
  var BASE = 'https://cdn.jsdelivr.net/gh/Turki711i/img_tur@bf2d56e842ee9f57fab6066eab909b497523d748/sultanah/';
  var BASE_IMG = BASE + 'aloe/';
  var ID = 'ssl-aloe-landing';

  function onPage() {
    var p = decodeURIComponent(location.pathname);
    return p.indexOf('/pages/lp') !== -1 && LANDING_IDS.some(function (id) { return p.indexOf(id) !== -1; });
  }
  function track(ev, data) {
    try { var o = { event: ev }; for (var k in data) o[k] = data[k]; (window.dataLayer = window.dataLayer || []).push(o); } catch (e) {}
  }
  function nativeBuy() {
    var bs = document.querySelectorAll('main button, .buy-button');
    for (var i = 0; i < bs.length; i++) {
      var b = bs[i];
      if (b.closest('#' + ID)) continue;
      if (/اشتر|اطلب|أضف للسلة|إضافة للسلة/.test(b.textContent || '') && b.offsetParent !== null) return b;
    }
    return null;
  }
  function findAnchor() {
    var main = document.querySelector('main');
    if (!main) return null;
    for (var i = 0; i < main.children.length; i++) {
      if (main.children[i].querySelector('[component-name="images-gallery"]')) return { el: main.children[i], pos: 'afterend' };
    }
    return { el: main, pos: 'afterbegin' };
  }

  var MARKUP = `<header class="wrap hero">
  <div class="brand">أسرار السلطانة</div>
  <div class="rule" aria-hidden="true"><i></i><b></b><i></i></div>
  <svg class="key" viewBox="0 0 40 54" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#FAF4EB" stroke="#B08D4C" stroke-width="1.5"/><circle cx="20" cy="17" r="6.2" fill="#5E1A26"/><path d="M16.3 20 13.8 33.5h12.4L23.7 20Z" fill="#5E1A26"/></svg>
  <div class="arch"><img src="https://cdn.jsdelivr.net/gh/Turki711i/img_tur@bf2d56e842ee9f57fab6066eab909b497523d748/sultanah/aloe/aloe-group.webp" alt="بوكس الألوفيرا المتكامل بقطعه السبع على قاعدة رخامية"></div>
  <h1>بوكس الألوفيرا المتكامل</h1>
  <p class="lead">سبع قطع لعنايتكِ من الشعر حتى القدم، بخلاصة الألوفيرا</p>
  <div class="trust"><span><b>+250</b> سلطانة اختارته</span><span>شحن أرامكس</span><span>إرجاع 7 أيام</span></div>
</header>
<nav class="tabs" aria-label="أقسام الصفحة"><div class="row" id="tabs">
  <a href="#perks" class="on">المزايا</a><a href="#inside">داخل البوكس</a><a href="#ba">قبل وبعد</a><a href="#voices">أصوات العميلات</a><a href="#compare">المقارنة</a><a href="#faq">الأسئلة</a>
</div></nav>
<section class="wrap sec" id="perks">
  <p class="eb">لماذا تحبّه السلطانات؟</p>
  <h2 class="h2">ستّ مزايا في لمسة</h2>
  <div class="snap" id="perkRow"></div>
  <div class="dots" id="perkDots" aria-hidden="true"></div>
</section>
<section class="wrap sec" id="inside">
  <p class="eb">داخل الخزانة</p>
  <h2 class="h2">اختاري قطعة وتعرّفي عليها</h2>
  <div class="picker" id="picker" role="group" aria-label="قطع البوكس"></div>
  <div class="stage" id="stage" aria-live="polite"></div>
</section>
<section class="wrap sec" id="ba">
  <p class="eb">تجربة عميلة حقيقية</p>
  <h2 class="h2">اسحبي وشوفي الفرق</h2>
  <div class="cmp" id="cmp">
    <img src="https://cdn.jsdelivr.net/gh/Turki711i/img_tur@bf2d56e842ee9f57fab6066eab909b497523d748/sultanah/aloe/aloe-after.webp" alt="يد العميلة بعد الاستخدام">
    <img class="top" src="https://cdn.jsdelivr.net/gh/Turki711i/img_tur@bf2d56e842ee9f57fab6066eab909b497523d748/sultanah/aloe/aloe-before.webp" alt="يد العميلة قبل الاستخدام">
    <div class="bar"></div>
    <div class="knob" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 6-6 6 6 6M15 6l6 6-6 6"/></svg></div>
    <span class="tag tl">بعد</span><span class="tag tr">قبل</span>
    <input type="range" min="0" max="100" value="50" id="cmpR" aria-label="اسحبي للمقارنة بين قبل وبعد">
  </div>
  <p class="sample">صورة عميلة نُشرت بإذنها · النتائج تختلف من شخص لآخر</p>
</section>
<section class="wrap sec" id="voices">
  <p class="eb">بأصواتهن</p>
  <h2 class="h2">همسات السلطانات</h2>
  <p class="lead">تجارب حقيقية بأصوات عميلاتنا</p>
  <div class="snap" id="voiceRow"></div>
</section>
<section class="wrap sec" id="compare">
  <p class="eb">قارني بنفسكِ</p>
  <h2 class="h2">ليش البوكس؟</h2>
  <div class="seg" role="tablist"><button role="tab" aria-selected="true" data-m="0">مقابل القطع منفصلة</button><button role="tab" aria-selected="false" data-m="1">مقابل المنتجات العادية</button></div>
  <div class="ct2" id="ctab" role="tabpanel"></div>
</section>
<section class="wrap sec" id="faq">
  <p class="eb">قبل ما تطلبين</p>
  <h2 class="h2">أسئلة سريعة</h2>
  <div class="acc">
    <details><summary>كم يوصل الطلب؟</summary><p>نشحن عبر أرامكس لجميع مناطق المملكة، ويصلكِ رقم التتبع برسالة بعد الشحن.</p></details>
    <details><summary>هل أقدر أرجّعه؟</summary><p>الإرجاع خلال 7 أيام حسب سياسة الاسترجاع. المنتجات المفتوحة أو المستخدمة تخضع لشروط السياسة لأسباب صحية.</p></details>
    <details><summary>هل يناسب كهدية؟</summary><p>نعم، القطع السبع تجي في بوكس واحد جاهز للإهداء.</p></details>
    <details><summary>كيف أستخدم الغسول النسائي؟</summary><p>للاستخدام الخارجي فقط، واتبعي التعليمات المكتوبة على العبوة.</p></details>
  </div>
</section>
<section class="gift"><h2>هدية تليق بسلطانة</h2><p>لأمّكِ، لأختكِ، لصديقتكِ… أو لكِ أنتِ</p><button type="button" data-ssl-cta>أهديها خزانة السلطانة</button></section>
<div class="foot">لكلّ سلطانة سرّ</div>
<div class="toast" id="toast" role="status"></div>`;

  function init(root) {

const G='#B08D4C';
const ic=d=>`<svg viewBox="0 0 54 54" fill="none" stroke="${G}" stroke-width="1.8" aria-hidden="true">${d}</svg>`;
const perks=[
 ['<path d="M27 7S13 23 13 33a14 14 0 0 0 28 0C41 23 27 7 27 7Z"/>','ترطيب يدوم','نعومة وانتعاش للبشرة'],
 ['<circle cx="20" cy="30" r="9"/><circle cx="34" cy="22" r="7"/><circle cx="36" cy="38" r="5"/>','رغوة غنية','تنظيف لطيف من أول استخدام'],
 ['<path d="M8 22h26a6 6 0 1 0-6-6"/><path d="M8 32h34a6 6 0 1 1-6 6"/>','رائحة هادئة','بدون روائح مزعجة'],
 ['<path d="M14 46c0-16 4-30 13-38 9 8 13 22 13 38"/><path d="M22 46c0-12 2-22 5-28M32 46c0-12-2-22-5-28"/>','شعر ناعم','سهل التسريح بعد البلسم'],
 ['<path d="M27 48V20"/><path d="M27 30c-10-2-14-10-14-18 9 0 14 6 14 14"/><path d="M27 26c9-1 14-8 14-16-9 0-14 6-14 13"/>','خلاصة الألوفيرا','لطيفة على البشرة يومياً'],
 ['<path d="M8 18h38v28H8z"/><path d="M5 11h44v7H5zM27 11v35"/>','روتين كامل','7 قطع في بوكس واحد']];
const pr=document.getElementById('perkRow'),pd=document.getElementById('perkDots');
pr.innerHTML=perks.map(p=>`<div class="perk">${ic(p[0])}<h3>${p[1]}</h3><p>${p[2]}</p></div>`).join('');
const pages=Math.ceil(perks.length/2);pd.innerHTML='<i class="on"></i>'+'<i></i>'.repeat(pages-1);
pr.addEventListener('scroll',()=>{const i=Math.round(Math.abs(pr.scrollLeft)/(pr.scrollWidth-pr.clientWidth||1)*(pages-1));[...pd.children].forEach((d,k)=>d.classList.toggle('on',k===i))},{passive:true});

const pieces=[
 ['الشامبو','للشعر · 300 مل','دلّكيه على الشعر المبلل ثم اشطفيه، ويترك الشعر ناعماً ولامعاً.',['يومياً','الخطوة 1'],1],
 ['البلسم','للشعر · 300 مل','وزّعيه على الأطراف دقيقتين ثم اشطفيه لتسريح أسهل.',['بعد الشامبو','الخطوة 2'],7],
 ['الشاور جل','للجسم · 300 مل','رغوة غنية لاستحمام منعش بإحساس ناعم.',['يومياً'],6],
 ['الصابونة','للوجه والجسم · 50 غ','تنظيف لطيف برغوة كثيفة.',['صباحاً ومساءً'],3],
 ['الجل المرطّب','للبشرة · 50 مل','طبقة خفيفة على بشرة نظيفة لترطيب سريع الامتصاص.',['نهاراً'],5],
 ['الكريم الليلي','للبشرة · 90 مل','قبل النوم على وجه نظيف لإحساس بالترطيب حتى الصباح.',['مساءً'],4],
 ['الغسول النسائي','للمنطقة الحساسة · 120 غ','تنظيف لطيف للاستخدام الخارجي فقط، اتبعي تعليمات العبوة.',['حسب الحاجة'],2]];
const pk=document.getElementById('picker'),st=document.getElementById('stage');
pk.innerHTML=pieces.map((p,i)=>`<button class="pk" type="button" aria-pressed="${i===0}" data-i="${i}"><img src="'+BASE_IMG+'aloe-piece-${p[4]}.webp" alt=""><span>${p[0]}</span></button>`).join('');
const show=i=>{const p=pieces[i];st.innerHTML=`<div class="ph"><img src="'+BASE_IMG+'aloe-piece-${p[4]}.webp" alt="${p[0]}"></div><div><small>القطعة ${i+1} من 7 · ${p[1]}</small><h3>${p[0]}</h3><p>${p[2]}</p><div class="when">${p[3].map(w=>`<span>${w}</span>`).join('')}</div></div>`;[...pk.children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i))};
pk.addEventListener('click',e=>{const b=e.target.closest('.pk');if(b)show(+b.dataset.i)});show(0);

const cmp=document.getElementById('cmp'),cr=document.getElementById('cmpR');
const setP=()=>cmp.style.setProperty('--p',(100-cr.value)+'%');cr.addEventListener('input',setP);setP();
let drag=null;
const fromX=x=>{const r=cmp.getBoundingClientRect();const pl=Math.min(100,Math.max(0,(x-r.left)/r.width*100));cr.value=100-pl;setP()};
cmp.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,on:e.pointerType==='mouse'};if(drag.on){fromX(e.clientX);cmp.setPointerCapture(e.pointerId)}});
cmp.addEventListener('pointermove',e=>{if(!drag)return;if(!drag.on){const dx=Math.abs(e.clientX-drag.x),dy=Math.abs(e.clientY-drag.y);if(dx>8&&dx>dy){drag.on=true;cmp.setPointerCapture(e.pointerId)}else if(dy>8){drag=null;return}}if(drag&&drag.on)fromX(e.clientX)});
['pointerup','pointercancel'].forEach(t=>cmp.addEventListener(t,()=>{drag=null}));

const voices=[
 {av:'ن',name:'نوري التويجري',cap:'سلطانة تكلّمت عن تجربة',dur:'0:16',src:BASE+'voices/voice-1.mp3',w:[86,58,25,53,95,46,48,68,63,47,25,81,86,55,91,49,74,67,62,67,53,25,55,66,53,43,47,38]},
 {av:'ن',name:'نجلا',cap:'سلطانة خانها التعبير :)',dur:'0:08',src:BASE+'voices/voice-2.mp3',w:[92,95,61,64,56,35,62,85,43,40,25,25,81,79,33,60,56,64,68,62,51,59,56,46,66,42,25,25]}];
const vr=document.getElementById('voiceRow');
vr.innerHTML=voices.map((v,i)=>`<div class="vc" data-i="${i}"><div class="who"><div class="av">${v.av}</div><div><div class="nm">${v.name}</div><div class="ct">${v.cap}</div></div></div><div class="pl"><button class="play" type="button" aria-label="تشغيل تسجيل ${v.name}"></button><div class="wave">${v.w.map(h=>`<i style="height:${h}%"></i>`).join('')}</div><span class="dur">${v.dur}</span></div><audio preload="metadata" src="${v.src}"></audio></div>`).join('')
 +`<div class="quote"><p class="eb">تجربة صاحبة المتجر</p><blockquote>“البوكس المفضّل عندي. طبيعي، ورغوته كثيرة، وما فيه ريحة مزعجة.”</blockquote><cite>شريكة أسرار السلطانة</cite></div>`;


const playSvg='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
const pauseSvg='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
const toast=document.getElementById('toast');let tt;
const say=m=>{toast.textContent=m;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),2600)};
const cards=[...document.querySelectorAll('.vc')];
cards.forEach(c=>{c.querySelector('.play').innerHTML=playSvg});
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
let cur=null;
const paint=(c,f)=>{const w=[...c.querySelectorAll('.wave i')];const n=Math.round(f*w.length);w.forEach((b,k)=>b.classList.toggle('on',k<n))};
const stopAll=()=>cards.forEach(c=>{const a=c.querySelector('audio');if(!a.paused)a.pause();c.querySelector('.play').innerHTML=playSvg});
cards.forEach(c=>{
 const a=c.querySelector('audio'),btn=c.querySelector('.play'),d=c.querySelector('.dur');
 a.addEventListener('timeupdate',()=>{if(a.duration){paint(c,a.currentTime/a.duration);d.textContent=fmt(a.duration-a.currentTime)}});
 a.addEventListener('ended',()=>{btn.innerHTML=playSvg;paint(c,0);if(a.duration)d.textContent=fmt(a.duration)});
 btn.addEventListener('click',async()=>{
  
  if(a.paused){stopAll();try{await a.play();btn.innerHTML=pauseSvg;cur=c;track('ssl_voice_play',{ssl_voice:c.querySelector('.nm').textContent})}catch(e){say('ما قدرنا نشغّل التسجيل')}}
  else{a.pause();btn.innerHTML=playSvg}
 });
});


const rows=[
 [['','بوكس الألوفيرا','قطع منفصلة'],['الطلب','طلب واحد','عدة طلبات'],['الشحن','شحنة واحدة','أكثر من شحنة'],['الروتين','متناسق','مصادر مختلفة'],['للإهداء','جاهز كهدية','يحتاج تجميع']],
 [['','بوكس الألوفيرا','منتجات عادية'],['المكوّن','خلاصة الألوفيرا','يختلف'],['الرائحة','هادئة','قد تكون قوية'],['التغطية','شعر + بشرة + جسم','منتج لكل استخدام'],['مجرّبة','جرّبناها قبل البيع','—']]];
const ct=document.getElementById('ctab'),seg=document.querySelectorAll('.seg button');
const draw=m=>{ct.innerHTML=rows[m].map((r,i)=>`<div class="cr${i?'':' h'}"><div class="k">${r[0]}</div><div class="u">${r[1]}</div><div class="t">${r[2]}</div></div>`).join('');seg.forEach(b=>b.setAttribute('aria-selected',b.dataset.m==m))};
seg.forEach(b=>b.addEventListener('click',()=>draw(+b.dataset.m)));draw(0);

const tabs=[...document.querySelectorAll('#tabs a')],secs=tabs.map(a=>document.querySelector(a.getAttribute('href')));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=secs.indexOf(e.target);if(tabs[i].classList.contains('on'))return;tabs.forEach((t,k)=>t.classList.toggle('on',k===i));const row=document.getElementById('tabs'),t=tabs[i];row.scrollTo({left:t.offsetLeft-(row.clientWidth-t.offsetWidth)/2})}}),{rootMargin:'-45% 0px -50% 0px'});
secs.forEach(s=>io.observe(s));
document.getElementById('tabs').addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();const el=document.querySelector(a.getAttribute('href'));const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;window.scrollTo({top:el.getBoundingClientRect().top+scrollY-60,behavior:rm?'auto':'smooth'})});


    root.addEventListener('click', function (e) {
      var c = e.target.closest('[data-ssl-cta]');
      if (!c) return;
      e.preventDefault();
      track('ssl_cta_click', { ssl_cta: c.textContent.trim() });
      var b = nativeBuy();
      if (b) b.click();
    });
  }

  function mount() {
    if (!onPage() || document.getElementById(ID)) return;
    var a = findAnchor();
    if (!a) return;
    var root = document.createElement('div');
    root.id = ID;
    root.setAttribute('dir', 'rtl');
    root.innerHTML = MARKUP; // محتوى ثابت مكتوب هنا فقط
    a.el.insertAdjacentElement(a.pos, root);
    init(root);
  }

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
    if (window.MutationObserver && document.body) new MutationObserver(ensure).observe(document.body, { childList: true, subtree: true });
    var n = 0, t = setInterval(function () { ensure(); if (++n >= 20) clearInterval(t); }, 1000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
