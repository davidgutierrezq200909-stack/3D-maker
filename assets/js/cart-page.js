document.addEventListener('DOMContentLoaded', () => {
  const cartItems = document.getElementById('cart-items');
  const cartTable = document.getElementById('cart-table');
  const cartEmpty = document.getElementById('cart-empty');
  const cartPageTotal = document.getElementById('cart-page-total');
  const clearCartButton = document.getElementById('clear-cart');
  function renderCartPage() {
    const cart = getCart();
    const items = Object.values(cart);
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
        const subtotal = item.quantity * item.price;
        total += subtotal;
        const row = document.createElement('tr');
        row.innerHTML = `<td>${item.name}</td><td>${formatCurrency(item.price)}</td><td>${item.quantity}</td><td>${formatCurrency(subtotal)}</td>`;
        cartItems.appendChild(row);
      });
      cartPageTotal.textContent = `Total: ${formatCurrency(total)}`;
    }
    updateCartSummary();
  }
  clearCartButton.addEventListener('click', () => { localStorage.removeItem(CART_KEY); renderCartPage(); });
  renderCartPage();
});
