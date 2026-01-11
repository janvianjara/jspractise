// Scenario:
// You receive mixed user input from a form.
// const inputs = ["10", 20, "30px", null, undefined, true, false];
// Tasks:
// Convert only valid numeric values into numbers.
// Ignore values that cannot be converted to a number.
// Calculate the sum of valid numbers.
// If the sum is:
// > 50 → return "High"
// <= 50 → return "Low"
const inputs = ["10", 20, "30px", null, undefined, true, false];

let sum = 0;

for (let value of inputs) {
  if (
    value !== null &&
    value !== undefined &&
    typeof value !== "boolean"
  ) {
    const num = Number(value);

    if (!isNaN(num)) {
      sum += num;
    }
  }
}

console.log(sum > 50 ? "High" : "Low");
console.log("Total Sum :", sum);
