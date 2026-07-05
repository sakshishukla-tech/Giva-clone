/**
 * GIVA — App bootstrap
 */
(function (global) {
    'use strict';

    var S = global.GIVAStorage;

    function ensureBadge(link, count) {
        var existing = link.querySelector('.giva-count-badge');
        if (count <= 0) {
            if (existing) existing.remove();
            return;
        }
        if (!existing) {
            existing = document.createElement('span');
            existing.className = 'giva-count-badge';
            existing.style.cssText = 'background:#e88ca5;color:#fff;border-radius:50%;font-size:10px;min-width:18px;height:18px;display:inline-flex;align-items:center;justify-content:center;margin-left:4px;padding:0 4px;font-weight:600';
            link.appendChild(existing);
        }
        existing.textContent = count > 99 ? '99+' : count;
    }

    function updateCartCount() {
        var totals = global.GIVACart.getTotals();
        document.querySelectorAll('.right-icons a').forEach(function (link) {
            if (link.textContent.toUpperCase().indexOf('CART') !== -1) {
                ensureBadge(link, totals.count);
            }
        });
    }

    function updateWishlistCount() {
        var count = S.getWishlist().length;
        document.querySelectorAll('.right-icons a').forEach(function (link) {
            if (link.textContent.toUpperCase().indexOf('WISHLIST') !== -1) {
                ensureBadge(link, count);
            }
        });
    }

    function detectPage() {
        var path = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
        if (path.indexOf('gold') !== -1) {
            document.body.dataset.givaPage = 'gold';
        } else {
            document.body.dataset.givaPage = 'silver';
        }
        return path;
    }

    function initCore() {
        global.GIVACommon.initAnnouncementBar();
        global.GIVACommon.initPincode();
        global.GIVACommon.initMegaMenu();
        global.GIVACommon.initLogo();
        global.GIVACommon.initHeaderLinks();
        global.GIVAProducts.getCatalog();
        global.GIVAFilters.init();
        global.GIVASearch.initAll();
        global.GIVAProductCards.init();
        global.GIVASliders.initAll();
        updateCartCount();
        updateWishlistCount();
    }

    function initPage() {
        var page = detectPage();
        if (page.indexOf('wishlist') !== -1 && global.GIVAWishlistPage) {
            global.GIVAWishlistPage.init();
        }
        if (page.indexOf('cart') !== -1 && global.GIVACartPage) {
            global.GIVACartPage.init();
        }
        if (page.indexOf('login') !== -1 && global.GIVALoginPage) {
            global.GIVALoginPage.init();
        }
        if (page.indexOf('store-locator') !== -1 && global.GIVAStoreLocator) {
            global.GIVAStoreLocator.init();
        }
    }

    function init() {
        initCore();
        initPage();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    global.GIVAApp = {
        init: init,
        updateCartCount: updateCartCount,
        updateWishlistCount: updateWishlistCount
    };
})(window);
