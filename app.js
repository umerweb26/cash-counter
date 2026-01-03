const chocolateValue = 5;

// ===== PART 1: Browser prompt for single user =====
let totalBill = Number(prompt("Enter total bill amount:"));
let payment = Number(prompt("Enter payment amount:"));

if (payment < totalBill) {
  console.log("Not enough payment. Please pay full amount.");
} else {
  let change = payment - totalBill;
  let chocolates = 0;
  let remainingCash = 0;

  // ===== Chocolate logic =====
  if (change === 7) {
    chocolates = 1;
    remainingCash = 2;
  } else {
    chocolates = Math.floor(change / chocolateValue); // 5rs per chocolate
    remainingCash = change % chocolateValue;          // baki cash
  }

  console.log("----- Prompt Input Result -----");
  console.log("Total bill:", totalBill);
  console.log("Payment:", payment);
  console.log("Change:", change);
  console.log("Chocolates:", chocolates);
  console.log("Cash returned:", remainingCash);
}

// ===== PART 2: Automatic test for bills 1–100 =====
console.log("\n===== Automatic Test for Bills 1–100 =====");

for (let bill = 1; bill <= 100; bill++) {
  // Random payment >= bill
  let autoPayment = bill + Math.floor(Math.random() * 31);
  let change = autoPayment - bill;
  let chocolates = 0;
  let remainingCash = 0;

  // Chocolate logic
  if (change === 7) {
    chocolates = 1;
    remainingCash = 2;
  } else {
    chocolates = Math.floor(change / chocolateValue);
    remainingCash = change % chocolateValue;
  }

  console.log(`Bill: ${bill}, Payment: ${autoPayment}, Change: ${change}, Chocolates: ${chocolates}, Cash Return: ${remainingCash}`);
}
