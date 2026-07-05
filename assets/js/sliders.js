/**
 * GIVA — Sliders (auto, infinite scroll, prev/next, swipe)
 */
(function (global) {
    'use strict';

    var sliderTimers = [];

    function clearTimers() {
        sliderTimers.forEach(clearInterval);
        sliderTimers = [];
    }

    function initScrollSlider(config) {
        var slider = document.querySelector(config.selector);
        if (!slider) return;

        var prevBtn = config.prevSelector ? document.querySelector(config.prevSelector) : null;
        var nextBtn = config.nextSelector ? document.querySelector(config.nextSelector) : null;
        var amount = config.scrollAmount || 300;
        var autoMs = config.autoMs || 0;
        var infinite = config.infinite !== false;

        function slideNext() {
            var maxScroll = slider.scrollWidth - slider.clientWidth;
            if (maxScroll <= 0) return;

            if (slider.scrollLeft >= maxScroll - 10 && infinite) {
                slider.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                slider.scrollBy({ left: amount, behavior: 'smooth' });
            }
        }

        function slidePrev() {
            if (slider.scrollLeft <= 10 && infinite) {
                slider.scrollTo({ left: slider.scrollWidth, behavior: 'smooth' });
            } else {
                slider.scrollBy({ left: -amount, behavior: 'smooth' });
            }
        }

        if (nextBtn) nextBtn.addEventListener('click', slideNext);
        if (prevBtn) prevBtn.addEventListener('click', slidePrev);

        var timer = null;
        if (autoMs > 0) {
            timer = setInterval(slideNext, autoMs);
            sliderTimers.push(timer);
            slider.addEventListener('mouseenter', function () { clearInterval(timer); });
            slider.addEventListener('mouseleave', function () {
                timer = setInterval(slideNext, autoMs);
                sliderTimers.push(timer);
            });
        }

        enableSwipe(slider);
    }

    function initHeroSlider() {
        var slides = document.querySelectorAll('.slider .slide');
        if (!slides.length) return;

        var current = 0;
        var timer = setInterval(function () {
            slides[current].classList.remove('active');
            current = (current + 1) % slides.length;
            slides[current].classList.add('active');
        }, 3000);
        sliderTimers.push(timer);
    }

    function initCategoryMarquee() {
        document.querySelectorAll('.category-slider').forEach(function (slider) {
            if (slider.dataset.givaMarquee) return;
            if (slider.querySelector('.category-wrapper')) return;
            if (!slider.querySelector('.category-item')) return;
            slider.dataset.givaMarquee = 'true';

            if (slider.children.length) {
                slider.innerHTML += slider.innerHTML;
            }

            var speed = 0.5;
            var animation = null;

            function autoScroll() {
                slider.scrollLeft += speed;
                if (slider.scrollLeft >= slider.scrollWidth / 2) {
                    slider.scrollLeft = 0;
                }
                animation = requestAnimationFrame(autoScroll);
            }

            autoScroll();
            slider.addEventListener('mouseenter', function () {
                if (animation) cancelAnimationFrame(animation);
            });
            slider.addEventListener('mouseleave', autoScroll);
            enableSwipe(slider);
        });
    }

    function initNewLaunchSlider() {
        document.querySelectorAll('.new-launch-section .category-wrapper').forEach(function (wrapper) {
            var parent = wrapper.closest('.category-slider');
            if (!parent || wrapper.dataset.givaSliderInit) return;
            wrapper.dataset.givaSliderInit = 'true';

            var prevBtn = parent.querySelector('.slider-btn.prev, .prev');
            var nextBtn = parent.querySelector('.slider-btn.next, .next');
            var amount = 300;
            var autoMs = 3500;

            function slideNext() {
                var maxScroll = wrapper.scrollWidth - wrapper.clientWidth;
                if (maxScroll <= 0) return;
                if (wrapper.scrollLeft >= maxScroll - 10) {
                    wrapper.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    wrapper.scrollBy({ left: amount, behavior: 'smooth' });
                }
            }

            if (nextBtn) nextBtn.addEventListener('click', slideNext);
            if (prevBtn) prevBtn.addEventListener('click', function () {
                wrapper.scrollBy({ left: -amount, behavior: 'smooth' });
            });

            var timer = setInterval(slideNext, autoMs);
            sliderTimers.push(timer);
            wrapper.addEventListener('mouseenter', function () { clearInterval(timer); });
            wrapper.addEventListener('mouseleave', function () {
                timer = setInterval(slideNext, autoMs);
                sliderTimers.push(timer);
            });
            enableSwipe(wrapper);
        });
    }

    function initLatestCollection() {
        initScrollSlider({
            selector: '.latest-jewelry-wrapper',
            prevSelector: '.latest-prev',
            nextSelector: '.latest-next',
            scrollAmount: 780,
            autoMs: 4000
        });
    }

    function initMomentsSlider() {
        initScrollSlider({
            selector: '.moments-slider',
            prevSelector: '.moments-prev',
            nextSelector: '.moments-next',
            scrollAmount: 430,
            autoMs: 3000
        });
    }

    function initCuratedSlider() {
        initScrollSlider({
            selector: '.curated-slider',
            prevSelector: '.curated-prev',
            nextSelector: '.curated-next',
            scrollAmount: 285,
            autoMs: 3500
        });
    }

    function initProductSlider() {
        var section = document.querySelector('.frequently-section .products');
        var prev = document.querySelector('.frequently-section .arrow-btn:first-child');
        var next = document.querySelector('.frequently-section .arrow-btn:last-child');
        if (!section) return;

        var amount = 320;
        if (prev) prev.addEventListener('click', function () {
            section.scrollBy({ left: -amount, behavior: 'smooth' });
        });
        if (next) next.addEventListener('click', function () {
            section.scrollBy({ left: amount, behavior: 'smooth' });
        });
        enableSwipe(section);
    }

    function initGivaGoSlider() {
        var wrapper = document.querySelector('.new-launch-section ~ .category-slider, section .category-slider');
        if (wrapper && wrapper.closest('section')) enableSwipe(wrapper);
    }

    function initJewelleryToggle() {
        document.querySelectorAll('.toggle-btn').forEach(function (btn) {
            if (btn.getAttribute('onclick')) return;
            btn.addEventListener('click', function () {
                document.querySelectorAll('.toggle-btn').forEach(function (b) {
                    b.classList.remove('active');
                });
                btn.classList.add('active');
            });
        });
    }

    function enableSwipe(el) {
        if (!el || el.dataset.givaSwipe) return;
        el.dataset.givaSwipe = 'true';

        var startX = 0;
        var scrollLeft = 0;

        el.addEventListener('touchstart', function (e) {
            startX = e.touches[0].pageX;
            scrollLeft = el.scrollLeft;
        }, { passive: true });

        el.addEventListener('touchmove', function (e) {
            var x = e.touches[0].pageX;
            el.scrollLeft = scrollLeft - (x - startX);
        }, { passive: true });
    }

    function initAll() {
        clearTimers();
        initHeroSlider();
        initCategoryMarquee();
        initNewLaunchSlider();
        initLatestCollection();
        initMomentsSlider();
        initCuratedSlider();
        initProductSlider();
        initJewelleryToggle();
    }

    global.GIVASliders = { initAll: initAll };
})(window);
