alert("Welcome to Lush Layers Cake Shop!");

let cakes = document.querySelectorAll(".cake");

cakes.forEach(function(cake) {
    cake.addEventListener("click", function() {
        let name = cake.querySelector("h3").innerText;
        let price = cake.querySelector("p").innerText;

        alert("Cake Name: " + name + "\n" + price);
    });
});
