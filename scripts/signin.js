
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


