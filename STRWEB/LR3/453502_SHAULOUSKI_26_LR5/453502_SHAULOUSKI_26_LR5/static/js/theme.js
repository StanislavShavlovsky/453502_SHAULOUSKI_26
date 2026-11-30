document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    const currentTheme = localStorage.getItem('theme');

    if (currentTheme === 'dark') {
        body.classList.add('dark-theme');
        if (themeToggleBtn) themeToggleBtn.innerHTML = '☀️ Светлая';
    } else {
        if (themeToggleBtn) themeToggleBtn.innerHTML = '🌙 Тёмная';
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            body.classList.toggle('dark-theme');

            const isDark = body.classList.contains('dark-theme');

            if (isDark) {
                localStorage.setItem('theme', 'dark');
                themeToggleBtn.innerHTML = '☀️ Светлая';
            } else {
                localStorage.setItem('theme', 'light');
                themeToggleBtn.innerHTML = '🌙 Тёмная';
            }
        });
    }
});