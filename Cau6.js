let accessories = products.filter(product => product.category === "Accessories");
let allAccessoriesAvailable = accessories.every(product => product.isAvailable === true);

console.log("\n--- Tất cả phụ kiện đều đang bán? ---");
console.log(allAccessoriesAvailable ? "Đúng, tất cả đang bán" : "Sai, có sản phẩm ngừng bán");