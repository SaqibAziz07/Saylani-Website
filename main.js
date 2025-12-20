const firstNav = document.querySelector(".first_nav");
const secondNav = document.querySelector(".second_nav");
const spacer = document.querySelector(".nav-spacer");

window.addEventListener("scroll", function() {
    const scrollY = window.scrollY;
    const firstHeight = firstNav.offsetHeight;

    if(scrollY > firstHeight) {
        // Hide first_nav
        firstNav.style.top = `-${firstHeight}px`;

        // Fix second_nav
        secondNav.classList.add("fixed");
        secondNav.style.position = "fixed";
        secondNav.style.top = "0";
        secondNav.style.left = "0";
        secondNav.style.width = "100%";

        // Add spacer so hero section doesn't jump
        spacer.style.height = secondNav.offsetHeight + "px";

    } else {
        // Show first_nav
        firstNav.style.top = "0";

        // Reset second_nav
        secondNav.classList.remove("fixed");
        secondNav.style.position = "relative";

        // Remove spacer
        spacer.style.height = "0";
    }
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
        // Remove a character
        textElement.textContent = currentPhrase.substring(0, characterIndex - 1);
        characterIndex--;
        typeSpeed = 50; // Deleting is faster
    } else {
        // Add a character
        textElement.textContent = currentPhrase.substring(0, characterIndex + 1);
        characterIndex++;
        typeSpeed = 150;
    }

    // Logic for switching between typing and deleting
    if (!isDeleting && characterIndex === currentPhrase.length) {
        // Pause at the end of a phrase
        isDeleting = true;
        typeSpeed = 2000; 
    } else if (isDeleting && characterIndex === 0) {
        isDeleting = false;
        // Move to the next phrase
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500;
    }

    setTimeout(typeEffect, typeSpeed);
}

// Start the animation
document.addEventListener("DOMContentLoaded", typeEffect);

  const carousel = new bootstrap.Carousel('#mainCarousel', {
    interval: 4000,
    pause: 'hover',
    wrap: true
  });






// 1. Select all the counter elements
const counters = document.querySelectorAll('.stat-count');
const speed = 200;

// 2. Define the counting function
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

// 3. Setup the Observer (The "Watcher")
const observerOptions = {
    threshold: 0.5 // 0.5 means start when 50% of the section is visible
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        // If the section is in view
        if (entry.isIntersecting) {
            startCounting(entry.target);
            // Stop watching this element once counting has started
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// 4. Tell the observer to watch each counter
counters.forEach(counter => {
    observer.observe(counter);
});




const track = document.querySelector('.testimonal-track');
const slides = Array.from(track.children);
const nextBtn = document.querySelector('#nextBtn');
const prevBtn = document.querySelector('#prevBtn');

let currentSlide = 0;

const moveToSlide = (index) => {
    // Get the width of one slide
    const slideWidth = slides[0].getBoundingClientRect().width;
    // Move the track
    track.style.transform = `translateX(-${slideWidth * index}px)`;
    currentSlide = index;
};

nextBtn.addEventListener('click', () => {
    if (currentSlide < slides.length - 1) {
        moveToSlide(currentSlide + 1);
    } else {
        moveToSlide(0); // Loop back to the first slide
    }
});

prevBtn.addEventListener('click', () => {
    if (currentSlide > 0) {
        moveToSlide(currentSlide - 1);
    } else {
        moveToSlide(slides.length - 1); // Go to last slide
    }
});

// Optional: Handle window resize so it doesn't break
window.addEventListener('resize', () => moveToSlide(currentSlide));



const videoWrapper = document.querySelector('.video-wrapper');
const video = document.getElementById('cardVideo');
const playIcon = document.querySelector('.play-overlay');

videoWrapper.addEventListener('click', () => {
    if (video.paused) {
        video.play();
        playIcon.style.display = 'none'; // Hide play button when playing
    } else {
        video.pause();
        playIcon.style.display = 'flex'; // Show play button when paused
    }
});