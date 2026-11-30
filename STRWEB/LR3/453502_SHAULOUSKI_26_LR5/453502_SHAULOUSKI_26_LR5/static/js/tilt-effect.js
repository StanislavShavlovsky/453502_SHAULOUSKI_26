window.initTiltEffect = function() {
    "use strict";

    const cards = document.querySelectorAll('.catalog-item:not(.tilt-initialized)');
    const maxTilt = 10;

    cards.forEach((wrapper) => {
        wrapper.classList.add('tilt-initialized');
        wrapper.style.perspective = "1000px";

        const card = wrapper.querySelector("article");
        if (!card) return;

        card.style.transformStyle = "preserve-3d";

        wrapper.addEventListener("mousemove", (event) => {
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

            const rect = wrapper.getBoundingClientRect();
            if (!rect.width || !rect.height) return;

            const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
            const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
            const rotateY = x * maxTilt;
            const rotateX = -y * maxTilt;

            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
            card.style.transition = "transform 0.1s ease-out, box-shadow 0.1s ease-out";
            card.style.boxShadow = `0 25px 45px rgba(212, 175, 55, 0.25), 0 0 0 1px rgba(212, 175, 55, 0.3)`;
        });

        wrapper.addEventListener("mouseleave", () => {
            card.style.transform = "";
            card.style.transition = "transform 0.5s ease-out, box-shadow 0.5s ease-out";
            card.style.boxShadow = "";
        });
    });
};

document.addEventListener('DOMContentLoaded', () => {
    if (window.initTiltEffect) window.initTiltEffect();
});