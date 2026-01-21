let inStockProducts = products.filter(product => product.quantity > 0);

console.log("\n--- Sản phẩm còn hàng trong kho ---");
console.log(inStockProducts);