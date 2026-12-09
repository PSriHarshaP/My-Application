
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

  const mobile = document.getElementById("registerMobile").value.trim();
  const password = document.getElementById("registerPassword").value;
  const confirm = document.getElementById("confirmPassword").value;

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

  showMessage(
    "Registration form validated! Account creation and OTP verification will be connected when we build the backend."
  );
});

// Login form validation
loginForm.addEventListener("submit", function(event) {
  event.preventDefault();
  clearMessage();

  const mobile = document.getElementById("loginMobile").value.trim();

  if (!/^[0-9]{10}$/.test(mobile)) {
    showMessage("Please enter a valid 10-digit mobile number.");
    return;
  }

  showMessage(
    "The login screen is ready. We will connect secure login when the backend is built."
  );
});
