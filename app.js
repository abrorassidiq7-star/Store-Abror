const PRODUCTS = [
  { id:"p1", name:"Docmart Slip on",  price:99999, image:"https://tajukrakyat.com/wp-content/uploads/2024/02/53bb511f629f2cb78aaa166c4b3a75ae.jpg" },
  { id:"p2", name:"Convers Chuck Taylor",  price:99999, image:"https://tse2.mm.bing.net/th/id/OIP.SsOA_cL5f4kpRFxXv9QhjwHaHa?pid=Api&P=0&h=180"},
  { id:"p3", name:"Ventela low Putih",  price:99999, image:"https://d2k52l910ymyzx.cloudfront.net/blog/wp-content/uploads/2020/11/26123259/gudangventela_124646017_820646835432806_6703998581866251577_n.jpg"},
  { id:"p4", name:"Jaket Kulit Coklat Pria",  price:99999, image:"https://tse3.mm.bing.net/th/id/OIP.XWblDtTGrwf_fU7PCb4VHwHaHa?pid=Api&P=0&h=180"},
  { id:"p5", name:"Nike Air Putih",  price:99999, image:"https://2.bp.blogspot.com/-0XOQuM9f7vM/WRTMKQ3zxGI/AAAAAAAAB78/xhhlfUvdsxssElSlGzhSz57aprzYpnhqwCLcB/s1600/sepatu-nike-wanita-f5c.jpg"},
  { id:"p6", name:"Denim Jack Label",  price:99999, image:"https://images.tokopedia.net/img/cache/500-square/VqbcmM/2023/1/26/b383a586-a06e-4977-8de0-ec57e8e33cc9.jpg"},
  { id:"p7", name:"Sepatu Formal Pria Hitam",  price:99999, image:"https://lzd-img-global.slatic.net/g/p/f4f9c6298d8953ed0523cfc986b2f59f.jpg_720x720q80.jpg"},
  { id:"p8", name:"Denim Blue",  price:99999, image:"https://cf.shopee.co.id/file/4677e1dc9282f6d97940527f9e7a28d9"},
  { id:"p9", name:"Sepatu Gunung Eiger",  price:99999, image:"https://media.karousell.com/media/photos/products/2022/1/22/sepatu_gunung_eiger_pollock_20_1642832687_08490f0c_progressive.jpg"},
  { id:"p10", name:"Warrior Classic Blue",  price:99999, image:"https://www.sepatukodachi.com/wp-content/uploads/2007/06/sepatu-warrior-classic-hc-high-biru-turkis.jpg"},
  { id:"p11", name:"Jeans Blue",  price:99999, image:"https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/101/MTA-66475154/oem_celan_levis_sobek_emblem_-_celana_jeans_sobek_-_celana_sobek_pria_full01_dt1q42hj.jpg"},
  { id:"p12", name:"Topi Oorlando Black Original",  price:99999, image:"https://down-id.img.susercontent.com/file/f4e48acadaba21f5cbad5ffc9a282603"},
   { id:"p13", name:"Sendal Pakalolo",  price:99999, image:"https://cf.shopee.co.id/file/sg-11134201-23010-4g41u0dxdumva7"},
  { id:"p14", name:"Nike Running",  price:99999, image:"https://cf.shopee.co.id/file/7070fc20ce5be0a1a2e9578613ee173b"},
  { id:"p15", name:"Celana Dasar Colat",  price:99999, image:"https://images.tokopedia.net/img/cache/500-square/VqbcmM/2021/9/1/29603f91-7f7a-4834-8401-35a59b241a21.jpg"},
  { id:"p16", name:"Adidas Predator",  price:99999, image:"https://id-test-11.slatic.net/p/47473261060bbb3f9a4de55d602d1506.jpg"},
  { id:"p18", name:"VR45ZX Rachel Boots Oxford",  price:99999, image:"https://cf.shopee.co.id/file/65ed5e99690bd9b231babfb67b1d1442"},
  { id:"p19", name:"Sepatu Formal Pria",  price:99999, image:"https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/78/MTA-21026111/reyl_man_sepatu_formal_pria_kerja_kantor_oxford_original_full01_be75fe0d.jpg"},
  { id:"p20", name:"Celana Dasar Hitam",  price:99999, image:"https://tse4.mm.bing.net/th/id/OIP.-37igaY7hn7fzh2Mw6W5wQHaHa?pid=Api&P=0&h=180"},
  { id:"p21", name:"Docmart High Pantofel",  price:99999, image:"https://lzd-img-global.slatic.net/g/p/054b2352f2cce9b846d0589f9dcd5b0d.jpg_720x720q80.jpg"},

];

/* === Elemen DOM === */
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const emptyState  = document.getElementById("emptyState");
const cartItems   = document.getElementById("cartItems");
const cartTotal   = document.getElementById("cartTotal");
const clearCartBtn= document.getElementById("clearCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");
const themeToggle = document.getElementById("themeToggle");

