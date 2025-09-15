window.onload = function () {
  var signupBtn = document.getElementById("signup-btn");
  var loginBtn = document.getElementById("login-btn");

  // login
  if (signupBtn) {
    signupBtn.addEventListener("click", function () {
      var email = document.getElementById("signup-email").value.trim();
      var password = document.getElementById("signup-password").value.trim();
      var message = document.getElementById("signup-message");

      if (email === "" || password === "") {
        message.style.color = "#B9353F";
        message.textContent = "All inputs is required";
        return;
      }

      // Save to localStorage
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userPassword", password);

      message.style.color = "limegreen";
      message.textContent = "Account created successfully!";

      // Redirect to login after delay
      setTimeout(function () {
        window.location.href = "index.html";
      }, 1500);
    });
  }

  // signup
  if (loginBtn) {
    loginBtn.addEventListener("click", function () {
      var email = document.getElementById("login-email").value.trim();
      var password = document.getElementById("login-password").value.trim();
      var message = document.getElementById("login-message");

      var storedEmail = localStorage.getItem("userEmail");
      var storedPassword = localStorage.getItem("userPassword");

      if (email === "" || password === "") {
        message.style.color = "orange";
        message.textContent = "Please fill in all fields.";
        return;
      }

      if (email === storedEmail && password === storedPassword) {
        message.style.color = "limegreen";
        message.textContent = "Login successful!";

        setTimeout(function () {
          alert("Welcome " + email + "!");
        }, 1000);
      } else {
        message.style.color = "red";
        message.textContent = "Incorrect email or password.";
      }
    });
  }
};


// زرار Sign Up
 signupBtn = document.getElementById("signup-btn");

signupBtn.addEventListener("click", function () {
   name = document.getElementById("signup-name").value.trim();
   email = document.getElementById("signup-email").value.trim();
   password = document.getElementById("signup-password").value.trim();
   signupMessage = document.getElementById("signup-message");

  // تحقق من إن كل البيانات مكتوبة
  if (name === "" || email === "" || password === "") {
    signupMessage.style.color = "orange";
    signupMessage.textContent = "Please fill in all fields.";
    return;
  }

  // تخزين البيانات في localStorage
  localStorage.setItem("userName", name);
  localStorage.setItem("userEmail", email);
  localStorage.setItem("userPassword", password);

  // رسالة نجاح
  signupMessage.style.color = "limegreen";
  signupMessage.textContent = "Account created successfully!";

  // بعد 1.5 ثانية: تحويل المستخدم لفورم تسجيل الدخول
  setTimeout(() => {
   signupForm = document.getElementById("signup-form");
   loginForm = document.getElementById("login-form");

  signupForm.classList.remove("visible");
  signupForm.classList.add("hidden");

  loginForm.classList.remove("hidden");
  loginForm.classList.add("visible");
}, 1500); });