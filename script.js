/* ===== CafeAura – vanilla JS store ===== */

/* ---------- 1. DATA ---------- */
// Helper: builds an Unsplash image URL. If an image fails to load, an emoji fallback is shown.
const img = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=70`;
const CATS = ['Hot Coffee','Cold Coffee','Premium Coffee Beans','Tea','Bakery','Desserts','Snacks','Cafe Merchandise'];
const EMOJI = {'Hot Coffee':'☕','Cold Coffee':'🧊','Premium Coffee Beans':'🫘','Tea':'🍵','Bakery':'🥐','Desserts':'🍰','Snacks':'🥪','Cafe Merchandise':'🛍'};

// p = selling price (₹), mrp = original price, pop = popularity score, tags = homepage sections
const PRODUCTS = [
 {id:1,name:'Classic Cappuccino',cat:'Hot Coffee',p:189,mrp:229,r:4.7,n:812,pop:95,tags:['best'],e:'1495474472287-4d71bcdd2085',d:'Double-shot espresso with velvety steamed milk and a thick crown of foam.',v:['Whole milk','Oat milk','Almond milk']},
 {id:2,name:'Caramel Latte',cat:'Hot Coffee',p:219,mrp:259,r:4.6,n:640,pop:88,tags:['trending'],e:'1514432324607-a09d9b4aefdd',d:'Smooth latte layered with house-made salted caramel and a touch of sea salt.',v:['Whole milk','Oat milk','Almond milk']},
 {id:3,name:'Single-Origin Espresso',cat:'Hot Coffee',p:149,mrp:149,r:4.8,n:390,pop:70,tags:['new'],e:'1509042239860-f550ce710b93',d:'Bold, syrupy shot of Coorg Arabica with dark cocoa and orange peel notes.',v:['Single','Double']},
 {id:4,name:'Iced Vanilla Cold Brew',cat:'Cold Coffee',p:229,mrp:279,r:4.8,n:905,pop:99,tags:['trending','best'],e:'1461023058943-07fcbe16d735',d:'18-hour slow-steeped cold brew poured over ice with Madagascar vanilla.',v:['Regular','Less sweet','No sugar']},
 {id:5,name:'Frappé Mocha Chill',cat:'Cold Coffee',p:249,mrp:299,r:4.5,n:520,pop:80,tags:['offer'],e:'1572442388796-11668a67e53d',d:'Blended iced coffee with Belgian chocolate, topped with whipped cream.',v:['Regular','Extra chocolate']},
 {id:6,name:'Aura Reserve Beans',cat:'Premium Coffee Beans',p:799,mrp:999,r:4.9,n:1260,pop:100,tags:['best','trending','offer'],e:'1559056199-641a0ac8b55e',d:'Small-batch medium roast Arabica from Coorg. Notes of dark chocolate, toffee and orange peel.',v:['Whole bean','Espresso grind','Filter grind']},
 {id:7,name:'Monsoon Malabar Beans',cat:'Premium Coffee Beans',p:649,mrp:749,r:4.6,n:430,pop:72,tags:['new'],e:'1447933601403-0c6688de566e',d:'Monsooned Malabar with a heavy body, low acidity and earthy spice finish.',v:['Whole bean','Espresso grind','Filter grind']},
 {id:8,name:'Masala Chai Blend',cat:'Tea',p:299,mrp:349,r:4.7,n:710,pop:85,tags:['best'],e:'1544787219-7f47ccb76574',d:'Assam CTC with cardamom, ginger, cinnamon and black pepper. 100g loose leaf.',v:['Loose leaf','Tea bags']},
 {id:9,name:'Jasmine Green Tea',cat:'Tea',p:349,mrp:399,r:4.4,n:260,pop:55,tags:['new'],e:'1556679343-c7306c1976bc',d:'Delicate green tea scented with jasmine blossoms. Floral and light.',v:['Loose leaf','Tea bags']},
 {id:10,name:'Butter Croissant',cat:'Bakery',p:129,mrp:149,r:4.7,n:980,pop:92,tags:['trending'],e:'1558961363-fa8fdf82db35',d:'Flaky, golden layers baked fresh each morning with French-style butter.',v:['Plain','Almond']},
 {id:11,name:'Chocolate Glazed Donut',cat:'Bakery',p:99,mrp:129,r:4.3,n:340,pop:60,tags:['offer'],e:'1551024601-bec78aea704b',d:'Pillowy brioche donut dipped in rich dark chocolate glaze.',v:['Plain','Sprinkles']},
 {id:12,name:'Tiramisu Cup',cat:'Desserts',p:279,mrp:329,r:4.9,n:470,pop:90,tags:['new','trending'],e:'1571877227200-a0d98ea607e9',d:'Mascarpone cream, espresso-soaked savoiardi and a dusting of cocoa.',v:['Classic','Biscoff']},
 {id:13,name:'Belgian Chocolate Cake',cat:'Desserts',p:249,mrp:299,r:4.6,n:380,pop:78,tags:['offer'],e:'1578985545062-69928b1d9587',d:'Three layers of moist chocolate sponge with silky ganache.',v:['Slice','Whole 500g']},
 {id:14,name:'Grilled Veg Sandwich',cat:'Snacks',p:179,mrp:199,r:4.4,n:300,pop:62,tags:[],e:'1528735602780-2552fd46c7af',d:'Multigrain bread, pesto, grilled vegetables and melted cheddar.',v:['Regular','Extra cheese']},
 {id:15,name:'Aura Ceramic Mug',cat:'Cafe Merchandise',p:599,mrp:799,r:4.8,n:210,pop:75,tags:['new','offer'],e:'1514228742587-6b1558fcca3d',d:'Hand-glazed 300ml stoneware mug with a gold CafeAura mark.',v:['Cream','Espresso brown']},
 {id:16,name:'Canvas Tote Bag',cat:'Cafe Merchandise',p:449,mrp:549,r:4.5,n:150,pop:50,tags:[],e:'1544816155-12df9643f363',d:'Heavy cotton tote, big enough for two bags of beans and a baguette.',v:['Natural','Black']}
];

// Size options depend on category. Each is [label, extra price in ₹].
function sizesFor(p){
  if(['Hot Coffee','Cold Coffee'].includes(p.cat)) return [['Small',0],['Regular',30],['Large',60]];
  if(p.cat==='Premium Coffee Beans') return [['250g',0],['500g',Math.round(p.p*.9)],['1kg',Math.round(p.p*1.8)]];
  if(p.cat==='Tea') return [['100g',0],['250g',Math.round(p.p*1.2)]];
  if(['Bakery','Desserts','Snacks'].includes(p.cat)) return [['1 piece',0],['Box of 4',p.p*3-p.p]];
  return [['Standard',0]];
}

/* ---------- 2. STATE (saved in localStorage) ---------- */
const load = (k,f) => { try { return JSON.parse(localStorage.getItem(k)) ?? f; } catch { return f; } };
let cart = load('ca_cart', []);      // [{id,size,variant,qty}]
let wish = load('ca_wish', []);      // [productId]
let coupon = load('ca_coupon', null);   // applied coupon code
let orders = load('ca_orders', []);     // past orders
let reviews = load('ca_reviews', {});   // {productId: [{name,rating,text,date}]}
document.documentElement.dataset.theme = localStorage.getItem('ca_theme') || 'light'; // dark mode
// Coupons: pct = percent off, flat = fixed ₹ off, min = minimum cart value, max = max discount
const COUPONS = {
  AURA10:{t:'pct',v:10,label:'10% off'},
  WELCOME20:{t:'pct',v:20,max:200,min:500,label:'20% off (max ₹200, min ₹500)'},
  COFFEE50:{t:'flat',v:50,min:300,label:'₹50 off (min ₹300)'}
};
const filter = {cat:'All', q:'', sort:'pop', wishOnly:false};
const $ = s => document.querySelector(s);
const money = n => '₹' + n.toLocaleString('en-IN');
const find = id => PRODUCTS.find(p => p.id === id);
const save = () => { localStorage.setItem('ca_cart', JSON.stringify(cart)); localStorage.setItem('ca_wish', JSON.stringify(wish)); localStorage.setItem('ca_coupon', JSON.stringify(coupon)); localStorage.setItem('ca_orders', JSON.stringify(orders)); localStorage.setItem('ca_reviews', JSON.stringify(reviews)); };

/* ---------- 3. HELPERS ---------- */
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(t.h); t.h=setTimeout(()=>t.classList.remove('show'),2000); }
function stars(r,n){ const f=Math.round(r); return `<span class="stars">${'★'.repeat(f)}${'☆'.repeat(5-f)}<small>${r} (${n})</small></span>`; }
// Image with emoji fallback if the URL fails to load
function imgTag(p, alt=p.name){ return `<img src="${img(p.e)}" alt="${alt}" loading="lazy" onerror="this.outerHTML='<div class=fallback>${EMOJI[p.cat]}</div>'">`; }
const unit = (p, sizeLabel) => p.p + (sizesFor(p).find(s=>s[0]===sizeLabel)?.[1] || 0);

/* ---------- 4. PRODUCT CARDS ---------- */
function cardHTML(p){
  const off = Math.round((1 - p.p/p.mrp)*100);
  return `<article class="card" data-id="${p.id}">
    <div class="thumb" data-open="${p.id}">
      ${imgTag(p)}
      ${off>0?`<span class="off">${off}% off</span>`:''}
      <button class="wish ${wish.includes(p.id)?'on':''}" data-wish="${p.id}" aria-label="Toggle wishlist">${wish.includes(p.id)?'♥':'♡'}</button>
      <button class="quick" data-quick="${p.id}">Quick view</button>
    </div>
    <div class="info">
      ${stars(p.r,p.n)}
      <h3>${p.name}</h3>
      <p>${p.d}</p>
      <div class="buy">
        <div class="price"><b>${money(p.p)}</b>${p.mrp>p.p?`<s>${money(p.mrp)}</s>`:''}</div>
        <button class="btn sm magnetic" data-add="${p.id}">Add to cart</button>
      </div>
    </div>
  </article>`;
}
function fillGrid(sel, list){ $(sel).innerHTML = list.map(cardHTML).join(''); }

function renderCurated(){
  const by = t => PRODUCTS.filter(p=>p.tags.includes(t)).slice(0,4);
  fillGrid('#g-trending',by('trending')); fillGrid('#g-best',by('best'));
  fillGrid('#g-new',by('new')); fillGrid('#g-offer',by('offer'));
}

/* Filtering + sorting for the main catalogue */
function renderCatalogue(){
  let list = PRODUCTS.filter(p =>
    (filter.cat==='All' || p.cat===filter.cat) &&
    (!filter.wishOnly || wish.includes(p.id)) &&
    (p.name+p.d+p.cat).toLowerCase().includes(filter.q.toLowerCase()));
  const sorts = {pop:(a,b)=>b.pop-a.pop, low:(a,b)=>a.p-b.p, high:(a,b)=>b.p-a.p, rating:(a,b)=>b.r-a.r};
  list.sort(sorts[filter.sort]);
  fillGrid('#g-all', list);
  $('#empty').hidden = list.length>0;
  $('#catTitle').textContent = filter.wishOnly ? 'Your wishlist' : (filter.cat==='All'?'All products':filter.cat);
  document.querySelectorAll('[data-cat]').forEach(b=>b.classList.toggle('on', b.dataset.cat===filter.cat && !filter.wishOnly));
  observe();
}
function renderAll(){ renderCurated(); renderCatalogue(); }

function buildNav(){
  const btns = ['All',...CATS].map(c=>`<button data-cat="${c}">${c}</button>`).join('');
  $('#catNav').innerHTML = btns;
  $('#chips').innerHTML = btns;
}
function setCat(c){
  filter.cat=c; filter.wishOnly=false;
  showView('shop'); renderCatalogue();
  $('#catalogue').scrollIntoView({behavior:'smooth'});
}

/* ---------- 5. CART ---------- */
function addToCart(id, size, variant, qty=1){
  const p = find(id);
  size = size || sizesFor(p)[0][0];
  variant = variant || p.v[0];
  const line = cart.find(l=>l.id===id && l.size===size && l.variant===variant);
  line ? line.qty += qty : cart.push({id,size,variant,qty});
  updateCart(); toast(`${p.name} added to cart`);
  const b=$('#cartCount'); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
}
const lineTotal = l => unit(find(l.id), l.size) * l.qty;
const subtotal = () => cart.reduce((s,l)=>s+lineTotal(l),0);
function discount(){
  const c = COUPONS[coupon]; if(!c) return 0;
  const s = subtotal(); if(c.min && s < c.min) return 0;
  let d = c.t==='pct' ? Math.round(s*c.v/100) : c.v;
  if(c.max) d = Math.min(d, c.max);
  return Math.min(d, s);
}
const shipping = () => (subtotal()-discount()>=999 || !cart.length) ? 0 : 60;
const grand = () => subtotal() - discount() + shipping();
function applyCoupon(code){
  code = code.trim().toUpperCase(); const c = COUPONS[code];
  if(!c) return toast('Invalid coupon code');
  if(c.min && subtotal() < c.min) return toast(`Add items worth ${money(c.min)} to use ${code}`);
  coupon = code; updateCart(); toast(`${code} applied – ${c.label}`);
}
function couponHTML(){
  return coupon
   ? `<div class="coupon ok"><span>🎟 <b>${coupon}</b> applied</span><button class="rm" data-unc>Remove</button></div>`
   : `<div class="coupon"><input id="couponInput" placeholder="Coupon code (try AURA10)" aria-label="Coupon code"><button class="btn sm" data-apply>Apply</button></div>`;
}

function updateCart(){
  save();
  $('#cartCount').textContent = cart.reduce((n,l)=>n+l.qty,0);
  $('#wishCount').textContent = wish.length;
  renderDrawer();
}
function changeQty(i, d){ cart[i].qty += d; if(cart[i].qty<1) cart.splice(i,1); updateCart(); renderCheckoutSummary(); }
function removeLine(i){ cart.splice(i,1); updateCart(); renderCheckoutSummary(); }

function renderDrawer(){
  $('#drawerTitle').textContent = 'Your cart';
  if(!cart.length){
    $('#drawerBody').innerHTML = '<p class="empty">Your cart is empty.<br>Add a coffee to get started.</p>';
    $('#drawerFoot').innerHTML = '';
    return;
  }
  $('#drawerBody').innerHTML = cart.map((l,i)=>{ const p=find(l.id); return `
    <div class="line">${imgTag(p)}
      <div><b>${p.name}</b><br><small>${l.size} · ${l.variant}</small><br>
        <span class="qty"><button data-q="${i},-1" aria-label="Decrease">−</button><span>${l.qty}</span><button data-q="${i},1" aria-label="Increase">+</button></span>
        <button class="rm" data-rm="${i}">Remove</button></div>
      <b>${money(lineTotal(l))}</b></div>`; }).join('');
  $('#drawerFoot').innerHTML = couponHTML() + totalsHTML() + `<button class="btn magnetic" id="goCheckout">Checkout</button>`;
}
function totalsHTML(){
  return `<div class="sumrow"><span>Subtotal</span><span>${money(subtotal())}</span></div>
   ${discount()?`<div class="sumrow"><span>Discount (${coupon})</span><span>− ${money(discount())}</span></div>`:''}
   <div class="sumrow"><span>Shipping</span><span>${shipping()?money(shipping()):'Free'}</span></div>
   <div class="sumrow total"><span>Total</span><span>${money(grand())}</span></div>`;
}

/* Drawer open/close (also reused for the wishlist button) */
function openDrawer(){ $('#drawer').classList.add('open'); $('#overlay').classList.add('open'); }
function closeAll(){ $('#drawer').classList.remove('open'); $('#overlay').classList.remove('open'); closeModal(); }

/* ---------- 6. WISHLIST ---------- */
function toggleWish(id){
  wish = wish.includes(id) ? wish.filter(w=>w!==id) : [...wish,id];
  toast(wish.includes(id)?'Saved to wishlist':'Removed from wishlist');
  updateCart(); renderAll();
}

/* ---------- 7. PRODUCT MODAL (details + quick view) ---------- */
let sel = {};
function openModal(id, page=false){
  const p = find(id); const sizes = sizesFor(p);
  sel = {id, size:sizes[0][0], variant:p.v[0], qty:1};
  const related = PRODUCTS.filter(x=>x.cat===p.cat && x.id!==id).concat(PRODUCTS.filter(x=>x.cat!==p.cat)).slice(0,4);
  const html = `${page?'<button class="back" data-go="home">← Back to shop</button>':'<button class="x" id="mClose" aria-label="Close">✕</button>'}
   <div class="pd">
     <div><div class="zoom" id="zoom">${imgTag(p)}</div>
       <div class="gal">${[0,1,2].map(i=>`<img src="${img(PRODUCTS[(p.id+i*5)%PRODUCTS.length].e)}" alt="" class="${i===0?'on':''}" data-gal="${(p.id+i*5)%PRODUCTS.length}" onerror="this.style.display='none'">`).join('')}</div></div>
     <div>
       ${stars(p.r,p.n)}<h2>${p.name}</h2>
       <div class="price"><b id="mPrice"></b>${p.mrp>p.p?`<s>${money(p.mrp)}</s>`:''}</div>
       <p style="margin-top:12px;color:var(--roast)">${p.d} Freshly prepared and packed with care. Ships across India within 2 days.</p>
       <div class="opt">Size</div><div class="opts" id="sizeOpts">${sizes.map((s,i)=>`<button class="${i===0?'on':''}" data-size="${s[0]}">${s[0]}${s[1]?` (+${money(s[1])})`:''}</button>`).join('')}</div>
       <div class="opt">Variant</div><div class="opts" id="varOpts">${p.v.map((v,i)=>`<button class="${i===0?'on':''}" data-var="${v}">${v}</button>`).join('')}</div>
       <div class="pd-act"><span class="qty"><button id="mMinus">−</button><span id="mQty">1</span><button id="mPlus">+</button></span>
         <button class="btn magnetic" id="mAdd">Add to cart</button>
         <button class="btn ghost sm" data-wish="${p.id}">${wish.includes(p.id)?'♥ Saved':'♡ Wishlist'}</button></div>
     </div></div>
   <div class="related"><h3>You may also like</h3><div class="grid">${related.map(r=>`<div class="mini" data-open="${r.id}"><div class="thumb">${imgTag(r)}</div><b>${r.name}</b><br>${money(r.p)}</div>`).join('')}</div></div>`;
  if(page){ // full product page: details + reviews
    closeModal(); $('#modalBox').innerHTML='';
    $('#view-product').innerHTML = html + reviewsHTML(p); updateModalPrice(); window.scrollTo(0,0); showView('product'); return;
  }
  $('#view-product').innerHTML=''; $('#modalBox').innerHTML = html; updateModalPrice();
  $('#modal').classList.add('open'); $('#modal').setAttribute('aria-hidden','false'); $('#modal').scrollTop=0;
}
function updateModalPrice(){ $('#mPrice').textContent = money(unit(find(sel.id), sel.size) * sel.qty); $('#mQty').textContent = sel.qty; }
function closeModal(){ $('#modal').classList.remove('open'); $('#modal').setAttribute('aria-hidden','true'); }
function pick(box, attr, key, btn){ box.querySelectorAll('button').forEach(b=>b.classList.remove('on')); btn.classList.add('on'); sel[key]=btn.dataset[attr]; updateModalPrice(); }

/* ---------- 8. VIEWS & CHECKOUT ---------- */
// Smooth page transition: fade out, swap, fade in
function showView(name){
  const ids = {shop:'#view-shop', checkout:'#view-checkout', done:'#view-done', product:'#view-product', orders:'#view-orders'};
  const cur = Object.values(ids).map($).find(el=>!el.hidden);
  const next = $(ids[name]);
  if(cur===next) return;
  cur.style.transition='opacity .25s'; cur.style.opacity=0;
  setTimeout(()=>{ cur.hidden=true; cur.style.opacity=1; next.hidden=false; next.style.opacity=0; window.scrollTo(0,0);
    requestAnimationFrame(()=>{ next.style.transition='opacity .4s'; next.style.opacity=1; }); observe(); },250);
}
function renderCheckoutSummary(){
  $('#coSum').innerHTML = `<h3>Order summary</h3>` + (cart.length ? cart.map(l=>`<div class="sumrow"><span>${l.qty} × ${find(l.id).name} (${l.size})</span><span>${money(lineTotal(l))}</span></div>`).join('') + totalsHTML() : '<p>Your cart is empty.</p>');
}
function goCheckout(){
  if(!cart.length) return toast('Your cart is empty');
  closeAll(); renderCheckoutSummary(); showView('checkout');
}
function placeOrder(e){
  e.preventDefault();
  if(!cart.length) return toast('Your cart is empty');
  const f = new FormData(e.target), total = grand();
  const orderId = 'CA' + Math.floor(100000 + Math.random()*900000);
  $('#doneMsg').innerHTML = `Thanks ${f.get('name').split(' ')[0]}! Order <b>${orderId}</b> for <b>${money(total)}</b> is confirmed.<br>A confirmation will be sent to ${f.get('email')}. (Demo – no payment taken.)`;
  orders.unshift({id:orderId, date:new Date().toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}), city:f.get('city'), pay:f.get('pay'),
    items:cart.map(l=>({name:find(l.id).name,size:l.size,variant:l.variant,qty:l.qty,price:lineTotal(l)})), sub:subtotal(), disc:discount(), ship:shipping(), total});
  cart = []; coupon = null; updateCart(); e.target.reset(); showView('done');
}

/* ---------- 8b. REVIEWS, ORDER HISTORY, DARK MODE ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); // keeps user text safe
const SEED_REVIEWS = [{name:'Ananya R.',rating:5,text:'Absolutely worth it. Fresh, flavourful and beautifully packed.',date:'12 Oct 2026'},
                      {name:'Rohan K.',rating:4,text:'Great taste and quick delivery. Will order again.',date:'28 Sep 2026'}];
const starStr = n => '★'.repeat(n)+'☆'.repeat(5-n);
function reviewsHTML(p){
  const list = [...(reviews[p.id]||[]), ...SEED_REVIEWS];
  return `<div class="reviews"><h3>Customer reviews (${list.length})</h3>
    ${list.map(r=>`<div class="rev"><span class="stars">${starStr(r.rating)}</span> <b>${esc(r.name)}</b> <small>${r.date}</small><p>${esc(r.text)}</p></div>`).join('')}
    <form id="revForm" data-id="${p.id}"><h4>Write a review</h4>
      <input required name="name" maxlength="40" placeholder="Your name">
      <select name="rating">${[5,4,3,2,1].map(n=>`<option value="${n}">${starStr(n)}</option>`).join('')}</select>
      <textarea required name="text" maxlength="400" rows="3" placeholder="Share your experience"></textarea>
      <button class="btn sm" type="submit">Submit review</button></form></div>`;
}
document.addEventListener('submit', e=>{
  if(e.target.id!=='revForm') return;
  e.preventDefault(); const f=new FormData(e.target), id=+e.target.dataset.id;
  (reviews[id] = reviews[id]||[]).unshift({name:f.get('name'), rating:+f.get('rating'), text:f.get('text'), date:new Date().toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})});
  save(); openModal(id,true); toast('Thanks! Review posted');
});
function renderOrders(){
  $('#view-orders').innerHTML = `<button class="back" data-go="home">← Continue shopping</button><h2>My orders</h2>` +
   (orders.length ? orders.map(o=>`<div class="order"><div class="sumrow total"><span>${o.id}</span><span>${money(o.total)}</span></div>
     <small>${o.date} · ${esc(o.city)} · ${o.pay}</small>
     ${o.items.map(i=>`<div class="sumrow"><span>${i.qty} × ${i.name} (${i.size}, ${i.variant})</span><span>${money(i.price)}</span></div>`).join('')}
     ${o.disc?`<div class="sumrow"><span>Discount</span><span>− ${money(o.disc)}</span></div>`:''}
     <div class="sumrow"><span>Shipping</span><span>${o.ship?money(o.ship):'Free'}</span></div></div>`).join('')
   : '<p class="empty">No orders yet. Your demo orders will appear here.</p>');
}
$('#ordersBtn').onclick = ()=>{ closeAll(); renderOrders(); showView('orders'); };
function setTheme(t){ document.documentElement.dataset.theme=t; localStorage.setItem('ca_theme',t); $('#themeBtn').textContent = t==='dark'?'☀️':'🌙'; }
$('#themeBtn').onclick = ()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');
setTheme(document.documentElement.dataset.theme);

/* ---------- 9. ANIMATIONS ---------- */
// Scroll reveal
let io;
function observe(){
  io = io || new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('show'); io.unobserve(en.target);} }),{threshold:.12});
  document.querySelectorAll('.reveal:not(.show)').forEach(el=>io.observe(el));
}
// Magnetic buttons: button drifts toward the cursor
document.addEventListener('mousemove', e=>{
  const b = e.target.closest?.('.magnetic');
  document.querySelectorAll('.magnetic').forEach(m=>{ if(m!==b) m.style.transform=''; });
  if(b){ const r=b.getBoundingClientRect(); b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.2}px,${(e.clientY-r.top-r.height/2)*.3}px)`; }
  // 3D tilt on product cards
  const c = e.target.closest?.('.card');
  document.querySelectorAll('.card').forEach(k=>{ if(k!==c){ k.style.setProperty('--rx','0deg'); k.style.setProperty('--ry','0deg'); } });
  if(c){ const r=c.getBoundingClientRect(); c.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*10+'deg'); c.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*10+'deg'); }
});
// Image zoom follows the cursor inside the modal
document.addEventListener('mousemove', e=>{
  const z = e.target.closest?.('#zoom'); if(!z) return; const i=z.querySelector('img'); if(!i) return;
  const r=z.getBoundingClientRect(); i.style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`;
});
window.addEventListener('scroll', ()=>$('#nav').classList.toggle('scrolled', scrollY>10));

/* ---------- 10. EVENTS (one delegated click handler) ---------- */
document.addEventListener('click', e=>{
  const t = e.target, g = s => t.closest(s);
  if(g('[data-wish]')){ e.stopPropagation(); const id=+g('[data-wish]').dataset.wish; toggleWish(id); if($('#modal').classList.contains('open')) openModal(id); else if(!$('#view-product').hidden) openModal(id,true); return; }
  if(g('[data-add]')) return addToCart(+g('[data-add]').dataset.add);
  if(g('[data-quick]')) return openModal(+g('[data-quick]').dataset.quick);          // Quick view = modal
  if(g('[data-open]')) return openModal(+g('[data-open]').dataset.open, true);       // Image/related = full page
  if(g('[data-apply]')) return applyCoupon($('#couponInput').value);
  if(g('[data-unc]')){ coupon=null; updateCart(); return toast('Coupon removed'); }
  if(g('[data-cat]')) return setCat(g('[data-cat]').dataset.cat);
  if(g('[data-q]')){ const [i,d]=g('[data-q]').dataset.q.split(','); return changeQty(+i,+d); }
  if(g('[data-rm]')) return removeLine(+g('[data-rm]').dataset.rm);
  if(g('[data-go]')){ e.preventDefault(); closeAll(); showView('shop'); return; }
  if(g('[data-size]')) return pick($('#sizeOpts'),'size','size',g('[data-size]'));
  if(g('[data-var]')) return pick($('#varOpts'),'var','variant',g('[data-var]'));
  if(g('[data-gal]')){ const p=PRODUCTS[+g('[data-gal]').dataset.gal]; $('#zoom').innerHTML=imgTag(p); document.querySelectorAll('.gal img').forEach(i=>i.classList.toggle('on',i===g('[data-gal]'))); return; }
  if(g('#mPlus')){ sel.qty++; return updateModalPrice(); }
  if(g('#mMinus')){ sel.qty=Math.max(1,sel.qty-1); return updateModalPrice(); }
  if(g('#mAdd')){ addToCart(sel.id,sel.size,sel.variant,sel.qty); closeModal(); return openDrawer(); }
  if(g('#mClose') || t===$('#modal')) return closeModal();
  if(g('#goCheckout')) return goCheckout();
});
$('#cartBtn').onclick = openDrawer;
$('#closeDrawer').onclick = $('#overlay').onclick = closeAll;
document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeAll(); });
$('#wishBtn').onclick = ()=>{ filter.wishOnly=true; filter.cat='All'; showView('shop'); renderCatalogue(); $('#catalogue').scrollIntoView({behavior:'smooth'}); };
$('#search').oninput = e=>{ filter.q=e.target.value; filter.wishOnly=false; renderCatalogue(); if(filter.q) $('#catalogue').scrollIntoView({behavior:'smooth'}); };
$('#sort').onchange = e=>{ filter.sort=e.target.value; renderCatalogue(); };
$('#heroShop').onclick = ()=>setCat('All');
$('#heroView').onclick = $('#heroImg').onclick = ()=>openModal(6);
$('#coForm').onsubmit = placeOrder;

/* ---------- 11. INIT ---------- */
const hero = find(6); $('#heroImg').src = img(hero.e);
$('#heroImg').onerror = function(){ this.style.background='linear-gradient(135deg,#6b4226,#2b1a12)'; this.removeAttribute('src'); };
buildNav(); renderAll(); updateCart(); observe();
window.addEventListener('load', ()=>setTimeout(()=>$('#loader').classList.add('hide'), 700));

/* ===== CafeAura 2030: AI + animation layer (runs after script.js) =====
   The "AI" is an on-device recommender (keyword scoring), so it needs no server or API key. */
(function(){
const $ = s => document.querySelector(s);
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* 1. Scroll progress bar + cursor glow */
document.body.insertAdjacentHTML('beforeend','<div id="prog"></div><div id="glow"></div>');
addEventListener('scroll',()=>$('#prog').style.width = scrollY/(document.documentElement.scrollHeight-innerHeight)*100+'%');
if(matchMedia('(pointer:fine)').matches) addEventListener('mousemove',e=>{ const g=$('#glow'); g.style.left=e.clientX+'px'; g.style.top=e.clientY+'px'; });
else $('#glow').remove();
$('.tag').textContent = '2030 edition · AI-curated';

/* 2. Floating coffee-bean particles + 3D hero parallax */
const hero = $('.hero'); hero.insertAdjacentHTML('afterbegin','<canvas id="beans"></canvas>');
const cv = $('#beans'), cx = cv.getContext('2d'); let W, H, mx = .5;
const size = () => { W = cv.width = hero.clientWidth; H = cv.height = hero.clientHeight; };
size(); addEventListener('resize', size);
const beans = Array.from({length:26},()=>({x:Math.random()*2000,y:Math.random()*1000,r:6+Math.random()*12,s:.2+Math.random()*.6,a:Math.random()*6,v:(Math.random()-.5)*.02,d:Math.random()}));
function draw(){
  cx.clearRect(0,0,W,H);
  beans.forEach(b=>{
    b.y -= b.s; b.a += b.v; if(b.y < -20){ b.y = H+20; b.x = Math.random()*W; }
    cx.save(); cx.translate((b.x%W)+(mx-.5)*b.d*40, b.y); cx.rotate(b.a); cx.globalAlpha = .18+.25*b.d;
    cx.fillStyle='#b8893b'; cx.beginPath(); cx.ellipse(0,0,b.r,b.r*.65,0,0,6.3); cx.fill();
    cx.strokeStyle='#2b1a12'; cx.lineWidth=1.5; cx.beginPath(); cx.moveTo(-b.r*.8,0); cx.quadraticCurveTo(0,b.r*.3,b.r*.8,0); cx.stroke(); cx.restore();
  });
  requestAnimationFrame(draw);
}
if(!reduce) draw();
const hi = $('.hero-img'); hi.style.transition='transform .3s';
hero.addEventListener('mousemove',e=>{ const r=hero.getBoundingClientRect(); mx=(e.clientX-r.left)/r.width;
  hi.style.transform=`perspective(900px) rotateY(${(mx-.5)*14}deg) rotateX(${((e.clientY-r.top)/r.height-.5)*-10}deg)`; });
hero.addEventListener('mouseleave',()=>hi.style.transform='');

/* 3. Voice search (Web Speech API – works in Chrome/Edge) */
$('#search').insertAdjacentHTML('afterend','<button class="icon-btn" id="mic" aria-label="Voice search">🎙</button>');
$('#mic').onclick = ()=>{
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!SR) return toast('Voice search is not supported in this browser');
  const r = new SR(); r.lang='en-IN'; $('#mic').classList.add('live'); toast('Listening…');
  r.onresult = e=>{ const s=$('#search'); s.value=e.results[0][0].transcript; s.dispatchEvent(new Event('input')); };
  r.onend = ()=>$('#mic').classList.remove('live'); r.onerror = ()=>toast('Could not hear you. Try again.'); r.start();
};

/* 4. The recommender: scores every product against the words in a request */
function recommend(q, n=3){
  q = q.toLowerCase(); const has = re => re.test(q);
  const m = q.match(/(?:under|below|less than|within|upto|up to)\s*(?:₹|rs\.?|inr)?\s*(\d+)/);
  const cap = m ? +m[1] : (has(/cheap|budget|affordable/) ? 250 : 1e9);
  return PRODUCTS.filter(p=>p.p<=cap).map(p=>{
    const t = (p.name+' '+p.d).toLowerCase(); let s = p.r/5 + p.pop/200;
    if(has(/cold|iced|ice|summer|chill|refresh/) && p.cat==='Cold Coffee') s+=3;
    if(has(/hot|warm|winter|cozy|cosy|rain/) && ['Hot Coffee','Tea'].includes(p.cat)) s+=3;
    if(has(/strong|bold|energi|wake|focus|study|work|caffeine/) && /espresso|bold|reserve|malabar|cold brew|shot/.test(t)) s+=3;
    if(has(/sweet|dessert|cake|chocolate|treat|sugar/) && (['Desserts','Bakery'].includes(p.cat)||/chocolate|caramel|vanilla/.test(t))) s+=3;
    if(has(/tea|chai/) && p.cat==='Tea') s+=4;
    if(has(/bean|home|brew|grind/) && p.cat==='Premium Coffee Beans') s+=4;
    if(has(/gift|present|birthday/) && ['Cafe Merchandise','Premium Coffee Beans'].includes(p.cat)) s+=3;
    if(has(/snack|hungry|eat|breakfast|food/) && ['Bakery','Snacks'].includes(p.cat)) s+=3;
    q.split(/\W+/).forEach(w=>{ if(w.length>3 && t.includes(w)) s+=1; });
    return {p,s};
  }).sort((a,b)=>b.s-a.s).slice(0,n).map(x=>x.p);
}
const recHTML = list => list.map(p=>`<div class="rec">${imgTag(p)}<div><b>${p.name}</b><br>${money(p.p)}</div><button class="btn sm" data-add="${p.id}">Add</button><button class="lnk" data-open="${p.id}">View</button></div>`).join('');

/* 5. Aura AI chat */
document.body.insertAdjacentHTML('beforeend',`<button class="ai-fab" id="aiFab">✦ Ask Aura AI</button>
 <div class="ai-panel" id="aiPanel" aria-hidden="true"><div class="ai-head"><b>Aura AI</b><small>Your on-device barista</small><button id="aiX" aria-label="Close">✕</button></div>
 <div class="ai-msgs" id="aiMsgs"></div>
 <div class="ai-chips">${['Something strong','Cold and sweet','Gift under ₹700','Tea for a rainy day'].map(c=>`<button>${c}</button>`).join('')}</div>
 <form id="aiForm"><input id="aiIn" placeholder="e.g. strong coffee under ₹300" autocomplete="off"><button class="btn sm">Send</button></form></div>`);
function say(html, who){ const d=document.createElement('div'); d.className='msg '+who; d.innerHTML=html; $('#aiMsgs').appendChild(d); $('#aiMsgs').scrollTop=1e5; return d; }
function ask(q){
  q = q.trim(); if(!q) return; say(esc(q),'user');
  const typing = say('<span class="dots"><i></i><i></i><i></i></span>','bot');
  setTimeout(()=>{
    typing.remove();
    if(/coupon|discount|offer|deal/i.test(q)) say('Use <b>AURA10</b> for 10% off, <b>WELCOME20</b> for 20% off orders above ₹500, or <b>COFFEE50</b> for ₹50 off. Apply them in your cart.','bot');
    else if(/^(hi|hello|hey|namaste)\b/i.test(q)) say('Hello! Tell me your mood, taste or budget and I’ll pick for you.','bot');
    else say(`Here are my top picks for “${esc(q)}”:${recHTML(recommend(q))}`,'bot');
  }, reduce?0:700);
}
let greeted = false;
const toggleAI = open => { $('#aiPanel').classList.toggle('open',open); $('#aiPanel').setAttribute('aria-hidden',!open);
  if(open && !greeted){ greeted=true; const h=new Date().getHours();
    say(`${h<12?'Good morning':h<18?'Good afternoon':'Good evening'}! I’m Aura AI. Ask me for something like <i>“strong coffee under ₹300”</i> and I’ll recommend products.`,'bot'); } };
$('#aiFab').onclick = ()=>toggleAI(!$('#aiPanel').classList.contains('open'));
$('#aiX').onclick = ()=>toggleAI(false);
$('#aiForm').onsubmit = e=>{ e.preventDefault(); ask($('#aiIn').value); $('#aiIn').value=''; };
document.querySelector('.ai-chips').onclick = e=>{ if(e.target.tagName==='BUTTON') ask(e.target.textContent); };

/* 6. "Aura Picks" – mood chips, or "because you viewed…" once the shopper has browsed */
const MOODS = {'⚡ Energise':'strong bold energy','🌿 Chill':'cold chill iced','🍰 Sweet tooth':'sweet dessert chocolate','☕ Slow morning':'hot breakfast','🎁 Gift':'gift'};
$('#g-trending').closest('section').insertAdjacentHTML('beforebegin',`<section class="row reveal" id="picks"><h2 id="picksT"></h2>
  <div class="chips" id="moods"><button data-mood="you">✦ For you</button>${Object.keys(MOODS).map(k=>`<button data-mood="${k}">${k}</button>`).join('')}</div><div class="grid" id="g-picks"></div></section>`);
let mode = 'you';
const views = () => { try { return JSON.parse(localStorage.getItem('ca_views')) || []; } catch { return []; } };
function refreshPicks(){
  let list, title; const v = views();
  if(mode==='you' && v.length){
    const cats = new Set(v.map(id=>find(id).cat));
    list = PRODUCTS.filter(p=>cats.has(p.cat) && !v.includes(p.id)).sort((a,b)=>b.pop-a.pop).slice(0,4);
    title = `Because you viewed ${find(v[0]).name}`;
    if(list.length<4) list = list.concat(recommend('strong bold energy',8).filter(p=>!list.includes(p)&&!v.includes(p.id))).slice(0,4);
  } else { const k = MOODS[mode] ? mode : '⚡ Energise'; list = recommend(MOODS[k],4); title = 'Aura Picks · '+k; }
  $('#picksT').textContent = title; fillGrid('#g-picks', list);
  document.querySelectorAll('[data-mood]').forEach(b=>b.classList.toggle('on', b.dataset.mood===mode));
}
$('#moods').onclick = e=>{ const b=e.target.closest('[data-mood]'); if(b){ mode=b.dataset.mood; refreshPicks(); } };
/* Hook into existing functions: remember viewed products, keep hearts in sync, add cart nudges */
const _open = window.openModal;
window.openModal = function(id, page){ localStorage.setItem('ca_views', JSON.stringify([id,...views().filter(x=>x!==id)].slice(0,8))); const r=_open(id,page); refreshPicks(); return r; };
const _all = window.renderAll; window.renderAll = function(){ _all(); refreshPicks(); };

/* 7. Smart cart: animated free-shipping bar + one pairing suggestion */
const _upd = window.updateCart;
window.updateCart = function(){
  _upd(); const b = $('#drawerBody'); if(!cart.length || !b) return;
  const net = subtotal()-discount(), left = Math.max(0, 999-net);
  const ids = cart.map(l=>l.id), cats = new Set(cart.map(l=>find(l.id).cat));
  const open = PRODUCTS.filter(p=>!ids.includes(p.id));
  const pair = open.find(p=>!cats.has(p.cat) && p.tags.includes('best')) || open[0];
  b.insertAdjacentHTML('beforeend',`<div class="ship">${left?`Add <strong>${money(left)}</strong> more for free shipping`:'🎉 Free shipping unlocked'}<i><b data-w="${Math.min(100,net/999*100)}" style="width:0"></b></i></div>
    ${pair?`<div class="nudge">Pairs well with your order${recHTML([pair])}</div>`:''}`);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{ const bar=b.querySelector('b[data-w]'); if(bar) bar.style.width=bar.dataset.w+'%'; }));
};
refreshPicks(); observe(); updateCart();
})();

/* ===== 3D layer: rotating image rings + 3D product image tilt =====
   ring3D() places cards around a circle with CSS 3D transforms and spins them with JS.
   Drag to rotate, click a card to open it. */
(function(){
const $ = s => document.querySelector(s);
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
const small = innerWidth < 900;

function ring3D(host, items, w, h, R, speed){
  host.innerHTML = `<div class="r3d" style="width:${w}px;height:${h}px">` + items.map((it,i)=>
    `<div class="face" data-i="${i}" style="width:${w}px;height:${h}px;transform:rotateY(${i*360/items.length}deg) translateZ(${R}px)">${it.html}</div>`).join('') + '</div>';
  const r = host.firstChild; let a = 0, a0 = 0, sx = 0, drag = false, moved = 0;
  host.addEventListener('pointerdown', e=>{ drag = true; sx = e.clientX; a0 = a; moved = 0; });
  addEventListener('pointermove', e=>{ if(drag){ a = a0 + (e.clientX-sx)*.4; moved = Math.abs(e.clientX-sx); } });
  addEventListener('pointerup', ()=>drag = false);
  host.addEventListener('click', e=>{ const f = e.target.closest('.face'); if(f && moved < 6) items[+f.dataset.i].go(); });
  (function tick(){
    if(host.offsetParent !== null){ if(!drag && !reduce) a += speed; r.style.transform = `rotateX(-8deg) rotateY(${a}deg)`; }
    requestAnimationFrame(tick);
  })();
}
const card = p => `<div class="f3">${imgTag(p)}<span><b>${p.name}</b><br>${money(p.p)}</span></div>`;

/* Hero: 6 featured products orbiting in 3D */
const heroHost = document.createElement('div'); heroHost.className = 'scene';
$('.hero-img').appendChild(heroHost);
ring3D(heroHost, [6,4,1,12,8,15].map(id=>{ const p = find(id); return {html:card(p), go:()=>openModal(id,true)}; }),
       small?120:170, small?160:215, small?125:190, .35);

/* Showcase: one card per category – click to filter the shop */
$('#picks').insertAdjacentHTML('beforebegin', `<section class="row showcase reveal"><h2>Explore in 3D</h2><p>Drag to spin · tap a category to shop it</p><div class="scene" id="catScene"></div></section>`);
ring3D($('#catScene'), CATS.map(c=>{ const p = PRODUCTS.find(x=>x.cat===c); return {html:`<div class="f3">${imgTag(p,c)}<span><b>${c}</b></span></div>`, go:()=>setCat(c)}; }),
       small?130:210, small?170:260, small?190:300, .25);
observe();

/* Product page image: tilts in 3D following the cursor (zoom still works) */
document.addEventListener('mousemove', e=>{
  const z = e.target.closest?.('#zoom'); if(!z) return;
  const r = z.getBoundingClientRect();
  z.style.transform = `perspective(800px) rotateY(${((e.clientX-r.left)/r.width-.5)*14}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*14}deg)`;
});
document.addEventListener('mouseout', e=>{ const z = e.target.closest?.('#zoom'); if(z && !z.contains(e.relatedTarget)) z.style.transform = ''; });
})();