/**
 * GIVA — Toast notifications (inline styles only)
 */
(function (global) {
    'use strict';

    var container = null;
    var styleInjected = false;

    function ensureContainer() {
        if (!styleInjected) {
            var style = document.createElement('style');
            style.textContent =
                '.giva-toast-container{position:fixed;top:24px;right:24px;z-index:10000;display:flex;flex-direction:column;gap:10px;pointer-events:none}' +
                '.giva-toast{pointer-events:auto;background:#1a1a1a;color:#fff;padding:14px 22px;border-radius:8px;font-size:14px;font-weight:500;box-shadow:0 8px 24px rgba(0,0,0,.18);opacity:0;transform:translateX(40px);transition:opacity .3s,transform .3s;max-width:320px}' +
                '.giva-toast.show{opacity:1;transform:translateX(0)}' +
                '.giva-toast.success{border-left:4px solid #27ae60}' +
                '.giva-toast.info{border-left:4px solid #e88ca5}' +
                '.giva-toast.remove{border-left:4px solid #e74c3c}';
            document.head.appendChild(style);
            styleInjected = true;
        }
        if (!container) {
            container = document.createElement('div');
            container.className = 'giva-toast-container';
            container.setAttribute('aria-live', 'polite');
            document.body.appendChild(container);
        }
    }

    function show(message, type) {
        ensureContainer();
        var toast = document.createElement('div');
        toast.className = 'giva-toast ' + (type || 'info');
        toast.textContent = message;
        container.appendChild(toast);
        requestAnimationFrame(function () {
            toast.classList.add('show');
        });
        setTimeout(function () {
            toast.classList.remove('show');
            setTimeout(function () {
                toast.remove();
            }, 300);
        }, 2800);
    }

    global.GIVAToast = {
        show: show,
        cartAdded: function () { show('Added to Cart', 'success'); },
        cartRemoved: function () { show('Removed from Cart', 'remove'); },
        wishlistAdded: function () { show('Added to Wishlist', 'success'); },
        wishlistRemoved: function () { show('Removed from Wishlist', 'remove'); }
    };
})(window);
