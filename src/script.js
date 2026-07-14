// const loginForm = document.querySelector(".sign-up");
// const registerForm = document.querySelector(".sign-in");
// const signInLink = document.querySelector(".form");
// const signUpLink = document.querySelector("#registerForm");

// loginForm.addEventListener("click", function (e) {
//   e.preventDefault();
//   signInLink.style.display = "none";
//   signUpLink.style.display = "block";
// });

// registerForm.addEventListener("click", function (e) {
//   e.preventDefault();
//   signInLink.style.display = "block";
//   signUpLink.style.display = "none";
// });


// 1. Pehle sahi se buttons aur forms ko select karein
const signUpLink = document.querySelector(".sign-up");   // Register page ka "Sign In" link
const signInLink = document.querySelector(".sign-in");   // Login page ka "Sign Up" link

const registerForm = document.querySelector(".form");    // Register form ka box
const loginForm = document.querySelector("#registerForm"); // Login form ka box

// 2. Jab user "Sign In" link par click kare (Login form dikhao)
signUpLink.addEventListener("click", function (e) {
  e.preventDefault();
  registerForm.style.display = "none";
  loginForm.style.display = "block";
});

// 3. Jab user "Sign Up" link par click kare (Register form dikhao)
signInLink.addEventListener("click", function (e) {
  e.preventDefault();
  loginForm.style.display = "none";      // ⚠️ Pehle login form ko chhupao
  registerForm.style.display = "block";   // Fir register form ko dikhao
});
