// Hamburger toggle
const hamburger = document.getElementById('hamburger');
const sideMenu = document.getElementById('side-menu');

// Toggle menu
hamburger.addEventListener('click', (e) => {
    e.stopPropagation(); // prevent document click
    sideMenu.classList.toggle('active');
});

// Prevent clicks inside menu from closing it
sideMenu.addEventListener('click', (e) => {
    e.stopPropagation();
});

// Click anywhere outside → close menu
document.addEventListener('click', () => {
    sideMenu.classList.remove('active');
});
