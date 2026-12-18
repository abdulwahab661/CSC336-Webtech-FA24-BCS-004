// Update navbar based on login status

async function showAuthLinks() {
  const box = document.getElementById("auth-links");
  try {
    const response = await fetch("/api/auth/me");
    const data = await response.json();

    if (data.loggedIn) {
      box.innerHTML = `<span class="nav-link" id="user-name"></span><button id="logout-btn" class="btn btn-sm btn-outline-dark">Logout</button>`;
      // Use textContent to prevent XSS
      document.getElementById("user-name").textContent = "Hi, " + data.name;
      document.getElementById("logout-btn").addEventListener("click", async function () {
        await fetch("/api/auth/logout", { method: "POST" });
        window.location.href = "index.html";
      });
    } else {
      box.innerHTML = `<a class="nav-link" href="login.html">Login</a><a class="nav-link" href="register.html">Register</a>`;
    }
  } catch (error) {
    box.textContent = "";
  }
}

showAuthLinks();
