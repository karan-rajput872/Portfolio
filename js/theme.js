/**
 * ==========================================================================
 * THEME CONTROLLER (DARK / LIGHT MODE WITH SYSTEM PREFERENCE & PERSISTENCE)
 * ==========================================================================
 */
(function () {
    const STORAGE_KEY = 'portfolio_theme';

    function getPreferredTheme() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved === 'light' || saved === 'dark') return saved;
        } catch (e) { /* ignore storage errors */ }
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
            return 'light';
        }
        return 'dark';
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        const btn = document.getElementById('themeToggle');
        if (btn) {
            const isLight = theme === 'light';
            btn.setAttribute('aria-pressed', String(isLight));
            btn.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
            btn.title = isLight ? 'Switch to dark theme' : 'Switch to light theme';
            const sunIcon = btn.querySelector('.icon-sun');
            const moonIcon = btn.querySelector('.icon-moon');
            if (sunIcon) sunIcon.style.display = isLight ? 'none' : 'block';
            if (moonIcon) moonIcon.style.display = isLight ? 'block' : 'none';
        }
    }

    // Apply immediately on script load
    applyTheme(getPreferredTheme());

    document.addEventListener('DOMContentLoaded', () => {
        applyTheme(document.documentElement.getAttribute('data-theme') || getPreferredTheme());

        const btn = document.getElementById('themeToggle');
        if (btn) {
            btn.addEventListener('click', () => {
                const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
                const next = current === 'light' ? 'dark' : 'light';
                applyTheme(next);
                try {
                    localStorage.setItem(STORAGE_KEY, next);
                } catch (e) { /* ignore */ }
            });
        }
    });
})();
