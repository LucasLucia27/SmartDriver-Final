/* =====================================================
   SMARTDRIVER — CATÁLOGO
   Datos, filtros y carrito de compras
===================================================== */

/* ---------- 1. CATEGORÍAS PRINCIPALES (tarjetas grandes) ---------- */
const MAIN_CATEGORIES = [
  { key: "llantas",    label: "Llantas",   icon: "fa-record-vinyl",       image: "img/categorias/LLanta.png" },
  { key: "baterias",   label: "Baterías",  icon: "fa-car-battery",        image: "img/categorias/baterias.png" },
  { key: "aceites",    label: "Aceites",   icon: "fa-oil-can",            image: "img/categorias/Aceite.png" },
  { key: "luces",      label: "Luces LED", icon: "fa-lightbulb",          image: "img/categorias/Luces-led.png" },
];

/* ---------- 2. PRODUCTOS ----------
   compatible: ["Universal"] = sirve para cualquier auto
   compatible: [marcas...]   = solo se muestra si coincide con el select de marca
------------------------------------------------------- */
const PRODUCTS = [
  { id: 1,  name: "Llanta Michelin Primacy 4 205/55 R16", brand: "Michelin", category: "llantas",  price: 120, rating: 4.8, reviews: 156, badge: "Nuevo", icon: "fa-record-vinyl",       image: "img/productos/llanta michelin.png",       compatible: ["Universal"] },
  { id: 2,  name: "Pirelli Cinturato P7",                 brand: "Pirelli",  category: "llantas",  price: 98,  rating: 4.7, reviews: 125, badge: null,    icon: "fa-record-vinyl",       image: "img/productos/Pirelli Cinturato.png",             compatible: ["Universal"] },
  { id: 3,  name: "Goodyear EfficientGrip Performance",   brand: "Goodyear", category: "llantas",  price: 110, rating: 4.6, reviews: 74,  badge: null,    icon: "fa-record-vinyl",       image: "img/productos/llantagoodyear.png",           compatible: ["Universal"] },
  { id: 4,  name: "Bosch S4 12V 60Ah",                    brand: "Bosch",    category: "baterias", price: 89,  rating: 4.7, reviews: 92,  badge: "-20%",  icon: "fa-car-battery",        image: "img/productos/Bosch S4.png",                    compatible: ["Toyota","Honda","Nissan","Hyundai"] },
  { id: 5,  name: "Amaron Go 55Ah",                       brand: "Amaron",   category: "baterias", price: 95,  rating: 4.8, reviews: 173, badge: null,    icon: "fa-car-battery",        image: "img/productos/Amaron Go.png",                   compatible: ["Chevrolet","Ford","Mazda"] },
  { id: 6,  name: "Varta Blue Dynamic 45Ah",               brand: "Varta",    category: "baterias", price: 78,  rating: 4.5, reviews: 61,  badge: null,    icon: "fa-car-battery",        image: "img/productos/varta blue.png",          compatible: ["Volkswagen","Kia","Hyundai"] },
  { id: 7,  name: "Mobil 1 5W-30 Full Synthetic",         brand: "Mobil",    category: "aceites",  price: 45,  rating: 4.9, reviews: 245, badge: "Nuevo", icon: "fa-oil-can",            image: "img/productos/Movil 1 5W.png",                     compatible: ["Universal"] },
  { id: 8,  name: "Castrol GTX 10W-40",                   brand: "Castrol",  category: "aceites",  price: 32,  rating: 4.6, reviews: 98,  badge: null,    icon: "fa-oil-can",            image: "img/productos/castrol.png",                compatible: ["Universal"] },
  { id: 9,  name: "Shell Helix Ultra 5W-40",               brand: "Shell",    category: "aceites",  price: 41,  rating: 4.7, reviews: 130, badge: null,    icon: "fa-oil-can",            image: "img/productos/shell helix.png",           compatible: ["Universal"] },
  { id: 10, name: "Philips X-tremeVision H7",             brand: "Philips",  category: "luces",    price: 25,  rating: 4.6, reviews: 84,  badge: "-10%",  icon: "fa-lightbulb",          image: "img/productos/Philips X.png",          compatible: ["Universal"] },
  { id: 11, name: "Osram Night Breaker H4",                brand: "Osram",    category: "luces",    price: 28,  rating: 4.7, reviews: 66,  badge: null,    icon: "fa-lightbulb",          image: "img/productos/osram led.png",           compatible: ["Universal"] },
  { id: 12, name: "Pioneer DMH-A345BT 2 DIN",              brand: "Pioneer",  category: "audio",    price: 80,  rating: 4.9, reviews: 201, badge: null,    icon: "fa-volume-high",        image: "img/productos/Pionerr DMH.png",               compatible: ["Universal"] },
  { id: 13, name: "JBL Club Speakers 6.5\"",               brand: "JBL",      category: "audio",    price: 55,  rating: 4.5, reviews: 40,  badge: null,    icon: "fa-volume-high",        image: "img/productos/JBL audio.png",                compatible: ["Universal"] },
  { id: 14, name: "Kit Herramientas Bosch 46 pzs",          brand: "Bosch",    category: "herramientas", price: 65, rating: 4.8, reviews: 58, badge: null, icon: "fa-screwdriver-wrench", image: "img/productos/kit herramientas bosch.png",           compatible: ["Universal"] },
  { id: 15, name: "Gato Hidráulico 2 Ton",                 brand: "Stanley",  category: "herramientas", price: 48, rating: 4.6, reviews: 33, badge: null, icon: "fa-screwdriver-wrench", image: "img/productos/gato.png",             compatible: ["Universal"] },
  { id: 16, name: "Pastillas de Freno Bosch",              brand: "Bosch",    category: "frenos",   price: 35,  rating: 4.8, reviews: 89,  badge: null,    icon: "fa-compact-disc",       image: "img/productos/Pastillas de Freno Bosch.png",            compatible: ["Toyota","Honda"] },
  { id: 17, name: "Discos de Freno Brembo",                brand: "Brembo",   category: "frenos",   price: 90,  rating: 4.9, reviews: 71,  badge: null,    icon: "fa-compact-disc",       image: "img/productos/Frenos.png",              compatible: ["Ford","Chevrolet","Mazda"] },
  { id: 18, name: "Amortiguadores KYB",                    brand: "KYB",      category: "suspension", price: 130, rating: 4.7, reviews: 45, badge: null,  icon: "fa-car-side",           image: "img/productos/Suspensión.png",               compatible: ["Nissan","Hyundai","Kia"] },
  { id: 19, name: "Kit Suspensión Monroe",                 brand: "Monroe",   category: "suspension", price: 150, rating: 4.6, reviews: 29, badge: "-15%", icon: "fa-car-side",          image: "img/productos/suspension monroe.png",            compatible: ["Toyota","Volkswagen"] },
  { id: 20, name: "Fundas de Asiento Sparco",              brand: "Sparco",   category: "accesorios_int", price: 60, rating: 4.5, reviews: 27, badge: null, icon: "fa-chair",            image: "img/productos/Accesorios.png",            compatible: ["Universal"] },
  { id: 21, name: "Tapetes 3D All Weather",                 brand: "WeatherTech", category: "accesorios_int", price: 75, rating: 4.8, reviews: 52, badge: null, icon: "fa-chair",        image: "img/productos/tapetes.png",           compatible: ["Universal"] },
  { id: 22, name: "Spoiler Deportivo Universal",            brand: "AutoStyle", category: "accesorios_ext", price: 95, rating: 4.4, reviews: 18, badge: null, icon: "fa-car",            image: "img/productos/spoiler.png",                compatible: ["Universal"] },
  { id: 23, name: "Cámara de Reversa HD",                  brand: "RearView", category: "camaras",  price: 40,  rating: 4.6, reviews: 63,  badge: "Nuevo", icon: "fa-video",              image: "img/productos/camaras de reversa.png",                compatible: ["Universal"] },
  { id: 24, name: "Cargador USB-C 65W",                    brand: "Anker",    category: "cargadores", price: 22, rating: 4.7, reviews: 88, badge: null,   icon: "fa-charging-station",   image: "img/productos/anker.png",                compatible: ["Universal"] },
];

