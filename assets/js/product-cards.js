/**
 * GIVA — Product card interactions
 */
(function (global) {
    'use strict';

    var Products = global.GIVAProducts;
    var Cart = global.GIVACart;
    var Wishlist = global.GIVAWishlist;
    var Storage = global.GIVAStorage;

    function bindWishlist(btn) {
        if (btn.dataset.givaWishlistBound) return;
        btn.dataset.givaWishlistBound = 'true';

        btn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            var card = btn.closest('.product-card, .mens-jewelry-card');
            if (!card) return;
            var product = Products.extractProductFromElement(card);
            if (!product) return;

            var added = Wishlist.toggle(product);
            Wishlist.syncHeart(btn, added);
        });
    }

    function bindCartBtn(btn) {
        if (btn.dataset.givaCartBound) return;
        btn.dataset.givaCartBound = 'true';

        btn.addEventListener('click', function (e) {
            e.preventDefault();
            var card = btn.closest('.product-card, .mens-jewelry-card');
            if (!card) return;
            var product = Products.extractProductFromElement(card);
            if (!product) return;

            Cart.add(product);
            Storage.addRecent(product);

            var original = btn.dataset.originalText || btn.textContent.trim();
            btn.dataset.originalText = original;
            btn.textContent = '✓ Added';
            if (btn.style) btn.style.background = '#ccefd5';
            setTimeout(function () {
                btn.textContent = original;
                if (btn.style) btn.style.background = '';
            }, 1500);
        });
    }

    function bindVideoHover() {
        document.querySelectorAll('.product-video').forEach(function (video) {
            if (video.dataset.givaVideoBound) return;
            video.dataset.givaVideoBound = 'true';
            video.pause();

            var card = video.closest('.product-card, .curated-card, .product-media');
            if (!card) return;

            card.addEventListener('mouseenter', function () {
                document.querySelectorAll('.product-video').forEach(function (v) {
                    if (v !== video) {
                        v.pause();
                        v.currentTime = 0;
                    }
                });
                video.play().catch(function () {});
            });

            card.addEventListener('mouseleave', function () {
                video.pause();
                video.currentTime = 0;
            });
        });
    }

    function bindImageHover() {
        document.querySelectorAll('.product-card .product-media').forEach(function (media) {
            if (media.dataset.givaHoverBound) return;
            media.dataset.givaHoverBound = 'true';
        });
    }

    function init() {
        document.querySelectorAll('.wishlist, .wishlist-btn, .mens-wishlist-btn').forEach(bindWishlist);
        document.querySelectorAll('.cart-btn, .mens-cart-btn, .product-card .btn').forEach(bindCartBtn);
        bindVideoHover();
        bindImageHover();
        Wishlist.syncAllHearts();
    }

    global.GIVAProductCards = { init: init };
})(window);
