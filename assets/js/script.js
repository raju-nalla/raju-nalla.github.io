/*=========================================
    RAJU NALLA PORTFOLIO
    script.js
=========================================*/

document.addEventListener("DOMContentLoaded", function () {

    /*=========================================
        TYPING EFFECT
    =========================================*/

    const roles = [
        "Azure & Snowflake Data Engineer",
        "Azure Data Engineer",
        "Snowflake Data Engineer",
        "Databricks Engineer",
        "PySpark Developer",
        "SQL Specialist"
    ];

    const typing = document.getElementById("typing");

    if (typing) {

        let roleIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {

            const current = roles[roleIndex];

            if (!deleting) {
                typing.textContent = current.substring(0, charIndex++);
            } else {
                typing.textContent = current.substring(0, charIndex--);
            }

            let speed = deleting ? 60 : 120;

            if (!deleting && charIndex === current.length + 1) {
                deleting = true;
                speed = 1800;
            }

            if (deleting && charIndex === 0) {
                deleting = false;
                roleIndex++;

                if (roleIndex >= roles.length)
                    roleIndex = 0;
            }

            setTimeout(typeEffect, speed);

        }

        typeEffect();

    }

    /*=========================================
        STICKY NAVBAR
    =========================================*/

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 80)
            navbar.classList.add("scrolled");
        else
            navbar.classList.remove("scrolled");

    });

    /*=========================================
        SMOOTH SCROLL
    =========================================*/

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                window.scrollTo({

                    top: target.offsetTop - 70,

                    behavior: "smooth"

                });

            }

        });

    });

    /*=========================================
        ACTIVE MENU
    =========================================*/

    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const top = section.offsetTop - 100;

            if (pageYOffset >= top)
                current = section.getAttribute("id");

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current)
                link.classList.add("active");

        });

    });

    /*=========================================
        BACK TO TOP
    =========================================*/

    const backTop = document.getElementById("backToTop");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500)
            backTop.style.display = "block";
        else
            backTop.style.display = "none";

    });

    if (backTop) {

        backTop.addEventListener("click", () => {

            window.scrollTo({

                top: 0,
                behavior: "smooth"

            });

        });

    }

    /*=========================================
        SCROLL ANIMATION
    =========================================*/

    const revealItems = document.querySelectorAll(
        ".fade-up,.slide-left,.slide-right,.zoom-in"
    );

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting)
                entry.target.classList.add("show");

        });

    }, {

        threshold: 0.15

    });

    revealItems.forEach(item => observer.observe(item));

    /*=========================================
        COUNTER
    =========================================*/

    const counters = document.querySelectorAll(".counter-value");

    counters.forEach(counter => {

        const updateCounter = () => {

            const target = +counter.getAttribute("data-target");

            const count = +counter.innerText;

            const increment = target / 100;

            if (count < target) {

                counter.innerText = Math.ceil(count + increment);

                setTimeout(updateCounter, 20);

            } else {

                counter.innerText = target;

            }

        };

        updateCounter();

    });

    /*=========================================
        SKILL BAR ANIMATION
    =========================================*/

    const progressBars = document.querySelectorAll(".progress-bar");

    progressBars.forEach(bar => {

        const value = bar.getAttribute("aria-valuenow");

        bar.style.width = "0";

        setTimeout(() => {

            bar.style.width = value + "%";

        }, 500);

    });

    /*=========================================
        DARK MODE
    =========================================*/

    const darkBtn = document.getElementById("darkMode");

    if (localStorage.getItem("theme") === "dark") {

        document.body.classList.add("dark-mode");

    }

    if (darkBtn) {

        darkBtn.addEventListener("click", () => {

            document.body.classList.toggle("dark-mode");

            if (document.body.classList.contains("dark-mode")) {

                localStorage.setItem("theme", "dark");

            } else {

                localStorage.setItem("theme", "light");

            }

        });

    }

    /*=========================================
        FOOTER YEAR
    =========================================*/

    const year = document.getElementById("year");

    if (year)
        year.innerHTML = new Date().getFullYear();

    /*=========================================
        CONTACT FORM
    =========================================*/

    const form = document.getElementById("contactForm");

    if (form) {

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            alert("Thank you for contacting me! I'll get back to you soon.");

            form.reset();

        });

    }

    /*=========================================
        LOADER
    =========================================*/

    const loader = document.querySelector(".loader");

    if (loader) {

        window.addEventListener("load", () => {

            loader.style.opacity = "0";

            setTimeout(() => {

                loader.style.display = "none";

            }, 500);

        });

    }

});