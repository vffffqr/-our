/* ===== Дані ===== */
/* Щоб показати власне фото, додайте до товару поле img: "images/meridian.jpg" */
const PRODUCTS = [
  {id:1, brand:"Aurelian",        name:"Meridian 40",     price:8900,  dial:"#0F2A22", rim:"#C9A96A", strap:"#2B1D14", spec:"Автопідзавод · 40 мм · золото 18K"},
  {id:2, brand:"Aurelian",        name:"Perpetua Moon",   price:18400, dial:"#1B2A4A", rim:"#D8D8D4", strap:"#111827", spec:"Фази місяця · 39 мм · платина"},
  {id:3, brand:"Maison Vétrel",   name:"Opaline",         price:12700, dial:"#E9E4D8", rim:"#B88F5A", strap:"#6B3F2A", spec:"Ручний завод · 36 мм · рожеве золото"},
  {id:4, brand:"Maison Vétrel",   name:"Tourbillon Noir", price:46500, dial:"#0B0B0C", rim:"#C9A96A", strap:"#0B0B0C", spec:"Турбійон · 42 мм · титан"},
  {id:5, brand:"Kestrel & Voss",  name:"Abyss 300",       price:6200,  dial:"#12395C", rim:"#B8BEC2", strap:"#B8BEC2", spec:"Дайвер · 300 м · сталь"},
  {id:6, brand:"Kestrel & Voss",  name:"Chronos GMT",     price:9800,  dial:"#3A3F44", rim:"#B8BEC2", strap:"#2B2E31", spec:"GMT · 41 мм · кераміка"},
  {id:7, brand:"Halden",          name:"Skeleton Reserve",price:27900, dial:"#6E4A2C", rim:"#C9A96A", strap:"#3B2616", spec:"Скелетон · 41 мм · 80 год запасу ходу"},
  {id:8, brand:"Halden",          name:"Alpine Perpetual",price:33200, dial:"#DDE3E1", rim:"#8E979A", strap:"#2F3B3A", spec:"Вічний календар · 40 мм · сталь"}
];

/* ===== Допоміжне ===== */
const $ = (s, r=document) => r.querySelector(s);
const money = n => "$" + n.toLocaleString("en-US");

function watchSVG(p, live=false){
  const k = "g" + (p.id || "live");
  const day = live ? new Date().getDate() : 14;
  const ticks = [...Array(60)].map((_,i)=>{
    const big = i%5===0, a = i*6;
    return `<line x1="100" y1="${big?55:57}" x2="100" y2="60" stroke="${p.rim}" stroke-width="${big?2.4:.7}" transform="rotate(${a} 100 130)"/>`;
  }).join("");
  const hh = live ? "" : `transform="rotate(305 100 130)"`, mh = live ? "" : `transform="rotate(60 100 130)"`;
  const holes = [222,234,246].map(y=>`<circle cx="100" cy="${y}" r="2.6" fill="#000" opacity=".45"/>`).join("");
  return `<svg viewBox="0 0 200 260" role="img" aria-label="${p.brand} ${p.name}">
  <defs>
    <linearGradient id="${k}s" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset=".5" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>
    <linearGradient id="${k}c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>
    <radialGradient id="${k}d" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>
    <filter id="${k}f" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-opacity=".35"/></filter>
  </defs>
  <rect x="76" y="0" width="48" height="260" rx="10" fill="${p.strap}"/>
  <rect x="76" y="0" width="48" height="260" rx="10" fill="url(#${k}s)"/>
  <line x1="82" y1="0" x2="82" y2="260" stroke="${p.rim}" stroke-opacity=".45" stroke-width=".8" stroke-dasharray="3 3"/>
  <line x1="118" y1="0" x2="118" y2="260" stroke="${p.rim}" stroke-opacity=".45" stroke-width=".8" stroke-dasharray="3 3"/>
  ${holes}
  <g filter="url(#${k}f)">
    <rect x="180" y="123" width="11" height="14" rx="2.5" fill="${p.rim}"/>
    <rect x="180" y="123" width="11" height="14" rx="2.5" fill="url(#${k}c)"/>
    <circle cx="100" cy="130" r="82" fill="${p.rim}"/>
    <circle cx="100" cy="130" r="82" fill="url(#${k}c)"/>
  </g>
  <circle cx="100" cy="130" r="74" fill="${p.dial}"/>
  <circle cx="100" cy="130" r="74" fill="url(#${k}d)"/>
  ${ticks}
  <text x="100" y="82" text-anchor="middle" font-family="Georgia,serif" font-size="8.5" letter-spacing="1.6" fill="${p.rim}">${p.brand.toUpperCase()}</text>
  <text x="100" y="164" text-anchor="middle" font-family="Georgia,serif" font-size="5" letter-spacing="1.4" fill="${p.rim}" opacity=".8">AUTOMATIC · SWISS MADE</text>
  <rect x="138" y="123" width="17" height="13" fill="#F4F2EC" stroke="${p.rim}" stroke-width="1"/>
  <text x="146.5" y="133" text-anchor="middle" font-family="Arial,sans-serif" font-size="9" fill="#1a1a1a">${day}</text>
  <line class="hh" x1="100" y1="130" x2="100" y2="88" stroke="${p.rim}" stroke-width="4.5" stroke-linecap="round" ${hh}/>
  <line class="mh" x1="100" y1="130" x2="100" y2="66" stroke="${p.rim}" stroke-width="3" stroke-linecap="round" ${mh}/>
  ${live?`<line class="sh" x1="100" y1="144" x2="100" y2="60" stroke="#C0392B" stroke-width="1.4"/>`:""}
  <circle cx="100" cy="130" r="4.5" fill="${p.rim}"/><circle cx="100" cy="130" r="1.6" fill="${p.dial}"/>
  <path d="M38 112 A68 68 0 0 1 112 58 L100 130 Z" fill="#fff" opacity=".07"/>
</svg>`;
}

