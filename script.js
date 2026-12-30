/*
const canteenName = "RGUKT Campus Canteen";
const GST_RATE = 0.05;
const foods = [
    { id: 1, name: "Veg Fried Rice", price: 80 },
    { id: 2, name: "Chicken Biryani", price: 150 },
    { id: 3, name: "Masala Dosa", price: 60 },
    { id: 4, name: "Sandwich", price: 50 },
    { id: 5, name: "Fresh Juice", price: 40 }
];
let cart = [];
let customerName = "Guest";
const $ = id => document.getElementById(id);
function money(amount) {
    return  amount.toFixed(2);
}
function exploreScope() {
    var a = "var: function scoped";
    let b = "let: block scoped";
    const c = "const: fixed value";
    function myFunction() {
        let bill = 500;
        return "Function scope: " + bill;
    }
    let blockValue;

    if (true) {
        let x = "Block variable";
        blockValue = x;
    }

    function outer() {
        let value = "Lexical scope";

        function inner() {
            return value;
        }

        return inner();
    }

    $("scopeOutput").textContent =
        a + "\n" +
        b + "\n" +
        c + "\n" +
        "Global: " + canteenName + "\n" +
        myFunction() + "\n" +
        blockValue + "\n" +
        outer();
}
// MODULE 2: FUNCTION TYPES
function calculateTotal(price, quantity) {
    return price * quantity;
}
const calculateGST = function(amount) {
    return amount * GST_RATE;
};
const calculateDiscount = amount => amount * 0.10;
(function() {
    console.log("Canteen Started");
})();
$("declBtn").onclick = function() {
    $("functionOutput").textContent =
        "Total: ₹" + calculateTotal(100, 2);
};
$("exprBtn").onclick = function() {
    $("functionOutput").textContent =
        "GST: " + money(calculateGST(500));
};
$("arrowBtn").onclick = function() {
    $("functionOutput").textContent =
        "Discount: " + money(calculateDiscount(500));
};
$("anonBtn").onclick = function() {
    $("functionOutput").textContent =
        "Anonymous function executed";
};

$("iifeBtn").onclick = function() {
    $("functionOutput").textContent =
        "IIFE executed";
};


// MODULE 3: EVENTS

$("mouseTest").onclick = function() {
    $("eventOutput").textContent = "Mouse clicked";
};

$("mouseTest").onmouseover = function() {
    this.style.background = "#1c7b65";
};

$("mouseTest").onmouseout = function() {
    this.style.background = "";
};

$("keyInput").onkeydown = function(e) {
    $("keyOutput").textContent = "Key pressed: " + e.key;
};

$("keyInput").onkeyup = function(e) {
    $("keyOutput").textContent = "Key released: " + e.key;
};

$("demoName").onfocus = function() {
    this.style.borderColor = "#315da1";
};

$("demoName").onblur = function() {
    this.style.borderColor = "#cbd5e1";
};

$("demoForm").onsubmit = function(e) {
    e.preventDefault();

    $("eventOutput").textContent =
        "Form submitted: " + $("demoName").value;
};


// MODULE 4: EVENT HANDLING AND TRIGGERS

function listenerDemo() {
    $("triggerOutput").textContent = "Event listener executed";
}

$("listenerBtn").addEventListener("click", listenerDemo);

$("removeBtn").onclick = function() {
    $("listenerBtn").removeEventListener("click", listenerDemo);

    $("triggerOutput").textContent = "Event listener removed";
};

$("propertyBtn").onclick = function() {
    $("triggerOutput").textContent = "onclick event executed";
};

function inlineDemo() {
    $("triggerOutput").textContent = "Inline event executed";
}

$("autoAddBtn").onclick = function() {
    let button = $("foodGrid").querySelector(".add-btn");

    if (button) {
        button.click();
    }
};

$("cartItems").addEventListener("cartUpdated", function() {
    $("triggerOutput").textContent = "Cart updated event received";
});
$("dispatchBtn").onclick = function() {
    $("cartItems").dispatchEvent(new Event("cartUpdated"));
};

document.addEventListener("orderPlaced", function(e) {
    $("triggerOutput").textContent =
        "Order " + e.detail.orderId + " placed successfully";
});


// MODULE 5: POPUP BOXES

$("alertBtn").onclick = function() {
    alert("Welcome to " + canteenName);
};

$("confirmBtn").onclick = function() {
    let result = confirm("Do you want to place an order?");

    $("customerOutput").textContent =
        result ? "Order Confirmed" : "Order Cancelled";
};

$("promptBtn").onclick = function() {
    let name = prompt("Enter your name");

    if (name) {
        customerName = name;
        $("customerOutput").textContent = "Hello " + name;
    }
};


// FOOD MENU

function renderFoods(search = "") {

    let grid = $("foodGrid");

    grid.innerHTML = "";

    foods.forEach(function(food) {

        if (food.name.toLowerCase().includes(search.toLowerCase())) {

            let card = document.createElement("article");

            card.className = "food-card";

            card.innerHTML = `
                <h3>${food.name}</h3>
                <p class="price">${money(food.price)}</p>
                <button class="add-btn">Add to Cart</button>
                <button class="secondary details-btn">Details</button>
            `;

            card.ondblclick = function() {
                alert(food.name + " costs " + money(food.price));
            };

            card.querySelector(".add-btn").onclick = function() {
                addToCart(food.id);
            };

            grid.appendChild(card);
        }
    });
}


// ADD TO CART

function addToCart(id) {

    let item = cart.find(i => i.id === id);

    if (item) {
        item.qty++;
    } else {
        let food = foods.find(f => f.id === id);

        cart.push({
            ...food,
            qty: 1
        });
    }

    renderCart();

    $("cartItems").dispatchEvent(new Event("cartUpdated"));
}


// UPDATE QUANTITY

function updateQty(id, change) {

    let item = cart.find(i => i.id === id);

    if (item) {
        item.qty += change;

        if (item.qty <= 0) {
            removeItem(id);
        }
    }

    renderCart();
}


// REMOVE ITEM

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    renderCart();
}


// DISPLAY CART

function renderCart() {

    let box = $("cartItems");

    box.innerHTML = "";

    cart.forEach(function(item) {

        let row = document.createElement("div");

        row.className = "cart-row";

        row.innerHTML = `
            <span>
                ${item.name}<br>
                ${money(item.price)} ${item.qty}
            </span>

            <span class="qty">
                <button>-</button>
                ${item.qty}
                <button>+</button>
                <button class="secondary">Remove</button>
            </span>
        `;

        let buttons = row.querySelectorAll("button");

        buttons[0].onclick = function() {
            updateQty(item.id, -1);
        };

        buttons[1].onclick = function() {
            updateQty(item.id, 1);
        };

        buttons[2].onclick = function() {
            removeItem(item.id);
        };

        box.appendChild(row);
    });

    let subtotal = 0;

    cart.forEach(function(item) {
        subtotal += item.price * item.qty;
    });

    let gst = calculateGST(subtotal);

    let discount = calculateDiscount(subtotal);

    let total = subtotal + gst - discount;

    $("subtotal").textContent = money(subtotal);
    $("gst").textContent = money(gst);
    $("discount").textContent = money(discount);
    $("total").textContent = money(total);
}


// SEARCH FOOD

$("search").oninput = function() {
    renderFoods(this.value);
};


// CLEAR CART

$("clearCart").onclick = function() {

    cart = [];

    renderCart();
};


// PLACE ORDER

$("placeOrder").onclick = function() {

    if (cart.length === 0) {
        alert("Your cart is empty");
        return;
    }

    if (!confirm("Confirm your order?")) {
        return;
    }

    let name = prompt("Enter your name", customerName);

    if (!name) {
        return;
    }

    customerName = name;

    let orderId = Math.floor(Math.random() * 900) + 100;

    document.dispatchEvent(
        new CustomEvent("orderPlaced", {
            detail: {
                orderId: orderId,
                status: "Success"
            }
        })
    );

    alert(
        "Order placed successfully!\n" +
        "Order ID: " + orderId +
        "\nTotal: " + $("total").textContent
    );

    cart = [];

    renderCart();

    $("status").textContent =
        "Order #" + orderId + " placed successfully";
};
renderFoods();
renderCart();
console.log(canteenName + " initialized");

document.getElementById("declBtn").onclick = function(){
    this.style.background = "green"
}
*/
new Typed("#type_effect", {
    strings: ["Welcome!"],
    typeSpeed: 10,
    loop: true
});
