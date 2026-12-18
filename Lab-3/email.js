// Live email validation

const emailInput = document.getElementById("email");
const message = document.getElementById("message");

// Email pattern
const emailPattern = /^[\w.+-]+@[\w.-]+\.[a-zA-Z]{2,}$/;

emailInput.addEventListener("input", function () {
  const value = emailInput.value.trim();

  if (value === "") {
    message.textContent = "";
    message.className = "mt-2";
  } else if (emailPattern.test(value)) {
    message.textContent = "✔ Valid email";
    message.className = "mt-2 text-success";
  } else {
    message.textContent = "✘ Invalid email. Example: name@example.com";
    message.className = "mt-2 text-danger";
  }
});
