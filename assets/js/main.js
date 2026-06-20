document.addEventListener('DOMContentLoaded', () => {
  const productList = document.getElementById('product-list');
  if (!productList) return;
  products.forEach(product => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img src="${getProductImage(product)}" alt="${product.name}" />
      <div class="card-body">
        <span class="tag">${product.category}</span>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="card-footer">
          <span class="price">${formatCurrency(product.price)}</span>
          <div class="product-buttons">
            <a class="btn-card" href="pages/product.html?id=${product.id}">Ver más</a>
            <button class="btn-card add-to-cart-home" data-product-id="${product.id}" type="button">Comprar</button>
          </div>
        </div>
      </div>
    `;
    productList.appendChild(card);
  });
  document.querySelectorAll('.add-to-cart-home').forEach(button => {
    button.addEventListener('click', () => {
      const product = products.find(item => item.id === button.dataset.productId);
      if (product) {
        addToCart(product);
      }
    });
  });
});
