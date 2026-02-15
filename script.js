let currentUser = null;

// Fake Google Login
function login() {
    currentUser = {
        name: "User",
        role: null
    };

    document.getElementById("loginSection").classList.add("hidden");
    document.getElementById("roleSection").classList.remove("hidden");
}

// Choose Role
function chooseRole(role) {
    currentUser.role = role;
    localStorage.setItem("user", JSON.stringify(currentUser));

    document.getElementById("roleSection").classList.add("hidden");

    if (role === "seller") {
        alert("Seller application sent. (Admin must approve manually)");
        document.getElementById("sellerSection").classList.remove("hidden");
    } else {
        document.getElementById("buyerSection").classList.remove("hidden");
        loadProducts();
        getLocation();
    }
}

// Post Product
function postProduct() {
    let name = document.getElementById("productName").value;
    let price = document.getElementById("productPrice").value;
    let lat = parseFloat(document.getElementById("productLat").value);
    let lng = parseFloat(document.getElementById("productLng").value);

    let products = JSON.parse(localStorage.getItem("products")) || [];

    products.push({ name, price, lat, lng });

    localStorage.setItem("products", JSON.stringify(products));

    alert("Product Posted!");
}

// Load Products for Buyer
function loadProducts() {
    let products = JSON.parse(localStorage.getItem("products")) || [];
    let container = document.getElementById("products");
    container.innerHTML = "";

    products.forEach((product, index) => {
        container.innerHTML += `
            <div>
                <h3>${product.name}</h3>
                <p>Price: ${product.price} Rwf</p>
                <button onclick="order(${index})">Order</button>
            </div>
        `;
    });
}

// Get Buyer Location
function getLocation() {
    navigator.geolocation.getCurrentPosition(position => {
        window.buyerLat = position.coords.latitude;
        window.buyerLng = position.coords.longitude;
    });
}

// Order & Calculate Distance
function order(index) {
    let products = JSON.parse(localStorage.getItem("products"));
    let product = products[index];

    let distance = calculateDistance(
        buyerLat,
        buyerLng,
        product.lat,
        product.lng
    );

    alert("Distance: " + distance.toFixed(2) + " km\nPrice: " + product.price + " Rwf");
}

// Haversine Formula
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;

    const a =
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(lat1 * Math.PI / 180) *
        Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon/2) *
        Math.sin(dLon/2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
}
