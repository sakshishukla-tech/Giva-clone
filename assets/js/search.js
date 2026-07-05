/**
 * GIVA — Global search with suggestions
 */
(function (global) {
    'use strict';

    var Products = global.GIVAProducts;
    var styleInjected = false;

    function injectStyles() {
        if (styleInjected) return;
        var style = document.createElement('style');
        style.textContent =
            '.giva-search-suggestions{position:absolute;top:calc(100% + 6px);left:0;right:0;background:#fff;border:1px solid #eee;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.12);max-height:320px;overflow-y:auto;z-index:1001;display:none}' +
            '.giva-search-suggestions.active{display:block}' +
            '.giva-search-item{display:flex;align-items:center;gap:12px;padding:10px 14px;cursor:pointer;border-bottom:1px solid #f3f3f3;text-decoration:none;color:inherit}' +
            '.giva-search-item:last-child{border-bottom:none}' +
            '.giva-search-item:hover,.giva-search-item.active{background:#fdf2f5}' +
            '.giva-search-item img{width:44px;height:44px;object-fit:contain;border-radius:6px;background:#fafafa}' +
            '.giva-search-item span{font-size:13px;line-height:1.3}' +
            '.giva-search-item small{display:block;color:#888;font-size:11px;margin-top:2px}' +
            '.giva-search-empty{padding:16px;font-size:13px;color:#666;text-align:center}' +
            '.giva-highlight{background:#ffe4ec;padding:0 2px;border-radius:2px}';
        document.head.appendChild(style);
        styleInjected = true;
    }

    function highlight(text, query) {
        if (!query) return text;
        var re = new RegExp('(' + query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
        return text.replace(re, '<span class="giva-highlight">$1</span>');
    }

    function navigateToProduct(product) {
        window.location.href = product.source || (product.type === 'gold' ? 'gold-jewellery.html' : 'index.html');
    }

    function performSearch(query) {
        var q = (query || '').trim();
        if (!q) return;

        var results = Products.searchProducts(q);
        var target = results.length && results[0].type === 'gold' ? 'gold-jewellery.html' : 'index.html';

        if (window.location.pathname.indexOf(target) !== -1 || window.location.href.indexOf(target) !== -1) {
            global.GIVAFilters && global.GIVAFilters.applySearchHighlight(q);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            sessionStorage.setItem('giva_search_query', q);
            window.location.href = target;
        }
    }

    function initSearchBar(searchBar) {
        if (!searchBar || searchBar.dataset.givaSearchInit) return;
        searchBar.dataset.givaSearchInit = 'true';

        injectStyles();

        var input = searchBar.querySelector('input');
        var button = searchBar.querySelector('button');
        if (!input) return;

        var suggestions = document.createElement('div');
        suggestions.className = 'giva-search-suggestions';
        searchBar.appendChild(suggestions);

        var activeIndex = -1;
        var currentResults = [];

        function hideSuggestions() {
            suggestions.classList.remove('active');
            activeIndex = -1;
        }

        function renderSuggestions(list, query) {
            currentResults = list;
            if (!list.length) {
                suggestions.innerHTML = '<div class="giva-search-empty">No products found</div>';
                suggestions.classList.add('active');
                return;
            }

            suggestions.innerHTML = list.slice(0, 8).map(function (p, i) {
                return (
                    '<a href="#" class="giva-search-item" data-index="' + i + '">' +
                    '<img src="' + p.image + '" alt="">' +
                    '<span>' + highlight(p.name, query) + '<small>' + p.type + ' · ' + p.category + '</small></span>' +
                    '</a>'
                );
            }).join('');
            suggestions.classList.add('active');
        }

        function runSearch() {
            performSearch(input.value);
            hideSuggestions();
        }

        input.addEventListener('input', function () {
            var q = input.value.trim();
            if (q.length < 1) {
                hideSuggestions();
                return;
            }
            renderSuggestions(Products.searchProducts(q), q);
        });

        input.addEventListener('keydown', function (e) {
            var items = suggestions.querySelectorAll('.giva-search-item');
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                activeIndex = Math.min(activeIndex + 1, items.length - 1);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                activeIndex = Math.max(activeIndex - 1, 0);
            } else if (e.key === 'Enter') {
                e.preventDefault();
                if (activeIndex >= 0 && currentResults[activeIndex]) {
                    navigateToProduct(currentResults[activeIndex]);
                } else {
                    runSearch();
                }
                return;
            } else if (e.key === 'Escape') {
                hideSuggestions();
                return;
            } else {
                return;
            }

            items.forEach(function (el, i) {
                el.classList.toggle('active', i === activeIndex);
            });
        });

        suggestions.addEventListener('click', function (e) {
            var item = e.target.closest('.giva-search-item');
            if (!item) return;
            e.preventDefault();
            var idx = parseInt(item.dataset.index, 10);
            if (currentResults[idx]) navigateToProduct(currentResults[idx]);
        });

        if (button) {
            button.addEventListener('click', function (e) {
                e.preventDefault();
                runSearch();
            });
        }

        document.addEventListener('click', function (e) {
            if (!searchBar.contains(e.target)) hideSuggestions();
        });
    }

    function initAll() {
        document.querySelectorAll('.search-bar').forEach(initSearchBar);

        var pending = sessionStorage.getItem('giva_search_query');
        if (pending) {
            sessionStorage.removeItem('giva_search_query');
            var input = document.querySelector('.search-bar input');
            if (input) input.value = pending;
            global.GIVAFilters && global.GIVAFilters.applySearchHighlight(pending);
        }
    }

    global.GIVASearch = {
        initAll: initAll,
        performSearch: performSearch,
        highlight: highlight
    };
})(window);
