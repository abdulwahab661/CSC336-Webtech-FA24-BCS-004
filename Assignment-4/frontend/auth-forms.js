// Handle login and register forms

const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const message = document.getElementById("form-message");

function showMessage(text, type) {
  message.textContent = text;
  message.className = "alert alert-" + type;
}

// POST JSON helper
async function postJson(url, body) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await response.json();
  return { ok: response.ok, data: data };
}

if (loginForm) {
  loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    const result = await postJson("/api/auth/login", {
      email: document.getElementById("email").value.trim(),
      password: document.getElementById("password").value,
    });
    if (result.ok) {
      window.location.href = "index.html";
    } else {
      showMessage(result.data.error, "danger");
    }
  });
}

if (registerForm) {
  registerForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    const result = await postJson("/api/auth/register", {
      name: document.getElementById("name").value.trim(),
      email: document.getElementById("email").value.trim(),
      password: document.getElementById("password").value,
    });
    if (result.ok) {
      showMessage("Account created! Redirecting to login...", "success");
      setTimeout(function () { window.location.href = "login.html"; }, 1200);
    } else {
      showMessage(result.data.error, "danger");
    }
  });
}
