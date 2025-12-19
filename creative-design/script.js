const aboutToggles = document.querySelectorAll('.about-toggle');

aboutToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
        const teamMemberAbout = toggle.nextElementSibling;

        toggle.classList.toggle('show');
        teamMemberAbout.classList.toggle('show');
    });
});