/**
 * GIVA — Wishlist core
 */
(function (global) {
    'use strict';

    var S = global.GIVAStorage;
    var Toast = global.GIVAToast;

    function isInWishlist(id) {
        return S.getWishlist().some(function (item) { return item.id === id; });
    }

    function add(product) {
        var list = S.getWishlist();
        if (list.some(function (item) { return item.id === product.id; })) {
            return false;
        }
        list.push({
            id: product.id,
            name: product.name,
            price: product.priceDisplay || ('₹' + product.price),
            oldPrice: product.oldPriceDisplay || (product.oldPrice ? '₹' + product.oldPrice : ''),
            image: product.image
        });
        S.setWishlist(list);
        global.GIVAApp && global.GIVAApp.updateWishlistCount();
        Toast.wishlistAdded();
        return true;
    }

    function remove(id) {
        var list = S.getWishlist().filter(function (item) { return item.id !== id; });
        S.setWishlist(list);
        global.GIVAApp && global.GIVAApp.updateWishlistCount();
        Toast.wishlistRemoved();
        return list;
    }

    function toggle(product) {
        if (isInWishlist(product.id)) {
            remove(product.id);
            return false;
        }
        add(product);
        return true;
    }

    function syncHeart(el, active) {
        if (!el) return;

        if (el.classList.contains('wishlist') && !el.querySelector('i')) {
            el.innerHTML = active ? '❤️' : '♡';
            el.style.color = active ? 'red' : '';
            el.classList.toggle('active', active);
            return;
        }

        var icon = el.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-solid', active);
            icon.classList.toggle('fa-regular', !active);
        }
        el.classList.toggle('active', active);
    }

    function syncAllHearts() {
        var list = S.getWishlist();
        var ids = list.map(function (p) { return p.id; });

        document.querySelectorAll('.wishlist, .wishlist-btn, .mens-wishlist-btn').forEach(function (btn) {
            var card = btn.closest('.product-card, .mens-jewelry-card');
            if (!card) return;
            var product = global.GIVAProducts.extractProductFromElement(card);
            if (product) syncHeart(btn, ids.indexOf(product.id) !== -1);
        });
    }

    global.GIVAWishlist = {
        isInWishlist: isInWishlist,
        add: add,
        remove: remove,
        toggle: toggle,
        syncHeart: syncHeart,
        syncAllHearts: syncAllHearts,
        getItems: function () { return S.getWishlist(); }
    };
})(window);
