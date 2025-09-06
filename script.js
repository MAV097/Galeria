const slides = document.querySelector('.slides');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');

let index = 0;
let resizeTimeout;

prev.addEventListener('click', () => {
    index = (index > 0) ? index - 1 : slides.children.length - 1;
});

next.addEventListener('click', () => {
    index = (index < slides.children.length - 1) ? index + 1 : 0;
    updateSlider();
});

function updateSlider() {
    const slideWidth = slides.children[0].clientWidth;
    slides.style.transform = `translateX(-${index * slideWidth}px)`;
}

window.addEventListener(`resize`, () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(updateSlider, 100);
});

updateSlider();