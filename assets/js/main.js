const navbar = document.querySelector(".header_list");
const humburger = document.querySelector(".humburger");
const close = document.querySelector(".close_menu");

humburger.addEventListener("click", function () {
    navbar.classList.add("active");
});
close.addEventListener("click", function () {
    navbar.classList.remove("active");
});

// scrollbar header section
window.addEventListener("scroll", function () {
    const scrollHeader = document.querySelector(".header");

    if (window.scrollY > 50) {
        scrollHeader.classList.add("scrolled");
    } else {
        scrollHeader.classList.remove("scrolled");
    }
});



// *****************************features section  slick slider code *****************************
  
$('.perfectSlider').slick({
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 3,
    dots: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
        {
            breakpoint: 1024,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 2,
            }
        },
        {
            breakpoint: 768,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
            }
        },

    ]
});

// ***************************** Testimonial section *****************************
$('.testimonialSec').slick({
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 3,
    dots: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    responsive: [
        {
            breakpoint: 1024,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 2,
            }
        },
        {
            breakpoint: 768,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
            }
        },

    ]
});

AOS.init();