/* Фото береться з images/<id>.jpg (або з поля img). Якщо файлу немає, малюється SVG */
function art(p){
  const src = p.img || `images/${p.id}.jpg`;
  return `<img src="${src}" alt="${p.brand} ${p.name}" loading="lazy" onerror="this.outerHTML=watchSVG(PRODUCTS.find(x=>x.id===${p.id}))">`;
}

/* ===== Кошик (localStorage) ===== */
const Cart = {
  get(){ try{ return JSON.parse(localStorage.getItem("cart")) || []; }catch{ return []; } },
  save(c){ try{ localStorage.setItem("cart", JSON.stringify(c)); }catch{} updateBadge(); },
  add(id){
    const c = this.get(), it = c.find(x=>x.id===id);
    it ? it.qty++ : c.push({id, qty:1});
    this.save(c);
    const p = PRODUCTS.find(x=>x.id===id);
    toast(`Додано в кошик: ${p.name}`);
  },
  change(id, d){
    let c = this.get(); const it = c.find(x=>x.id===id);
    if(it){ it.qty += d; if(it.qty<1) c = c.filter(x=>x.id!==id); }
    this.save(c);
  },
  remove(id){ this.save(this.get().filter(x=>x.id!==id)); },
  clear(){ this.save([]); },
  count(){ return this.get().reduce((s,x)=>s+x.qty,0); },
  total(){ return this.get().reduce((s,x)=>s + x.qty*PRODUCTS.find(p=>p.id===x.id).price, 0); }
};

function updateBadge(){ document.querySelectorAll(".badge").forEach(b=>b.textContent = Cart.count()); }

