// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Toggle mobile menu
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

function toggleMenu() {
    if (mobileMenu.style.display === "block") {
        mobileMenu.style.display = "none";
    } else {
        mobileMenu.style.display = "block";
    }
}

function closeMenu() {
    mobileMenu.style.display = "none";
}

mobileMenuButton.addEventListener('click', toggleMenu);

// Form submission message (demo only)
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    formMessage.style.display = 'block';
    formMessage.style.color = '#15803d';
    formMessage.textContent = 'Thank you for your message! This is a simple demo and the form is not functional.';
    contactForm.reset();
});
