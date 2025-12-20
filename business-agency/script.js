nav_toggle = document.querySelector('.toggle-lines-container');
nav = document.querySelector('nav');

nav_toggle.addEventListener('click', () => {
    nav.classList.toggle('show-nav-links');
    nav_toggle.classList.toggle('show-nav-links');
});