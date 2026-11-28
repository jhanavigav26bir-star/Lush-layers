
// Welcome Message
window.onload = function() {
    alert("Welcome to Sweet Cake Shop! 🎂");
};

// Cake Order Function
function orderCake(cakeName, price) {
    let confirmOrder = confirm(
        "Do you want to order " + cakeName +
        " for ₹" + price + "?"
    );

    if (confirmOrder) {
        alert(
            "Your " + cakeName +
            " order has been placed successfully! ❤️"
        );
    } else {
        alert("Your order was cancelled.");
    }
}

// Contact Message
function contactMessage() {
    alert("Thank you for contacting Sweet Cake Shop!");
}
