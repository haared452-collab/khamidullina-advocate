"use strict";
(() => {
    const header = document.querySelector('.site-header');
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.getElementById('main-nav');
    const mobile = matchMedia('(max-width: 1000px)');
    if (header && toggle && nav) {
        const label = toggle.querySelector('.menu-label');
        const setMenu = (open) => {
            toggle.setAttribute('aria-expanded', String(open));
            header.classList.toggle('menu-open', open);
            if (label)
                label.textContent = open ? 'Закрыть' : 'Меню';
        };
        header.classList.add('has-menu');
        toggle.hidden = false;
        toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
        mobile.addEventListener('change', () => setMenu(false));
        nav.addEventListener('click', (event) => {
            const link = event.target instanceof Element ? event.target.closest('a') : null;
            if (!link || toggle.getAttribute('aria-expanded') !== 'true')
                return;
            setMenu(false);
            const href = link.getAttribute('href');
            const destination = href?.startsWith('#') ? document.getElementById(href.slice(1)) : null;
            if (!destination)
                return;
            if (!destination.hasAttribute('tabindex'))
                destination.tabIndex = -1;
            requestAnimationFrame(() => destination.focus({ preventScroll: true }));
        });
        document.addEventListener('keydown', (event) => {
            if (event.key !== 'Escape' || toggle.getAttribute('aria-expanded') !== 'true')
                return;
            setMenu(false);
            toggle.focus();
        });
        document.addEventListener('click', (event) => {
            if (event.target instanceof Node && !header.contains(event.target) && header.classList.contains('menu-open')) {
                setMenu(false);
                if (nav.contains(document.activeElement))
                    toggle.focus();
            }
        });
    }
    const openDetail = (hash) => {
        const target = document.getElementById(hash.slice(1));
        if (!(target instanceof HTMLDetailsElement))
            return null;
        target.open = true;
        return target;
    };
    openDetail(location.hash);
    window.addEventListener('hashchange', () => openDetail(location.hash));
    document.querySelectorAll('.practice-card a').forEach((link) => {
        link.addEventListener('click', (event) => {
            if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey)
                return;
            const detail = openDetail(link.hash);
            requestAnimationFrame(() => detail?.querySelector('summary')?.focus({ preventScroll: true }));
        });
    });
    const dialog = document.getElementById('request-dialog');
    if (dialog instanceof HTMLDialogElement && typeof dialog.showModal === 'function') {
        document.querySelectorAll('[data-request]').forEach((link) => {
            link.addEventListener('click', (event) => {
                if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey)
                    return;
                event.preventDefault();
                dialog.showModal();
            });
        });
        dialog.addEventListener('click', (event) => {
            if (event.target === dialog)
                dialog.close();
        });
    }
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const observer = new IntersectionObserver((entries) => {
            for (const { isIntersecting, target } of entries) {
                if (!isIntersecting)
                    continue;
                target.classList.add('is-revealing');
                observer.unobserve(target);
            }
        }, { threshold: 0.1 });
        document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
    }
})();
