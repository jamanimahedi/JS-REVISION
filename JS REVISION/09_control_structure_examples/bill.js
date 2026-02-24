let unit = 201;

let bill;

if (unit <= 250) {
  bill = unit * 15;
} else if (unit <= 500) {
  bill = 250 * 15 + (unit - 250) * 20;
} else if (unit > 500) {
  bill = 250 * 15 + 250 * 20 + (unit - 500) * 30;
}

console.log("total bill", bill);
