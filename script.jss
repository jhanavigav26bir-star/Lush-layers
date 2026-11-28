
// WELCOME MESSAGE
window.onload = function() {
    alert("Welcome to Sweet Cake Shop! 🎂❤️");
};

// CAKE ORDER FUNCTION
function orderCake(cakeName, price) {

    let confirmOrder = confirm(
        "Do you want to order " + cakeName +
        " for ₹" + price + "?"
    );

    if (confirmOrder) {

        alert(
            "Congratulations! 🎉\n" +
            "Your order for " + cakeName +
            " has been placed successfully!\n" +
            "Price: ₹" + price +
            "\nThank you for shopping with us! ❤️"
        );

    } else {

        alert("Your order has been cancelled.");

    }
}

// CONTACT MESSAGE
function contactMessage() {
    alert("Thank you for contacting Sweet Cake Shop!");
}

// BACK TO TOP FUNCTION
function goToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