/* === State === */
const state = {
  query: "",
  cart: load("bongs_cart", []),
  theme: load("bongs_theme", "auto")
};

/* === Init === */
renderProducts(PRODUCTS);
applySearch();
updateCartUI();
applyThemeOnLoad();

/* === Event Listeners === */
searchInput.addEventListener("input", e=>{
  state.query = e.target.value.toLowerCase();
  applySearch();
});
clearCartBtn.addEventListener("click", ()=>{
  state.cart = []; save("bongs_cart", state.cart); updateCartUI();
});
checkoutBtn.addEventListener("click", ()=>{
  if(state.cart.length===0){ alert("Keranjang masih kosong."); return; }
  alert("Terima kasih! Pesanan Anda diproses (demo) 🙌");
  state.cart = []; save("bongs_cart", state.cart); updateCartUI();
});
themeToggle.addEventListener("change", ()=>{
  const dark = themeToggle.checked;
  document.body.classList.toggle("dark", dark);
  save("bongs_theme", dark?"dark":"light");
});

/* === Fungsi Produk === */
function renderProducts(list){
  productGrid.innerHTML = "";
  list.forEach(p=>{
    const card=document.createElement("article");
    card.className="card";
    card.innerHTML=`
      <div class="thumb"><img src="${p.image}" alt="${p.name}" /></div>
      <div class="content">
        <h3>${p.name}</h3>
        <p class="price">${formatIDR(p.price)}</p>
        <div class="actions">
          <button class="primary" data-add="${p.id}">Tambah ke Keranjang</button>
        </div>
      </div>`;
    productGrid.appendChild(card);
  });
  productGrid.querySelectorAll("[data-add]").forEach(btn=>{
    btn.addEventListener("click", ()=> addToCart(btn.dataset.add));
  });
}
function applySearch(){
  const f=PRODUCTS.filter(p=>p.name.toLowerCase().includes(state.query));
  renderProducts(f); emptyState.hidden=f.length!==0;
}

/* === Fungsi Keranjang === */
function addToCart(id){
  const p=PRODUCTS.find(x=>x.id===id);
  const item=state.cart.find(x=>x.id===id);
  if(item) item.qty++; else state.cart.push({...p, qty:1});
  save("bongs_cart",state.cart); updateCartUI();
}
function removeFromCart(id){
  state.cart=state.cart.filter(x=>x.id!==id);
  save("bongs_cart",state.cart); updateCartUI();
}
function changeQty(id,delta){
  const it=state.cart.find(x=>x.id===id);
  if(!it)return; it.qty=Math.max(1,it.qty+delta);
  save("bongs_cart",state.cart); updateCartUI();
}
function updateCartUI(){
  cartItems.innerHTML="";
  if(state.cart.length===0){
    cartItems.innerHTML="<p class='empty'>Keranjang kosong.</p>";
  } else {
    state.cart.forEach(it=>{
      const el=document.createElement("div");
      el.className="cart-item";
      el.innerHTML=`
        <img src="${it.image}" alt="${it.name}" />
        <div>
          <h4>${it.name}</h4>
          <div class="qty">
            <button data-dec="${it.id}">−</button>
            <span>${it.qty}</span>
            <button data-inc="${it.id}">+</button>
          </div>
          <small>${formatIDR(it.price)} / item</small>
        </div>
        <button class="remove" data-remove="${it.id}">Hapus</button>`;
      cartItems.appendChild(el);
    });
    cartItems.querySelectorAll("[data-dec]").forEach(b=>b.onclick=()=>changeQty(b.dataset.dec,-1));
    cartItems.querySelectorAll("[data-inc]").forEach(b=>b.onclick=()=>changeQty(b.dataset.inc,1));
    cartItems.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>removeFromCart(b.dataset.remove));
  }
  const total=state.cart.reduce((a,c)=>a+c.price*c.qty,0);
  cartTotal.textContent=formatIDR(total);
}

/* === Theme === */
function applyThemeOnLoad(){
  const pref=state.theme;
  const dark=pref==="dark"||(pref==="auto"&&window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.body.classList.toggle("dark",dark);
  themeToggle.checked=dark;
}

/* === Utils === */
function save(k,v){localStorage.setItem(k,JSON.stringify(v));}
function load(k,f){try{return JSON.parse(localStorage.getItem(k))??f;}catch{return f;}}
function formatIDR(n){return new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);}
function placeholder(t){
  const bg="EEF2FF",fg="1F2937";
  const svg=encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'>
    <rect width='100%' height='100%' fill='#${bg}'/>
    <text x='200' y='150' font-size='28' font-family='sans-serif' fill='#${fg}' text-anchor='middle' dominant-baseline='middle'>${t}</text>
  </svg>`);
  return`data:image/svg+xml;utf8,${svg}`;
}
