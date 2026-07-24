/* ============================================================
   SOUK CENTRAL — shared app logic
   Handles: dark/light mode, responsive nav, cart + wishlist
   (localStorage), toast notifications, header badge counts.
   ============================================================ */

const STORE_KEYS = { cart: "souk_cart", wishlist: "souk_wishlist", theme: "souk_theme" };

/* ---------------- Theme ---------------- */
function initTheme(){
  const saved = localStorage.getItem(STORE_KEYS.theme);
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = saved || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);
  updateThemeToggleLabel(theme);
}
function toggleTheme(){
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(STORE_KEYS.theme, next);
  updateThemeToggleLabel(next);
}
function updateThemeToggleLabel(theme){
  document.querySelectorAll("[data-theme-toggle]").forEach(btn => {
    btn.querySelector(".theme-label").textContent = theme === "dark" ? "Light" : "Dark";
    btn.querySelector(".theme-icon").textContent = theme === "dark" ? "☀" : "☾";
  });
}

/* ---------------- Responsive Nav ---------------- */
function initNav(){
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-main-nav]");
  if(!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
}

/* ---------------- Storage helpers ---------------- */
function readStore(key){ try { return JSON.parse(localStorage.getItem(key)) || []; } catch(e){ return []; } }
function writeStore(key, value){ localStorage.setItem(key, JSON.stringify(value)); }

function getCart(){ return readStore(STORE_KEYS.cart); }
function getWishlist(){ return readStore(STORE_KEYS.wishlist); }

function addToCart(productId, qty){
  qty = qty || 1;
  const cart = getCart();
  const existing = cart.find(i => i.id === productId);
  if(existing){ existing.qty += qty; } else { cart.push({ id: productId, qty }); }
  writeStore(STORE_KEYS.cart, cart);
  updateBadges();
  showToast("Added to cart");
}
function updateCartQty(productId, qty){
  let cart = getCart();
  if(qty <= 0){ cart = cart.filter(i => i.id !== productId); }
  else { const item = cart.find(i => i.id === productId); if(item) item.qty = qty; }
  writeStore(STORE_KEYS.cart, cart);
  updateBadges();
}
function removeFromCart(productId){
  const cart = getCart().filter(i => i.id !== productId);
  writeStore(STORE_KEYS.cart, cart);
  updateBadges();
}

function toggleWishlist(productId, btnEl){
  let list = getWishlist();
  const idx = list.indexOf(productId);
  let added;
  if(idx > -1){ list.splice(idx, 1); added = false; }
  else { list.push(productId); added = true; }
  writeStore(STORE_KEYS.wishlist, list);
  updateBadges();
  document.querySelectorAll(`[data-wishlist-btn="${productId}"]`).forEach(b => b.classList.toggle("active", added));
  showToast(added ? "Saved to wishlist" : "Removed from wishlist");
}
function removeFromWishlist(productId){
  const list = getWishlist().filter(id => id !== productId);
  writeStore(STORE_KEYS.wishlist, list);
  updateBadges();
}

function updateBadges(){
  const cart = getCart();
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const wishCount = getWishlist().length;
  document.querySelectorAll("[data-cart-count]").forEach(el => {
    el.textContent = cartCount;
    el.style.display = cartCount > 0 ? "flex" : "none";
  });
  document.querySelectorAll("[data-wishlist-count]").forEach(el => {
    el.textContent = wishCount;
    el.style.display = wishCount > 0 ? "flex" : "none";
  });
}

/* ---------------- Toast ---------------- */
let toastTimer;
function showToast(message){
  let toast = document.querySelector(".toast");
  if(!toast){
    toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg><span class="toast-msg"></span>`;
    document.body.appendChild(toast);
  }
  toast.querySelector(".toast-msg").textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* ---------------- Placeholder SVG icon (per-product deterministic) ---------------- */
function productIconSvg(seedText, color){
  color = color || "var(--indigo-950)";
  let hash = 0;
  for(let i=0;i<seedText.length;i++){ hash = (hash * 31 + seedText.charCodeAt(i)) % 360; }
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="50" cy="50" r="34" fill="none" stroke="${color}" stroke-width="2.5" stroke-dasharray="4 3" opacity=".5"/>
    <path d="M50 20 L74 50 L50 80 L26 50 Z" fill="none" stroke="${color}" stroke-width="3"/>
    <circle cx="50" cy="50" r="9" fill="${color}" opacity=".85"/>
  </svg>`;
}

/* ---------------- Product media (real photo if available, SVG fallback otherwise) ---------------- */
function productMediaHtml(p, opts){
  opts = opts || {};
  const w = opts.w || 400;
  const h = opts.h || 400;
  const loading = opts.eager ? "eager" : "lazy";
  if(p && p.image){
    const alt = (p.title || "Product photo") + (opts.altSuffix ? " " + opts.altSuffix : "");
    return `<img src="${p.image}" alt="${alt}" width="${w}" height="${h}" loading="${loading}">`;
  }
  return productIconSvg(opts.seed || (p ? p.id : "x"));
}

/* ---------------- Form validation ---------------- */
function validateField(field){
  const input = field.querySelector("input, textarea, select");
  if(!input) return true;
  let valid = true;
  const value = input.value.trim();
  if(input.hasAttribute("required") && value === ""){ valid = false; }
  if(valid && input.type === "email" && value !== ""){
    valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }
  if(valid && input.type === "tel" && value !== ""){
    valid = /^[\d\s()+-]{7,}$/.test(value);
  }
  if(valid && input.hasAttribute("minlength")){
    valid = value.length >= parseInt(input.getAttribute("minlength"), 10);
  }
  field.classList.toggle("invalid", !valid);
  return valid;
}
function initFormValidation(formSelector, onSuccess){
  const form = document.querySelector(formSelector);
  if(!form) return;
  const fields = Array.from(form.querySelectorAll(".field"));
  fields.forEach(field => {
    const input = field.querySelector("input, textarea, select");
    if(input){
      input.addEventListener("blur", () => validateField(field));
      input.addEventListener("input", () => { if(field.classList.contains("invalid")) validateField(field); });
    }
  });
  form.addEventListener("submit", e => {
    e.preventDefault();
    let allValid = true;
    fields.forEach(field => { if(!validateField(field)) allValid = false; });
    if(allValid){
      form.reset();
      fields.forEach(f => f.classList.remove("invalid"));
      if(onSuccess) onSuccess();
    } else {
      const firstInvalid = form.querySelector(".field.invalid input, .field.invalid textarea, .field.invalid select");
      if(firstInvalid) firstInvalid.focus();
    }
  });
}

/* ---------------- Init on every page ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNav();
  updateBadges();
  document.querySelectorAll("[data-theme-toggle]").forEach(btn => btn.addEventListener("click", toggleTheme));

  // Set active nav link based on current path
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-main-nav] a").forEach(a => {
    if(a.getAttribute("href") === path) a.classList.add("active");
  });
});
