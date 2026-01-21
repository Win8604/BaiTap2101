let hasExpensiveProduct = products.some(product => product.price > 30000000);

console.log("\n--- Có sản phẩm giá > 30tr không? ---");
console.log(hasExpensiveProduct ? "Có" : "Không");