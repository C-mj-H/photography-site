const track = document.querySelector('.carousel-track');
const slides = document.querySelectorAll('.carousel-slide');
const prevBtn = document.querySelector('.carousel-prev');
const nextBtn = document.querySelector('.carousel-next');

let currentIndex = 0;
let autoplayInterval;

function goToSlide(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    currentIndex = index;
    track.scrollTo({
        left: slides[currentIndex].offsetLeft,
        behavior: 'smooth'
    });
}

function startAutoplay() {
    autoplayInterval = setInterval(() => {
        goToSlide(currentIndex + 1);
    }, 4000);   // advances every 4 seconds
}

function stopAutoplay() {
    clearInterval(autoplayInterval);
}

nextBtn.addEventListener('click', () => {
    stopAutoplay();
    goToSlide(currentIndex + 1);
    startAutoplay();
});

prevBtn.addEventListener('click', () => {
    stopAutoplay();
    goToSlide(currentIndex - 1);
    startAutoplay();
});

// pause autoplay while the visitor is manually swiping/scrolling
track.addEventListener('touchstart', stopAutoplay);
track.addEventListener('mousedown', stopAutoplay);
track.addEventListener('touchend', startAutoplay);

startAutoplay();