/* ---------- 3. ESTADO DE FILTROS Y CARRITO ---------- */
const state = {
  category: "todos",
  brand: "todos",
  minPrice: 0,
  maxPrice: 500,
  search: "",
};

let cart = JSON.parse(localStorage.getItem("smartdriver_cart") || "[]");

/* ---------- 4. REFERENCIAS DOM ---------- */
const mainCategoryGrid = document.getElementById("mainCategoryGrid");
const productGrid       = document.getElementById("productGrid");
const emptyState        = document.getElementById("emptyState");
const resultsCount      = document.getElementById("resultsCount");
const gridTitle         = document.getElementById("gridTitle");
const categoryList      = document.getElementById("categoryList");
const brandSelect       = document.getElementById("brandSelect");
const priceMin          = document.getElementById("priceMin");
const priceMax          = document.getElementById("priceMax");
const priceMinLabel     = document.getElementById("priceMinLabel");
const priceMaxLabel     = document.getElementById("priceMaxLabel");
const rangeFill         = document.getElementById("rangeFill");
const applyFiltersBtn   = document.getElementById("applyFilters");
const clearFiltersBtn   = document.getElementById("clearFilters");
const searchInput       = document.getElementById("searchInput");
const searchBtn         = document.getElementById("searchBtn");
const cartBtn           = document.getElementById("cartBtn");
const cartCount         = document.getElementById("cartCount");
const cartPanel         = document.getElementById("cartPanel");
const cartOverlay       = document.getElementById("cartOverlay");
const closeCart         = document.getElementById("closeCart");
const cartItemsEl       = document.getElementById("cartItems");
const cartEmptyEl       = document.getElementById("cartEmpty");
const cartTotalEl       = document.getElementById("cartTotal");
const toastEl           = document.getElementById("toast");
const promoBtn          = document.getElementById("promoBtn");
const verTodas          = document.getElementById("verTodas");

