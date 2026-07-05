/**
 * GIVA — Shopping cart
 */
(function (global) {
    'use strict';

    var S = global.GIVAStorage;
    var Toast = global.GIVAToast;

    function findItem(cart, id) {
        return cart.find(function (item) { return item.id === id; });
    }

    function add(product, qty) {
        var cart = S.getCart();
        var existing = findItem(cart, product.id);
        var amount = qty || 1;

        if (existing) {
            existing.quantity += amount;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                oldPrice: product.oldPrice || 0,
                priceDisplay: product.priceDisplay || ('₹' + product.price),
                oldPriceDisplay: product.oldPriceDisplay || '',
                image: product.image,
                category: product.category || '',
                metal: product.metal || '',
                quantity: amount
            });
        }

        S.setCart(cart);
        global.GIVAApp && global.GIVAApp.updateCartCount();
        Toast.cartAdded();
        return cart;
    }

    function remove(id) {
        var cart = S.getCart().filter(function (item) { return item.id !== id; });
        S.setCart(cart);
        global.GIVAApp && global.GIVAApp.updateCartCount();
        Toast.cartRemoved();
        return cart;
    }

    function updateQty(id, delta) {
        var cart = S.getCart();
        var item = findItem(cart, id);
        if (!item) return cart;

        item.quantity += delta;
        if (item.quantity <= 0) {
            return remove(id);
        }

        S.setCart(cart);
        global.GIVAApp && global.GIVAApp.updateCartCount();
        return cart;
    }

    function getTotals() {
        var cart = S.getCart();
        var subtotal = 0;
        var originalTotal = 0;
        var count = 0;

        cart.forEach(function (item) {
            subtotal += item.price * item.quantity;
            originalTotal += (item.oldPrice || item.price) * item.quantity;
            count += item.quantity;
        });

        var discount = Math.max(0, originalTotal - subtotal);
        var delivery = subtotal >= 999 || subtotal === 0 ? 0 : 99;
        var total = subtotal + delivery;

        return {
            items: cart,
            count: count,
            subtotal: subtotal,
            discount: discount,
            delivery: delivery,
            total: total
        };
    }

    function formatRupee(n) {
        return '₹' + n.toLocaleString('en-IN');
    }

    global.GIVACart = {
        add: add,
        remove: remove,
        updateQty: updateQty,
        getTotals: getTotals,
        formatRupee: formatRupee,
        getItems: function () { return S.getCart(); }
    };
})(window);
