// HAMBURGER
const hamburger = document.getElementById('hamburger-icon');
const navMenu = document.getElementById('mobile-nav');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('open');
});

document.querySelectorAll('.nav_items li').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('open');
    });
});


const textElement = document.getElementById("typing-text");
const phrases = [
    "Monthly family support,",
    "clean water,",
    "education,",
    "IT and vocational trainings,",
    "healthcare and lot more."
];

let phraseIndex = 0;
let characterIndex = 0;
let isDeleting = false;
let typeSpeed = 150;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
        textElement.textContent = currentPhrase.substring(0, characterIndex - 1);
        characterIndex--;
        typeSpeed = 50;
    } else {
        textElement.textContent = currentPhrase.substring(0, characterIndex + 1);
        characterIndex++;
        typeSpeed = 150;
    }

    if (!isDeleting && characterIndex === currentPhrase.length) {
        isDeleting = true;
        typeSpeed = 2000;
    } else if (isDeleting && characterIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500;
    }

    setTimeout(typeEffect, typeSpeed);
}

document.addEventListener("DOMContentLoaded", typeEffect);

const carousel = new bootstrap.Carousel('#mainCarousel', {
    interval: 4000,
    pause: 'hover',
    wrap: true
});

const counters = document.querySelectorAll('.stat-count');
const speed = 200;

const startCounting = (counter) => {
    const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText.replace(/,/g, '');
        const inc = target / speed;

        if (count < target) {
            counter.innerText = Math.ceil(count + inc);
            setTimeout(updateCount, 1);
        } else {
            counter.innerText = target.toLocaleString();
        }
    };
    updateCount();
};

const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            startCounting(entry.target);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

counters.forEach(counter => {
    observer.observe(counter);
});

const track = document.querySelector('.testimonal-track');
const slides = Array.from(track.children);
const nextBtn = document.querySelector('#nextBtn');
const prevBtn = document.querySelector('#prevBtn');

let currentSlide = 0;

const moveToSlide = (index) => {
    const slideWidth = slides[0].getBoundingClientRect().width;
    track.style.transform = `translateX(-${slideWidth * index}px)`;
    currentSlide = index;
};

nextBtn.addEventListener('click', () => {
    if (currentSlide < slides.length - 1) {
        moveToSlide(currentSlide + 1);
    } else {
        moveToSlide(0);
    }
});

prevBtn.addEventListener('click', () => {
    if (currentSlide > 0) {
        moveToSlide(currentSlide - 1);
    } else {
        moveToSlide(slides.length - 1);
    }
});

window.addEventListener('resize', () => moveToSlide(currentSlide));

const videoWrapper = document.querySelector('.video-wrapper');
const video = document.getElementById('cardVideo');
const playIcon = document.querySelector('.play-overlay');

videoWrapper.addEventListener('click', () => {
    if (video.paused) {
        video.play();
        playIcon.style.display = 'none';
    } else {
        video.pause();
        playIcon.style.display = 'flex';
    }
});