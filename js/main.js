jQuery(document).ready(function ($) {

    // animation init

    // AOS.init({
    //     // startEvent: 'DOMContentLoaded',
    //     // once: false,
    //     duration: 1200,
    // });
    AOS.init({
        duration: 700,
        easing: 'ease-in-out-sine',
        offset: 80,
        // once: true,
        anchorPlacement: 'top-bottom',
    });

    // linear
    // ease
    // ease-in
    // ease-out
    // ease-in-out
    // ease-in-back
    // ease-out-back
    // ease-in-out-back
    // ease-in-sine
    // ease-out-sine
    // ease-in-out-sine +++
    // ease-in-quad
    // ease-out-quad
    // ease-in-out-quad
    // ease-in-cubic
    // ease-out-cubic
    // ease-in-out-cubic
    // ease-in-quart
    // ease-out-quart
    // ease-in-out-quart




    // HEADER

    $(window).on('scroll load', function () {
        if ($(this).scrollTop() > 10) {
            $('.header').addClass('scroll');
        } else {
            $('.header').removeClass('scroll');
        }
    });

    // submenu
    $('.menu-item-has-children span').click(function () {
        $(this).toggleClass('active');
        $(this).next('.sub-menu').toggleClass('show');
    });
    $(document).click(function (event) {
        let $target = $(event.target);
        if (!$target.closest('.menu-item-has-children span').length & !$target.closest('.menu-item-has-children .sub-menu').length) {
            $('.header__menu>li>span').removeClass('active');
            $('.sub-menu').removeClass('show');
        }
    });

    // mob
    function openMobileMenu() {
        $('.navcol, .menu-overlay').addClass('open');
        $('body').addClass('menu-open');
    }

    function closeMobileMenu() {
        $('.navcol, .menu-overlay').removeClass('open');
        $('body').removeClass('menu-open');
    }

    $('.mebubtn').click(openMobileMenu);
    $('.closemenu, .menu-overlay').click(closeMobileMenu);

    // textsldier

    var swiper = new Swiper(".textslider", {
        effect: "fade",
        loop: true,
        speed: 700,
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        fadeEffect: {
            crossFade: true,
        },
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
    });

    // logo carousel
    var swiper = new Swiper(".logoslider", {
        // slidesPerView: 4.5,
        spaceBetween: 10,
        loop: true,
        speed: 6000,
        allowTouchMove: false,
        slidesPerView: 2,
        autoplay: {
            delay: 0,
            disableOnInteraction: false,
        },
        breakpoints: {
            575: {
                slidesPerView: 3,
            },
            768: {
                slidesPerView: 3,
                spaceBetween: 20,
            },
            991: {
                slidesPerView: 4,
                spaceBetween: 20,
            },
            1200: {
                slidesPerView: 4.5,
                spaceBetween: 20,
            },
        },
    });

    // inputmask - tel
    $('.telnum').inputmask({
        "mask": "+ 38 (999) 999-99-99",
        showMaskOnHover: false,
        showMaskOnFocus: false,
    });

    // footer міста
    $('.states').on('click', 'button', function (e) {
        e.preventDefault();

        const $button = $(this);
        const $list = $button.next('ul');

        $button.toggleClass('active');
        $button.attr('aria-expanded', $button.hasClass('active'));
        $list.stop(true, true).slideToggle(300);
    });





//    $('.has-animation').each(function(index) {
//     $(this).delay($(this).data('delay')).queue(function(){
//       $(this).addClass('animate-in');
//     });
//   });

const animationObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = $(el).data('delay') || 0;
      
      setTimeout(() => {
        $(el).addClass('animate-in');
      }, delay);
      
      animationObserver.unobserve(el);
    }
  });
}, { threshold: 0.2 });

$('.has-animation').each(function() {
  animationObserver.observe(this);
});


    // -----------

    // плавинй скрол
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smooth: true,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

})




