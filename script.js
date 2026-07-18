// Selección de elementos
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
const links = document.querySelectorAll('.nav-links a');

// Evento para abrir/cerrar menú móvil
burger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Animación simple del icono
    const icon = burger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.replace('fa-bars', 'fa-times');
    } else {
        icon.classList.replace('fa-times', 'fa-bars');
    }
});

// Cerrar menú automáticamente al hacer clic en un enlace (móviles)
links.forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            burger.querySelector('i').classList.replace('fa-times', 'fa-bars');
        }
    });
});