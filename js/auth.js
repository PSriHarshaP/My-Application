
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const message = document.getElementById("message");

function showMessage(text) {
  message.textContent = text;
  message.classList.add("show");
}

function clearMessage() {
  message.textContent = "";
  message.classList.remove("show");
}

// Switch to Login
function showLogin() {
  clearMessage();

  loginForm.classList.remove("hidden");
  registerForm.classList.add("hidden");

  document.getElementById("heading").textContent = "Welcome back!";
  document.getElementById("subheading").textContent =
    "Sign in to continue your travel journey.";

  document.getElementById("loginTab").classList.add("active");
  document.getElementById("registerTab").classList.remove("active");
}

// Switch to Registration
function showRegister() {
  clearMessage();

  loginForm.classList.add("hidden");
  registerForm.classList.remove("hidden");

  document.getElementById("heading").textContent = "Join MyTour";
  document.getElementById("subheading").textContent =
    "Create your account and start exploring India.";

  document.getElementById("loginTab").classList.remove("active");
  document.getElementById("registerTab").classList.add("active");
}

// Registration form validation
registerForm.addEventListener("submit", function(event) {
  event.preventDefault();
  clearMessage();

  const name = document.getElementById("registerName").value.trim();
  const mobile = document.getElementById("registerMobile").value.trim();
  const password = document.getElementById("registerPassword").value;
  const confirm = document.getElementById("confirmPassword").value;

  if (name.length === 0) {
    showMessage("Please enter your name.");
    return;
  }

  if (!/^[0-9]{10}$/.test(mobile)) {
    showMessage("Please enter a valid 10-digit mobile number.");
    return;
  }

  if (password.length < 8) {
    showMessage("Password must contain at least 8 characters.");
    return;
  }

  if (password !== confirm) {
    showMessage("Your passwords do not match.");
    return;
  }

  // Demo only: save display name and mobile number
  localStorage.setItem("username", name);
  localStorage.setItem("mobile", mobile);

  showMessage(
    "Demo registration successful! You can now use the Login button."
  );

  registerForm.reset();
});

// Login form validation
loginForm.addEventListener("submit", function(event) {
  event.preventDefault();
  clearMessage();

  const mobile = document.getElementById("loginMobile").value.trim();
  const password = document.getElementById("loginPassword").value;

  if (!/^[0-9]{10}$/.test(mobile)) {
    showMessage("Please enter a valid 10-digit mobile number.");
    return;
  }

  if (password.length === 0) {
    showMessage("Please enter your password.");
    return;
  }

  // Demo navigation only; no real authentication yet
  const savedMobile = localStorage.getItem("mobile");

  if (savedMobile && savedMobile !== mobile) {
    showMessage("This mobile number is not registered in this browser demo.");
    return;
  }

  if (!savedMobile) {
    localStorage.setItem("mobile", mobile);
  }

  window.location.href = "home.html";
});
