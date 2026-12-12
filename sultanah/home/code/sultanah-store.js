/* =========================================================
   أسرار السلطانة — Store custom JS (Twilight 632105401)
   1) Global: القائمة، عدّاد السلة، كل المنتجات، بوكس يشبهك (من الكود السابق)
   2) Home: الواجهة الجديدة (#ssl-home) على body.index فقط
   ========================================================= */

/* ---------- 1) GLOBAL ---------- */
(()=>{'use strict';
const HEADINGS={c617985393:'العناية',c1816211837:'عناية الوجه',c1043222654:'عناية الجسم',c1084224371:'البوكسات',c308548220:'الإكسسوارات'};
const BOX_IMG='https://cdn.files.salla.network/other/1111862334/6dff61ba-6fc6-4a66-ae52-d77b09762a96-standard.webp';
const CARE=[['c1816211837','عناية الوجه','https://sultaninsirlari.com/%D8%B9%D9%86%D8%A7%D9%8A%D8%A9-%D8%A7%D9%84%D9%88%D8%AC%D9%87/c1816211837'],['c1043222654','عناية الجسم','https://sultaninsirlari.com/%D8%B9%D9%86%D8%A7%D9%8A%D8%A9-%D8%A7%D9%84%D8%AC%D8%B3%D9%85/c1043222654'],['c835035158','المناشف','https://sultaninsirlari.com/%D8%A7%D9%84%D9%85%D9%86%D8%A7%D8%B4%D9%81/c835035158']];
const path=location.pathname.replace(/\/$/,'');
const tail=a=>a?.pathname?.split('/').pop();

/* عدّاد السلة: إخفاء الصفر */
function badges(){document.querySelectorAll('.s-cart-summary-count').forEach(b=>{const z=/^[0٠۰]+$/.test((b.textContent||'').trim());if(z!==b.hasAttribute('data-sl-zero'))b.toggleAttribute('data-sl-zero',z)})}

/* القائمة: أسماء الأقسام، إخفاء القسم الفارغ، روابط العناية المباشرة، ترتيب الإكسسوارات */
function menu(){
 for(const a of document.querySelectorAll('.store-header a[href*="/c"]')){
  const k=tail(a);if(k==='c1163181336'){a.closest('li')?.setAttribute('data-sl-empty','');continue}
  const name=HEADINGS[k];if(!name||a.dataset.slNamed)continue;
  const s=a.querySelector('span');if(s)s.textContent=name;else if(!a.children.length)a.textContent=name;
  a.setAttribute('aria-label',name);a.dataset.slNamed='1';
 }
 for(const ul of document.querySelectorAll('.store-header ul.main-menu')){
  let rows=[...ul.children];const rid=r=>tail(r.querySelector(':scope > a'));
  const old=rows.filter(r=>(r.id||'').replace(/"/g,'')==='617985393'&&/^header-menu-item/.test(r.getAttribute('data-selia')||''));
  if(old.length){
   const tpl=['header-menu-item','header-menu-item-desktop'].map(t=>rows.find(r=>r.getAttribute('data-selia')===t&&rid(r)==='c308548220'));
   if(tpl.every(Boolean)){
    for(const [id,label,url] of CARE)for(const t of tpl){
     const type=t.getAttribute('data-selia');
     if(rows.some(r=>r.getAttribute('data-selia')===type&&rid(r)===id))continue;
     const li=t.cloneNode(true);li.removeAttribute('id');li.classList.add('ss-direct-care-link');
     const a=li.querySelector(':scope > a');a.href=url;a.setAttribute('aria-label',label);
     const s=a.querySelector('span');if(s)s.textContent=label;else a.textContent=label;
     ul.insertBefore(li,old[0]);
    }
    old.forEach(r=>r.remove());rows=[...ul.children];
   }
  }
  /* المناشف بعد عناية الجسم إن لم تكن في القائمة */
  for(const type of ['header-menu-item','header-menu-item-desktop']){
   const sib=rows.filter(r=>r.getAttribute('data-selia')===type),has=id=>sib.some(r=>rid(r)===id);
   const body=sib.find(r=>rid(r)==='c1043222654');
   if(!body||!has('c1816211837')||has('c835035158'))continue;
   const li=body.cloneNode(true);li.removeAttribute('id');const a=li.querySelector(':scope > a');
   a.href=CARE[2][2];a.setAttribute('aria-label','المناشف');delete a.dataset.slNamed;
   const s=a.querySelector('span');if(s)s.textContent='المناشف';else a.textContent='المناشف';
   body.after(li);rows=[...ul.children];
  }
  const box=rows.find(r=>rid(r)==='c1084224371'),acc=rows.filter(r=>rid(r)==='c308548220');
  if(box&&acc.length&&rows.indexOf(box)<rows.indexOf(acc[0]))acc.forEach(r=>ul.insertBefore(r,box));
 }
}

/* صفحة كل المنتجات + وضع اختيار بوكس يشبهك */
function allProducts(){
 if(path!=='/latest-products')return;
 if(new URLSearchParams(location.search).get('for')==='gift-box')document.documentElement.setAttribute('data-sultana-box-builder','');
 const t=document.querySelector('main #page-main-title');
 if(t?.textContent.trim()==='أحدث المنتجات'){t.textContent='كل المنتجات';document.title='كل المنتجات | أسرار السلطانة'}
 const c=document.querySelector('main .s-breadcrumb-item:last-child');if(c?.textContent.trim()==='أحدث المنتجات')c.textContent='كل المنتجات';
}

/* قسم البوكسات: بطاقة بوكس يشبهك بجانب بوكس الألوفيرا */
function boxCategory(){
 const list=document.querySelector('main salla-products-list[source-value="1084224371"]');if(!list)return;
 document.documentElement.setAttribute('data-sultana-box-category','');
 const grid=list.querySelector('.s-products-list-wrapper'),ready=grid?.querySelector('#product-1721311367');
 if(!ready||grid.querySelector('#sultana-build-choice'))return;
 const card=document.createElement('article');card.id='sultana-build-choice';
 card.innerHTML='<a class="sultana-box-picture" href="/#ssl-build"><img decoding="async" alt="بوكس أسرار السلطانة العنابي"></a><div class="sultana-box-copy"><h2>بوكس يشبهك</h2><p>خصم <bdi dir="ltr">10%</bdi> عند اختيار 4 منتجات فأكثر</p></div><a class="sultana-box-action" href="/#ssl-build">اختاري المنتجات</a>';
 card.querySelector('img').src=BOX_IMG;ready.after(card);
}

function update(){try{badges();menu();allProducts();boxCategory()}catch(e){console.warn('[ssl] global',e)}}
function boot(){
 update();
 let q=false;new MutationObserver(()=>{if(q)return;q=true;setTimeout(()=>{q=false;update()},60)}).observe(document.body,{childList:true,subtree:true,characterData:true});
 window.addEventListener('load',update,{once:true});
}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',boot,{once:true}):boot();
})();

/* ---------- 2) HOME ---------- */
(()=>{'use strict';

/* ===== إعدادات تقدر تعدّلها ===== */
const CFG={
 base:'https://cdn.jsdelivr.net/gh/Turki711i/img_tur@cd0d4e3e6bbee77ada73b3f6cf6ecc8862cbcb7d/sultanah/',
 box:{id:'1721311367',price:286.35,details:'/pages/lp1304367330/1877159826'},
 rating:{value:'4.94',count:239,source:'من تقييمات منتجنا على انستقرام'},
 customers:250,
 whatsapp:'966554693366',
 discount:0.10, minItems:4,
 /* بوكس يشبهك: القائمة الفعلية تُقرأ مباشرة من عرض سلة "كوّني بوكسك" (المنتج المرجعي أدناه مشارك فيه).
    الترتيب هنا للعرض فقط، وأي منتج تضيفينه للعرض في سلة يظهر تلقائياً، وأي منتج تشيلينه يختفي */
 offerAnchor:'937452114',
 build:['1778889820','817136802','969689008','218208426','1926637324','356016705','774785293','937452114','533037471','1955651967','1919206801'],
 towels:{main:'444864063',more:['483156075','1987881713']},
 necks:['1955651967','533037471','1919206801'],
 cats:[['عناية الوجه','/-/c1816211837','p:937452114'],['عناية الجسم','/-/c1043222654','p:969689008'],['المناشف','/-/c835035158','p:444864063'],['بوكسات الهدايا','/-/c1084224371','f:home/cat-boxes.webp'],['الإكسسوارات','/-/c308548220','p:533037471'],['عناية السلطانة','/-/c617985393','p:1926637324']],
 voices:[['نوري التويجري','سلطانة تكلّمت عن تجربة','0:16','voices/voice-1.mp3',[86,58,25,53,95,46,48,68,63,47,25,81,86,55,91,49,74,67,62,67,53,25,55,66,53,43,47,38]],['نجلا','سلطانة خانها التعبير :)','0:08','voices/voice-2.mp3',[92,95,61,64,56,35,62,85,43,40,25,25,81,79,33,60,56,64,68,62,51,59,56,46,66,42,25,25]]],
 /* تعليقات العميلات كما كتبنها في واتساب (بإذنهن) */
 reviews:[['المتجر يجننن مرره اشكر صاحبته ع جوده المنتجات والتغليف يفتح النفس صراحه','Reem'],['جربت مقشر الجسم بالفواكه خيااال وريحته تجننن مرره حبيته','ام فيصل'],['نتيجه غسول ومقشر الجسم باللافندر ممتااازه انصح فيه وبقوه','ن. م'],['يابنااااات البوكس رهيب يكفي منظره بدوره المياه فخمممم','Mona_99']]
};
/* بيانات احتياطية تظهر فوراً، وتتحدّث من سلة (السعر/التوفر/الصورة) */
const IMG='https://cdn.files.salla.network/';
const P={
 '1721311367':['بوكس الألوفيرا المتكامل',286.35,'products/1111862334/6b21181c-2bdb-461d-9c97-52d418f9cf66'],
 '444864063':['طقم مناشف تاج السلطانة – 3 قطع',194.35,'other/1111862334/f315bd34-a43e-4fea-8edb-c630749b5b57'],
 '483156075':['طقم مناشف بذخ السلطانة – كحلي وذهبي | قطعتان',194.35,'other/1111862334/adeca51a-dbc3-42f8-92f8-20486554a87c'],
 '1987881713':['دلع السلطانة | منشفة وجه',42.55,'other/1111862334/d11b9ff0-4981-4622-bf2b-9418f6b6d89d'],
 '1919206801':['عقد قلب السلطانة الأبيض',171.35,'other/1111862334/3bca20f5-829d-4b57-b822-37e02a3aba15'],
 '1955651967':['لؤلؤة السلطانة الفضية',171.35,'other/1111862334/76af58c6-4f60-42ea-a80d-6192d2f1802e'],
 '533037471':['لؤلؤة السلطانة الذهبية بتصميم القطرة',171.35,'other/1111862334/ecb73596-0b18-4afe-9c39-9b442f31e19f'],
 '937452114':['لمسة السلطانة | فرشاة مساج الوجه',21.85,'other/1111862334/19c6d942-f04f-4fab-823e-953a8debf77b'],
 '969689008':['مجموعة دلع السلطانة | زبدة الجسم الفاخرة',124.2,'other/1111862334/574a2345-ef04-4df2-8a9b-d81faa7eb389'],
 '1926637324':['سكر السلطانة',34.5,'other/1111862334/a577d178-80a2-4862-83e7-9a56cff4ce53'],
 '1778889820':['دلع السلطانة | مقشّر الجسم بالفواكه',55.2,'other/1111862334/d5e4421a-9b11-4bf3-9bc9-12cf0f15960b'],
 '817136802':['لافندر | غسول ومقشّر الجسم',29.9,'other/1111862334/35a27927-4006-4007-822d-88f3576df1f2'],
 '218208426':['مجموعة مارشميلو',42.55,'other/1111862334/ea6fd028-28d3-4f46-88a9-8ec88afb78e0'],
 '356016705':['رينبو السلطانة زبدة الجسم المخفوقة',33.35,'other/1111862334/1f65ff67-bbfb-453b-81c8-530658ce1f34'],
 '774785293':['فروتي السلطانة | مقشّر المارشميلو بالبرتقال والجزر',20.7,'other/1111862334/cbe68bbf-0278-4811-9a2c-c50308abbe49']
};
const DB={};for(const id in P){const [name,price,img]=P[id];DB[id]={id,name,price,img:IMG+img+'-thumbnail.webp',url:'/-/p'+id,ok:true}}

/* ===== أدوات ===== */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const f2=n=>(Math.round(n*100)/100).toFixed(2);
const M=v=>`<span class="money">${f2(v)}<i class="i-sar sicon-sar" aria-label="ريال"></i></span>`;
const A=(f)=>CFG.base+f;
const STAR='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z"/></svg>';
const track=(event,data={})=>{try{(window.dataLayer=window.dataLayer||[]).push({event,...data})}catch(e){}};
const toast=(m,type='success')=>{try{salla.notify[type](m)}catch(e){}};

/* إضافة للسلة عبر سلة (تحافظ على أحداث التتبع الأصلية add_to_cart) */
async function addItem(id){
 if(!window.salla?.cart?.addItem){location.href=DB[id].url;return false}
 await salla.cart.addItem({id:+id,quantity:1});return true;
}

/* ===== القالب ===== */
const ic=d=>`<svg viewBox="0 0 54 54" fill="none" stroke="#B08D4C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const TRUST=[['<path d="M5 14h28v24H5z"/><path d="M33 22h9l7 8v8H33z"/><circle cx="14" cy="40" r="4.5"/><circle cx="40" cy="40" r="4.5"/>','شحن أرامكس','لجميع مناطق المملكة'],['<path d="M14 20h22a10 10 0 0 1 0 20H18"/><path d="M20 12l-8 8 8 8"/>','الاسترجاع خلال 24 ساعة','من الاستلام'],['<rect x="6" y="12" width="42" height="30" rx="4"/><path d="M6 21h42M13 33h10"/>','دفع آمن','مدى · Apple Pay · STC Pay'],['<path d="M8 12h38v24H22l-10 8v-8H8z"/><path d="M17 22h20M17 28h12"/>','واتساب','نساعدكِ في اختيار الهدية']];
const box=DB[CFG.box.id];
let N=CFG.minItems,DISC=CFG.discount,POOL=CFG.build.filter(id=>DB[id]);
const nS=()=>`<span data-n>${N}</span>`,dS=()=>`<span data-d>${Math.round(DISC*100)}</span>`;
const card=id=>`<button class="bp" type="button" aria-pressed="false" data-id="${id}"><span class="ck">✓</span><img src="${DB[id].img}" data-img="${id}" alt="" loading="lazy" decoding="async"><span class="t"><span class="n">${esc(DB[id].name)}</span><span class="p" data-price="${id}">${M(DB[id].price)}</span><span class="a">أضيفيها للبوكس</span></span></button>`;
function tpl(){return `
<div class="ann">بوكس يشبهك: اختاري <b>${nS()} منتجات أو أكثر</b> وخصم <b>${dS()}%</b> يُطبّق تلقائياً<a href="#ssl-build">اختاري الآن</a></div>
<section class="in hero" aria-label="بوكس الألوفيرا المتكامل">
 <div class="hmedia">
  <svg class="key" viewBox="0 0 40 54" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#FAF4EB" stroke="#B08D4C" stroke-width="1.5"/><circle cx="20" cy="17" r="6.2" fill="#5E1A26"/><path d="M16.3 20 13.8 33.5h12.4L23.7 20Z" fill="#5E1A26"/></svg>
  <a class="arch" href="${CFG.box.details}" data-ssl="hero_media" aria-label="تفاصيل بوكس الألوفيرا"><video muted loop playsinline preload="none" poster="${A('video/aloe-box-poster.webp')}" data-src="${A('video/aloe-box-loop.mp4')}" aria-hidden="true"></video></a>
 </div>
 <div class="hcopy">
  <span class="badge"><i></i>متصدّر خزانة السلطانة</span>
  <h1>بوكس الألوفيرا المتكامل</h1>
  <div class="rate"><span class="stars">${STAR.repeat(5)}</span><b>${CFG.rating.value}</b><span>(${CFG.rating.count} تقييم)</span><small>${CFG.rating.source}</small></div>
  <p class="lead">سبع قطع لعنايتكِ من الشعر حتى القدم، بخلاصة الألوفيرا ورائحة هادئة، في بوكس واحد جاهز للإهداء.</p>
  <div class="hprice" data-price="${box.id}">${M(box.price)}<small>شامل الضريبة</small></div>
  <div class="ctas"><button class="btn" type="button" data-addbox>أضيفي البوكس للسلة</button><a class="ghost" href="${CFG.box.details}" data-ssl="hero_details">تفاصيل البوكس</a></div>
  <p class="proof"><b>+${CFG.customers} سلطانة</b> اختارت هذا البوكس</p>
 </div>
</section>
<div class="in"><div class="trust">${TRUST.map(t=>`<div class="tr">${ic(t[0])}<div><b>${t[1]}</b><span>${t[2]}</span></div></div>`).join('')}</div></div>

<section class="in sec" aria-labelledby="ssl-cats-h">
 <div class="head"><div><p class="eb">أدراج الخزانة</p><h2 class="h2" id="ssl-cats-h">تسوّقي حسب القسم</h2></div><a class="more" href="/latest-products">كل المنتجات</a></div>
 <div class="cats">${CFG.cats.map(c=>{const [k,v]=c[2].split(':');const src=k==='p'?DB[v].img:A(v);return `<a class="cat" href="${c[1]}" data-ssl="cat" data-label="${esc(c[0])}"><div class="ph"><img src="${src}" alt="" loading="lazy" decoding="async" ${k==='p'?`data-img="${v}"`:''}></div><b>${c[0]}</b></a>`}).join('')}</div>
</section>

<section class="tw" aria-label="مناشف السلطانة">
 <div class="in">
  <a class="twimg" href="${DB[CFG.towels.main].url}" data-ssl="towels_media"><img src="${DB[CFG.towels.main].img}" data-img="${CFG.towels.main}" alt="طقم مناشف تاج السلطانة" loading="lazy"></a>
  <div>
   <p class="eb">مناشف السلطانة</p>
   <h2>تاج السلطانة،<br>ثلاث قطع تليق بحمّامكِ</h2>
   <p class="lead">طقم مناشف بتطريز التاج، يجمع منشفة الجسم والشعر والوجه في لمسة واحدة.</p>
   <div class="twprice" data-price="${CFG.towels.main}">${M(DB[CFG.towels.main].price)}</div>
   <div class="twbtns"><button class="btn gold" type="button" data-add="${CFG.towels.main}">أضيفي الطقم للسلة</button><a class="ghost" href="/-/c835035158" data-ssl="towels_all">كل المناشف</a></div>
   <div class="twlist">${CFG.towels.more.map(id=>`<a class="mini" href="${DB[id].url}" data-ssl="towels_item"><img src="${DB[id].img}" data-img="${id}" alt="" loading="lazy" decoding="async"><div><b>${esc(DB[id].name)}</b><span data-price="${id}">${M(DB[id].price)}</span></div></a>`).join('')}</div>
  </div>
 </div>
</section>

<section class="in sec" id="ssl-build" aria-labelledby="ssl-build-h">
 <p class="eb">بوكس يشبهك</p>
 <h2 class="h2" id="ssl-build-h">اختاري ${nS()} قطع، وخصم ${dS()}% عليها</h2>
 <div class="how"><span>اختاري ${nS()} قطع أو أكثر</span><i>←</i><span>نغلّفها في البوكس العنابي</span><i>←</i><span>الخصم يُطبّق تلقائياً في السلة</span></div>
 <div class="build">
  <div class="bgrid">${POOL.map(card).join('')}</div>
  <div class="sumw"><div class="sum" aria-live="polite">
   <div class="gb"><img src="${A('home/giftbox.webp')}" alt="بوكس أسرار السلطانة العنابي" width="403" height="278" loading="lazy"></div>
   <div class="bd">
    <div class="row"><span data-r="txt"></span><span data-r="count"></span></div>
    <div class="bar"><i data-r="bar"></i></div>
    <div class="slots" data-r="slots"></div>
    <div class="tot" data-r="tot" hidden>
     <div><span>المجموع</span><span data-r="sub"></span></div>
     <div class="dc"><span>خصم بوكس يشبهك ${dS()}%</span><span data-r="dis"></span></div>
     <div class="fn"><span>الإجمالي</span><span data-r="fin"></span></div>
    </div>
    <button class="btn" type="button" data-r="add" disabled></button>
    <p class="note">يظهر الخصم في السلة تلقائياً قبل الدفع.</p>
   </div>
  </div></div>
 </div>
</section>

<section class="nfc" aria-labelledby="ssl-nfc-h">
 <div class="in">
  <div class="necks">${CFG.necks.map(id=>`<a class="neck" href="${DB[id].url}" data-ssl="neck"><div class="ph"><img src="${DB[id].img}" data-img="${id}" alt="" loading="lazy" decoding="async"></div><b>${esc(DB[id].name)}</b><span data-price="${id}">${M(DB[id].price)}</span></a>`).join('')}</div>
  <div>
   <p class="eb">إكسسوارات السلطانة</p>
   <h2 class="h2" id="ssl-nfc-h">عقد يحمل سرّكِ</h2>
   <p class="lead">عقود مزوّدة بتقنية NFC: أضيفي لها رسالة أو أغنيتكِ المفضلة، وتفتح بلمسة جوال.</p>
   <div class="tap"><div class="w"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg></div><div><b>هدية لها معنى</b><span>تقرّب الجوال من العقد، ويفتح لها ما أضفتيه.</span></div></div>
   <a class="ghost" href="/-/c308548220" data-ssl="necks_all">تسوّقي العقود</a>
  </div>
 </div>
</section>

<section class="in sec" aria-labelledby="ssl-voices-h">
 <p class="eb">بأصواتهن وكلماتهن</p><h2 class="h2" id="ssl-voices-h">همسات السلطانات</h2>
 <div class="vgrid">${CFG.voices.map(v=>`<div class="vc"><div class="who"><div class="av">${v[0][0]}</div><div><div class="nm2">${v[0]}</div><div class="ct">${esc(v[1])}</div></div></div><div class="pl"><button class="play" type="button" aria-label="تشغيل تسجيل ${v[0]}"></button><div class="wave">${v[4].map(h=>`<i style="height:${h}%"></i>`).join('')}</div><span class="dur">${v[2]}</span></div><audio preload="none" src="${A(v[3])}"></audio></div>`).join('')}</div>
 <div class="rv">${CFG.reviews.map(r=>`<figure class="rc"><span class="stars">${STAR.repeat(5)}</span><p>“${esc(r[0])}”</p><cite>${esc(r[1])}</cite></figure>`).join('')}</div>
 <div class="rate-box" id="ssl-rate">
  <form novalidate>
   <h3>قيّمي تجربتكِ</h3>
   <p class="sub">رأيكِ يوصلنا مباشرة على واتساب، ويساعد السلطانات يختارون.</p>
   <div class="rstars" role="radiogroup" aria-label="التقييم من 5">${[5,4,3,2,1].map(n=>`<button type="button" role="radio" aria-checked="false" aria-label="${n} من 5" data-star="${n}">${STAR}</button>`).join('')}</div>
   <div class="rstars-lbl" aria-live="polite"></div>
   <input name="nm" maxlength="40" autocomplete="name" placeholder="اسمكِ (اختياري)">
   <textarea name="tx" maxlength="500" placeholder="اكتبي رأيكِ في المنتج أو تجربتكِ مع المتجر"></textarea>
   <p class="err" aria-live="assertive"></p>
   <button class="btn" type="submit">أرسلي تقييمكِ عبر واتساب</button>
  </form>
  <p class="ok">شكراً يا سلطانة، وصلنا رأيكِ.</p>
 </div>
</section>

<section class="closing"><img class="clogo" src="${A('home/logo-gold.webp')}" alt="" width="120" height="102" loading="lazy"><h2>لكلّ سلطانة سرّ</h2><p>ابدئي بخزانتكِ اليوم، أو اهديها لمن تحبين.</p><button class="btn gold" type="button" data-addbox>أضيفي بوكس الألوفيرا للسلة</button></section>`}

/* ===== التركيب ===== */
let root;
function mount(){
 const main=$('main');if(!main)return false;
 if($('#ssl-home'))return true;
 root=document.createElement('div');root.id='ssl-home';root.innerHTML=tpl();
 const first=main.querySelector(':scope > section.s-block');
 first?main.insertBefore(root,first):main.prepend(root);
 const st=document.createElement('div');st.id='ssl-sticky';st.setAttribute('aria-hidden','true');
 st.innerHTML=`<img alt="" data-s="img"><div class="st"><b data-s="name"></b><span data-s="sub"></span></div><button type="button" data-s="btn"></button>`;
 document.body.append(st);
 document.body.classList.add('ssl-on');
 wire(st);rating();
 try{performance.mark('ssl-mounted')}catch(e){}
 if(location.hash==='#ssl-build')setTimeout(()=>$('#ssl-build')?.scrollIntoView(),300);
 return true;
}

function wire(st){
 /* أزرار إضافة بوكس الألوفيرا */
 const addBox=async(btn,where)=>{
  if(!DB[box.id].ok){location.href=CFG.box.details;return}
  btn?.classList.add('busy');track('ssl_home_add',{ssl_product:box.id,ssl_where:where});
  try{await addItem(box.id)}catch(e){location.href=CFG.box.details}finally{btn?.classList.remove('busy')}
 };
 root.addEventListener('click',async e=>{
  const b=e.target.closest('[data-addbox]');if(b){addBox(b,b.closest('.closing')?'closing':'hero');return}
  const t=e.target.closest('[data-add]');if(t){const id=t.dataset.add;t.classList.add('busy');track('ssl_home_add',{ssl_product:id,ssl_where:'towels'});try{await addItem(id)}catch(err){location.href=DB[id].url}finally{t.classList.remove('busy')}return}
  const l=e.target.closest('a[data-ssl]');if(l)track('ssl_home_click',{ssl_target:l.dataset.ssl,ssl_label:l.dataset.label||l.getAttribute('href')});
 });

 /* بوكس يشبهك */
 const picked=[],R=k=>$(`[data-r="${k}"]`,root),grid=$('.bgrid',root),addB=R('add');
 const left=n=>`${N-n} ${N-n===1?'قطعة':'قطع'}`;
 const sum=()=>picked.reduce((a,id)=>a+DB[id].price,0);
 function draw(){
  const n=picked.length,show=picked.slice(-4),s=sum(),dis=n>=N?s*DISC:0;
  R('slots').innerHTML=[0,1,2,3].map(k=>show[k]==null?'<div class="slot">+</div>':`<div class="slot"><img src="${DB[show[k]].img}" alt="${esc(DB[show[k]].name)}"></div>`).join('')+(n>4?`<div class="more4">+${n-4} قطع إضافية في البوكس</div>`:'');
  R('count').textContent=`${n} / ${N}`;R('bar').style.width=Math.min(100,n/N*100)+'%';
  R('txt').textContent=n>=N?`تفعّل خصم ${DISC*100}% ✓`:n?`باقي ${left(n)} على الخصم`:`اختاري ${N} قطع`;
  R('tot').hidden=!n;R('sub').innerHTML=M(s);
  R('dis').innerHTML=n>=N?'−'+M(dis):`<span style="color:#6B5A50;font-weight:400">بعد ${N} قطع</span>`;
  R('fin').innerHTML=M(s-dis)+(n>=N?` <s>${f2(s)}</s>`:'');
  addB.disabled=n<N;addB.textContent=n>=N?`أضيفي البوكس للسلة · ${f2(s-dis)}`:`اختاري ${left(n)} لتفعيل الخصم`;
  $$('.bp',grid).forEach(b=>{const on=picked.includes(b.dataset.id);b.setAttribute('aria-pressed',on);$('.a',b).textContent=!DB[b.dataset.id].ok?'نفدت الكمية':on?'✓ في البوكس':'أضيفيها للبوكس'});
  sync();
 }
 grid.addEventListener('click',e=>{
  const b=e.target.closest('.bp');if(!b||b.disabled)return;const id=b.dataset.id,k=picked.indexOf(id);
  k>=0?picked.splice(k,1):picked.push(id);track('ssl_build_pick',{ssl_product:id,ssl_on:k<0,ssl_count:picked.length});draw();
 });
 addB.addEventListener('click',async()=>{
  if(picked.length<N)return;addB.classList.add('busy');const ids=[...picked],old=addB.textContent;addB.textContent='جاري الإضافة…';
  track('ssl_build_add',{ssl_products:ids.join(','),ssl_count:ids.length,ssl_value:+f2(sum())});
  let ok=0;for(const id of ids){try{await addItem(id);ok++}catch(e){console.warn('[ssl] add',id,e)}}
  addB.classList.remove('busy');addB.textContent=old;
  if(ok===ids.length){picked.length=0;draw();location.href=(salla.url?.get?.('cart'))||'/cart'}
  else toast(`أُضيفت ${ok} من ${ids.length}. أكملي الباقي من صفحة المنتج.`,'error');
 });
 root._draw=draw;root._picked=picked;

 /* الشريط الثابت */
 const S=k=>$(`[data-s="${k}"]`,st),sBtn=S('btn'),desk=matchMedia('(min-width:860px)');let heroOut=false,inBuild=false;
 function sync(){
  const n=picked.length,b=inBuild||n>0;
  S('img').src=n?DB[picked[n-1]].img:b?A('home/giftbox.webp'):DB[box.id].img;
  S('name').textContent=b?'بوكس يشبهك':box.name;
  S('sub').innerHTML=b?(n>=N?`خصم ${DISC*100}% مفعّل · `+M(sum()*(1-DISC)):`باقي ${left(n)} على الخصم`):M(DB[box.id].price);
  const mode=!b?'box':n>=N?'add':inBuild?'wait':'go';
  sBtn.textContent={box:'أضيفي للسلة',add:'أضيفي للسلة',wait:`${n} / ${N}`,go:'أكملي البوكس'}[mode];sBtn.dataset.mode=mode;sBtn.disabled=mode==='wait';
  const on=heroOut&&!(inBuild&&desk.matches);st.classList.toggle('on',on);st.setAttribute('aria-hidden',String(!on));
 }
 root._sync=sync;
 sBtn.addEventListener('click',()=>{const m=sBtn.dataset.mode;track('ssl_sticky_click',{ssl_mode:m});if(m==='box')addBox(sBtn,'sticky');else if(m==='add')addB.click();else $('#ssl-build').scrollIntoView({behavior:'smooth'})});
 desk.addEventListener?.('change',sync);
 new IntersectionObserver(([e])=>{heroOut=!e.isIntersecting&&e.boundingClientRect.top<0;sync()}).observe($('.hcopy .ctas',root));
 new IntersectionObserver(([e])=>{inBuild=e.isIntersecting;sync()},{rootMargin:'-30% 0px -30% 0px'}).observe($('#ssl-build',root));
 /* لا يغطي شريط التنقل السفلي في الجوال */
 const bn=()=>{const n=$('.selia-bottom-nav');const h=n&&getComputedStyle(n).display!=='none'?n.getBoundingClientRect().height:0;st.style.setProperty('--ssl-bn',h+'px')};
 bn();addEventListener('resize',bn,{passive:true});setTimeout(bn,1500);
 draw();

 /* الفيديو: يتحمّل بعد اكتمال الصفحة وفي وقت فراغ المتصفح، ويوقف خارج الشاشة، ويحترم تقليل الحركة وتوفير البيانات */
 const v=$('video',root);
 if(!(matchMedia('(prefers-reduced-motion: reduce)').matches||navigator.connection?.saveData)){
  let vis=true;
  const go=()=>{if(v.src)return;v.src=v.dataset.src;v.preload='auto';if(vis)v.play().catch(()=>{})};
  const idle=()=>(window.requestIdleCallback||((f)=>setTimeout(f,300)))(go,{timeout:2500});
  document.readyState==='complete'?idle():addEventListener('load',idle,{once:true});
  new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting;if(!v.src)return;vis?v.play().catch(()=>{}):v.pause()}),{threshold:.15}).observe(v);
 }

 /* التسجيلات */
 const PLAY='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',PAUSE='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
 const vcs=$$('.vc',root),fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
 vcs.forEach((c,i)=>{const a=$('audio',c),b=$('.play',c),d=$('.dur',c),w=$$('.wave i',c);b.innerHTML=PLAY;
  a.addEventListener('timeupdate',()=>{if(!a.duration)return;const k=Math.round(a.currentTime/a.duration*w.length);w.forEach((x,j)=>x.classList.toggle('on',j<k));d.textContent=fmt(a.duration-a.currentTime)});
  a.addEventListener('pause',()=>b.innerHTML=PLAY);a.addEventListener('ended',()=>w.forEach(x=>x.classList.remove('on')));
  b.addEventListener('click',async()=>{if(a.paused){vcs.forEach(o=>{const oa=$('audio',o);if(oa!==a)oa.pause()});try{await a.play();b.innerHTML=PAUSE;track('ssl_voice_play',{ssl_voice:i+1})}catch(e){}}else a.pause()})});
}

/* ===== التقييم عبر واتساب ===== */
function rating(){
 const box=$('#ssl-rate',root);if(!box)return;const f=$('form',box),stars=$$('.rstars button',box),lbl=$('.rstars-lbl',box),err=$('.err',box);
 const words={1:'ما عجبني',2:'مقبول',3:'جيد',4:'جميل',5:'رهيب'};let val=0;
 /* ترتيب النجوم 5..1 من اليسار، فتمتلئ من اليمين مثل القراءة العربية */
 const paint=n=>stars.forEach(b=>{const k=+b.dataset.star;b.classList.toggle('on',k<=n);b.setAttribute('aria-checked',String(k===val))});
 stars.forEach(b=>{b.addEventListener('click',()=>{val=+b.dataset.star;paint(val);lbl.textContent=words[val];err.textContent=''});b.addEventListener('mouseenter',()=>paint(+b.dataset.star));b.addEventListener('mouseleave',()=>paint(val))});
 f.addEventListener('submit',e=>{
  e.preventDefault();
  if(!val){err.textContent='اختاري عدد النجوم أول';return}
  const nm=f.nm.value.trim().slice(0,40),tx=f.tx.value.trim().slice(0,500);
  const msg=`تقييم جديد من موقع أسرار السلطانة\nالتقييم: ${'★'.repeat(val)}${'☆'.repeat(5-val)} (${val}/5)`+(nm?`\nالاسم: ${nm}`:'')+(tx?`\nالرأي: ${tx}`:'');
  const url=`https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(msg)}`;
  track('ssl_rating_submit',{ssl_stars:val,ssl_has_text:!!tx});
  const w=window.open(url,'_blank','noopener');if(!w)location.href=url;
  box.classList.add('sent');
 });
}

/* ===== تحديث البيانات من سلة ===== */
async function refresh(){
 try{
  const ids=Object.keys(DB).map(Number);
  const r=await salla.api.product.fetch({source:'selected',source_value:ids,limit:ids.length});
  for(const p of (r?.data||[])){
   const d=DB[String(p.id)];if(!d)continue;
   const price=+(p.price??p.sale_price??p.regular_price);if(price>0)d.price=price;
   d.ok=p.is_available!==false&&!p.is_out_of_stock;
   if(p.image?.url)d.img=p.image.url;
   if(p.url)d.url=p.url;if(p.has_options)d.opts=true;
  }
  if(!root)return;
  await offer();
  $$('[data-price]',root).forEach(el=>{const d=DB[el.dataset.price];const sm=el.querySelector('small');el.innerHTML=M(d.price)+(sm?sm.outerHTML:'')});
  $$('img[data-img]',root).forEach(im=>{const d=DB[im.dataset.img];if(d&&im.src!==d.img)im.src=d.img});
  $$('.bp',root).forEach(b=>{b.disabled=!DB[b.dataset.id].ok});
  if(!DB[box.id].ok)$$('[data-addbox]',root).forEach(b=>b.textContent='نفدت الكمية — اعرفي متى يتوفّر');
  if(!DB[CFG.towels.main].ok){const t=$('[data-add]',root);if(t)t.textContent='نفدت الكمية'}
  root._draw?.();
 }catch(e){console.warn('[ssl] refresh',e)}
}

/* عرض كوّني بوكسك من سلة: يحدد المنتجات المشاركة والحد الأدنى ونسبة الخصم */
async function offer(){
 let o=null;
 try{const r=await salla.api.product.offers(CFG.offerAnchor);o=(r?.data||[]).find(x=>x.status!=='inactive'&&x.offer_type==='percentage'&&x.buy?.products?.length)}catch(e){console.warn('[ssl] offer',e);return}
 if(!o){$('#ssl-build',root)?.remove();$('.ann',root)?.remove();root._noBuild=true;root._draw?.();return}
 N=+o.buy.min_items||N;DISC=(+o.get?.discount_amount||DISC*100)/100;
 const live=o.buy.products.map(p=>{const id=String(p.id);
  const d=DB[id]||(DB[id]={id,url:'/-/p'+id});d.name=p.name;d.price=+(p.sale_price?.amount||p.price?.amount)||d.price;d.ok=p.is_available!==false;
  if(p.thumbnail)d.img=p.thumbnail;if(p.url)d.url=p.url;return id});
 const next=[...CFG.build.filter(id=>live.includes(id)),...live.filter(id=>!CFG.build.includes(id))];
 if(next.join()!==POOL.join()){POOL=next;const g=$('.bgrid',root);const keep=root._picked;for(let i=keep.length-1;i>=0;i--)if(!POOL.includes(keep[i]))keep.splice(i,1);g.innerHTML=POOL.map(card).join('')}
 $$('[data-n]',root).forEach(e=>e.textContent=N);$$('[data-d]',root).forEach(e=>e.textContent=Math.round(DISC*100));
}

/* ===== التشغيل ===== */
function start(){
 if(!document.body.classList.contains('index'))return;
 try{if(!mount())return}catch(e){console.error('[ssl] mount',e);document.body.classList.remove('ssl-on');return}
 /* لو أعاد القالب رسم المحتوى وحذف الواجهة، نرجّعها فوراً */
 let q=0;const main=$('main');
 if(main)new MutationObserver(()=>{if(q||document.getElementById('ssl-home'))return;q=setTimeout(()=>{q=0;if(!document.getElementById('ssl-home')){$('#ssl-sticky')?.remove();root=null;try{mount();refresh()}catch(e){console.warn('[ssl] remount',e)}}},50)}).observe(main,{childList:true});
 /* الرجوع للصفحة من زر الرجوع (bfcache): نحدّث الشريط والفيديو */
 addEventListener('pageshow',e=>{if(e.persisted&&root){root._sync?.();$('video',root)?.play?.().catch(()=>{})}});
 const go=()=>refresh();
 window.salla?.onReady?salla.onReady(go):window.addEventListener('load',go,{once:true});
}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',start,{once:true}):start();
})();
