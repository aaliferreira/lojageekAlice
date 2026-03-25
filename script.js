let count = 0;
let total = 0;
let toastTimer;

const cartCountElement = document.getElementById('cart-count');
const cartTotalElement = document.getElementById('cart-total');
const toast = document.getElementById('toast');

function updateCartUI() {
    cartCountElement.innerText = `${count} ${count === 1 ? 'item' : 'itens'}`;
    // Formata o valor para Real Brasileiro
    cartTotalElement.innerText = total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function showToast() {
    clearTimeout(toastTimer);
    toast.classList.add("show");
    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

function addToCart(event) {
    // currentTarget garante que pegamos o botão mesmo se houver um ícone dentro
    const price = parseFloat(event.currentTarget.getAttribute('data-price'));
    
    count++;
    total += price;

    updateCartUI();
    showToast();
}

function clearCart() {
    if (count > 0 && confirm("Deseja esvaziar seu carrinho?")) {
        count = 0;
        total = 0;
        updateCartUI();
    }
}

// Event Listeners
document.querySelectorAll('.add-btn').forEach(button => {
    button.addEventListener('click', addToCart);
});

document.getElementById('clear-cart').addEventListener('click', clearCart);