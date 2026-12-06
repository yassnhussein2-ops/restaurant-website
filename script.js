// ===== سلة المشتريات =====

let cart = [];

const cartItems = document.getElementById("cart-items");
const totalPrice = document.getElementById("total-price");
const checkoutBtn = document.getElementById("checkout-btn");

// ===== إضافة المنتجات =====

document.querySelectorAll(".add-btn").forEach(button => {

    button.addEventListener("click", function() {

        const id = this.dataset.id;
        const name = this.dataset.name;
        const price = Number(this.dataset.price);

        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                id,
                name,
                price,
                quantity: 1
            });
        }

        updateCart();

        this.textContent = "✓ تمت الإضافة";

        setTimeout(() => {
            this.textContent = "+ أضف للسلة";
        }, 1000);

    });

});

// ===== تحديث السلة =====

function updateCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">السلة فارغة حالياً</p>';
    }

    cart.forEach(item => {

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <div>
                <h3>${item.name}</h3>
                <p>${item.price} جنيه × ${item.quantity}</p>
            </div>

            <div>
                <strong>${item.price * item.quantity} جنيه</strong>
                <button class="remove-btn" data-id="${item.id}">
                    حذف
                </button>
            </div>
        `;

        cartItems.appendChild(div);

    });

    const total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    totalPrice.textContent = total + " جنيه";

}

// ===== حذف المنتجات =====

cartItems.addEventListener("click", function(event) {

    if (event.target.classList.contains("remove-btn")) {

        const id = event.target.dataset.id;

        cart = cart.filter(item => item.id !== id);

        updateCart();

    }

});

// ===== إتمام الطلب =====

checkoutBtn.addEventListener("click", function() {

    if (cart.length === 0) {
        alert("سلة المشتريات فارغة!");
        return;
    }

    const total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    alert(
        "شكراً لطلبك من L'OR Restaurant!\n" +
        "إجمالي طلبك: " + total + " جنيه"
    );

    cart = [];

    updateCart();

});
