// =============================
// Typed.js
// =============================
new Typed("#typing", {
    strings: [
        "Full Stack Developer",
        "Python Developer",
        "Flask Developer",
        "AI Enthusiast",
        "Frontend Developer"
    ],
    typeSpeed: 70,
    backSpeed: 50,
    loop: true
});


// =============================
// Navbar Background + Active Link
// =============================

const navbar = document.querySelector(".navbar");
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    // Navbar Background
    if (window.scrollY > 50) {
        navbar.style.background = "rgba(5,10,25,.90)";
        navbar.style.backdropFilter = "blur(18px)";
    } else {
        navbar.style.background = "rgba(255,255,255,.05)";
    }

    // Progress Bar
    const scrollTop = document.documentElement.scrollTop;
    const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / height) * 100;

    document.getElementById("progress-bar").style.width =
        progress + "%";

    // Active Menu
    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 140;

        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    

    });

});


// =============================
// GSAP
// =============================

gsap.registerPlugin(ScrollTrigger);


// Hero

gsap.from(".hero-text", {

    x: -120,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out"

});

gsap.from(".hero-image", {

    x: 120,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out"

});


// About

gsap.from(".about-image", {

    scrollTrigger: {

        trigger: ".about",
        start: "top 75%"

    },

    x: -120,
    opacity: 0,
    duration: 1

});

gsap.from(".about-content", {

    scrollTrigger: {

        trigger: ".about",
        start: "top 75%"

    },

    x: 120,
    opacity: 0,
    duration: 1

});


// Skills

gsap.from(".skill", {

    scrollTrigger: {

        trigger: ".skills",
        start: "top 75%"

    },

    y: 60,
    opacity: 0,
    stagger: .18,
    duration: .8

});





// Contact

gsap.from(".contact-slide", {

    scrollTrigger: {

        trigger: ".contact",
        start: "top 75%"

    },

    y: 80,
    opacity: 0,
    stagger: .25,
    duration: 1

});

// Contact form: open WhatsApp with the visitor's message pre-filled
document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("whatsappContactForm");
    if (!contactForm) return;

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = contactForm.elements["name"].value.trim();
        const email = contactForm.elements["email"].value.trim();
        const subject = contactForm.elements["subject"].value.trim();
        const message = contactForm.elements["message"].value.trim();

        const whatsappMessage =
            `Hello Sujal,\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\nMessage: ${message}`;
        const whatsappUrl = `https://wa.me/916356841104?text=${encodeURIComponent(whatsappMessage)}`;
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
});

// =============================
// Mobile Hamburger Navigation
// =============================

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (!menuToggle || !navLinks) return;

    // Open / Close Menu
    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    // Close Menu After Clicking a Link
    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

    // Close Menu When Clicking Outside
    document.addEventListener("click", function (event) {

        if (
            !menuToggle.contains(event.target) &&
            !navLinks.contains(event.target)
        ) {

            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

});