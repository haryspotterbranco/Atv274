const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const addButtons = document.querySelectorAll('[data-name]');

const cart = [];

function formatCurrency(value) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

function renderCart() {
  if (cart.length === 0) {
    cartItems.textContent = 'Nenhum item no carrinho.';
    cartTotal.textContent = formatCurrency(0);
    checkoutBtn.disabled = true;
    return;
  }

  cartItems.innerHTML = '';
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    itemEl.innerHTML = `
      <span>${item.name}</span>
      <span>${formatCurrency(item.price)}</span>
    `;
    cartItems.appendChild(itemEl);
  });

  cartTotal.textContent = formatCurrency(total);
  checkoutBtn.disabled = false;
}

addButtons.forEach(button => {
  button.addEventListener('click', () => {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);
    cart.push({ name, price });
    renderCart();
  });
});

checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) return;
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  alert(`Pedido finalizado! Total: ${formatCurrency(total)}. Obrigado por comprar na Caranguejo Fresh.`);
  cart.length = 0;
  renderCart();
});

renderCart();
