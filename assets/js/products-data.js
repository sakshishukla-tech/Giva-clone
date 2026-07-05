/**
 * GIVA — Product catalog & extraction
 */
(function (global) {
    'use strict';

    var S = global.GIVAStorage;

    function inferCategory(name) {
        var n = (name || '').toLowerCase();
        if (/ring|vanki|solitaire/.test(n)) return 'rings';
        if (/necklace|pendant|chain|mangalsutra/.test(n)) return 'necklaces';
        if (/bracelet|bangle|cuff/.test(n)) return 'bracelets';
        if (/earring|stud|hoop/.test(n)) return 'earrings';
        if (/anklet|toe/.test(n)) return 'anklets';
        if (/coin|box|gift/.test(n)) return 'others';
        return 'others';
    }

    function inferMetal(name, pageType) {
        var n = (name || '').toLowerCase();
        if (/gold|9k|14k|18k|22k|kt/.test(n)) return 'gold';
        if (/rose gold/.test(n)) return 'rose-gold';
        if (/silver|925|sterling/.test(n)) return 'silver';
        return pageType === 'gold' ? 'gold' : 'silver';
    }

    function inferCollection(name) {
        var n = (name || '').toLowerCase();
        if (/shakti/.test(n)) return 'Shakti Collection';
        if (/gemstone|diamond/.test(n)) return 'Gemstone Collection';
        if (/evil eye/.test(n)) return 'Evil Eye';
        if (/mangalsutra/.test(n)) return 'Mangalsutra';
        if (/men|him|kapur/.test(n)) return 'Mens Jewellery';
        return 'General';
    }

    function extractFromIndexCard(card) {
        var nameEl = card.querySelector('.name');
        var priceEl = card.querySelector('.price');
        var imgEl = card.querySelector('.main-img');
        if (!nameEl || !priceEl || !imgEl) return null;

        var name = nameEl.textContent.trim();
        var priceText = priceEl.childNodes[0] ? priceEl.childNodes[0].textContent : priceEl.textContent;
        var oldEl = card.querySelector('.old-price');
        var page = document.body.dataset.givaPage || 'silver';

        return {
            id: S.productId(name),
            name: name,
            price: S.parsePrice(priceText),
            oldPrice: oldEl ? S.parsePrice(oldEl.textContent) : 0,
            priceDisplay: priceText.trim(),
            oldPriceDisplay: oldEl ? oldEl.textContent.trim() : '',
            image: imgEl.src,
            category: inferCategory(name),
            metal: inferMetal(name, page),
            collection: inferCollection(name),
            type: page === 'gold' ? 'gold' : 'silver',
            source: page === 'gold' ? 'gold-jewellery.html' : 'index.html'
        };
    }

    function extractFromGoldCard(card) {
        var nameEl = card.querySelector('.product-info h3');
        var priceEl = card.querySelector('.product-info .price');
        var videoEl = card.querySelector('.product-video source');
        var imgEl = card.querySelector('img');
        if (!nameEl || !priceEl) return null;

        var name = nameEl.textContent.trim();
        var priceText = priceEl.childNodes[0] ? priceEl.childNodes[0].textContent : priceEl.textContent;
        var oldEl = priceEl.querySelector('span');
        var image = imgEl ? imgEl.src : '';

        if (!image && videoEl) {
            image = 'assets/image/bracelet/gold ring.png';
        }

        return {
            id: S.productId(name),
            name: name,
            price: S.parsePrice(priceText),
            oldPrice: oldEl ? S.parsePrice(oldEl.textContent) : 0,
            priceDisplay: priceText.trim(),
            oldPriceDisplay: oldEl ? oldEl.textContent.trim() : '',
            image: image,
            category: inferCategory(name),
            metal: 'gold',
            collection: inferCollection(name),
            type: 'gold',
            source: 'gold-jewellery.html'
        };
    }

    function extractFromCartStyleCard(card) {
        var nameEl = card.querySelector('.product-info h3');
        var priceEl = card.querySelector('.price-box .price, .product-info .price, .price');
        var imgEl = card.querySelector('.product-img img, img');
        if (!nameEl || !priceEl || !imgEl) return null;

        var name = nameEl.textContent.trim();
        var oldEl = card.querySelector('.old-price, .price-box .old-price');

        return {
            id: S.productId(name),
            name: name,
            price: S.parsePrice(priceEl.textContent),
            oldPrice: oldEl ? S.parsePrice(oldEl.textContent) : 0,
            priceDisplay: priceEl.textContent.trim(),
            oldPriceDisplay: oldEl ? oldEl.textContent.trim() : '',
            image: imgEl.src,
            category: inferCategory(name),
            metal: inferMetal(name, 'silver'),
            collection: inferCollection(name),
            type: 'silver',
            source: 'index.html'
        };
    }

    function extractFromMensCard(card) {
        var nameEl = card.querySelector('.mens-product-title');
        var priceEl = card.querySelector('.mens-product-price');
        var imgEl = card.querySelector('.mens-jewelry-image img');
        if (!nameEl || !priceEl || !imgEl) return null;

        var name = nameEl.textContent.trim();
        var priceText = priceEl.childNodes[0] ? priceEl.childNodes[0].textContent : priceEl.textContent;
        var oldEl = priceEl.querySelector('span');

        return {
            id: S.productId(name),
            name: name,
            price: S.parsePrice(priceText),
            oldPrice: oldEl ? S.parsePrice(oldEl.textContent) : 0,
            priceDisplay: priceText.trim(),
            oldPriceDisplay: oldEl ? oldEl.textContent.trim() : '',
            image: imgEl.src,
            category: inferCategory(name),
            metal: inferMetal(name, 'silver'),
            collection: 'Mens Jewellery',
            type: 'silver',
            source: 'index.html'
        };
    }

    function extractProductFromElement(el) {
        if (el.classList.contains('mens-jewelry-card')) return extractFromMensCard(el);
        if (el.querySelector('.product-info h3') && el.querySelector('.product-media')) return extractFromGoldCard(el);
        if (el.querySelector('.name') && el.querySelector('.main-img')) return extractFromIndexCard(el);
        if (el.querySelector('.product-info h3') && el.querySelector('.product-img')) return extractFromCartStyleCard(el);
        return null;
    }

    function scanPageProducts() {
        var products = [];
        var seen = {};

        document.querySelectorAll('.product-card, .mens-jewelry-card').forEach(function (card) {
            var product = extractProductFromElement(card);
            if (product && !seen[product.id]) {
                seen[product.id] = true;
                products.push(product);
            }
        });

        return products;
    }

    function mergeCatalog(fresh) {
        var existing = S.getCatalog();
        var map = {};

        existing.forEach(function (p) { map[p.id] = p; });
        fresh.forEach(function (p) { map[p.id] = p; });

        var merged = Object.keys(map).map(function (k) { return map[k]; });
        S.setCatalog(merged);
        return merged;
    }

    function getCatalog() {
        var pageProducts = scanPageProducts();
        if (pageProducts.length) return mergeCatalog(pageProducts);
        return S.getCatalog();
    }

    function searchProducts(query) {
        var q = (query || '').trim().toLowerCase();
        if (!q) return [];

        return getCatalog().filter(function (p) {
            return (
                p.name.toLowerCase().includes(q) ||
                p.category.toLowerCase().includes(q) ||
                p.metal.toLowerCase().includes(q) ||
                p.collection.toLowerCase().includes(q) ||
                p.type.toLowerCase().includes(q)
            );
        });
    }

    function tagProductCards() {
        document.querySelectorAll('.product-card, .mens-jewelry-card').forEach(function (card) {
            var product = extractProductFromElement(card);
            if (!product) return;
            card.dataset.givaId = product.id;
            card.dataset.givaPrice = product.price;
            card.dataset.givaCategory = product.category;
            card.dataset.givaMetal = product.metal;
            card.dataset.givaCollection = product.collection;
            card.dataset.givaType = product.type;
        });
    }

    global.GIVAProducts = {
        inferCategory: inferCategory,
        inferMetal: inferMetal,
        extractProductFromElement: extractProductFromElement,
        scanPageProducts: scanPageProducts,
        getCatalog: getCatalog,
        searchProducts: searchProducts,
        tagProductCards: tagProductCards
    };
})(window);
