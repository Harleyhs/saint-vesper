const products = [
  {id:'zip',name:'Fallen Angel Zip Up',category:'Hoodies',price:49.99,image:'fallen angel zip up.png',page:'Fallen angel zip up.html',description:'A heavyweight black zip-up with an intricate Fallen Angel back graphic and a subtle Saint Vesper chest mark.'},
  {id:'trousers',name:'Fallen Angel Trousers',category:'Trousers',price:39.99,image:'fallen angel trousers.png',page:'fallen angel trousers.html',description:'Black Fallen Angel trousers designed to pair with the zip-up. A statement piece from the same collection.'}
];
const money = n => '£' + n.toFixed(2);
const icons = {
  menu:'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
  bag:'<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M5 8h14l1 13H4L5 8zM9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  arrow:'<span aria-hidden="true">→</span>'
};
const home = 'saint vesper.html';
const catalog = 'catalog.html';
const app = document.getElementById('app');
const page = document.body.dataset.page;
function readBag(){
  try{
    const saved = JSON.parse(localStorage.getItem('saintVesperBag') || '[]');
    return Array.isArray(saved) ? saved.filter(x=>products.some(p=>p.id===x.id) && ['S','M','L','XL'].includes(x.size) && Number.isInteger(x.qty) && x.qty>0 && x.qty<=99) : [];
  }catch{return []}
}
function saveBag(bag){localStorage.setItem('saintVesperBag',JSON.stringify(bag));updateCount()}
function updateCount(){
  const el=document.querySelector('.bag-count');
  if(el) el.textContent=readBag().reduce((n,x)=>n+x.qty,0);
}
function header(){
  return `<div class="announcement">Saint Vesper · Fallen Angel Collection</div>
  <header class="site-header"><div class="header-left">
  <button class="icon-button mobile-menu" id="menu-open" aria-label="Open navigation" aria-haspopup="dialog">${icons.menu}</button>
  <nav class="desktop-nav" aria-label="Main navigation"><a class="nav-link" href="${home}">Home</a><a class="nav-link" href="${catalog}">Catalog</a><a class="nav-link" href="collections.html">Collections</a></nav></div>
  <a class="wordmark brand-lockup" href="${home}"><img src="vesper-ornament.svg" alt="">Saint Vesper</a>
  <div class="header-right"><a class="bag-link" href="bag.html" aria-label="Shopping bag">${icons.bag}<span class="micro bag-label">Bag</span><span class="bag-count">0</span></a></div></header>
  <dialog class="menu-dialog" id="menu-dialog"><div class="dialog-top"><span class="eyebrow">Explore</span><button class="icon-button" id="menu-close" aria-label="Close navigation">✕</button></div>
  <nav aria-label="Shop navigation"><a href="${home}">Home</a><a href="${catalog}">Catalog</a><span class="menu-label">Collections</span><a href="collections.html">All Collections</a><a class="sub-link" href="collections.html?collection=Fallen%20Angel">Fallen Angel</a><span class="menu-label">Shop by category</span><a href="catalog.html?category=Hoodies">Hoodies</a><a href="catalog.html?category=Trousers">Trousers</a><a href="catalog.html?category=Shirts">Shirts</a><a href="bag.html">Shopping Bag</a></nav></dialog>`;
}
function footer(){return `<footer class="site-footer"><a class="wordmark" href="${home}">Saint Vesper</a><span>Luxury without the expense.</span><span>© ${new Date().getFullYear()} Saint Vesper</span></footer>`}
function card(p,i){
  return `<a class="product-card" href="${p.page}"><div class="card-image"><span class="card-index">NO. 0${i+1}</span><img src="${p.image}" alt="${p.name}" loading="lazy"></div>
  <div class="card-info"><h3>${p.name}</h3><span class="price">${money(p.price)}</span></div></a>`;
}
function homePage(){
  return `<main class="minimal-home"><img class="home-ornament" src="vesper-ornament.svg" alt=""><h1>Saint Vesper</h1>
  <p>Luxury without the expense.</p><a class="action secondary" href="${catalog}">Explore catalog ${icons.arrow}</a></main>`;
}
function collectionsPage(){
  return `<main class="wrap page"><div class="eyebrow">Saint Vesper</div><h1 class="page-title">Collections</h1>
  <div class="collection-list"><a class="collection-entry" href="collections.html?collection=Fallen%20Angel"><span class="micro">01</span><h2>Fallen Angel</h2><span>→</span></a></div><div id="collection-products"></div></main>`;
}
function setupCollections(){
  const selected=new URLSearchParams(location.search).get('collection');
  if(selected==='Fallen Angel'){
    document.querySelector('.collection-list').hidden=true;
    document.querySelector('.page-title').textContent='Fallen Angel';
    document.getElementById('collection-products').innerHTML=`<p><a class="text-link" href="collections.html">← All collections</a></p><section class="collection"><div class="product-grid">${products.map(card).join('')}</div></section>`;
  }
}
function catalogPage(){
  return `<main class="wrap page"><div class="eyebrow">Saint Vesper / Shop</div><h1 class="page-title">The Catalog</h1>
  <div class="catalog-tools"><div class="filters" aria-label="Filter by category">${['All','Hoodies','Trousers','Shirts'].map(c=>`<button class="filter" data-category="${c}" aria-pressed="false">${c}</button>`).join('')}</div>
  <div class="tool-controls"><input class="catalog-search" id="search" type="search" placeholder="Search pieces" aria-label="Search pieces">
  <label><span class="micro">Sort </span><select id="sort" aria-label="Sort products"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label></div></div>
  <div class="product-grid" id="catalog-grid"></div></main>`;
}
function setupCatalog(){
  const cats=['All','Hoodies','Trousers','Shirts'];
  const requested=new URLSearchParams(location.search).get('category');
  let category=cats.includes(requested)?requested:'All';
  const sort=document.getElementById('sort');
  const search=document.getElementById('search');
  function render(){
    const query=search.value.trim().toLowerCase();
    let list=products.filter(p=>(category==='All'||p.category===category)&&(!query||[p.name,p.category,p.description].join(' ').toLowerCase().includes(query)));
    if(sort.value!=='featured') list.sort((a,b)=>sort.value==='low'?a.price-b.price:b.price-a.price);
    document.getElementById('catalog-grid').innerHTML=list.length?list.map(p=>card(p,products.indexOf(p))).join(''):'<p class="muted" role="status">No pieces found. Try another search or category.</p>';
    document.querySelectorAll('[data-category]').forEach(b=>{b.classList.toggle('active',b.dataset.category===category);b.setAttribute('aria-pressed',String(b.dataset.category===category))});
  }
  document.querySelectorAll('[data-category]').forEach(b=>b.addEventListener('click',()=>{
    category=b.dataset.category;
    const url=new URL(location.href);
    if(category==='All') url.searchParams.delete('category');else url.searchParams.set('category',category);
    history.replaceState(null,'',url);render();
  }));
  sort.addEventListener('change',render);search.addEventListener('input',render);render();
}
function productPage(p){
  return `<main class="wrap page"><div class="breadcrumbs"><a href="${catalog}">Catalog</a> / ${p.name}</div>
  <div class="product-layout"><div class="product-image"><img src="${p.image}" alt="${p.name}"></div>
  <section class="product-details"><div class="eyebrow">Fallen Angel / ${p.category}</div><h1>${p.name}</h1>
  <div class="price">${money(p.price)}</div><p>${p.description}</p>
  <form id="add-form"><label class="field-label" for="size">Choose size</label>
  <select class="size-select" id="size" required><option value="">Select a size</option>${['S','M','L','XL'].map(s=>`<option value="${s}">${s}</option>`).join('')}</select>
  <button class="action" type="submit">Add to bag ${icons.arrow}</button></form>
  <div class="status" role="status" id="add-status"></div><div class="details-note muted">Collection: Fallen Angel · Colour: Black</div></section></div></main>`;
}
function setupProduct(p){
  document.getElementById('add-form').addEventListener('submit',e=>{
    e.preventDefault();
    const size=document.getElementById('size').value;
    if(!size)return;
    const bag=readBag(), row=bag.find(x=>x.id===p.id&&x.size===size);
    if(row){if(row.qty>=99){document.getElementById('add-status').textContent='Maximum quantity reached.';return}row.qty++}
    else bag.push({id:p.id,size,qty:1});
    saveBag(bag);
    document.getElementById('add-status').innerHTML='Added to your bag. <a class="text-link" href="bag.html">View bag</a>';
  });
}
function bagPage(){
  return `<main class="wrap page"><div class="eyebrow">Saint Vesper / Bag</div><h1 class="page-title">Your Shopping Bag</h1><div id="bag-content"></div></main>`;
}
function setupBag(){
  const content=document.getElementById('bag-content');
  function render(){
    const bag=readBag();
    if(!bag.length){content.innerHTML=`<div class="empty"><h2>Your bag is empty</h2><p class="muted">Explore the Fallen Angel collection.</p><a class="action" href="${catalog}">Shop the catalog →</a></div>`;return}
    const total=bag.reduce((sum,x)=>sum+products.find(p=>p.id===x.id).price*x.qty,0);
    content.innerHTML=`<div class="bag-layout"><div>${bag.map((x,i)=>{
      const p=products.find(p=>p.id===x.id);
      return `<article class="bag-row"><a href="${p.page}"><img src="${p.image}" alt="${p.name}"></a><div><a href="${p.page}"><h2>${p.name}</h2></a><p>Size ${x.size} · ${money(p.price)}</p>
      <label>Qty <select class="qty-select" data-qty="${i}" aria-label="Quantity for ${p.name} size ${x.size}">${Array.from({length:99},(_,n)=>`<option ${n+1===x.qty?'selected':''}>${n+1}</option>`).join('')}</select></label>
      <button class="remove" data-remove="${i}">Remove</button></div><span class="price">${money(p.price*x.qty)}</span></article>`;
    }).join('')}<p><a class="text-link" href="${catalog}">Continue shopping</a></p></div>
    <aside class="summary"><h2>Order Summary</h2><div class="summary-line"><span>Subtotal</span><strong>${money(total)}</strong></div>
    <a class="action" href="checkout.html">Checkout →</a></aside></div>`;
    content.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{const next=readBag();next.splice(Number(b.dataset.remove),1);saveBag(next);render()});
    content.querySelectorAll('[data-qty]').forEach(b=>b.onchange=()=>{const next=readBag();if(next[Number(b.dataset.qty)])next[Number(b.dataset.qty)].qty=Number(b.value);saveBag(next);render()});
  }
  render();
}
function checkoutPage(){
  return `<main class="wrap page"><div class="eyebrow">Saint Vesper / Checkout</div><h1 class="page-title">Checkout</h1><div id="checkout-content"></div></main>`;
}
function setupCheckout(){
  const el=document.getElementById('checkout-content'),bag=readBag();
  if(!bag.length){el.innerHTML=`<div class="empty"><h2>Your bag is empty</h2><a class="action" href="${catalog}">Shop the catalog</a></div>`;return}
  const total=bag.reduce((sum,x)=>sum+products.find(p=>p.id===x.id).price*x.qty,0);
  el.innerHTML=`<div class="notice">Demo checkout. No payment will be taken and no order will be shipped.</div>
  <form class="checkout-form" id="checkout-form"><p>Bag subtotal · ${money(total)}</p><button class="action" type="submit">Complete demo order →</button></form>`;
  document.getElementById('checkout-form').onsubmit=e=>{
    e.preventDefault();saveBag([]);el.innerHTML=`<div class="empty" role="status"><h2>Demo order complete</h2><p class="muted">Your bag has been cleared. No payment was taken.</p><a class="action" href="${catalog}">Return to catalog</a></div>`;
  };
}
const currentProduct=products.find(p=>p.id===page);
let content=page==='home'?homePage():page==='catalog'?catalogPage():page==='collections'?collectionsPage():page==='bag'?bagPage():page==='checkout'?checkoutPage():currentProduct?productPage(currentProduct):'';
app.innerHTML=header()+content+footer();
const dialog=document.getElementById('menu-dialog'), opener=document.getElementById('menu-open');
opener.onclick=()=>dialog.showModal();
document.getElementById('menu-close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog&&e.clientX>dialog.getBoundingClientRect().right)dialog.close()});
dialog.addEventListener('close',()=>opener.focus());
updateCount();
if(page==='catalog')setupCatalog();
if(page==='collections')setupCollections();
if(currentProduct)setupProduct(currentProduct);
if(page==='bag')setupBag();
if(page==='checkout')setupCheckout();
window.addEventListener('storage',()=>{updateCount();if(page==='bag')setupBag()});
