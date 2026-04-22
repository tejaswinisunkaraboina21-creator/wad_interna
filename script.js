// Register
function register() {
    let user = document.getElementById("regUser").value;
    let pass = document.getElementById("regPass").value;

    localStorage.setItem("user", user);
    localStorage.setItem("pass", pass);

    alert("Registered!");
    window.location.href = "index.html";
}

// Login
function login() {
    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;

    if (user === localStorage.getItem("user") &&
        pass === localStorage.getItem("pass")) {
        window.location.href = "catalog.html";
    } else {
        alert("Invalid login");
    }
}

// Add to cart
function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({name, price});
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
}

// Load cart
if (document.getElementById("cartList")) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let total = 0;

    cart.forEach(item => {
        total += item.price;
        document.getElementById("cartList").innerHTML +=
            `<li class="list-group-item">${item.name} - ₹${item.price}</li>`;
    });

    document.getElementById("total").innerText = total;
}
function addToCart(name, price, img) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name: name,
        price: price,
        img: img
    });

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
}b