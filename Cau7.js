let totalInventoryValue = products.reduce((total, product) => {
    return total + (product.price * product.quantity);
}, 0);

let formattedValue = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(totalInventoryValue);

console.log("\n--- Câu 7: Tổng giá trị kho hàng ---");
console.log(formattedValue);