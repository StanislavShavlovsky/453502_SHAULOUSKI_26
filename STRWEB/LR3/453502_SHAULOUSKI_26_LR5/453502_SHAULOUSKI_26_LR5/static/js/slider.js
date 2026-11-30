class Slider {
    constructor(containerId, options = {}) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        this.options = {
            loop: true,
            navs: true,
            pags: true,   // default
            auto: true,
            stopMouseHover: true,
            delay: 5000
        };

        Object.assign(this.options, options); // rewrite

        this.slides = Array.from(this.container.querySelectorAll('.slide'));
        this.totalSlides = this.slides.length;
        this.currentIndex = 0;

        this.autoInterval = null;
        this.isHovered = false;

        if (this.totalSlides === 0) return;

        this.init();
    }

    init() {
        this.renderControls();
        this.updateSlide();
        this.bindEvents();

        if (this.options.auto) {
            this.startAutoPlay();
        }
    }

    renderControls() {
        if (this.options.navs) {
            const prevBtn = document.createElement('button');
            prevBtn.className = 'slider-btn slider-prev';
            prevBtn.innerHTML = '&#10094;'; // "<"
            prevBtn.onclick = () => this.prev();

            const nextBtn = document.createElement('button');
            nextBtn.className = 'slider-btn slider-next';
            nextBtn.innerHTML = '&#10095;'; // ">"
            nextBtn.onclick = () => this.next();

            this.container.appendChild(prevBtn);
            this.container.appendChild(nextBtn);
        }

        if (this.options.pags) {
            const pagsContainer = document.createElement('div');
            pagsContainer.className = 'slider-pags';

            this.slides.forEach((_, index) => {
                const dot = document.createElement('span');
                dot.className = 'slider-dot';
                if (index === 0) dot.classList.add('active');
                dot.onclick = () => this.goTo(index);
                pagsContainer.appendChild(dot);
            });

            this.container.appendChild(pagsContainer);
        }

        this.counter = document.createElement('div');
        this.counter.className = 'slider-counter';
        this.container.appendChild(this.counter);
    }

    bindEvents() {
        if (this.options.auto && this.options.stopMouseHover) {
            this.container.addEventListener('mouseenter', () => {
                this.isHovered = true;
                clearInterval(this.autoInterval);
            });
            this.container.addEventListener('mouseleave', () => {
                this.isHovered = false;
                this.startAutoPlay();
            });
        }
    }

    updateSlide() {
        const track = this.container.querySelector('.slider-track');
        if (track) {
            track.style.transform = `translateX(-${this.currentIndex * 100}%)`;
        }

        if (this.options.pags) {
            const dots = this.container.querySelectorAll('.slider-dot');
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === this.currentIndex);
            });
        }

        this.counter.textContent = `${this.currentIndex + 1} / ${this.totalSlides}`;
    }

    next() {
        if (this.currentIndex < this.totalSlides - 1) {
            this.currentIndex++;
        } else if (this.options.loop) {
            this.currentIndex = 0;
        }
        this.updateSlide();
        this.resetAutoPlay();
    }

    prev() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
        } else if (this.options.loop) {
            this.currentIndex = this.totalSlides - 1;
        }
        this.updateSlide();
        this.resetAutoPlay();
    }

    goTo(index) {
        this.currentIndex = index;
        this.updateSlide();
        this.resetAutoPlay();
    }

    startAutoPlay() {
        if (!this.options.auto) return;
        clearInterval(this.autoInterval);
        this.autoInterval = setInterval(() => {
            if (!this.isHovered) {
                this.next();
            }
        }, this.options.delay);
    }

    resetAutoPlay() {
        if (this.options.auto && !this.isHovered) {
            this.startAutoPlay();
        }
    }

    setDelay(newDelayMs) {
        this.options.delay = newDelayMs;
        this.resetAutoPlay();
    }

    updateSettings(newOptions) {
        Object.assign(this.options, newOptions);

        this.container.querySelectorAll('.slider-btn, .slider-pags').forEach(el => el.remove());

        if (this.options.auto) {
            this.startAutoPlay();
        } else {
            clearInterval(this.autoInterval);
        }

        this.renderControls();
        this.updateSlide();
    }
}