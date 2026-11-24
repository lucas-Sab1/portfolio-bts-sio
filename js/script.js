// Menu de navigation mobile
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

if (burger && navLinks) {
    burger.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('active');
        burger.setAttribute('aria-expanded', String(isOpen));
    });
}

// Gestion du thème clair / sombre, partagé entre toutes les pages du portfolio.
(() => {
    const themeButton = document.querySelector('.theme-toggle');
    if (!themeButton) return;

    const root = document.documentElement;
    const icon = themeButton.querySelector('.theme-toggle-icon');
    const storageKey = 'portfolio-theme';

    function applyTheme(theme) {
        const isDark = theme === 'dark';

        root.dataset.theme = isDark ? 'dark' : 'light';
        if (icon) icon.textContent = isDark ? '🌙' : '☀️';

        themeButton.setAttribute('aria-pressed', String(isDark));
        themeButton.setAttribute(
            'aria-label',
            isDark ? 'Activer le mode clair' : 'Activer le mode sombre'
        );
        themeButton.setAttribute(
            'title',
            isDark ? 'Passer au mode clair' : 'Passer au mode sombre'
        );
    }

    let savedTheme = null;
    try {
        savedTheme = localStorage.getItem(storageKey);
    } catch (error) {
        // Le site reste utilisable même si le stockage du navigateur est bloqué.
    }

    applyTheme(savedTheme === 'dark' ? 'dark' : 'light');

    themeButton.addEventListener('click', () => {
        const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme);

        try {
            localStorage.setItem(storageKey, nextTheme);
        } catch (error) {
            // Le changement fonctionne pour la page actuelle même sans stockage.
        }
    });
})();
