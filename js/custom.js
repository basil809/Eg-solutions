document.addEventListener('DOMContentLoaded', () => {
    const menu = document.querySelector('.navbar');
    const openButton = document.querySelector('.menu-toggle');
    const closeButton = document.querySelector('.menu-close');

    if (!menu || !openButton || !closeButton) return;

    const closeMenu = () => {
        menu.classList.remove('is-open');
        document.body.classList.remove('menu-open');
        openButton.setAttribute('aria-expanded', 'false');
    };

    openButton.addEventListener('click', () => {
        menu.classList.add('is-open');
        document.body.classList.add('menu-open');
        openButton.setAttribute('aria-expanded', 'true');
        closeButton.focus();
    });

    closeButton.addEventListener('click', closeMenu);
    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeMenu();
    });
});
