const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.hero-dot');
const searchForm = document.querySelector('.search-form');
let currentSlide = 0;
let autoSlideTimer = null;

function showSlide(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    slides.forEach((slide, idx) => {
        slide.classList.toggle('hidden', idx !== index);
        slide.classList.toggle('block', idx === index);
    });
    dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === index);
    });
    currentSlide = index;
}

function startAutoSlide() {
    autoSlideTimer = setInterval(() => {
        showSlide(currentSlide + 1);
    }, 5000);
}

function stopAutoSlide() {
    if (autoSlideTimer) {
        clearInterval(autoSlideTimer);
        autoSlideTimer = null;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            showSlide(idx);
            stopAutoSlide();
            startAutoSlide();
        });
    });

    const authForms = document.querySelectorAll('.auth-form');
    authForms.forEach((form) => {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const formName = form.closest('.auth-page')?.dataset.page || 'Form';
            const email = form.querySelector('input[type="email"]')?.value.trim();
            if (email) {
                alert(`${formName} thành công!\nEmail: ${email}`);
            } else {
                alert('Vui lòng điền email để tiếp tục.');
            }
        });
    });

    const prevButton = document.createElement('button');
    const nextButton = document.createElement('button');
    prevButton.textContent = '‹';
    nextButton.textContent = '›';
    prevButton.className = 'hero-nav hero-prev';
    nextButton.className = 'hero-nav hero-next';

    const heroSlider = document.querySelector('.hero-slider');
    if (heroSlider) {
        heroSlider.append(prevButton, nextButton);
    }

    prevButton.addEventListener('click', () => {
        showSlide(currentSlide - 1);
        stopAutoSlide();
        startAutoSlide();
    });

    nextButton.addEventListener('click', () => {
        showSlide(currentSlide + 1);
        stopAutoSlide();
        startAutoSlide();
    });

    showSlide(0);
    startAutoSlide();
});

if (searchForm) {
    searchForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const keyword = event.target.querySelector('input').value.trim();
        if (keyword) {
            alert(`Tìm kiếm: ${keyword} (Chức năng demo)`);
        } else {
            alert('Vui lòng nhập từ khóa tìm kiếm.');
        }
    });
}