function toast(msg){
  let t = $(".toast");
  if(!t){ t = document.createElement("div"); t.className = "toast"; t.setAttribute("role","status"); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(()=>t.classList.remove("show"), 2000);
}

function cardHTML(p){
  return `<article class="card">
    <div class="art">${art(p)}</div>
    <div class="info">
      <span class="brand">${p.brand}</span>
      <h3>${p.name}</h3>
      <p class="spec">${p.spec}</p>
      <p class="price">${money(p.price)}</p>
      <button class="btn dark small" data-add="${p.id}">Додати в кошик</button>
    </div></article>`;
}

document.addEventListener("click", e=>{
  const b = e.target.closest("[data-add]");
  if(b) Cart.add(+b.dataset.add);
});

/* ===== Головна ===== */
function initHome(){
  $("#featured").innerHTML = PRODUCTS.slice(0,4).map(cardHTML).join("");
  const dial = $("#liveDial");
  dial.innerHTML = watchSVG({brand:"Aurelian", dial:"#12362C", rim:"#C9A96A", strap:"#2B1D14", name:"Живий циферблат"}, true);
  const hh = $(".hh",dial), mh = $(".mh",dial), sh = $(".sh",dial), label = $("#liveTime");
  const tick = () => {
    const d = new Date(), s = d.getSeconds(), m = d.getMinutes() + s/60, h = (d.getHours()%12) + m/60;
    hh.setAttribute("transform", `rotate(${h*30} 100 130)`);
    mh.setAttribute("transform", `rotate(${m*6} 100 130)`);
    sh.setAttribute("transform", `rotate(${s*6} 100 130)`);
    label.textContent = d.toLocaleTimeString("uk-UA");
  };
  tick(); setInterval(tick, 1000);
}

/* ===== Каталог ===== */
function initCatalog(){
  const grid = $("#grid"), chips = $("#chips"), search = $("#search"), sort = $("#sort");
  const brands = ["Усі", ...new Set(PRODUCTS.map(p=>p.brand))];
  let brand = "Усі";
  chips.innerHTML = brands.map(b=>`<button class="chip" aria-pressed="${b===brand}">${b}</button>`).join("");
  chips.addEventListener("click", e=>{
    const c = e.target.closest(".chip"); if(!c) return;
    brand = c.textContent;
    chips.querySelectorAll(".chip").forEach(x=>x.setAttribute("aria-pressed", x===c));
    render();
  });
  function render(){
    const q = search.value.trim().toLowerCase();
    let list = PRODUCTS.filter(p => (brand==="Усі"||p.brand===brand) && (p.name+" "+p.brand).toLowerCase().includes(q));
    if(sort.value==="asc") list.sort((a,b)=>a.price-b.price);
    if(sort.value==="desc") list.sort((a,b)=>b.price-a.price);
    grid.innerHTML = list.length ? list.map(cardHTML).join("") : `<p class="empty">Нічого не знайдено. Змініть пошук або оберіть іншого виробника.</p>`;
  }
  search.addEventListener("input", render); sort.addEventListener("change", render);
  render();
}

/* ===== Кошик ===== */
function initCart(){
  const list = $("#items"), box = $("#cartBox"), form = $("#checkout");
  function render(){
    const c = Cart.get();
    if(!c.length){
      box.innerHTML = `<div class="empty"><p>Кошик порожній.</p><p style="margin-top:16px"><a class="btn dark" href="catalog.html">Перейти до каталогу</a></p></div>`;
      return;
    }
    list.innerHTML = c.map(it=>{
      const p = PRODUCTS.find(x=>x.id===it.id);
      return `<div class="row">
        <div class="thumb">${art(p)}</div>
        <div><span class="brand">${p.brand}</span><h3>${p.name}</h3><button class="link" data-rm="${p.id}">Видалити</button></div>
        <div class="qty"><button data-d="-1" data-id="${p.id}" aria-label="Менше">−</button><span>${it.qty}</span><button data-d="1" data-id="${p.id}" aria-label="Більше">+</button></div>
        <strong>${money(p.price*it.qty)}</strong></div>`;
    }).join("");
    $("#sub").textContent = money(Cart.total());
    $("#tot").textContent = money(Cart.total());
  }
  list.addEventListener("click", e=>{
    const d = e.target.closest("[data-d]"), r = e.target.closest("[data-rm]");
    if(d) Cart.change(+d.dataset.id, +d.dataset.d);
    if(r) Cart.remove(+r.dataset.rm);
    if(d||r) render();
  });
  form.addEventListener("submit", e=>{
    e.preventDefault();
    const name = form.name.value.trim();
    Cart.clear();
    box.innerHTML = `<div class="done"><h2>Дякуємо, ${name}!</h2><p>Замовлення прийнято. Ми зателефонуємо вам для підтвердження доставки.</p><p style="margin-top:20px"><a class="btn dark" href="catalog.html">Продовжити покупки</a></p></div>`;
  });
  render();
}

/* ===== Старт ===== */
document.addEventListener("DOMContentLoaded", ()=>{
  updateBadge();
  const page = document.body.dataset.page;
  if(page==="home") initHome();
  if(page==="catalog") initCatalog();
  if(page==="cart") initCart();
});
