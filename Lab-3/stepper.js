// Quantity stepper (min 1)

let quantity = 1;

const numberText = document.getElementById("number");
const plusButton = document.getElementById("plus");
const minusButton = document.getElementById("minus");

// Increment
plusButton.addEventListener("click", function () {
  quantity = quantity + 1;
  numberText.textContent = quantity;
});

// Decrement (min 1)
minusButton.addEventListener("click", function () {
  if (quantity > 1) {
    quantity = quantity - 1;
    numberText.textContent = quantity;
  }
});
