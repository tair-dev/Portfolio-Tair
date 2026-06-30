/* ==================== MODO CLARO / OSCURO (CON MEMORIA) ==================== */
const themeButton = document.getElementById('theme-button');
const darkTheme = 'dark-theme';
const iconTheme = 'ri-sun-line'; // El ícono cambiará a un sol cuando esté oscuro

// Obtenemos si el usuario ya había elegido un tema previamente
const selectedTheme = localStorage.getItem('tair-selected-theme');
const selectedIcon = localStorage.getItem('tair-selected-icon');

// Funciones para obtener el estado actual del tema y del ícono
const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light';
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'ri-moon-line' : 'ri-sun-line';

// Si el usuario ya tenía una preferencia guardada, la aplicamos
if (selectedTheme) {
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme);
  themeButton.classList[selectedIcon === 'ri-moon-line' ? 'remove' : 'add'](iconTheme);
}

// Evento click en el botón (Luna/Sol)
themeButton.addEventListener('click', () => {
    // Alternamos la clase en el body y cambiamos el ícono
    document.body.classList.toggle(darkTheme);
    themeButton.classList.toggle(iconTheme);
    
    // Guardamos la nueva preferencia en el almacenamiento local del navegador
    localStorage.setItem('tair-selected-theme', getCurrentTheme());
    localStorage.setItem('tair-selected-icon', getCurrentIcon());
});


/* ==================== EFECTO SOMBRA EN EL HEADER AL HACER SCROLL ==================== */
const scrollHeader = () => {
    const header = document.getElementById('header');
    // Cuando el scroll es mayor a 50vh, añade la clase shadow-header
    if(this.scrollY >= 50) {
        header.classList.add('shadow-header');
    } else {
        header.classList.remove('shadow-header');
    }
}
window.addEventListener('scroll', scrollHeader);


/* ==================== ANIMACIÓN DE REVELADO (SCROLL REVEAL NATIVO) ==================== */
// Configuramos el observador
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 // Se activa cuando el 15% de la sección es visible
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Cuando la sección entra en pantalla, aplicamos los estilos de aparición
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target); // Dejamos de observar para mejorar el rendimiento
        }
    });
}, observerOptions);

// Seleccionamos todas las secciones, las ocultamos inicialmente y las ponemos en observación
document.querySelectorAll('.section').forEach((section) => {
    // Estado inicial (oculto y desplazado hacia abajo)
    section.style.opacity = 0;
    section.style.transform = 'translateY(40px)';
    section.style.transition = 'all 0.6s cubic-bezier(0.5, 0, 0, 1)'; // Transición muy fluida
    
    // Le decimos al observador que vigile esta sección
    observer.observe(section);
});