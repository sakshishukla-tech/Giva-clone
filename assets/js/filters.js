/**
 * GIVA — Product filters (category, price, metal, color, collection)
 */
(function (global) {
    'use strict';

    var Products = global.GIVAProducts;
    var Search = global.GIVASearch;

    function getCards() {
        return document.querySelectorAll('.product-card[data-giva-id], .mens-jewelry-card[data-giva-id]');
    }

    function showAll() {
        getCards().forEach(function (card) {
            card.style.display = '';
            card.classList.remove('giva-filtered-out');
        });
    }

    function applyFilter(fn) {
        var visible = 0;
        getCards().forEach(function (card) {
            var match = fn(card);
            card.style.display = match ? '' : 'none';
            card.classList.toggle('giva-filtered-out', !match);
            if (match) visible++;
        });
        return visible;
    }

    function parsePriceFilter(text) {
        var t = (text || '').toLowerCase();
        if (/under\s*₹?\s*1500/.test(t)) return { max: 1500 };
        if (/under\s*₹?\s*1499/.test(t)) return { max: 1499 };
        if (/under\s*₹?\s*1999/.test(t)) return { max: 1999 };
        if (/1500\s*-\s*3000/.test(t)) return { min: 1500, max: 3000 };
        if (/3000\s*-\s*5000/.test(t)) return { min: 3000, max: 5000 };
        if (/above\s*₹?\s*5000/.test(t)) return { min: 5000 };
        if (/under\s*₹?\s*(\d+)/.test(t)) {
            return { max: parseInt(RegExp.$1, 10) };
        }
        return null;
    }

    function parseFilterFromText(text) {
        var t = (text || '').toLowerCase();
        var filter = { category: null, metal: null, color: null, collection: null, price: null };

        filter.price = parsePriceFilter(t);

        if (/ring/.test(t) && !/earring/.test(t)) filter.category = 'rings';
        else if (/necklace|pendant|chain|mangalsutra/.test(t)) filter.category = 'necklaces';
        else if (/bracelet|bangle|cuff/.test(t)) filter.category = 'bracelets';
        else if (/earring|stud|hoop/.test(t)) filter.category = 'earrings';
        else if (/anklet|toe/.test(t)) filter.category = 'anklets';

        if (/925 silver|silver/.test(t) && !/rose/.test(t)) filter.metal = 'silver';
        if (/rose gold/.test(t)) { filter.metal = 'rose-gold'; filter.color = 'rose-gold'; }
        if (/gold/.test(t) && !/rose gold|silver/.test(t)) filter.metal = 'gold';
        if (t === 'silver') filter.color = 'silver';
        if (t === 'gold') filter.color = 'gold';

        if (/shakti/.test(t)) filter.collection = 'Shakti Collection';
        if (/gemstone/.test(t)) filter.collection = 'Gemstone Collection';
        if (/evil eye/.test(t)) filter.collection = 'Evil Eye';

        return filter;
    }

    function matchesFilter(card, filter) {
        var price = parseInt(card.dataset.givaPrice, 10) || 0;
        var category = card.dataset.givaCategory || '';
        var metal = card.dataset.givaMetal || '';
        var collection = card.dataset.givaCollection || '';

        if (filter.price) {
            if (filter.price.min && price < filter.price.min) return false;
            if (filter.price.max && price > filter.price.max) return false;
        }
        if (filter.category && category !== filter.category) return false;
        if (filter.metal && metal !== filter.metal) return false;
        if (filter.color) {
            if (filter.color === 'silver' && metal !== 'silver') return false;
            if (filter.color === 'gold' && metal !== 'gold') return false;
            if (filter.color === 'rose-gold' && metal !== 'rose-gold') return false;
        }
        if (filter.collection && collection.toLowerCase().indexOf(filter.collection.toLowerCase()) === -1) return false;
        return true;
    }

    function applyParsedFilter(filter) {
        return applyFilter(function (card) { return matchesFilter(card, filter); });
    }

    function applySearchHighlight(query) {
        var q = (query || '').trim().toLowerCase();
        if (!q) { showAll(); return; }

        var results = Products.searchProducts(q);
        var ids = results.map(function (p) { return p.id; });

        applyFilter(function (card) {
            var id = card.dataset.givaId;
            var name = (card.querySelector('.name, .product-info h3, .mens-product-title') || {}).textContent || '';
            var match = ids.indexOf(id) !== -1 || name.toLowerCase().includes(q);
            if (match && Search) {
                var nameEl = card.querySelector('.name, .product-info h3, .mens-product-title');
                if (nameEl && !nameEl.dataset.givaHighlighted) {
                    nameEl.dataset.givaOriginal = nameEl.textContent;
                    nameEl.innerHTML = Search.highlight(nameEl.textContent, q);
                    nameEl.dataset.givaHighlighted = 'true';
                }
            }
            return match;
        });

        var section = document.querySelector('.most-gifted, .product-section, .mens-jewelry-section');
        if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function bindMegaMenuFilters() {
        document.querySelectorAll('.mega-menu .column a, .submenu a, .luxury-card').forEach(function (link) {
            link.addEventListener('click', function (e) {
                var text = link.textContent.trim();
                var filter = parseFilterFromText(text);
                var hasFilter = filter.category || filter.metal || filter.color || filter.collection || filter.price;
                if (!hasFilter) return;

                e.preventDefault();
                var onListing = document.querySelector('.product-card[data-giva-id], .mens-jewelry-card[data-giva-id]');
                if (!onListing) {
                    sessionStorage.setItem('giva_filter', JSON.stringify(filter));
                    window.location.href = 'index.html';
                    return;
                }
                applyParsedFilter(filter);
            });
        });
    }

    function restorePendingFilter() {
        var raw = sessionStorage.getItem('giva_filter');
        if (!raw) return;
        sessionStorage.removeItem('giva_filter');
        try {
            applyParsedFilter(JSON.parse(raw));
        } catch (err) {
            /* ignore */
        }
    }

    function init() {
        Products.tagProductCards();
        bindMegaMenuFilters();
        restorePendingFilter();
    }

    global.GIVAFilters = {
        init: init,
        applySearchHighlight: applySearchHighlight,
        applyParsedFilter: applyParsedFilter,
        showAll: showAll
    };
})(window);
