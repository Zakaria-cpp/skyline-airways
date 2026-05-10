function login(e) {
  e.preventDefault();

  const username = document.getElementById("login-username").value.trim();
  const password = document.getElementById("login-password").value.trim();

  if (!username || !password) {
    showMsg("login-msg", "Please fill in all fields.", "error");
    return;
  }

  const savedUser = localStorage.getItem("reg-username");
  const savedPass = localStorage.getItem("reg-password");

  if (username === savedUser && password === savedPass) {
    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("currentUser", username);
    window.location.href = "search.html";
  } else {
    showMsg("login-msg", "Invalid username or password.", "error");
  }
}

function register(e) {
  e.preventDefault();

  const username = document.getElementById("reg-username").value.trim();
  const password = document.getElementById("reg-password").value.trim();

  if (!username || !password) {
    showMsg("reg-msg", "Please fill in all fields.", "error");
    return;
  }

  if (password.length < 6) {
    showMsg("reg-msg", "Password must be at least 6 characters.", "error");
    return;
  }

  localStorage.setItem("reg-username", username);
  localStorage.setItem("reg-password", password);

  showMsg("reg-msg", "Account created! You can now sign in.", "success");

  setTimeout(() => {
    document.getElementById("tab-1").checked = true;
  }, 1500);
}

function showMsg(id, text, type) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = text;
  el.className = "msg " + type;
}