const categoryLabels = {
  todos: "Catálogo de Productos",
  baterias: "Baterías",
  llantas: "Llantas",
  aceites: "Aceites y Lubricantes",
  luces: "Luces y Bombillos",
  audio: "Audio y Sonido",
  herramientas: "Herramientas",
  frenos: "Frenos",
  suspension: "Suspensión",
  accesorios_int: "Accesorios interiores",
  accesorios_ext: "Accesorios exteriores",
  camaras: "Cámaras y seguridad",
  cargadores: "Cargadores y eléctricos",
};

/* ---------- 5. RENDER: TARJETAS DE CATEGORÍAS PRINCIPALES ---------- */
function renderMainCategories(){
  mainCategoryGrid.innerHTML = MAIN_CATEGORIES.map(c => `
    <div class="category-card ${state.category === c.key ? 'active' : ''}" data-cat="${c.key}">
      <div class="category-thumb">
        <img src="${c.image}" alt="${c.label}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
        <div class="thumb-fallback"><i class="fa-solid ${c.icon}"></i></div>
      </div>
      <span>${c.label}</span>
    </div>
  `).join("");

  mainCategoryGrid.querySelectorAll(".category-card").forEach(card => {
    card.addEventListener("click", () => setCategory(card.dataset.cat));
  });
}

