/*
  Mobile Navigation Toggle
  This script handles the hamburger menu for mobile devices.
*/
document.addEventListener('DOMContentLoaded', () => {
    
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Optional: Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });

    // Note: No JavaScript is needed for the Popover API to function.
    // The `popovertarget` and `popover` attributes handle opening
    // and `popovertargetaction="hide"` handles closing.
});