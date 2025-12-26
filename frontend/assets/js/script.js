'use strict';

/**
 * ====================================
 *  حجز رحلة (الاتصال بالباك إند)
 * ====================================
 */

// أول حاجة: بنشوف لو في فورم للحجز موجودة
const bookingForm = document.getElementById('bookingForm');
const confirmationModal = document.getElementById('confirmation-modal');
const closeModalButton = document.getElementById('close-modal');

if (bookingForm) {
  bookingForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const bookingData = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      departureDate: document.getElementById('departureDate').value,
      returnDate: document.getElementById('returnDate').value,
    };

    try {
      const response = await fetch('http://localhost:5000/api/users/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(bookingData)
      });

      if (response.ok) {
        // إظهار رسالة التأكيد
        confirmationModal.style.display = 'flex';
        bookingForm.reset();
      } else {
        alert('حدث خطأ أثناء الحجز.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('حدث خطأ في الاتصال بالسيرفر.');
    }
  });
}

// إغلاق نموذج التأكيد عند الضغط على زر الإغلاق
closeModalButton.addEventListener('click', function () {
  confirmationModal.style.display = 'none';
});

/**
 * ====================================
 *  navbar toggle
 * ====================================
 */

const overlay = document.querySelector("[data-overlay]");
const navOpenBtn = document.querySelector("[data-nav-open-btn]");
const navbar = document.querySelector("[data-navbar]");
const navCloseBtn = document.querySelector("[data-nav-close-btn]");
const navLinks = document.querySelectorAll("[data-nav-link]");

const navElemArr = [navOpenBtn, navCloseBtn, overlay];

const navToggleEvent = function (elem) {
  for (let i = 0; i < elem.length; i++) {
    elem[i].addEventListener("click", function () {
      navbar.classList.toggle("active");
      overlay.classList.toggle("active");
    });
  }
}

navToggleEvent(navElemArr);
navToggleEvent(navLinks);

/**
 * header sticky & go to top
 */

const header = document.querySelector("[data-header]");
const goTopBtn = document.querySelector("[data-go-top]");

window.addEventListener("scroll", function () {
  if (window.scrollY >= 200) {
    header.classList.add("active");
    goTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    goTopBtn.classList.remove("active");
  }
});

// Interactive itineraries
document.querySelectorAll('.day h4').forEach(header => {
  header.addEventListener('click', () => {
      header.nextElementSibling.classList.toggle('active');
  });
});

// Buttons interactions
document.addEventListener('DOMContentLoaded', function() {
  // Book Now buttons
  document.querySelectorAll('.book-btn').forEach(button => {
      button.addEventListener('click', function() {
          const packageName = this.closest('.package-card').querySelector('h3').textContent;
          alert(`Redirecting to booking page for: ${packageName}`);
          // ممكن تخليه يفتح صفحة الحجز
          // window.location.href = "booking.html?package=" + encodeURIComponent(packageName);
      });
  });

  // View Details buttons
  document.querySelectorAll('.details-btn').forEach(button => {
      button.addEventListener('click', function() {
          const card = this.closest('.package-card');
          const packageName = card.querySelector('h3').textContent;
          const price = card.querySelector('.price').textContent;
          const duration = card.querySelector('.duration').textContent;
          
          alert(`Package Details:\n\n${packageName}\nPrice: ${price}\nDuration: ${duration}\n\n(Full description would appear here)`);
          
          // ممكن يظهر موديول تفاصيل هنا
      });
  });
});
document.addEventListener('DOMContentLoaded', function () {
  const backgrounds = [
    "./assets/images/beuty.jpeg",
    './assets/images/white.jpeg',
    './assets/images/beach.avif',
    './assets/images/mountain.jpg',
    './assets/images/city.avif'
  ];

  const heroBgContainer = document.querySelector('.hero-backgrounds');
  let currentIndex = 0;

  // Preload images
  backgrounds.forEach(src => {
    const img = new Image();
    img.src = src;
  });

  // Create background elements
  backgrounds.forEach((src, index) => {
    const bgDiv = document.createElement('div');
    bgDiv.className = `hero-bg ${index === 0 ? 'active' : ''}`;
    bgDiv.style.backgroundImage = `url(${src})`;
    heroBgContainer.appendChild(bgDiv);
  });

  function changeBackground() {
    const allBackgrounds = document.querySelectorAll('.hero-bg');
    allBackgrounds[currentIndex].classList.remove('active');
    currentIndex = (currentIndex + 1) % backgrounds.length;
    allBackgrounds[currentIndex].classList.add('active');
  }

  setInterval(changeBackground, 5000);
});
