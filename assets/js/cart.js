const CART_KEY = '3d-maker-cart';

function getCart() {
  try {
    const savedCart = localStorage.getItem(CART_KEY);
    if (!savedCart) return {};
    const parsedCart = JSON.parse(savedCart);
    return parsedCart && typeof parsedCart === 'object' && !Array.isArray(parsedCart) ? parsedCart : {};
  } catch (error) {
    return {};
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function formatCurrency(value) {
  return `S/ ${Number(value || 0).toFixed(2)}`;
}

function updateCartSummary() {
  const cart = getCart();
  const entries = Object.values(cart).filter(Boolean);
  const cartList = document.getElementById('cart-list');
  const cartTotal = document.getElementById('cart-total');
  const cartCount = document.getElementById('cart-count');

  let totalItems = 0;
  let totalPrice = 0;

  entries.forEach(item => {
    const quantity = Number(item.quantity) || 0;
    const price = Number(item.price) || 0;
    totalItems += quantity;
    totalPrice += quantity * price;
  });

  if (cartList) {
    cartList.innerHTML = '';
    if (entries.length === 0) {
      cartList.innerHTML = '<li>No hay productos aún</li>';
    } else {
      entries.forEach(item => {
        const quantity = Number(item.quantity) || 0;
        const subtotal = quantity * (Number(item.price) || 0);
        const li = document.createElement('li');
        li.innerHTML = `<span>${item.name} × ${quantity}</span><span>${formatCurrency(subtotal)}</span>`;
        cartList.appendChild(li);
      });
    }
  }

  if (cartTotal) {
    cartTotal.textContent = entries.length === 0
      ? 'Total: S/ 0.00'
      : `Total: ${formatCurrency(totalPrice)} (${totalItems} productos)`;
  }

  if (cartCount) {
    cartCount.textContent = totalItems;
  }
}

function addToCart(product, quantity = 1) {
  const normalizedQuantity = Math.max(1, Number(quantity) || 1);
  const cart = getCart();

  if (!cart[product.id]) {
    cart[product.id] = {
      id: product.id,
      name: product.name,
      price: Number(product.price) || 0,
      quantity: 0
    };
  }

  cart[product.id].quantity += normalizedQuantity;
  saveCart(cart);
  updateCartSummary();
  return cart[product.id];
}

function changeQuantity(productId, amount) {
  const cart = getCart();
  if (!cart[productId]) return;

  cart[productId].quantity += amount;
  if (cart[productId].quantity <= 0) {
    delete cart[productId];
  }

  saveCart(cart);
  updateCartSummary();
}

function removeFromCart(productId) {
  const cart = getCart();
  delete cart[productId];
  saveCart(cart);
  updateCartSummary();
}

function initCart() {
  updateCartSummary();
}

document.addEventListener('DOMContentLoaded', initCart);
