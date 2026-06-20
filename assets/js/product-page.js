document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');
  const product = getProductById(productId);
  if (!product) {
    const page = document.querySelector('.product-page');
    if (page) page.innerHTML = '<p>Producto no encontrado.</p>';
    return;
  }
  const productImage = getProductImage(product);
  document.getElementById('product-title').textContent = product.name;
  document.getElementById('product-category').textContent = product.category;
  document.getElementById('product-description').textContent = product.description;
  document.getElementById('product-price').textContent = formatCurrency(product.price);
  document.getElementById('product-image').src = productImage;
  document.getElementById('product-image').alt = product.name;
  const detailsList = document.getElementById('product-details');
  detailsList.innerHTML = '';
  product.details.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    detailsList.appendChild(li);
  });
  document.getElementById('buy-product').addEventListener('click', () => {
    addToCart(product);
  });
});
