const { calculateDiscount, filterProducts, sortInventory } = require("../product-inventory-functions.js");

describe("calculateDiscount", function () {
    test("checking for valid discount rate", function () {
        expect(calculateDiscount(100, 0.25)).toBe(75);
    });
    test("checking for invalid discount rate", function () {
        expect(calculateDiscount(100, 25)).toBe(null);
    });
    test("checking for non valid input like a letter", function () {
        expect(calculateDiscount(100, "a")).toBe(null);
    });
});

describe("filterProducts", function () {
    let productList = [
        { name: "Computer", price: 1000 },
        { name: "Mouse", price: 15 },
        { name: "Monitor", price: 200 },
    ];
    test("checking for products under $20", function () {
        expect(filterProducts(productList, (product) => product.price < 20)).toEqual([{ name: "Mouse", price: 15 }]);
    });
    test("should fail if passing empty array", function () {
        expect(filterProducts([], (product) => product.price < 20)).toEqual([]);
    });
    test("if a function isn't given as the callback", function () {
        expect(filterProducts(productList, "not a function")).toEqual([]);
    });
});

describe("sortInventory", function () {
    let productList = [
        { name: "Computer", price: 1000 },
        { name: "Mouse", price: 15 },
        { name: "Monitor", price: 200 },
    ];
    test("sorting products from lowest to highest price", function () {
        expect(sortInventory(productList, "price")).toEqual([
            { name: "Mouse", price: 15 },
            { name: "Monitor", price: 200 },
            { name: "Computer", price: 1000 },
        ]);
    });
    test("checking for empty array, should return empty array", function () {
        expect(sortInventory([], "price")).toEqual([]);
    });
    test("checking for non string key, should return empty array ", function () {
        expect(sortInventory(productList, 2)).toEqual([]);
    });
});
