    // Nationality Section  **************************************************
    fetch('https://restcountries.com/v3.1/all')
        .then(response => response.json())
        .then(countries => {
            const nationalitySelect = document.getElementById('Nationality');
            countries.forEach(country => {
                const option = document.createElement('option');
                option.value = country.cca2; // کد کشور
                option.textContent = country.name.common; // نام کشور
                nationalitySelect.appendChild(option);
            });
        })
        .catch(error => console.error('Error fetching countries:', error));

    
    // Initialization of Bootstrap tooltips  **************************************************
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
      return new bootstrap.Tooltip(tooltipTriggerEl)
    });

    // Hide tooltip when typing in the password field
    document.getElementById('password').addEventListener('input', function () {
      var tooltip = bootstrap.Tooltip.getInstance(this); // Get tooltip instance
      tooltip.hide(); // Hide tooltip when typing
    });

  
  // Validation in Front End for submit botton **************************************************
  // https://getbootstrap.com/docs/5.0/forms/validation/
    (function () {
      'use strict'

      // Fetch all the forms we want to apply custom Bootstrap validation styles to
      var forms = document.querySelectorAll('.needs-validation')

      // Loop over them and prevent submission
      Array.prototype.slice.call(forms)
        .forEach(function (form) {
          form.addEventListener('submit', function (event) {
            if (!form.checkValidity()) {
              event.preventDefault()
              event.stopPropagation()
            }

            form.classList.add('was-validated')
          }, false)
        })
    })()
    
// signup برای پسورد  **************************************************
    
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const fnameInput = document.getElementById("fname");
  const lnameInput = document.getElementById("lname");
  const telInput = document.getElementById("tel");
  const acceptCheckbox = document.getElementById("accept");
  
  // Feedback elements
  const requiredFeedback = document.getElementById("empty-username");
  const duplicateFeedback = document.getElementById("duplicate-username");
  const validFeedback = document.getElementById("valid-username");
  const passwordFeedback = document.getElementById("password-requirements");
  const emptyPasswordFeedback = document.getElementById("empty-password");
  const emptyFnameFeedback = document.getElementById("empty-fname");
  const emptyLnameFeedback = document.getElementById("empty-lname");
  const emptyTelFeedback = document.getElementById("empty-tel");

  const existingUsernames = ["johnDoe", "janeDoe", "user123", "shahram"];  // Example existing usernames

  // Reset all feedbacks
  function resetFeedback() {
    requiredFeedback.style.display = "none";
    duplicateFeedback.style.display = "none";
    validFeedback.style.display = "none";
    passwordFeedback.style.display = "none";
    emptyPasswordFeedback.style.display = "none";
    emptyFnameFeedback.style.display = "none";
    emptyLnameFeedback.style.display = "none";
    emptyTelFeedback.style.display = "none";
  }

  // Password validation function
  function validatePassword(password) {
    const passwordPattern = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[^\w\d]).{8,}$/;
    return passwordPattern.test(password); // checks whether the given password matches the pattern
  }

  // Username validation on input
  usernameInput.addEventListener("input", () => {
    resetFeedback();
    const username = usernameInput.value.trim();
    if (username === "") {
      requiredFeedback.style.display = "block";  // Show if empty
    } else if (existingUsernames.includes(username)) {
      duplicateFeedback.style.display = "block";  // Show if duplicate
    } else {
      validFeedback.style.display = "block";  // Show if valid
    }
  });

  // Password validation on input
  passwordInput.addEventListener("input", () => {
    const password = passwordInput.value.trim();

    // Handle required field message
    if (password === "") {
      emptyPasswordFeedback.style.display = "block";  // Show if empty
    } else {
      emptyPasswordFeedback.style.display = "none";  // Hide if not empty
    }

    // Handle pattern validation
    if (!validatePassword(password)) {
      passwordFeedback.style.display = "block";  // Show if invalid
    } else {
      passwordFeedback.style.display = "none";  // Hide if valid
    }
  });

  // Form submission logic
  form.addEventListener("submit", (event) => {
    event.preventDefault();  // Prevent default form submission to check validation

    resetFeedback();  // Reset feedback before validation
    let validForm = true;
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();
    const fname = fnameInput.value.trim();
    const lname = lnameInput.value.trim();
    const tel = telInput.value.trim();

    // Validate username
    if (username === "") {
      requiredFeedback.style.display = "block";
      validForm = false;
    } else if (existingUsernames.includes(username)) {
      duplicateFeedback.style.display = "block";
      validForm = false;
    } else {
      validFeedback.style.display = "block";
    }

    // Validate password
    if (password === "") {
      emptyPasswordFeedback.style.display = "block";  // Show required feedback
      validForm = false;
    } else if (!validatePassword(password)) {
      passwordFeedback.textContent = "Your password must be at least 8 characters long and include uppercase letters, lowercase letters, numbers, and special symbols.";
      passwordFeedback.style.display = "block";
      validForm = false;
    }

    // Validate first name
    if (fname === "") {
      emptyFnameFeedback.style.display = "block";  // Show if empty
      validForm = false;
    }

    // Validate last name
    if (lname === "") {
      emptyLnameFeedback.style.display = "block";  // Show if empty
      validForm = false;
    }

    // Validate mobile number
    const telPattern = /^0\d{10}$/;
    if (tel === "" || !telPattern.test(tel)) {
      emptyTelFeedback.style.display = "block";  // Show if empty or invalid
      validForm = false;
    }

    // Check if the checkbox is checked
    if (!acceptCheckbox.checked) {
      validForm = false;
    }

    // If the form is valid, allow submission
    if (validForm) {
      setTimeout(() => {
        // alert("Form submitted successfully!");
        form.reset();  // Reset the form after successful submission
        resetFeedback();  // Reset feedback after submission
      }, 300);  // Delay for demonstration
    } else {
      console.log("Form validation failed.");
    }
  });

  // Reset feedback when form is reset
  form.addEventListener("reset", resetFeedback);
});



    // signin برای پسورد  **************************************************
    const passwordInput = document.getElementById('password');
    const errorEmpty = document.getElementById('error-empty');
    const errorIncorrect = document.getElementById('error-incorrect');

    // مدیریت پیام‌ها هنگام ارسال فرم
    document.querySelector('form').addEventListener('submit', function (event) {
      event.preventDefault(); // جلوگیری از ارسال فرم
      errorEmpty.style.display = 'none';
      errorIncorrect.style.display = 'none';
      passwordInput.classList.remove('is-invalid', 'is-valid');

      if (!passwordInput.value) {
        errorEmpty.style.display = 'block';
        passwordInput.classList.add('is-invalid');
      } else if (passwordInput.value !== 'correctPassword') { // چک کردن پسورد
        errorIncorrect.style.display = 'block';
        passwordInput.classList.add('is-invalid');
      } else {
        passwordInput.classList.add('is-valid');
        alert('Form submitted successfully!');
      }
    });

    // مخفی کردن پیام خالی هنگام تایپ کردن
    passwordInput.addEventListener('input', function () {
      if (passwordInput.value) {
        errorEmpty.style.display = 'none'; // مخفی کردن پیام "empty"
        passwordInput.classList.remove('is-invalid');
      }
    });


