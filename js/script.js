// Índice do slide ativo (0 = primeiro slide)
let currentSlide = 0;

// Coleta todos os elementos com class="slide"
const slides = document.querySelectorAll('.slide');

// Exibe apenas o slide de índice `n`
function showSlide(n) {
  slides.forEach((slide, idx) => {
    slide.classList.toggle('active', idx === n);
  });
}

// Avança um slide (se não for o último)
function nextSlide() {
  if (currentSlide < slides.length - 1) {
    currentSlide++;
    showSlide(currentSlide);
  }
}

// Volta um slide (se não for o primeiro)
function prevSlide() {
  if (currentSlide > 0) {
    currentSlide--;
    showSlide(currentSlide);
  }
}

// Quando a página carrega, mostra o slide 0
window.addEventListener('DOMContentLoaded', () => {
  showSlide(currentSlide);
});