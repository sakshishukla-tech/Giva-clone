/**
 * GIVA — Shared header, announcement, pincode, mega menu
 */
(function (global) {
    'use strict';

    var S = global.GIVAStorage;
    var announcementTimer = null;

    function initAnnouncementBar() {
        var messages = document.querySelectorAll('.announcement-bar .message');
        if (!messages.length) return;

        var index = 0;
        if (announcementTimer) clearInterval(announcementTimer);

        announcementTimer = setInterval(function () {
            messages[index].classList.remove('active');
            index = (index + 1) % messages.length;
            messages[index].classList.add('active');
        }, 3000);
    }

    function togglePincode() {
        var box = document.getElementById('pincodeBox');
        if (box) box.style.display = box.style.display === 'block' ? 'none' : 'block';
    }

    function closePincode() {
        var box = document.getElementById('pincodeBox');
        if (box) box.style.display = 'none';
    }

    function savePincode(code) {
        if (!/^\d{6}$/.test(code)) return false;
        S.setPincode(code);
        updateDeliveryLabel(code);
        closePincode();
        return true;
    }

    function updateDeliveryLabel(code) {
        var btn = document.querySelector('.delivery-btn');
        if (!btn || !code) return;
        var small = btn.querySelector('small');
        btn.childNodes[0].textContent = '📍 Deliver to ' + code + '\n';
        if (small) small.textContent = 'Update Delivery Pincode';
    }

    function initPincode() {
        var box = document.getElementById('pincodeBox');
        if (!box) return;

        var input = box.querySelector('input');
        var saved = S.getPincode();
        if (saved) {
            if (input) input.value = saved;
            updateDeliveryLabel(saved);
        }

        if (input) {
            input.addEventListener('keydown', function (e) {
                if (e.key === 'Enter') {
                    var val = input.value.trim();
                    if (savePincode(val)) return;
                    global.GIVAToast.show('Please enter a valid 6-digit pincode', 'info');
                }
            });

            input.addEventListener('blur', function () {
                var val = input.value.trim();
                if (/^\d{6}$/.test(val)) savePincode(val);
            });

            input.addEventListener('input', function () {
                this.value = this.value.replace(/\D/g, '').slice(0, 6);
            });
        }
    }

    function initMegaMenu() {
        var categories = document.querySelectorAll('.category');
        var tabContents = document.querySelectorAll('.tab-content');
        if (!categories.length) return;

        categories.forEach(function (category) {
            category.addEventListener('mouseenter', function () {
                var target = category.getAttribute('data-target');
                categories.forEach(function (item) { item.classList.remove('active'); });
                tabContents.forEach(function (content) { content.classList.remove('active'); });
                category.classList.add('active');
                var panel = document.getElementById(target);
                if (panel) panel.classList.add('active');
            });
        });
    }

    function initLogo() {
        document.querySelectorAll('.logo').forEach(function (logo) {
            logo.style.cursor = 'pointer';
            logo.addEventListener('click', function () {
                window.location.href = 'index.html';
            });
        });
    }

    function initHeaderLinks() {
        document.querySelectorAll('.right-icons a').forEach(function (link) {
            var text = link.textContent.toUpperCase();
            if (text.indexOf('STORES') !== -1 && link.getAttribute('href') === '#') {
                link.addEventListener('click', function (e) {
                    e.preventDefault();
                    window.location.href = 'store-locator.html';
                });
            }
            if (text.indexOf('ACCOUNT') !== -1 && link.getAttribute('href') === '#') {
                link.addEventListener('click', function (e) {
                    e.preventDefault();
                    window.location.href = 'login.html';
                });
            }
            if (text.indexOf('WISHLIST') !== -1 && link.getAttribute('href') === '#') {
                link.addEventListener('click', function (e) {
                    e.preventDefault();
                    window.location.href = 'wishlist.html';
                });
            }
            if (text.indexOf('CART') !== -1 && link.getAttribute('href') === '#') {
                link.addEventListener('click', function (e) {
                    e.preventDefault();
                    window.location.href = 'cart.html';
                });
            }
        });
    }

    global.togglePincode = togglePincode;
    global.closePincode = closePincode;

    global.GIVACommon = {
        initAnnouncementBar: initAnnouncementBar,
        initPincode: initPincode,
        initMegaMenu: initMegaMenu,
        initLogo: initLogo,
        initHeaderLinks: initHeaderLinks,
        togglePincode: togglePincode,
        closePincode: closePincode
    };
})(window);