/* ---------- 6. FILTRADO ---------- */
function getFilteredProducts(){
  return PRODUCTS.filter(p => {
    const matchCategory = state.category === "todos" || p.category === state.category;
    const matchBrand = state.brand === "todos" || p.compatible.includes("Universal") || p.compatible.includes(state.brand);
    const matchPrice = p.price >= state.minPrice && p.price <= state.maxPrice;
    const matchSearch = state.search === "" ||
      p.name.toLowerCase().includes(state.search) ||
      p.brand.toLowerCase().includes(state.search);
    return matchCategory && matchBrand && matchPrice && matchSearch;
  });
}

function renderStars(rating){
  const full = Math.round(rating);
  let stars = "";
  for(let i = 0; i < 5; i++){
    stars += i < full ? '<i class="fa-solid fa-star"></i>' : '<i class="fa-regular fa-star"></i>';
  }
  return stars;
}

/* ---------- 7. RENDER: GRID DE PRODUCTOS ---------- */
function renderProducts(){
  const filtered = getFilteredProducts();

  gridTitle.textContent = categoryLabels[state.category] || "Catálogo de Productos";
  resultsCount.textContent = `${filtered.length} producto${filtered.length !== 1 ? "s" : ""}`;

  emptyState.hidden = filtered.length !== 0;
  productGrid.hidden = filtered.length === 0;

  productGrid.innerHTML = filtered.map(p => `
    <article class="product-card" data-id="${p.id}">
      ${p.badge ? `<span class="product-badge ${p.badge.includes('-') ? 'badge-off' : 'badge-new'}">${p.badge}</span>` : ""}
      <div class="product-thumb">
        <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
        <div class="thumb-fallback"><i class="fa-solid ${p.icon}"></i></div>
      </div>
      <div class="product-name">${p.name}</div>
      <div class="product-brand">${p.brand}</div>
      <div class="product-price">$${p.price.toFixed(2)}</div>
      <div class="product-foot">
        <span class="product-rating"><i class="fa-solid fa-star"></i> ${p.rating} <span>(${p.reviews})</span></span>
        <button class="add-cart-btn" data-id="${p.id}" aria-label="Agregar al carrito">
          <i class="fa-solid fa-cart-plus"></i>
        </button>
      </div>
    </article>
  `).join("");

  productGrid.querySelectorAll(".add-cart-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      addToCart(Number(btn.dataset.id), btn);
    });
  });
}

/* ---------- 8. CATEGORÍAS — SIDEBAR + TARJETAS ---------- */
function setCategory(cat){
  state.category = cat;

  categoryList.querySelectorAll(".cat-item").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.cat === cat);
  });

  renderMainCategories();
  renderProducts();
}

categoryList.addEventListener("click", (e) => {
  const btn = e.target.closest(".cat-item");
  if(!btn) return;
  setCategory(btn.dataset.cat);
});

/* ---------- 9. MARCA DEL AUTO ---------- */
brandSelect.addEventListener("change", () => {
  state.brand = brandSelect.value;
  renderProducts();
});

/* ---------- 10. RANGO DE PRECIO (doble slider) ---------- */
function updateRangeUI(){
  const min = Number(priceMin.value);
  const max = Number(priceMax.value);
  const bound = Math.max(min, max) === min && min > max ? null : null;

  priceMinLabel.textContent = `$${min}`;
  priceMaxLabel.textContent = max >= 500 ? "$500+" : `$${max}`;

  const pctMin = (min / 500) * 100;
  const pctMax = (max / 500) * 100;
  rangeFill.style.left = `${pctMin}%`;
  rangeFill.style.width = `${Math.max(pctMax - pctMin, 0)}%`;
}

priceMin.addEventListener("input", () => {
  if(Number(priceMin.value) > Number(priceMax.value)){
    priceMin.value = priceMax.value;
  }
  updateRangeUI();
});

priceMax.addEventListener("input", () => {
  if(Number(priceMax.value) < Number(priceMin.value)){
    priceMax.value = priceMin.value;
  }
  updateRangeUI();
});

