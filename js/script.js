let menu = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar")

menu.onclick = () => {
  menu.classList.toggle('bx-x');
  navbar.classList.toggle('active');
}

window.onscroll = () => {
  menu.classList.remove('bx-x');
  navbar.classList.remove('active')
}



// Typed JS
const typed = new Typed('.multiple-text', {
  strings: ['MERN Stack Developer.', 'Frontend Developer.'],
  typeSpeed: 80,
  backSpeed: 80,
  backDelay: 1200,
  loop: true
});



// ------------------------ Project Section Models ------------------------
function openModal(id) {
  document.getElementById(id).style.display = "flex";
}
function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

const tabs = document.querySelectorAll('.tab');
const contents = document.querySelectorAll('.content');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // remove active from all
    tabs.forEach(t => t.classList.remove('active'));
    contents.forEach(c => c.classList.remove('active'));

    // add active to clicked tab + target content
    tab.classList.add('active');
    document.getElementById(tab.dataset.target).classList.add('active');
  });
});









//  ------------------------ Initialize Swiper ------------------------
const swiper = new Swiper('.projects-wrapper', {
  slidesPerView: 1,       // Show exactly 3 cards
  slidesPerGroup: 1,      // Moves 1 card 
  spaceBetween: 30,
  loop: true,
  grabCursor: true,
  centeredSlides: false,
  watchOverflow: true,

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },

  breakpoints: {
    // When window width is >= 640px
    640: {
      slidesPerView: 2,
      spaceBetween: 20,
      centeredSlides: false,
    },
    // When window width is >= 1024px
    1024: {
      slidesPerView: 3,
      spaceBetween: 30,
      centeredSlides: false,
    },
  },

  // Auto play (optional)
  // autoplay: {
  //   delay: 4000,
  //   disableOnInteraction: false,
  // },
});
