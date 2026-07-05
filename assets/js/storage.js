/**
 * GIVA — LocalStorage helpers
 */
(function (global) {
    'use strict';

    const KEYS = {
        CART: 'giva_cart',
        WISHLIST: 'wishlist',
        PINCODE: 'giva_pincode',
        LOGIN: 'giva_login',
        RECENT: 'giva_recently_viewed',
        CATALOG: 'giva_product_catalog'
    };

    function read(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            if (raw === null) return fallback;
            return JSON.parse(raw);
        } catch {
            return fallback;
        }
    }

    function write(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }

    function productId(name) {
        return String(name || '')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '') || 'product';
    }

    function parsePrice(text) {
        if (typeof text === 'number') return text;
        const match = String(text || '').replace(/,/g, '').match(/\d+/);
        return match ? parseInt(match[0], 10) : 0;
    }

    global.GIVAStorage = {
        KEYS,
        read,
        write,
        productId,
        parsePrice,

        getCart() {
            return read(KEYS.CART, []);
        },

        setCart(cart) {
            write(KEYS.CART, cart);
        },

        getWishlist() {
            return read(KEYS.WISHLIST, []);
        },

        setWishlist(list) {
            write(KEYS.WISHLIST, list);
        },

        getPincode() {
            return localStorage.getItem(KEYS.PINCODE) || '';
        },

        setPincode(code) {
            localStorage.setItem(KEYS.PINCODE, code);
        },

        getLogin() {
            return read(KEYS.LOGIN, null);
        },

        setLogin(data) {
            write(KEYS.LOGIN, data);
        },

        getRecent() {
            return read(KEYS.RECENT, []);
        },

        addRecent(product) {
            const list = read(KEYS.RECENT, []).filter(function (p) {
                return p.id !== product.id;
            });
            list.unshift(product);
            write(KEYS.RECENT, list.slice(0, 12));
        },

        getCatalog() {
            return read(KEYS.CATALOG, []);
        },

        setCatalog(catalog) {
            write(KEYS.CATALOG, catalog);
        }
    };
})(window);
