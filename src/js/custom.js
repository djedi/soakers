/* Soakers site interactions — dependency-free (no jQuery/Bootstrap JS) */
(function () {
    'use strict';

    // --- Sticky nav shadow ---
    var siteNav = document.querySelector('.site-nav');
    if (siteNav) {
        var onScroll = function () {
            siteNav.classList.toggle('is-stuck', window.scrollY > 120);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // --- Mobile nav collapse (hamburger) ---
    var toggler = document.querySelector('.navbar-toggler');
    var navCollapse = document.getElementById('siteNav');
    if (toggler && navCollapse) {
        toggler.addEventListener('click', function () {
            var expanded = toggler.getAttribute('aria-expanded') === 'true';
            toggler.setAttribute('aria-expanded', String(!expanded));
            navCollapse.classList.toggle('show');
        });
    }

    // --- Dropdown menus ---
    // Top-level items with a submenu open/close it on click at every screen
    // size (hover also previews it on desktop). Each submenu lists its
    // overview page, so the parent never needs to navigate.
    var dropdowns = document.querySelectorAll('.dropdown');
    var desktopNav = window.matchMedia('(min-width: 992px)');
    function closeMenu(d) {
        d.classList.remove('show');
        var t = d.querySelector('.dropdown-toggle');
        if (t) t.setAttribute('aria-expanded', 'false');
    }
    function closeAllMenus(except) {
        dropdowns.forEach(function (d) { if (d !== except) closeMenu(d); });
    }
    dropdowns.forEach(function (dropdown) {
        var toggle = dropdown.querySelector('.dropdown-toggle');
        if (!toggle || !dropdown.querySelector('.dropdown-menu')) return;
        toggle.addEventListener('click', function (e) {
            e.preventDefault();
            var open = dropdown.classList.contains('show');
            closeAllMenus(dropdown);
            dropdown.classList.toggle('show', !open);
            toggle.setAttribute('aria-expanded', String(!open));
        });
        // Desktop menus overlay the page, so close one when focus tabs away.
        // In the stacked mobile menu that would shift items mid-tap, so the
        // click handler closes the other menus there instead.
        dropdown.addEventListener('focusout', function (e) {
            if (!desktopNav.matches) return;
            if (!dropdown.contains(e.relatedTarget)) closeMenu(dropdown);
        });
    });
    document.addEventListener('click', function (e) {
        if (!e.target.closest('.dropdown')) closeAllMenus();
    });
    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        var open = document.querySelector('.dropdown.show');
        if (!open) return;
        closeMenu(open);
        var t = open.querySelector('.dropdown-toggle');
        if (t) t.focus();
    });

    // --- Accordions (FAQ) ---
    // Each question heading gets a native <button> (so it stays a heading for
    // screen readers). Panels are only collapsed once their button exists, so
    // answers remain readable if this script never runs.
    var accButtons = [];
    function setAcc(btn, open) {
        var panel = document.getElementById(btn.getAttribute('aria-controls'));
        btn.setAttribute('aria-expanded', String(open));
        btn.closest('.accordion-title').classList.toggle('active', open);
        if (panel) panel.hidden = !open;
    }
    document.querySelectorAll('.accordion-title').forEach(function (title, i) {
        var panel = title.nextElementSibling;
        var heading = title.querySelector('h1, h2, h3, h4, h5, h6') || title;
        if (!panel || !panel.classList.contains('accordion-content')) return;
        if (!panel.id) panel.id = 'acc-panel-' + i;
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'accordion-title__btn';
        btn.setAttribute('aria-controls', panel.id);
        while (heading.firstChild) btn.appendChild(heading.firstChild);
        heading.appendChild(btn);
        accButtons.push(btn);
        if (title.parentElement) title.parentElement.classList.add('accordion--js');
        setAcc(btn, false);
        btn.addEventListener('click', function () {
            var open = btn.getAttribute('aria-expanded') !== 'true';
            accButtons.forEach(function (o) { setAcc(o, false); });
            if (open) setAcc(btn, true);
        });
        // Clicks on the title padding (outside the button) act on it too
        title.addEventListener('click', function (e) {
            if (!btn.contains(e.target)) btn.click();
        });
    });

    // --- Gallery lightbox ---
    var galleryLinks = Array.prototype.slice.call(document.querySelectorAll('.gallery-view a[href$=".jpg"], .gallery-view a[href$=".jpeg"], .gallery-view a[href$=".png"], .gallery-view a[href$=".webp"]'));
    if (galleryLinks.length) {
        var lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.setAttribute('role', 'dialog');
        lightbox.setAttribute('aria-modal', 'true');
        lightbox.setAttribute('aria-label', 'Image preview');
        lightbox.innerHTML = '<button class="lightbox__close" aria-label="Close preview">&times;</button>' +
            '<button class="lightbox__nav lightbox__nav--prev" aria-label="Previous image">&#8249;</button>' +
            '<img class="lightbox__img" alt="" />' +
            '<button class="lightbox__nav lightbox__nav--next" aria-label="Next image">&#8250;</button>';
        document.body.appendChild(lightbox);

        var lbImg = lightbox.querySelector('.lightbox__img');
        var current = 0;
        var showAt = function (i) {
            current = (i + galleryLinks.length) % galleryLinks.length;
            var link = galleryLinks[current];
            lbImg.src = link.href;
            lbImg.alt = link.querySelector('img') ? link.querySelector('img').alt : '';
        };
        var step = function (delta) { showAt(current + delta); };
        var closeLb = function () {
            lightbox.classList.remove('lightbox--open');
            document.body.classList.remove('no-scroll');
            lbImg.removeAttribute('src');
        };

        if (galleryLinks.length < 2) {
            lightbox.querySelectorAll('.lightbox__nav').forEach(function (b) { b.hidden = true; });
        }

        galleryLinks.forEach(function (link, i) {
            link.addEventListener('click', function (e) {
                e.preventDefault();
                showAt(i);
                lightbox.classList.add('lightbox--open');
                document.body.classList.add('no-scroll');
            });
        });

        lightbox.addEventListener('click', function (e) {
            if (e.target === lightbox) closeLb();
        });
        lightbox.querySelector('.lightbox__close').addEventListener('click', closeLb);
        lightbox.querySelector('.lightbox__nav--prev').addEventListener('click', function () { step(-1); });
        lightbox.querySelector('.lightbox__nav--next').addEventListener('click', function () { step(1); });
        document.addEventListener('keydown', function (e) {
            if (!lightbox.classList.contains('lightbox--open')) return;
            if (e.key === 'Escape') closeLb();
            else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
            else if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
        });
    }

    // --- Back to top ---
    var toTop = document.createElement('div');
    toTop.className = 'to-top';
    toTop.setAttribute('role', 'button');
    toTop.setAttribute('aria-label', 'Back to top');
    toTop.setAttribute('tabindex', '0');
    toTop.innerHTML = '<i class="fas fa-chevron-up" aria-hidden="true"></i>';
    document.body.appendChild(toTop);

    toTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // --- Showroom open/closed status (Mon-Sat 10 AM - 5 PM, Mountain Time) ---
    // Static hours stay in the markup as the fallback; refreshed every minute
    // and when the tab becomes visible so a long-open page never goes stale.
    var statusEls = document.querySelectorAll('[data-open-status]');
    function updateOpenStatus(now) {
        try {
            var parts = new Intl.DateTimeFormat('en-US', {
                timeZone: 'America/Denver', weekday: 'short', hour: 'numeric', hour12: false
            }).formatToParts(new Date(now));
            var day = '', hour = 0;
            parts.forEach(function (p) {
                if (p.type === 'weekday') day = p.value;
                if (p.type === 'hour') hour = parseInt(p.value, 10) % 24;
            });
            var openDay = day !== 'Sun';
            var msg;
            if (openDay && hour >= 10 && hour < 17) msg = 'Open until 5 PM';
            else if (openDay && hour < 10) msg = 'Opens 10 AM today';
            else if (day === 'Sat' || day === 'Sun') msg = 'Opens Mon 10 AM';
            else msg = 'Opens 10 AM tomorrow';
            statusEls.forEach(function (el) { el.textContent = msg; });
        } catch (e) { /* keep the static hours */ }
    }
    if (statusEls.length && window.Intl) {
        // Re-check just after each wall-clock minute; the delay is recomputed
        // every time so a throttled or late timer never drifts off schedule.
        var statusTimer;
        var scheduleStatus = function () {
            clearTimeout(statusTimer);
            var now = Date.now();
            updateOpenStatus(now);
            statusTimer = setTimeout(scheduleStatus, 60000 - (now % 60000) + 50);
        };
        scheduleStatus();
        document.addEventListener('visibilitychange', function () {
            if (!document.hidden) scheduleStatus();
        });
    }

    // --- Click-to-load Google Map ---
    document.querySelectorAll('.map-facade').forEach(function (facade) {
        facade.addEventListener('click', function (e) {
            if (!e.target.closest('.map-facade__load')) return;
            var src = facade.getAttribute('data-map-src');
            if (!src) return;
            var iframe = document.createElement('iframe');
            iframe.src = src;
            iframe.title = 'Map to Soakers hot tub store in Midvale, Utah';
            iframe.width = '100%';
            iframe.height = '450';
            iframe.loading = 'lazy';
            iframe.style.border = '0';
            iframe.style.display = 'block';
            facade.innerHTML = '';
            facade.classList.add('map-facade--loaded');
            facade.appendChild(iframe);
        });
    });
})();
