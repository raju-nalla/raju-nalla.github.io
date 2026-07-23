/* ==========================================================
   RAJU NALLA PORTFOLIO V2
   script.js
========================================================== */

/* ==========================================================
   LOADER
========================================================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    loader.style.opacity = "0";

    setTimeout(() => {

        loader.style.display = "none";

    }, 600);

});


/* ==========================================================
   TYPING EFFECT
========================================================== */

const roles = [

    "Azure Data Engineer",

    "Snowflake Data Engineer",

    "Databricks Developer",

    "Microsoft Fabric Engineer",

    "PySpark Developer"

];

const typingElement = document.getElementById("typing");

let roleIndex = 0;

let charIndex = 0;

let deleting = false;

function typingEffect() {

    const currentRole = roles[roleIndex];

    if (!deleting) {

        typingElement.textContent = currentRole.substring(0, charIndex);

        charIndex++;

        if (charIndex > currentRole.length) {

            deleting = true;

            setTimeout(typingEffect, 1500);

            return;

        }

    } else {

        typingElement.textContent = currentRole.substring(0, charIndex);

        charIndex--;

        if (charIndex < 0) {

            deleting = false;

            roleIndex++;

            if (roleIndex >= roles.length) {

                roleIndex = 0;

            }

        }

    }

    setTimeout(typingEffect, deleting ? 50 : 100);

}

typingEffect();


/* ==========================================================
   STICKY NAVBAR
========================================================== */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.classList.add("scrolled");

    }

    else {

        header.classList.remove("scrolled");

    }

});


/* ==========================================================
   MOBILE MENU
========================================================== */

const hamburger = document.querySelector(".hamburger");

const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {

    hamburger.classList.toggle("active");

    navLinks.classList.toggle("active");

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        hamburger.classList.remove("active");

        navLinks.classList.remove("active");

    });

});


/* ==========================================================
   ACTIVE NAVIGATION
========================================================== */

const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/* ==========================================================
   SCROLL REVEAL
========================================================== */

const revealElements = document.querySelectorAll(".reveal");

function reveal() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;

        const revealTop = element.getBoundingClientRect().top;

        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();


/* ==========================================================
   COUNTER ANIMATION
========================================================== */

const counters = document.querySelectorAll(".stat-card h3");

let counterStarted = false;

function runCounters() {

    if (counterStarted) return;

    const trigger = document.querySelector(".stats");

    const triggerTop = trigger.getBoundingClientRect().top;

    if (triggerTop < window.innerHeight - 100) {

        counterStarted = true;

        counters.forEach(counter => {

            const target = parseInt(counter.innerText);

            let count = 0;

            const increment = target / 60;

            function updateCounter() {

                count += increment;

                if (count < target) {

                    counter.innerText = Math.ceil(count) + "+";

                    requestAnimationFrame(updateCounter);

                }

                else {

                    counter.innerText = target + "+";

                }

            }

            updateCounter();

        });

    }

}

window.addEventListener("scroll", runCounters);

runCounters();


/* ==========================================================
   THEME TOGGLE
========================================================== */

const themeBtn = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "light") {

    document.body.classList.add("light");

    themeBtn.innerHTML = '<i class="bi bi-sun-fill"></i>';

}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {

        localStorage.setItem("theme", "light");

        themeBtn.innerHTML = '<i class="bi bi-sun-fill"></i>';

    }

    else {

        localStorage.setItem("theme", "dark");

        themeBtn.innerHTML = '<i class="bi bi-moon-stars-fill"></i>';

    }

});


/* ==========================================================
   SMOOTH SCROLL
========================================================== */

document.querySelectorAll('.nav-links a').forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(!target) return;

        const headerHeight=80;

        const y=
            target.offsetTop-headerHeight;

        window.scrollTo({

            top:y,

            behavior:"smooth"

        });

    });

});

/* ==========================================================
   PROFILE CARD PARALLAX
========================================================== */

