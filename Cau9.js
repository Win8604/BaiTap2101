console.log("\n--- Câu 9: Duyệt thuộc tính sản phẩm đầu tiên bằng for...in ---");
let firstProduct = products[0];

for (const key in firstProduct) {
    console.log(`Thuộc tính: ${key} | Giá trị: ${firstProduct[key]}`);
}