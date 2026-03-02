// Custom Cursor Logic
const dot = document.querySelector('[data-cursor-dot]');
const outline = document.querySelector('[data-cursor-outline]');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    // Move dot instantly
    dot.style.left = `${posX}px`;
    dot.style.top = `${posY}px`;

    // Move outline with slight delay for smooth effect
    outline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Magnetic Buttons
const magneticButtons = document.querySelectorAll('.magnetic-btn');
magneticButtons.forEach(btn => {
    btn.addEventListener('mousemove', function (e) {
        const position = btn.getBoundingClientRect();
        const x = e.pageX - position.left - position.width / 2;
        const y = e.pageY - position.top - position.height / 2;

        // Drastically reduced multipliers to make the movement subtle and professional
        btn.style.transform = `translate(${x * 0.1}px, ${y * 0.15}px)`;
        // If it's a social icon, don't change text color
        if (btn.children.length === 0 || btn.classList.contains('social-icon')) return;
    });

    btn.addEventListener('mouseout', function (e) {
        btn.style.transform = `translate(0px, 0px)`;
    });
});

// Init VanillaTilt for 3D Cards
document.addEventListener("DOMContentLoaded", function () {
    VanillaTilt.init(document.querySelectorAll(".tilt-card"), {
        max: 15,
        speed: 400,
        glare: true,
        "max-glare": 0.2,
        scale: 1.05
    });
});

// Typewriter Effect
const typedTextSpan = document.getElementById("typewriter");
const textArray = ["IaaS Architect", "Security Specialist", "Automation Engineer", "Cloud Orchestrator"];
const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 2000; // Delay between current and next text
let textArrayIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < textArray[textArrayIndex].length) {
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
    } else {
        setTimeout(erase, newTextDelay);
    }
}

function erase() {
    if (charIndex > 0) {
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingDelay);
    } else {
        textArrayIndex++;
        if (textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingDelay + 1100);
    }
}

document.addEventListener("DOMContentLoaded", function () {
    if (textArray.length) setTimeout(type, newTextDelay + 250);
});

// Scroll Reveal Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-up, .fade-in').forEach((el) => {
    observer.observe(el);
});

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Certificates Accordion
const certItems = document.querySelectorAll('.cert-item');

certItems.forEach(item => {
    const header = item.querySelector('.cert-header');
    header.addEventListener('click', () => {
        // Optional: close others
        certItems.forEach(other => {
            if (other !== item) {
                other.classList.remove('active');
            }
        });

        item.classList.toggle('active');
    });
});