const profileCard = document.querySelector(".profile-card");

document.addEventListener("mousemove", (e) => {

    if (!profileCard) return;

    const x = (window.innerWidth / 2 - e.pageX) / 40;

    const y = (window.innerHeight / 2 - e.pageY) / 40;

    profileCard.style.transform =
        `rotateY(${x}deg) rotateX(${-y}deg)`;

});


/* ==========================================================
   RESET CARD ON MOUSE LEAVE
========================================================== */

document.addEventListener("mouseleave", () => {

    if (profileCard) {

        profileCard.style.transform = "rotateX(0) rotateY(0)";

    }

});

/* ======================================================
   SKILLS PROGRESS BAR ANIMATION
====================================================== */

const progressBars = document.querySelectorAll(".progress-bar");

const animateSkills = () => {

    progressBars.forEach(bar => {

        const progress = bar.getAttribute("data-progress");

        bar.style.width = progress + "%";

    });

};

const skillsSection = document.querySelector("#skills");

let skillsAnimated = false;

window.addEventListener("scroll", () => {

    if (!skillsSection || skillsAnimated) return;

    const sectionTop = skillsSection.getBoundingClientRect().top;

    if (sectionTop < window.innerHeight - 150) {

        animateSkills();

        skillsAnimated = true;

    }

});


/* ======================================================
   SKILL CARD HOVER EFFECT
====================================================== */

const skillCards = document.querySelectorAll(".skill-card");

skillCards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        card.style.setProperty("--x", `${x}px`);
        card.style.setProperty("--y", `${y}px`);

    });

});


/* ======================================================
   OPTIONAL: RESET WHEN PAGE RELOADS
====================================================== */

window.addEventListener("load", () => {

    progressBars.forEach(bar => {

        bar.style.width = "0%";

    });

});


/*==========================================================
    EXPERIENCE SECTION
==========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*=========================================
      REVEAL ANIMATION
    =========================================*/

    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                revealObserver.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach((el) => revealObserver.observe(el));



    /*=========================================
      MOUSE GLOW
    =========================================*/

    document.querySelectorAll(".experience-card").forEach((card) => {

        card.addEventListener("mousemove", (e) => {

            const rect = card.getBoundingClientRect();

            card.style.setProperty(
                "--x",
                `${e.clientX - rect.left}px`
            );

            card.style.setProperty(
                "--y",
                `${e.clientY - rect.top}px`
            );

        });

    });



    /*=========================================
      ACHIEVEMENT COUNTER
    =========================================*/

    const achievementObserver = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (!entry.isIntersecting) return;

            const counter = entry.target;

            const value = counter.textContent.trim();

            // Only animate "4+"
            if (value !== "4+") return;

            let current = 0;

            const target = 4;

            const timer = setInterval(() => {

                current++;

                counter.textContent = current + "+";

                if (current >= target) {

                    clearInterval(timer);

                }

            }, 150);

            achievementObserver.unobserve(counter);

        });

    }, {
        threshold: 0.6
    });

    document
        .querySelectorAll(".achievement-card h3")
        .forEach(counter => achievementObserver.observe(counter));



    /*=========================================
      TECH BADGE HOVER
    =========================================*/

    document.querySelectorAll(".tech-stack span").forEach((badge) => {

        badge.addEventListener("mouseenter", () => {

            badge.style.transform = "translateY(-4px) scale(1.05)";

        });

        badge.addEventListener("mouseleave", () => {

            badge.style.transform = "";

        });

    });



    /*=========================================
      RESPONSIBILITY CARD
    =========================================*/

    document.querySelectorAll(".responsibility-card").forEach((card) => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-6px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "";

        });

    });

});
/* ==========================================================
   CONSOLE MESSAGE
========================================================== */

console.log(
`
==========================================

🚀 Welcome to Raju Nalla Portfolio V2

Azure • Snowflake • Databricks

Built with HTML • CSS • JavaScript

==========================================
`
);