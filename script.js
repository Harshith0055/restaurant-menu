const foodItems = [
    { id: 1, name: "Paneer Butter Masala", price: 280 },
    { id: 2, name: "Chicken Biryani", price: 250 },
    { id: 3, name: "Masala Dosa", price: 120 },
    { id: 4, name: "Butter Naan", price: 40 },
    { id: 5, name: "Chole Bhature", price: 150 },
    { id: 6, name: "Gulab Jamun", price: 90 }
];

let cart = [];

const menu = document.getElementById("menu");
const cartItems = document.getElementById("cart-items");
const totalDisplay = document.getElementById("total");

// Show Menu
function displayMenu() {
    foodItems.forEach(item => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
            <h3>${item.name}</h3>
            <p>&#8377;${item.price}</p>
            <button onclick="addToCart(${item.id})">Add</button>
        `;
        menu.appendChild(div);
    });
}

// Add to Cart
function addToCart(id) {
    const item = foodItems.find(food => food.id === id);
    const existingItem = cart.find(cartItem => cartItem.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    updateCart();
}

// Update Cart
function updateCart() {
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;

        const li = document.createElement("li");
        li.innerHTML = `
            ${item.name} (x${item.quantity}) - &#8377;${item.price * item.quantity}
            <button onclick="removeItem(${index})">Remove</button>
        `;
        cartItems.appendChild(li);
    });

    totalDisplay.textContent = total;
}

// Remove Item
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

displayMenu();
