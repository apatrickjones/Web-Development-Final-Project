// subscribe alert all pages
let sub = document.querySelector(".newsletter button");
if (sub) {
    sub.onclick = function(event) {
        event.preventDefault(); // stop page refresh
        alert("Thank you for subscribing.");
    };
}



// gallery page add to cart
let addButton = document.querySelectorAll(".gAction button, .pAction button");

if (addButton) {
    for (let i = 0; i < addButton.length; i++) {
        addButton[i].onclick = function(event) {
            event.preventDefault();
            let count = parseInt(sessionStorage.getItem("cartCount")) || 0;
            count++;
            sessionStorage.setItem("cartCount", count);

            alert("Item added to the cart");
        };
    }
}




// view cart
let view = document.querySelector(".view");
if (view) {
    view.onclick = function(event) {
        event.preventDefault();
        let count = sessionStorage.getItem("cartCount") || 0;
        alert("Cart has " + count + " items.");
    };
}



// clear cart
let clear = document.querySelector(".clear");
if (clear) {
    clear.onclick = function(event) {
        event.preventDefault();
        let count = sessionStorage.getItem("cartCount") || 0;
        if (count > 0) {
            sessionStorage.setItem("cartCount", 0);
            alert("Cart cleared");
        } else {
            alert("No items to clear.");
        }
    };
}



// process order
let process = document.querySelector(".process");
if (process) {
    process.onclick = function(event) {
        event.preventDefault();
        let count = sessionStorage.getItem("cartCount") || 0;
        if (count > 0) {
            sessionStorage.setItem("cartCount", 0);
            alert("Thank you for your order");
        } else {
            alert("Cart is empty.");
        }
    };
}



// about page contact form
let contact = document.querySelector(".contact form");
if (contact) {
    contact.onsubmit = function(event) {
        event.preventDefault();
        if (contact.checkValidity()) {
            alert("Thank you for your message");
        }
    };
}
