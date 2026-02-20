/**
 * RESTAURANTE SAKURA - JavaScript Principal
 * Funcionalidades básicas do sitio web
 */

// ============================================
// VARIABLES GLOBALES
// ============================================
const botonMenuMobil = document.getElementById('boton-menu-mobil');
const navegacionPrincipal = document.getElementById('navegacion-principal');

// ============================================
// MENÚ DE NAVEGACIÓN MÓBIL
// ============================================
/**
 * Alterna a visibilidade do menú de navegación en dispositivos móbiles
 */
function alternarMenuMobil() {
  const estaAberto = navegacionPrincipal.classList.contains('activo');

  if (estaAberto) {
    navegacionPrincipal.classList.remove('activo');
    botonMenuMobil.setAttribute('aria-expanded', 'false');
  } else {
    navegacionPrincipal.classList.add('activo');
    botonMenuMobil.setAttribute('aria-expanded', 'true');
  }
}

/**
 * Pecha o menú móbil ao facer clic nun enlace
 */
function pecharMenuAoClicar() {
  navegacionPrincipal.classList.remove('activo');
  botonMenuMobil.setAttribute('aria-expanded', 'false');
}

// Event listener para o botón do menú móbil
if (botonMenuMobil && navegacionPrincipal) {
  botonMenuMobil.addEventListener('click', alternarMenuMobil);

  // Pechar menú ao facer clic nun enlace de navegación
  const enlacesNavegacion = navegacionPrincipal.querySelectorAll('a');
  enlacesNavegacion.forEach(enlace => {
    enlace.addEventListener('click', pecharMenuAoClicar);
  });
}

// ============================================
// SCROLL SUAVE PARA ENLACES INTERNOS
// ============================================
/**
 * Implementa scroll suave para enlaces internos da páxina
 */
document.querySelectorAll('a[href^="#"]').forEach(enlace => {
  enlace.addEventListener('click', function(e) {
    const destino = this.getAttribute('href');

    // Se o destino é só "#", non facer nada
    if (destino === '#') {
      e.preventDefault();
      return;
    }

    const elementoDestino = document.querySelector(destino);

    if (elementoDestino) {
      e.preventDefault();

      // Calcular a posición do header para axustar o scroll
      const alturaHeader = document.querySelector('.cabeceira')?.offsetHeight || 0;
      const posicionDestino = elementoDestino.offsetTop - alturaHeader;

      window.scrollTo({
        top: posicionDestino,
        behavior: 'smooth'
      });

      // Pechar menú móbil se está aberto
      if (window.innerWidth <= 768) {
        pecharMenuAoClicar();
      }
    }
  });
});

// ============================================
// EFECTO DE SOMBRA NO HEADER AO FACER SCROLL
// ============================================
/**
 * Engade/quita clase ao header segundo o scroll
 */
let ultimaPosicionScroll = 0;
const cabeceira = document.querySelector('.cabeceira');

window.addEventListener('scroll', function() {
  const posicionActual = window.pageYOffset;

  if (posicionActual > 50) {
    cabeceira.classList.add('scroll-activo');
  } else {
    cabeceira.classList.remove('scroll-activo');
  }

  ultimaPosicionScroll = posicionActual;
});

// ============================================
// ANIMACIÓN DE ENTRADA PARA ELEMENTOS
// ============================================
/**
 * Observa elementos e engade clase de animación cando son visibles
 */
const observadorAnimacion = new IntersectionObserver(
  (entradas) => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('animacion-visible');
        // Opcional: deixar de observar despois de animar
        // observadorAnimacion.unobserve(entrada.target);
      }
    });
  },
  {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  }
);

// Observar tarxetas de destacados e outros elementos animables
document.addEventListener('DOMContentLoaded', function() {
  const elementosAnimables = document.querySelectorAll(
    '.card-destacado, .benvida-contido, .cta'
  );

  elementosAnimables.forEach(elemento => {
    observadorAnimacion.observe(elemento);
  });
});

// ============================================
// PECHAR MENÚ MÓBIL AO REDIMENSIONAR VENTÁ
// ============================================
/**
 * Pecha o menú móbil se a ventá se redimensiona a tamaño desktop
 */
let anchoAnterior = window.innerWidth;

window.addEventListener('resize', function() {
  const anchoActual = window.innerWidth;

  // Se pasa de móbil a desktop
  if (anchoAnterior <= 768 && anchoActual > 768) {
    pecharMenuAoClicar();
  }

  anchoAnterior = anchoActual;
});

// ============================================
// PECHAR MENÚ AO FACER CLIC FÓRA
// ============================================
/**
 * Pecha o menú móbil ao facer clic fóra del
 */
document.addEventListener('click', function(evento) {
  const menuAberto = navegacionPrincipal?.classList.contains('activo');

  if (menuAberto) {
    const clicDentroMenu = navegacionPrincipal.contains(evento.target);
    const clicEnBoton = botonMenuMobil.contains(evento.target);

    if (!clicDentroMenu && !clicEnBoton) {
      pecharMenuAoClicar();
    }
  }
});

// ============================================
// MELLORA DE ACCESIBILIDADE: ESC PARA PECHAR MENÚ
// ============================================
/**
 * Permite pechar o menú móbil coa tecla ESC
 */
document.addEventListener('keydown', function(evento) {
  if (evento.key === 'Escape') {
    const menuAberto = navegacionPrincipal?.classList.contains('activo');
    if (menuAberto) {
      pecharMenuAoClicar();
      botonMenuMobil.focus(); // Devolver foco ao botón
    }
  }
});

// ============================================
// CONSOLE LOG DE BENVIDA
// ============================================
console.log('%c🌸 Restaurante Sakura', 'color: #C41E3A; font-size: 24px; font-weight: bold;');
console.log('%cBenvido ao sitio web! | 桜', 'color: #D4AF37; font-size: 14px;');
