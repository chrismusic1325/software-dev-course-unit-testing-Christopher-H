function calculateDiscount(price, discountRate) {
    if (typeof price !== "number" || typeof discountRate !== "number") return null;
    if (discountRate < 0 || discountRate > 1) return null;

    let discountAmount = price - price * discountRate;

    return discountAmount;
}

let productList = [
    { name: "Computer", price: 1000 },
    { name: "Mouse", price: 15 },
    { name: "Monitor", price: 200 },
];

function callBack() {}

function filterProducts(products, callback) {
    if (!Array.isArray(products) || typeof callback !== "function") return [];

    let newArr = products.filter(callback);

    return newArr;
}

function sortInventory(inventory, key) {
    if (!Array.isArray(inventory) || typeof key !== "string") return [];

    return inventory.sort((a, b) => a[key] - b[key]);
}

module.exports = { calculateDiscount, filterProducts, sortInventory };
