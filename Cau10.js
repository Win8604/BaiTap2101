let activeProductNames = products
    .filter(product => product.isAvailable === true && product.quantity > 0)
    .map(product => product.name);

console.log("\n--- Tên các SP đang bán và còn hàng ---");
console.log(activeProductNames);