


// ******************** Carousel ********************





// ******************** Swiper for Draggable Cards ********************
document.addEventListener("DOMContentLoaded", function() {
    const swiper = new Swiper(".mySwiper", {
        loop: true, // تکرار اسلایدها
        slidesPerView: 2, // تعداد اسلایدهای قابل نمایش
        spaceBetween: 0, // فاصله بین اسلایدها
        grabCursor: true, // فعال کردن حالت درگ
        
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        }, 
        navigation: {
                nextEl: '.swiper-button-next', // دکمه بعدی
                prevEl: '.swiper-button-prev'  // دکمه قبلی
        },
        breakpoints: {
            640: {
                slidesPerView: 2, // دو اسلاید برای صفحات کوچک
            },
            768: {
                slidesPerView: 4, // چهار اسلاید برای صفحات متوسط
            },
            1024: {
                slidesPerView: 6, // شش اسلاید برای صفحات بزرگ
            }, 
        }
    });
});



// ******************** Timer 00:00:00 ********************
// Set the date we're counting down to
let countDownDate = new Date("Jan 30, 2027 00:00:00").getTime();

// Update the countdown every 1 second
let x = setInterval(function() {

  // Get the current date and time
  let now = new Date().getTime();

  // Calculate the distance between now and the countdown date
  let distance = countDownDate - now;

  // Time calculations for days, hours, minutes, and seconds
  let days = Math.floor(distance / (1000 * 60 * 60 * 24));
  let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Display the result in the element with id="timer"
  document.getElementById("timer").innerHTML = days + "d: " + hours + "h: "
  + minutes + "m: " + seconds + "s ";

  // If the countdown is finished, write some text
  if (distance < 0) {
    clearInterval(x);
    document.getElementById("timer").innerHTML = "EXPIRED";
  }
}, 1000);



// ********************  Image change Animation ********************
document.addEventListener("DOMContentLoaded", function() {
    const slides = document.querySelectorAll('.img-slide'); // Get all images
    let currentIndex = 0; // Start with the first image

    setInterval(() => {
        // Remove 'active' class from the current image
        slides[currentIndex].classList.remove('active');

        // Move to the next image
        currentIndex = (currentIndex + 1) % slides.length;

        // Add 'active' class to the next image
        slides[currentIndex].classList.add('active');
    }, 2000); // Change image every 2 seconds
});



// ********************  ********************