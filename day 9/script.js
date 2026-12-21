const productName = "Development";
const unitPrice = 1200;
const quantity = 3;
const delivery = 250;
const subTotal = unitPrice * quantity;
const finalPrice = subTotal + delivery;

console.log(`${productName}: ${productName}`);
console.log(`${subTotal}: ${subTotal}`);
console.log(`${finalPrice}: ${finalPrice}`);


const fee = 24000;
const registration = 5000;
const installment1 = 10000;
const installment2 = 10000;
const remainingBalance = fee - (installment1 + registration);
const totalPayment = fee + registration + installment1 + installment2;


console.log(`Total Payment: ${totalPayment}`);
console.log(`Remaining Balance: ${remainingBalance}`);
