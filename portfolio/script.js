/* ==========================================
   Rakshana J Portfolio Website
   script.js
========================================== */

// Loading Animation

window.addEventListener("load", () => {
    const loader = document.querySelector(".loader");

    if (loader) {
        setTimeout(() => {
            loader.classList.add("hidden");
        }, 800);
    }
});

// Mobile Navigation

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("show");
    });
}

// Dark Mode Toggle

const darkModeBtn = document.getElementById("darkModeToggle");

if (darkModeBtn) {
    darkModeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        const isDark = document.body.classList.contains("dark-mode");

        localStorage.setItem("darkMode", isDark);

        darkModeBtn.textContent = isDark
            ? "☀️ Light Mode"
            : "🌙 Dark Mode";
    });
}

// Load Saved Theme

window.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem("darkMode");

    if (savedTheme === "true") {
        document.body.classList.add("dark-mode");

        if (darkModeBtn) {
            darkModeBtn.textContent = "☀️ Light Mode";
        }
    }
});

// Typing Animation



const typingElement = document.getElementById("typing");

if (typingElement) {

    const roles = [
        "Artificial Intelligence Student",
        "Machine Learning Enthusiast",
        "Web Developer",
        "Data Analytics Learner",
        "Future AI Engineer"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {

        const currentRole = roles[roleIndex];

        if (!deleting) {

            typingElement.textContent =
                currentRole.substring(0, charIndex + 1);

            charIndex++;

            if (charIndex === currentRole.length) {

                deleting = true;

                setTimeout(typeEffect, 1500);

                return;
            }

        } else {

            typingElement.textContent =
                currentRole.substring(0, charIndex - 1);

            charIndex--;

            if (charIndex === 0) {

                deleting = false;

                roleIndex++;

                if (roleIndex >= roles.length) {
                    roleIndex = 0;
                }

            }

        }

        setTimeout(typeEffect, deleting ? 50 : 100);
    }

    typeEffect();
}

// Scroll Reveal Animation

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;
        const revealTop = element.getBoundingClientRect().top;
        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {
            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

// Back To Top Button

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (!topBtn) return;

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

// Contact Form Validation

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", (event) => {

        let valid = true;

        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const subject = document.getElementById("subject");
        const message = document.getElementById("message");

        const nameError = document.getElementById("nameError");
        const emailError = document.getElementById("emailError");
        const subjectError = document.getElementById("subjectError");
        const messageError = document.getElementById("messageError");

        // Reset Errors

        nameError.textContent = "";
        emailError.textContent = "";
        subjectError.textContent = "";
        messageError.textContent = "";

        // Name Validation

        if (name.value.trim().length < 3) {
            nameError.textContent =
                "Please enter a valid name.";
            valid = false;
        }

        // Email Validation

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value)) {
            emailError.textContent =
                "Please enter a valid email address.";
            valid = false;
        }

        // Subject Validation

        if (subject.value.trim().length < 5) {
            subjectError.textContent =
                "Subject must be at least 5 characters.";
            valid = false;
        }

        // Message Validation

        if (message.value.trim().length < 10) {
            messageError.textContent =
                "Message must be at least 10 characters.";
            valid = false;
        }

        if (!valid) {
            event.preventDefault();
        } else {
            alert("Message submitted successfully!");
        }

    });

}

// Close Mobile Menu When Link Clicked

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(link => {

    link.addEventListener("click", () => {

        if (navLinks) {
            navLinks.classList.remove("show");
        }

    });

});