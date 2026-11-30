document.addEventListener('DOMContentLoaded', () => {
    const parallaxSection = document.getElementById('parallax-section');
    const houses = document.querySelectorAll('.house');
    const magnifier = document.getElementById('magnifier');
    const fadeItems = document.querySelectorAll('.fade-item');

    if (!parallaxSection) return;

    const handleScroll = () => {
        const sectionRect = parallaxSection.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        let progress = 1 - (sectionRect.bottom / (windowHeight + sectionRect.height));
        progress = Math.min(1, Math.max(0, progress));

        houses.forEach(house => {
            const speed = parseFloat(house.dataset.speed) || 0.1;
            let direction = 0;
            if (house.classList.contains('house-left')) direction = -1;
            if (house.classList.contains('house-right')) direction = 1;

            const translateX = direction * progress * 200 * speed;
            const translateY = progress * 30;

            const baseTransform = house.classList.contains('house-center') ? 'translateX(-50%)' : '';

            let scale = 1;
            if (house.classList.contains('house-center')) {
                scale = 1 + progress * 0.15;
            }

            house.style.transform = `${baseTransform} translate(${translateX}px, ${translateY}px) scale(${scale})`;
        });

        if (magnifier) {
            const magX = progress * 400 - 200;
            const magY = Math.sin(progress * Math.PI) * -80;

            const scale = 1 + progress * 0.4;

            magnifier.style.transform = `translate(${magX}px, ${magY}px) scale(${scale})`;
        }
    };

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                handleScroll();
                ticking = false;
            });
            ticking = true;
        }
    });

    handleScroll();

    if (fadeItems.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                } else {
                    entry.target.classList.remove('visible');
                }
            });
        }, { threshold: 0.3 });

        fadeItems.forEach(item => observer.observe(item));
    }
});