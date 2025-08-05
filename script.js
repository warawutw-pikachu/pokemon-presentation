
let current = 0;
const slides = document.querySelectorAll('.slide');
function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.style.display = (i === index) ? 'flex' : 'none';
    });
}
function nextSlide() {
    current = (current + 1) % slides.length;
    showSlide(current);
}
function prevSlide() {
    current = (current - 1 + slides.length) % slides.length;
    showSlide(current);
}
window.onload = () => showSlide(current);
