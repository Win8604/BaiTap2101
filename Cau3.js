let productPrices = products.map(product => {
    return { name: product.name, price: product.price };
});

console.log("\n--- ảng chỉ chứa Tên và Giá ---");
console.log(productPrices);