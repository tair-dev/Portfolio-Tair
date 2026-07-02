/* ==================== MOSTRAR / OCULTAR MENÚ MÓVIL ==================== */
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

/* Mostrar Menú */
if(navToggle){
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu')
    })
}

/* Ocultar Menú (Icono X) */
if(navClose){
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu')
    })
}

/* Ocultar Menú al seleccionar un enlace (UX fluida) */
const navLinks = document.querySelectorAll('.nav__link')
const linkAction = () => {
    navMenu.classList.remove('show-menu')
}
navLinks.forEach(link => link.addEventListener('click', linkAction))


/* ==================== MODO CLARO / OSCURO (CON MEMORIA) ==================== */
const themeButton = document.getElementById('theme-button');
const darkTheme = 'dark-theme';
const iconTheme = 'ri-sun-line'; 

const selectedTheme = localStorage.getItem('tair-selected-theme');
const selectedIcon = localStorage.getItem('tair-selected-icon');

const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light';
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'ri-moon-line' : 'ri-sun-line';

if (selectedTheme) {
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme);
  themeButton.classList[selectedIcon === 'ri-moon-line' ? 'remove' : 'add'](iconTheme);
}

themeButton.addEventListener('click', () => {
    document.body.classList.toggle(darkTheme);
    themeButton.classList.toggle(iconTheme);
    localStorage.setItem('tair-selected-theme', getCurrentTheme());
    localStorage.setItem('tair-selected-icon', getCurrentIcon());
});


/* ==================== SOMBRA EN EL HEADER AL HACER SCROLL ==================== */
const scrollHeader = () => {
    const header = document.getElementById('header');
    if(window.scrollY >= 50) {
        header.classList.add('shadow-header');
    } else {
        header.classList.remove('shadow-header');
    }
}
window.addEventListener('scroll', scrollHeader);


/* ==================== REVELADO EN SCROLL (ANIMACIONES FLUIDAS) ==================== */
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target); 
        }
    });
}, observerOptions);

document.querySelectorAll('.section').forEach((section) => {
    if(section.id !== 'habilidades') {
        section.style.opacity = 0;
        section.style.transform = 'translateY(40px)';
        section.style.transition = 'all 0.6s cubic-bezier(0.5, 0, 0, 1)'; 
        observer.observe(section);
    } else {
        section.style.opacity = 1;
    }
});