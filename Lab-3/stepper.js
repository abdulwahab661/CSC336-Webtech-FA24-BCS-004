// Drill 1: Quantity Stepper (+ and - buttons, never below 1)

let quantity = 1; // the current number

const numberText = document.getElementById("number");
const plusButton = document.getElementById("plus");
const minusButton = document.getElementById("minus");

// + button: add 1
plusButton.addEventListener("click", function () {
  quantity = quantity + 1;
  numberText.textContent = quantity;
});

// - button: subtract 1, but only if we are above 1
minusButton.addEventListener("click", function () {
  if (quantity > 1) {
    quantity = quantity - 1;
    numberText.textContent = quantity;
  }
});
