/* =====================================================
   Professional Medical Portfolio
   script.js
=====================================================*/

// ================================
// Shared DOM Utilities
// ================================

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) =>
    Array.from(scope.querySelectorAll(selector));

// Register a callback to run on every scroll event through a single,
// shared scroll listener (avoids attaching many duplicate listeners).
const scrollHandlers = [];

const onScroll = handler => {
    scrollHandlers.push(handler);
};

window.addEventListener("scroll", () => {
    scrollHandlers.forEach(handler => handler());
});


// ================================
// Mobile Navigation Toggle
// ================================

const menuBtn = $(".menu-btn");
const nav = $("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
});

// Close menu after clicking a link

$$("nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
    });
});


// ================================
// Sticky Header
// ================================

const header = $("header");

onScroll(() => {
    if (window.scrollY > 80) {
        header.classList.add("sticky");
    } else {
        header.classList.remove("sticky");
    }
});


// ================================
// Scroll To Top Button
// ================================

const scrollBtn = document.createElement("button");

scrollBtn.id = "scrollTop";

scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';

document.body.appendChild(scrollBtn);

onScroll(() => {
    scrollBtn.style.display = window.scrollY > 400 ? "block" : "none";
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

const reveals = $$("section, .card, .skill-card, .timeline-item, .stat");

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

onScroll(revealElements);

window.addEventListener("load", revealElements);


// ================================
// Active Navigation
// ================================

const sections = $$("section");
const navLinks = $$("nav ul li a");

onScroll(() => {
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

const counters = $$(".stat h2");

let started = false;

function startCounter() {
    if (started) return;

    if (window.scrollY > $(".stats").offsetTop - 500) {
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

onScroll(startCounter);


// ================================
// Current Year
// ================================

const year = new Date().getFullYear();

const footer = $("footer p:last-child");

if (footer) {
    footer.innerHTML = `© ${year} All Rights Reserved.`;
}


// ================================
// Contact Form
// ================================

const form = $("form");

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

$$(".btn").forEach(button => {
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
