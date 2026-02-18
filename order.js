const customerOrder = {
  customerName: "Vaishnavi",
  item: "Milk Packet",
  quantity: 2,
  pricePerunit: 30,
};

const totalBill = customerOrder.quantity * customerOrder.pricePerunit;
console.log("Customer: " + customerOrder.customerName);
console.log("Order: " + customerOrder.item);
console.log("Total Amount: " + totalBill);
