console.log("\n--- Duyệt mảng bằng for...of ---");
for (const product of products) {
    let status = product.isAvailable ? "Đang bán" : "Ngừng bán";
    console.log(`${product.name} - ${product.category} - ${status}`);
}