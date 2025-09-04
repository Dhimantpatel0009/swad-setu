
// Simple cart demo (local only)
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const cart = JSON.parse(localStorage.getItem('swad_cart') || '[]');
const totalEl = document.getElementById('cart-total');
const itemsEl = document.getElementById('cart-items');

function renderCart(){
  if(!itemsEl || !totalEl) return;
  itemsEl.innerHTML = '';
  let total = 0;
  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} — ₹${item.price}`;
    itemsEl.appendChild(li);
    total += item.price;
  });
  totalEl.textContent = total;
}

document.querySelectorAll('[data-product]').forEach(btn => {
  btn.addEventListener('click', () => {
    const name = btn.getAttribute('data-product');
    const price = Number(btn.parentElement.querySelector('.price').textContent.replace('₹','')) || 0;
    cart.push({name, price});
    localStorage.setItem('swad_cart', JSON.stringify(cart));
    renderCart();
    btn.textContent = 'Added!';
    setTimeout(() => btn.textContent = 'Add to Cart', 1000);
  });
});

renderCart();