applyFiltersBtn.addEventListener("click", () => {
  state.minPrice = Number(priceMin.value);
  state.maxPrice = Number(priceMax.value);
  renderProducts();
});

clearFiltersBtn.addEventListener("click", () => {
  state.category = "todos";
  state.brand = "todos";
  state.minPrice = 0;
  state.maxPrice = 500;
  state.search = "";

  brandSelect.value = "todos";
  priceMin.value = 0;
  priceMax.value = 500;
  searchInput.value = "";
  updateRangeUI();
  setCategory("todos");
});

/* ---------- 11. BÚSQUEDA ---------- */
function runSearch(){
  state.search = searchInput.value.trim().toLowerCase();
  renderProducts();
}

searchBtn.addEventListener("click", runSearch);
searchInput.addEventListener("keydown", (e) => {
  if(e.key === "Enter") runSearch();
});

/* ---------- 12. BANNER PROMOCIONAL ---------- */
promoBtn.addEventListener("click", () => {
  state.minPrice = 0;
  state.maxPrice = 500;
  setCategory("llantas");
  window.scrollTo({ top: productGrid.offsetTop - 100, behavior: "smooth" });
});

verTodas.addEventListener("click", (e) => {
  e.preventDefault();
  setCategory("todos");
});

/* ---------- 13. CARRITO ---------- */
function saveCart(){
  localStorage.setItem("smartdriver_cart", JSON.stringify(cart));
}

function addToCart(id, btnEl){
  const existing = cart.find(item => item.id === id);
  if(existing){
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }
  saveCart();
  renderCart();
  showToast("Producto añadido al carrito");

  if(btnEl){
    btnEl.classList.remove("bump");
    void btnEl.offsetWidth;
    btnEl.classList.add("bump");
  }
}

function changeQty(id, delta){
  const item = cart.find(i => i.id === id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0){
    cart = cart.filter(i => i.id !== id);
  }
  saveCart();
  renderCart();
}

function removeFromCart(id){
  cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}

function renderCart(){
  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  cartCount.textContent = totalItems;
  cartCount.classList.toggle("show", totalItems > 0);

  if(cart.length === 0){
    cartItemsEl.innerHTML = "";
    cartEmptyEl.style.display = "block";
    cartTotalEl.textContent = "$0.00";
    return;
  }

  cartEmptyEl.style.display = "none";

  let total = 0;
  cartItemsEl.innerHTML = cart.map(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    if(!product) return "";
    const subtotal = product.price * item.qty;
    total += subtotal;
    return `
      <div class="cart-item">
        <div class="cart-item-thumb">
          <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="thumb-fallback"><i class="fa-solid ${product.icon}"></i></div>
        </div>
        <div class="cart-item-info">
          <h4>${product.name}</h4>
          <div class="cart-item-price">$${subtotal.toFixed(2)}</div>
          <div class="qty-control">
            <button data-action="minus" data-id="${product.id}">−</button>
            <span>${item.qty}</span>
            <button data-action="plus" data-id="${product.id}">+</button>
          </div>
        </div>
        <button class="remove-item" data-id="${product.id}" aria-label="Quitar"><i class="fa-solid fa-trash"></i></button>
      </div>
    `;
  }).join("");

  cartTotalEl.textContent = `$${total.toFixed(2)}`;
}

cartItemsEl.addEventListener("click", (e) => {
  const qtyBtn = e.target.closest("[data-action]");
  if(qtyBtn){
    const id = Number(qtyBtn.dataset.id);
    changeQty(id, qtyBtn.dataset.action === "plus" ? 1 : -1);
    return;
  }
  const removeBtn = e.target.closest(".remove-item");
  if(removeBtn){
    removeFromCart(Number(removeBtn.dataset.id));
  }
});

function openCart(){
  cartPanel.classList.add("open");
  cartOverlay.classList.add("show");
}

function closeCartPanel(){
  cartPanel.classList.remove("open");
  cartOverlay.classList.remove("show");
}

