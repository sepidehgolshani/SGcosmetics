// ******************** Navbar 1 and Navbar2 location ********************
window.addEventListener("scroll", function () {
    const navbar2 = document.querySelector(".navbar2");
    const navbar1Height = document.querySelector(".navbar1").offsetHeight;  // ارتفاع Navbar 1

    // اگر اسکرول بیشتر از ارتفاع Navbar 1 بود
    if (window.scrollY > navbar1Height) {
        navbar2.classList.add("fixed-top");  // اضافه کردن کلاس fixed-top برای تغییر به حالت fixed
        navbar2.classList.remove("sticky-navbar");  // حذف کلاس sticky-navbar
    } else {
        navbar2.classList.remove("fixed-top");  // حذف کلاس fixed-top
        navbar2.classList.add("sticky-navbar");  // اضافه کردن کلاس sticky-navbar
        navbar2.style.top = `${navbar1Height}px`;  // موقعیت Navbar 2 را به زیر Navbar 1 باز می‌گرداند
    }
});



// ******************** For tooltip ********************
document.addEventListener('DOMContentLoaded', function () {
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    console.log(tooltipTriggerList); // Log the list of tooltip elements to check
    tooltipTriggerList.forEach(function (tooltipTriggerEl) {
        new bootstrap.Tooltip(tooltipTriggerEl, {
            html: true
        });
    });
});



// Dynamically change tooltip placement based on screen size
window.addEventListener('resize', function () {
    const tooltipElements = document.querySelectorAll('.custom-tooltip');
    const screenWidth = window.innerWidth;

    tooltipElements.forEach(function (element) {
        if (screenWidth < 768) {
            // For small screens, change the tooltip placement to "top"
            element.setAttribute('data-bs-placement', 'right');
        } else {
            // For larger screens, set the tooltip placement to "bottom"
            element.setAttribute('data-bs-placement', 'bottom');
        }
    });
});
// Call it once when the page loads to adjust the initial tooltip placement
window.dispatchEvent(new Event('resize'));




// ******************** X Button ********************
    document.addEventListener('DOMContentLoaded', function() {
        const navButton = document.querySelector('.nav-button');
        if (navButton) { // بررسی وجود عنصر
            navButton.addEventListener('click', function() {
            navButton.classList.toggle('change');
            });
        }
    });



// ******* navMenu color changes with scrolling down *******
window.addEventListener('scroll', function () {
    const position = window.scrollY;
    const navMenu = document.querySelector('.nav-menu');
    if (position >= 200) {
        navMenu.classList.add('custom-navbar'); 
        
    } else { navMenu.classList.remove('custom-navbar'); }
});




// ******************** Active Menu Item on Click ********************

  // اضافه کردن کلاس active به لینک فعال
  document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    if (link.href === window.location.href) {
     link.classList.add('active');
    }
  });










