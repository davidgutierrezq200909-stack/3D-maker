document.addEventListener('DOMContentLoaded', () => {
  const cartItems = document.getElementById('cart-items');
  const cartTable = document.getElementById('cart-table');
  const cartEmpty = document.getElementById('cart-empty');
  const cartPageTotal = document.getElementById('cart-page-total');
  const clearCartButton = document.getElementById('clear-cart');

  function renderCartPage() {
    const cart = getCart();
    const items = Object.values(cart).filter(item => item && Number(item.quantity) > 0);
    cartItems.innerHTML = '';
    let total = 0;

    if (items.length === 0) {
      cartTable.style.display = 'none';
      cartEmpty.style.display = 'block';
      cartPageTotal.textContent = 'Total: S/ 0.00';
    } else {
      cartTable.style.display = 'table';
      cartEmpty.style.display = 'none';

      items.forEach(item => {
        const quantity = Number(item.quantity) || 0;
        const price = Number(item.price) || 0;
        const subtotal = quantity * price;
        total += subtotal;

        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${item.name}</td>
          <td>${formatCurrency(price)}</td>
          <td>
            <div class="qty-controls">
              <button class="qty-btn" data-action="decrease" data-product-id="${item.id}" type="button">−</button>
              <span>${quantity}</span>
              <button class="qty-btn" data-action="increase" data-product-id="${item.id}" type="button">+</button>
            </div>
          </td>
          <td>
            <div class="cart-subtotal-row">
              <span>${formatCurrency(subtotal)}</span>
              <button class="remove-btn" data-action="remove" data-product-id="${item.id}" type="button">Eliminar</button>
            </div>
          </td>
        `;
        cartItems.appendChild(row);
      });

      cartPageTotal.textContent = `Total: ${formatCurrency(total)}`;
    }

    updateCartSummary();
  }

  cartItems.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-product-id]');
    if (!button) return;

    const { productId, action } = button.dataset;
    if (action === 'increase') {
      changeQuantity(productId, 1);
    } else if (action === 'decrease') {
      changeQuantity(productId, -1);
    } else if (action === 'remove') {
      removeFromCart(productId);
    }

    renderCartPage();
  });

  clearCartButton.addEventListener('click', () => {
    localStorage.removeItem(CART_KEY);
    renderCartPage();
  });

  renderCartPage();
});