cartBtn.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartPanel);
cartOverlay.addEventListener("click", closeCartPanel);

/* ---------- 14. TOAST ---------- */
let toastTimer = null;
function showToast(message){
  toastEl.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${message}`;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

/* ---------- 15. INICIALIZACIÓN ---------- */
function init(){
  renderMainCategories();
  renderProducts();
  updateRangeUI();
  renderCart();
}

init();


// ===============================
// BOTONES DE IDIOMA
// ===============================

const btnES = document.getElementById("idiomaBtnEs");
const btnEN = document.getElementById("idiomaBtnEN");

// ===============================
// TRADUCCIONES
// ===============================

const traducciones = {

  es: {

    // NAVBAR
    navInicio: "INICIO",
    navCatalogo: "CATÁLOGO",
    navRecursos: "RECURSOS",
    navContacto: "CONTACTO",

    // HERO
    encuentra: "Encuentra los mejores\nrepuestos y accesorios",
    calidad: "Calidad, garantía y los mejores precios.",
    productos: "Productos originales",
    garantia: "Garantía asegurada",
    envios: "Envíos a todo Panamá",

    // SIDEBAR
    categorias: "Categorías",

    catTodos: "Todas",
    catBaterias: "Baterías",
    catLlantas: "Llantas",
    catAceites: "Aceites y Lubricantes",
    catLuces: "Luces y Bombillos",
    catAudio: "Audio y Sonido",
    catHerramientas: "Herramientas",
    catFrenos: "Frenos",
    catSuspension: "Suspensión",
    catAccesoriosInt: "Accesorios interiores",
    catAccesoriosExt: "Accesorios exteriores",
    catCamaras: "Cámaras y seguridad",
    catCargadores: "Cargadores y eléctricos",

    vehicleTitle: "Tu vehículo",
    vehicleHint: "Elige la marca para ver solo lo compatible con tu auto.",

    allBrandsOption: "Todas las marcas",
    brandToyota: "Toyota",
    brandHonda: "Honda",
    brandNissan: "Nissan",
    brandHyundai: "Hyundai",
    brandKia: "Kia",
    brandChevrolet: "Chevrolet",
    brandFord: "Ford",
    brandMazda: "Mazda",
    brandVolkswagen: "Volkswagen",

    rango: "Rango de Precio",
    applyFilters: "Aplicar filtros",
    clearFilters: "Limpiar filtros",

    // CONTENIDO
    mainCategoriesTitle: "Categorías Principales",
    verTodas: "Ver todas",

    gridTitle: "Catálogo de Productos",

    emptyState:
      "No encontramos repuestos con esos filtros. Prueba con otra categoría o marca.",

    ofertasdesemana: "Ofertas de la semana",
    promoTitle: "20% OFF en llantas y baterías",
    promoDescription: "Válido hasta el 29 de diciembre.",
    promoBtn: "Ver productos",

    // CONTACTO
    contactoTag: "CONTACTO",
    contactoTitle: "Estamos para ayudarte",
    contactoDescription:
      "¿Tienes preguntas o deseas más información sobre nuestros vehículos y servicios?",

    direccionTitle: "Dirección",
    direccionDescription: "Centro Supérate David FEGRJ",

    telefonoTitle: "Teléfono",

    correoTitle: "Correo",
    correoDescription: "Smart.Driver2027@outlook.com",

    // FOOTER
    footerDescription: "Conduce informado, llega seguro",
    horarioTitle: "Lunes a Viernes",
    copy: "Copyright@SmartDriver",

    // CARRITO
    cartTitle: "Tu carrito",
    cartEmpty:
      "Tu carrito está vacío. Agrega repuestos desde el catálogo."

  },

  en: {

    // NAVBAR
    navInicio: "HOME",
    navCatalogo: "CATALOG",
    navRecursos: "RESOURCES",
    navContacto: "CONTACT",

    // HERO
    encuentra: "Find the Best\nSpare Parts and Accessories",
    calidad: "Quality, warranty, and the best prices.",
    productos: "Original Products",
    garantia: "Guaranteed Warranty",
    envios: "Shipping Throughout Panama",

    // SIDEBAR
    categorias: "Categories",

    catTodos: "All",
    catBaterias: "Batteries",
    catLlantas: "Tires",
    catAceites: "Oils and Lubricants",
    catLuces: "Lights and Bulbs",
    catAudio: "Audio and Sound",
    catHerramientas: "Tools",
    catFrenos: "Brakes",
    catSuspension: "Suspension",
    catAccesoriosInt: "Interior Accessories",
    catAccesoriosExt: "Exterior Accessories",
    catCamaras: "Cameras and Safety",
    catCargadores: "Chargers and Electric Parts",

    vehicleTitle: "Your Vehicle",
    vehicleHint:
      "Choose the brand to see only parts compatible with your vehicle.",

    allBrandsOption: "All Brands",
    brandToyota: "Toyota",
    brandHonda: "Honda",
    brandNissan: "Nissan",
    brandHyundai: "Hyundai",
    brandKia: "Kia",
    brandChevrolet: "Chevrolet",
    brandFord: "Ford",
    brandMazda: "Mazda",
    brandVolkswagen: "Volkswagen",

    rango: "Price Range",
    applyFilters: "Apply Filters",
    clearFilters: "Clear Filters",

    // CONTENIDO
    mainCategoriesTitle: "Main Categories",
    verTodas: "View All",

    gridTitle: "Product Catalog",

    emptyState:
      "We couldn't find spare parts matching those filters. Try another category or brand.",

    ofertasdesemana: "Weekly Deals",
    promoTitle: "20% OFF on Tires and Batteries",
    promoDescription: "Valid until December 29.",
    promoBtn: "View Products",

    // CONTACTO
    contactoTag: "CONTACT",
    contactoTitle: "We're Here to Help",
    contactoDescription:
      "Do you have questions or want more information about our vehicles and services?",

    direccionTitle: "Address",
    direccionDescription: "Supérate David FEGRJ Center",

    telefonoTitle: "Phone",

    correoTitle: "Email",
    correoDescription: "Smart.Driver2027@outlook.com",

    // FOOTER
    footerDescription: "Drive Informed, Arrive Safely",
    horarioTitle: "Monday to Friday",
    copy: "Copyright@SmartDriver",

    // CARRITO
    cartTitle: "Your Cart",
    cartEmpty:
      "Your cart is empty. Add spare parts from the catalog."

  }

};


//===============================
// FUNCIÓN PARA CAMBIAR IDIOMA
// ===============================

function cambiarIdioma(idioma) {

    const textos = traducciones[idioma];

    // Cambiar textos de elementos con ID
    Object.keys(textos).forEach(id => {

        const elemento = document.getElementById(id);

        if (elemento) {

            // Para inputs y placeholders
            if (
                elemento.tagName === "INPUT" ||
                elemento.tagName === "TEXTAREA"
            ) {
                elemento.placeholder = textos[id];
            }

            // Para botones y elementos normales
            else {
                elemento.textContent = textos[id];
            }
        }
    });

    // Guardar idioma seleccionado
    localStorage.setItem("idioma", idioma);

    // Cambiar atributo del HTML
    document.documentElement.lang = idioma;
}


// ===============================
// BOTÓN ESPAÑOL
// ===============================

if (btnES) {

    btnES.addEventListener("click", () => {

        cambiarIdioma("es");

    });

}


// ===============================
// BOTÓN INGLÉS
// ===============================

if (btnEN) {

    btnEN.addEventListener("click", () => {

        cambiarIdioma("en");

    });

}


// ===============================
// CARGAR IDIOMA GUARDADO
// ===============================

const idiomaGuardado = localStorage.getItem("idioma") || "es";

cambiarIdioma(idiomaGuardado);
