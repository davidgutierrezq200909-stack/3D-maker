const CART_KEY = '3d-maker-cart';
function getCart() { const savedCart = localStorage.getItem(CART_KEY); return savedCart ? JSON.parse(savedCart) : {}; }
function saveCart(cart) { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }
function formatCurrency(value) { return `S/ ${value.toFixed(2)}`; }
function updateCartSummary() {
  const cart = getCart();
  const entries = Object.values(cart);
  const cartList = document.getElementById('cart-list');
  const cartTotal = document.getElementById('cart-total');
  const cartCount = document.getElementById('cart-count');
  if (!cartList || !cartTotal) return;
  let totalItems = 0;
  let totalPrice = 0;
  entries.forEach(item => { totalItems += item.quantity; totalPrice += item.quantity * item.price; });
  cartList.innerHTML = '';
  if (entries.length === 0) {
    cartList.innerHTML = '<li>No hay productos aún</li>';
    cartTotal.textContent = 'Total: S/ 0.00';
  } else {
    entries.forEach(item => {
      const li = document.createElement('li');
      li.innerHTML = `<span>${item.name} × ${item.quantity}</span><span>${formatCurrency(item.quantity * item.price)}</span>`;
      cartList.appendChild(li);
    });
    cartTotal.textContent = `Total: ${formatCurrency(totalPrice)} (${totalItems} productos)`;
  }
  if (cartCount) cartCount.textContent = totalItems;
}
function addToCart(product) { const cart = getCart(); if (!cart[product.id]) cart[product.id] = { id: product.id, name: product.name, price: product.price, quantity: 0 }; cart[product.id].quantity += 1; saveCart(cart); updateCartSummary(); }
function initCart() { updateCartSummary(); }
window.addEventListener('DOMContentLoaded', initCart);
