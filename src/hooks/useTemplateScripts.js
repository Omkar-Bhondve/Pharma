import { useEffect } from 'react';

/**
 * Custom hook to reinitialize jQuery plugins after React component mounts
 * This ensures sliders, dropdowns, and other jQuery-based features work correctly
 */
export const useTemplateScripts = () => {
  useEffect(() => {
    // Dispatch custom event to trigger template script reinitialization
    const event = new Event('page-loaded');
    window.dispatchEvent(event);

    // Reinitialize common jQuery plugins
    if (window.jQuery) {
      const $ = window.jQuery;

      // Reinitialize slick sliders
      if ($.fn.slick) {
        $('.slick-initialized').slick('unslick');
        
        // Category slider
        $('.ltn__category-slider-active-six').slick({
          arrows: true,
          dots: false,
          infinite: true,
          speed: 300,
          slidesToShow: 6,
          slidesToScroll: 1,
          prevArrow: '<a class="slick-prev"><i class="fas fa-arrow-left" alt="Arrow Icon"></i></a>',
          nextArrow: '<a class="slick-next"><i class="fas fa-arrow-right" alt="Arrow Icon"></i></a>',
          responsive: [
            { breakpoint: 1200, settings: { slidesToShow: 4 } },
            { breakpoint: 992, settings: { slidesToShow: 3 } },
            { breakpoint: 768, settings: { slidesToShow: 2 } },
            { breakpoint: 580, settings: { slidesToShow: 2 } }
          ]
        });

        // Main slider
        $('.ltn__slide-one-active').slick({
          autoplay: true,
          autoplaySpeed: 7000,
          arrows: true,
          dots: true,
          fade: true,
          cssEase: 'linear',
          infinite: true,
          speed: 300,
          slidesToShow: 1,
          prevArrow: '<a class="slick-prev"><i class="fas fa-arrow-left" alt="Arrow Icon"></i></a>',
          nextArrow: '<a class="slick-next"><i class="fas fa-arrow-right" alt="Arrow Icon"></i></a>',
          responsive: [
            { breakpoint: 1200, settings: { arrows: false, dots: true } }
          ]
        });

        // Product sliders
        $('.ltn__product-slider-one-active').slick({
          arrows: true,
          dots: false,
          infinite: true,
          speed: 300,
          slidesToShow: 4,
          slidesToScroll: 1,
          prevArrow: '<a class="slick-prev"><i class="fas fa-arrow-left" alt="Arrow Icon"></i></a>',
          nextArrow: '<a class="slick-next"><i class="fas fa-arrow-right" alt="Arrow Icon"></i></a>',
          responsive: [
            { breakpoint: 1200, settings: { slidesToShow: 3 } },
            { breakpoint: 992, settings: { slidesToShow: 2 } },
            { breakpoint: 768, settings: { slidesToShow: 2 } },
            { breakpoint: 580, settings: { slidesToShow: 1 } }
          ]
        });
      }

      // Reinitialize lightcase for images/videos
      if ($.fn.lightcase) {
        $('a[data-rel^=lightcase]').lightcase();
      }

      // Reinitialize nice select
      if ($.fn.niceSelect) {
        $('select').niceSelect();
      }

      // Reinitialize tooltips
      if ($.fn.tooltip) {
        $('[data-toggle="tooltip"]').tooltip();
      }

      // Mobile menu toggle
      $('.mobile-menu-toggle a, .ltn__utilize-toggle').on('click', function(e) {
        e.preventDefault();
        const target = $(this).attr('href');
        $(target).addClass('ltn__utilize-open');
        $('body').addClass('ltn__utilize-open');
      });

      $('.ltn__utilize-close').on('click', function(e) {
        e.preventDefault();
        $(this).closest('.ltn__utilize').removeClass('ltn__utilize-open');
        $('body').removeClass('ltn__utilize-open');
      });

      $('.ltn__utilize-overlay').on('click', function() {
        $(this).removeClass('ltn__utilize-open');
        $('.ltn__utilize').removeClass('ltn__utilize-open');
        $('body').removeClass('ltn__utilize-open');
      });

      // Search toggle
      $('.for-search-show').on('click', function() {
        $('.header-search-1-form').slideDown();
        $(this).hide();
        $('.for-search-close').show();
      });

      $('.for-search-close').on('click', function() {
        $('.header-search-1-form').slideUp();
        $(this).hide();
        $('.for-search-show').show();
      });

      // Dropdown menus
      $('.ltn__main-menu ul li.menu-icon').on('mouseenter', function() {
        $(this).children('ul').stop(true, false, true).slideDown('fast');
      }).on('mouseleave', function() {
        $(this).children('ul').stop(true, false, true).slideUp('fast');
      });
    }

    // Cleanup function
    return () => {
      if (window.jQuery && window.jQuery.fn.slick) {
        $('.slick-initialized').slick('unslick');
      }
    };
  }, []);
};

export default useTemplateScripts;
