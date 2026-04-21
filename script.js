let isSignup = false;

function toggleForm() {
  let formBox = document.querySelector(".container");
  
  formBox.style.transform = "scale(0.9)";
  formBox.style.opacity = "0";

  setTimeout(() => {
    isSignup = !isSignup;

    document.getElementById("formTitle").innerText = isSignup ? "Sign Up" : "Login";
    document.getElementById("name").style.display = isSignup ? "block" : "none";
    document.getElementById("toggleText").innerHTML = isSignup 
      ? 'Already have an account? <span onclick="toggleForm()">Login</span>'
      : 'Don\'t have an account? <span onclick="toggleForm()">Sign Up</span>';

    formBox.style.transform = "scale(1)";
    formBox.style.opacity = "1";
  }, 200);
}

function togglePassword() {
  let pass = document.getElementById("password");
  pass.type = pass.type === "password" ? "text" : "password";
}

// 🔥 AI-like Password Strength Checker
document.getElementById("password").addEventListener("input", function () {
  let password = this.value;
  let strengthText = document.getElementById("strength");

  if (password.length < 6) {
    strengthText.innerText = "Weak Password";
    strengthText.style.color = "red";
  } else if (password.match(/[A-Z]/) && password.match(/[0-9]/)) {
    strengthText.innerText = "Strong Password 🔥";
    strengthText.style.color = "green";
  } else {
    strengthText.innerText = "Medium Password";
    strengthText.style.color = "orange";
  }
});

// Form Submit
document.getElementById("form").addEventListener("submit", function(e) {
  e.preventDefault();

  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let remember = document.getElementById("remember").checked;

  if (isSignup) {
    // Save user data
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);
    alert("Signup Successful!");
  } else {
    // Login check
    let savedEmail = localStorage.getItem("userEmail");
    let savedPassword = localStorage.getItem("userPassword");

    if (email === savedEmail && password === savedPassword) {
      alert("Login Successful!");

      if (remember) {
        localStorage.setItem("rememberEmail", email);
      } else {
        localStorage.removeItem("rememberEmail");
      }

    } else {
      alert("Invalid Credentials!");
    }
  }
});
window.onload = function() {
  let remembered = localStorage.getItem("rememberEmail");
  if (remembered) {
    document.getElementById("email").value = remembered;
  }
};
// 🌙 Dark Mode Toggle
let toggleBtn = document.getElementById("darkToggle");

toggleBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  // Save preference
  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    toggleBtn.innerText = "☀ ";
  } else {
    localStorage.setItem("theme", "light");
    toggleBtn.innerText = "🌙";
  }
});

// Load saved theme
window.onload = function () {
  let savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    toggleBtn.innerText = "☀";
  }

  // existing remember email code
  let remembered = localStorage.getItem("rememberEmail");
  if (remembered) {
    document.getElementById("email").value = remembered;
  }
};