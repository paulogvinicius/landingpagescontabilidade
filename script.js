function contatoWhats() {
  const numero = "5567999981305";
  const mensagem = "Olá, vim do site. Quero fazer uma reserva.";

  const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, "_blank");
}

// Efeito de scroll suave para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Revelar elementos ao scroll
window.addEventListener('scroll', () => {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        if(cardTop < window.innerHeight - 100) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    });
});

// depoimentos 



const swiper = new Swiper('.testimonials-slider', {
  slidesPerView: 1.5, // Mostra parte das imagens vizinhas
  centeredSlides: true,
  spaceBetween: 30,
  loop: true,
  autoplay: {
    delay: 3000,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  
  breakpoints: {
    // Quando a tela for menor que 768px
    320: {
      slidesPerView: 1, // Apenas 1 card centralizado
      spaceBetween: 10
    },
    // Quando a tela for maior que 768px
    768: {
      slidesPerView: 3,
      spaceBetween: 30
    }
  }
});