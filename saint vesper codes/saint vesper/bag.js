const sizeSelector = document.getElementById("size");
const bagButton = document.querySelector(".add-to-bag");

if (sizeSelector && bagButton) {

const sizeSelector = document.getElementById("size");
const bagButton = document.querySelector(".add-to-bag");

bagButton.addEventListener("click", function() {

    if (sizeSelector.value === "") {
        alert("Please select a size first.");
        return;
    }

    const productName = document.querySelector("main h1").textContent;
    const productPrice = document.querySelector(".product-price").textContent;

    const product = {
        name: productName,
        price: Number(productPrice.replace("£", "").trim()),
        size: sizeSelector.value
    };

    let bag = JSON.parse(localStorage.getItem("saintVesperBag")) || [];

    bag.push(product);

    localStorage.setItem("saintVesperBag", JSON.stringify(bag));

    alert("Added to your bag!");
});}

const bagItems = document.getElementById("bag-items");

if (bagItems) {
    let bag = JSON.parse(localStorage.getItem("saintVesperBag")) || [];

    console.log(bag);
}