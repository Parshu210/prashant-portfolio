// main.js - site interactions & animations

// initialize WOW.js (animate.css)
if (typeof WOW === 'function') {
  new WOW({ mobile: false }).init();
}

// Sticky navbar + Back to top
window.addEventListener('scroll', function () {
  const navbar = document.querySelector('.navbar');
  const backToTop = document.querySelector('.back-to-top');

  if (window.scrollY > 45) {
    navbar.classList.add('sticky-top', 'shadow-sm');
  } else {
    navbar.classList.remove('sticky-top', 'shadow-sm');
  }

  if (window.scrollY > 300) {
    backToTop.style.display = 'block';
  } else {
    backToTop.style.display = 'none';
  }
});

// back to top click
document.addEventListener('DOMContentLoaded', function () {
  const back = document.querySelector('.back-to-top');
  if (back) {
    back.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});

// simple owl carousel init if used
document.addEventListener('DOMContentLoaded', function () {
  if (window.jQuery && jQuery().owlCarousel) {
    $('.testimonial-carousel').owlCarousel({
      autoplay: true,
      smartSpeed: 800,
      loop: true,
      margin: 24,
      dots: true,
      responsive: {
        0: { items: 1 },
        768: { items: 2 },
        992: { items: 3 }
      }
    });
  }
});
