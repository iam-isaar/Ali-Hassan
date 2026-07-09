/* =====================================================
   Professional Medical Portfolio
   script.js
=====================================================*/

// ================================
// Mobile Navigation Toggle
// ================================

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("active");
    });
} else {
    console.warn("Navigation elements (.menu-btn / nav) not found; mobile menu toggle disabled.");
}

// Close menu after clicking a link

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        if (nav) {
            nav.classList.remove("active");
        }
    });
});


// ================================
// Sticky Header
// ================================

const header = document.querySelector("header");

if (header) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 80) {
            header.classList.add("sticky");
        } else {
            header.classList.remove("sticky");
        }

    });

} else {
    console.warn("Header element not found; sticky header disabled.");
}


// ================================
// Scroll To Top Button
// ================================

const scrollBtn = document.createElement("button");

scrollBtn.id = "scrollTop";

scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';

document.body.appendChild(scrollBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        scrollBtn.style.display = "block";

    } else {

        scrollBtn.style.display = "none";

    }

});

scrollBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// ================================
// Reveal Animation
// ================================

const reveals = document.querySelectorAll(
    "section, .card, .skill-card, .timeline-item, .stat"
);

function revealElements() {

    reveals.forEach(element => {

        const windowHeight = window.innerHeight;

        const elementTop = element.getBoundingClientRect().top;

        const revealPoint = 120;

        if (elementTop < windowHeight - revealPoint) {

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealElements);

window.addEventListener("load", revealElements);


// ================================
// Active Navigation
// ================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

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


// ================================
// Animated Counter
// ================================

const counters = document.querySelectorAll(".stat h2");

let started = false;

function startCounter() {

    if (started) return;

    const stats = document.querySelector(".stats");

    if (!stats) return;

    if (window.scrollY > stats.offsetTop - 500) {

        counters.forEach(counter => {

            const target = parseInt(counter.innerText);

            if (isNaN(target)) return;

            let count = 0;

            const speed = target / 80;

            function update() {

                count += speed;

                if (count < target) {

                    counter.innerText = Math.floor(count);

                    requestAnimationFrame(update);

                } else {

                    counter.innerText = target;

                }

            }

            update();

        });

        started = true;

    }

}

window.addEventListener("scroll", startCounter);


// ================================
// Current Year
// ================================

const year = new Date().getFullYear();

const footer = document.querySelector("footer p:last-child");

if (footer) {

    footer.innerHTML = `© ${year} All Rights Reserved.`;

}


// ================================
// Contact Form
// ================================

const form = document.querySelector("form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Thank you! Your message has been received.");

        form.reset();

    });

}


// ================================
// Smooth Button Hover
// ================================

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-3px)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "translateY(0px)";

    });

});


// ================================
// Console Welcome Message
// ================================

console.log("%cProfessional Medical Portfolio Loaded Successfully",
"color:#0b4f9c;font-size:16px;font-weight:bold;");