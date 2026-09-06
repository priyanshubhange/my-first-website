/* =========================================================
   PRIYANSHU PORTFOLIO
   Vanilla JavaScript
   ========================================================= */

"use strict";


/* ==================== DOM ELEMENTS ==================== */

const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

const typingText = document.getElementById("typingText");

const revealElements = document.querySelectorAll(".reveal");

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");


/* ==================== MOBILE MENU ==================== */

function toggleMobileMenu() {
    const isOpen = navMenu.classList.toggle("open");

    menuToggle.classList.toggle("open", isOpen);

    document.body.classList.toggle("menu-open", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
}


function closeMobileMenu() {
    navMenu.classList.remove("open");
    menuToggle.classList.remove("open");
    document.body.classList.remove("menu-open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
}


menuToggle.addEventListener("click", toggleMobileMenu);


/* Close menu after selecting a navigation item */

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        closeMobileMenu();
    });
});


/* Close menu when clicking outside */

document.addEventListener("click", (event) => {
    const clickedInsideMenu = navMenu.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (
        navMenu.classList.contains("open") &&
        !clickedInsideMenu &&
        !clickedToggle
    ) {
        closeMobileMenu();
    }
});


/* ==================== TYPING ANIMATION ==================== */

const typingWords = [
    "Computer Engineering Student",
    "Programmer",
    "Aspiring Data Analyst",
    "Technology Enthusiast"
];

let wordIndex = 0;
let characterIndex = 0;
let isDeleting = false;

const typingSpeed = 80;
const deletingSpeed = 45;
const pauseAfterTyping = 1800;
const pauseAfterDeleting = 500;


function typeEffect() {
    const currentWord = typingWords[wordIndex];

    if (!isDeleting) {
        characterIndex++;

        typingText.textContent =
            currentWord.substring(0, characterIndex);

        if (characterIndex === currentWord.length) {
            isDeleting = true;

            setTimeout(typeEffect, pauseAfterTyping);
            return;
        }

        setTimeout(typeEffect, typingSpeed);
    } else {
        characterIndex--;

        typingText.textContent =
            currentWord.substring(0, characterIndex);

        if (characterIndex === 0) {
            isDeleting = false;

            wordIndex = (wordIndex + 1) % typingWords.length;

            setTimeout(typeEffect, pauseAfterDeleting);
            return;
        }

        setTimeout(typeEffect, deletingSpeed);
    }
}


/* Start typing animation */

if (typingText) {
    setTimeout(typeEffect, 900);
}


/* ==================== NAVBAR SCROLL EFFECT ==================== */

function updateNavbar() {
    if (window.scrollY > 40) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
}

window.addEventListener("scroll", updateNavbar, {
    passive: true
});

updateNavbar();


/* ==================== SCROLL REVEAL ==================== */

const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");

                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    }
);


revealElements.forEach((element) => {
    revealObserver.observe(element);
});


/* ==================== ACTIVE NAVIGATION ==================== */

const sections = document.querySelectorAll("main section[id]");

function updateActiveNavigation() {
    const scrollPosition = window.scrollY + 180;

    let currentSection = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        const linkTarget = link.getAttribute("href");

        link.classList.toggle(
            "active",
            linkTarget === `#${currentSection}`
        );
    });
}

window.addEventListener("scroll", updateActiveNavigation, {
    passive: true
});

window.addEventListener("resize", updateActiveNavigation);

updateActiveNavigation();


/* ==================== CONTACT FORM ==================== */

function showError(input, errorElement, message) {
    const formGroup = input.closest(".form-group");

    formGroup.classList.add("invalid");

    errorElement.textContent = message;
}


function clearError(input, errorElement) {
    const formGroup = input.closest(".form-group");

    formGroup.classList.remove("invalid");

    errorElement.textContent = "";
}


function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}


function validateForm() {
    let isValid = true;

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();


    /* Validate name */

    if (name.length < 2) {
        showError(
            nameInput,
            nameError,
            "Please enter your name."
        );

        isValid = false;
    } else {
        clearError(nameInput, nameError);
    }


    /* Validate email */

    if (email === "") {
        showError(
            emailInput,
            emailError,
            "Please enter your email address."
        );

        isValid = false;
    } else if (!isValidEmail(email)) {
        showError(
            emailInput,
            emailError,
            "Please enter a valid email address."
        );

        isValid = false;
    } else {
        clearError(emailInput, emailError);
    }


    /* Validate message */

    if (message.length < 10) {
        showError(
            messageInput,
            messageError,
            "Please enter at least 10 characters."
        );

        isValid = false;
    } else {
        clearError(messageInput, messageError);
    }


    return isValid;
}


/* Validate while the user interacts with fields */

nameInput.addEventListener("input", () => {
    const error = document.getElementById("nameError");

    if (nameInput.value.trim().length >= 2) {
        clearError(nameInput, error);
    }
});


emailInput.addEventListener("input", () => {
    const error = document.getElementById("emailError");

    if (isValidEmail(emailInput.value.trim())) {
        clearError(emailInput, error);
    }
});


messageInput.addEventListener("input", () => {
    const error = document.getElementById("messageError");

    if (messageInput.value.trim().length >= 10) {
        clearError(messageInput, error);
    }
});


contactForm.addEventListener("submit", (event) => {
    /* No backend exists, so prevent actual submission. */
    event.preventDefault();

    formStatus.className = "form-status";
    formStatus.textContent = "";

    if (!validateForm()) {
        formStatus.classList.add("error");
        formStatus.textContent =
            "Please check the highlighted fields and try again.";

        return;
    }


    /*
     * Successful front-end validation.
     * The form is intentionally not sent anywhere.
     */

    formStatus.classList.add("success");

    formStatus.textContent =
        "Thank you! Your message has been received locally. " +
        "This demo form is not connected to a backend yet.";

    contactForm.reset();


    /* Clear any validation styling after reset */

    document.querySelectorAll(".form-group").forEach((group) => {
        group.classList.remove("invalid");
    });

    document.querySelectorAll(".error-message").forEach((error) => {
        error.textContent = "";
    });
});


/* ==================== SMOOTH NAVIGATION ==================== */

/*
 * Modern browsers already support CSS scroll-behavior.
 * This JavaScript version additionally accounts for the
 * fixed navigation bar.
 */

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {

    anchor.addEventListener("click", (event) => {
        const targetId = anchor.getAttribute("href");

        if (
            !targetId ||
            targetId === "#" ||
            !document.querySelector(targetId)
        ) {
            return;
        }

        event.preventDefault();

        const target = document.querySelector(targetId);

        const navbarOffset = navbar.offsetHeight + 25;

        const targetPosition =
            target.getBoundingClientRect().top +
            window.scrollY -
            navbarOffset;

        window.scrollTo({
            top: targetPosition,
            behavior: "smooth"
        });
    });

});


/* ==================== KEYBOARD ACCESSIBILITY ==================== */

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeMobileMenu();
    }
});


/* ==================== RESIZE HANDLING ==================== */

window.addEventListener("resize", () => {
    /*
     * If the viewport becomes desktop-sized while the
     * mobile menu is open, reset the mobile menu state.
     */
    if (window.innerWidth > 850) {
        closeMobileMenu();
    }
});


/* ==================== INITIALIZATION ==================== */

document.addEventListener("DOMContentLoaded", () => {
    updateNavbar();
    updateActiveNavigation();
});