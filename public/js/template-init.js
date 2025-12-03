/**
 * Template Script Initializer
 * This file ensures all jQuery plugins and animations are properly initialized
 * when the React app loads and when routes change
 */

(function() {
  'use strict';

  // Wait for jQuery and all plugins to be loaded
  function initializeTemplateScripts() {
    if (typeof jQuery === 'undefined') {
      console.warn('jQuery not loaded yet, retrying...');
      setTimeout(initializeTemplateScripts, 100);
      return;
    }

    const $ = jQuery;

    // Remove preloader
    $(window).on('load', function() {
      $('#preloader').fadeOut('slow', function() {
        $(this).remove();
      });
    });

    // Initialize slick sliders
    function initSliders() {
      // Destroy existing sliders first
      $('.slick-initialized').each(function() {
        $(this).slick('unslick');
      });

      // Main hero slider
      if ($('.ltn__slide-one-active').length) {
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
            {
              breakpoint: 1200,
              settings: {
                arrows: false,
                dots: true
              }
            }
          ]
        });
      }

      // Category slider
      if ($('.ltn__category-slider-active-six').length) {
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
            {
              breakpoint: 1200,
              settings: {
                slidesToShow: 4,
                slidesToScroll: 1
              }
            },
            {
              breakpoint: 992,
              settings: {
                slidesToShow: 3,
                slidesToScroll: 1
              }
            },
            {
              breakpoint: 768,
              settings: {
                slidesToShow: 2,
                slidesToScroll: 1
              }
            },
            {
              breakpoint: 580,
              settings: {
                slidesToShow: 2,
                slidesToScroll: 1
              }
            }
          ]
        });
      }

      // Product slider
      if ($('.ltn__product-slider-one-active').length) {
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
            {
              breakpoint: 1200,
              settings: {
                slidesToShow: 3,
                slidesToScroll: 1
              }
            },
            {
              breakpoint: 992,
              settings: {
                slidesToShow: 2,
                slidesToScroll: 1
              }
            },
            {
              breakpoint: 768,
              settings: {
                slidesToShow: 2,
                slidesToScroll: 1
              }
            },
            {
              breakpoint: 580,
              settings: {
                slidesToShow: 1,
                slidesToScroll: 1
              }
            }
          ]
        });
      }
    }

    // Initialize other plugins
    function initPlugins() {
      // Lightcase
      if ($.fn.lightcase) {
        $('a[data-rel^=lightcase]').lightcase();
      }

      // Nice Select
      if ($.fn.niceSelect) {
        $('select').niceSelect();
      }

      // Tooltips
      if ($.fn.tooltip) {
        $('[data-toggle="tooltip"]').tooltip();
      }

      // Counter Up
      if ($.fn.counterUp) {
        $('.counter').counterUp({
          delay: 10,
          time: 1000
        });
      }

      // Isotope
      if ($.fn.isotope) {
        $('.ltn__gallery-active').isotope({
          itemSelector: '.ltn__gallery-item',
          percentPosition: true,
          masonry: {
            columnWidth: '.ltn__gallery-sizer'
          }
        });
      }
    }

    // Initialize UI interactions
    function initUI() {
      // Mobile menu toggle
      $('.mobile-menu-toggle a, .ltn__utilize-toggle').off('click').on('click', function(e) {
        e.preventDefault();
        const target = $(this).attr('href');
        $(target).addClass('ltn__utilize-open');
        $('body').addClass('ltn__utilize-open');
      });

      $('.ltn__utilize-close').off('click').on('click', function(e) {
        e.preventDefault();
        $(this).closest('.ltn__utilize').removeClass('ltn__utilize-open');
        $('body').removeClass('ltn__utilize-open');
      });

      $('.ltn__utilize-overlay').off('click').on('click', function() {
        $(this).removeClass('ltn__utilize-open');
        $('.ltn__utilize').removeClass('ltn__utilize-open');
        $('body').removeClass('ltn__utilize-open');
      });

      // Search toggle
      $('.for-search-show').off('click').on('click', function() {
        $('.header-search-1-form').slideDown();
        $(this).hide();
        $('.for-search-close').show();
      });

      $('.for-search-close').off('click').on('click', function() {
        $('.header-search-1-form').slideUp();
        $(this).hide();
        $('.for-search-show').show();
      });

      // Dropdown menus
      $('.ltn__main-menu ul li.menu-icon').off('mouseenter mouseleave').on('mouseenter', function() {
        $(this).children('ul').stop(true, false, true).slideDown('fast');
      }).on('mouseleave', function() {
        $(this).children('ul').stop(true, false, true).slideUp('fast');
      });

      // Sticky header
      $(window).on('scroll', function() {
        const scroll = $(window).scrollTop();
        if (scroll < 245) {
          $('.ltn__header-sticky').removeClass('sticky-active');
        } else {
          $('.ltn__header-sticky').addClass('sticky-active');
        }
      });
    }

    // Main initialization function
    function init() {
      initSliders();
      initPlugins();
      initUI();
    }

    // Initialize on page load
    $(document).ready(function() {
      init();
    });

    // Reinitialize on React route change
    window.addEventListener('page-loaded', function() {
      setTimeout(init, 100);
    });

    console.log('Template scripts initialized');
  }

  // Start initialization
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeTemplateScripts);
  } else {
    initializeTemplateScripts();
  }
})();
