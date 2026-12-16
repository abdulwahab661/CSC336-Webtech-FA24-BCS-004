// Drill 3: Live email check (Green tick or Red error while typing)

const emailInput = document.getElementById("email");
const message = document.getElementById("message");

// The regular expression: something@something.something
// [\w.+-]+      one or more letters, digits, _ . + -   (before the @)
// @             the @ sign
// [\w.-]+       the domain name (dots allowed, so comsats.edu.pk works)
// \.            a dot
// [a-zA-Z]{2,} at least 2 letters (com, pk, edu ...)

const emailPattern = /^[\w.+-]+@[\w.-]+\.[a-zA-Z]{2,}$/;

emailInput.addEventListener("input", function () {
  const value = emailInput.value.trim();

  if (value === "") {
    // nothing typed: show nothing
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
