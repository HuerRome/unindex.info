"use strict";

/*
========================================
Cyber Security Website
Main JavaScript
========================================
*/
// Punto de entrada
document.addEventListener("DOMContentLoaded", () => {
    //JS listo para usar
    //initNavbar();
    //initScroll();
    //initReveal();
    //initCounter();
    //initTheme();
});

document.addEventListener("DOMContentLoaded", () => {

    const button = document.querySelector(".hero-btn");

    button.addEventListener("mouseenter", () => {
        button.style.transform = "translateY(-1px)";
    });

    button.addEventListener("mouseleave", () => {
        button.style.transform = "translateY(0)";
    });

});










const slider = document.querySelector(".images");

if(window.innerWidth <= 768){

    let scrollAmount = 0;

    setInterval(() => {

        scrollAmount += 1;

        slider.scrollTo({
            left: scrollAmount,
            behavior: "smooth"
        });

        if(
            scrollAmount >=
            slider.scrollWidth - slider.clientWidth
        ){
            scrollAmount = 0;
        }

    }, 40);
}














/* ==========================
   REVEAL ON SCROLL
========================== */

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
(entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){
            entry.target.classList.add("active");
        }

    });

},
{
    threshold: 0.15
});

reveals.forEach(el => observer.observe(el));

/* ==========================
   PARALLAX EFFECT
========================== */














/*==================================================
CONTACT SECTION
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const section = document.querySelector("#contact");
    const container = section.querySelector(".container");
    const content = section.querySelector(".contact-content");
    const bar = section.querySelector(".contact-bar");

    if (!section || !container || !content || !bar) return;

    /*=========================================
      Fade inicial
    =========================================*/

    content.style.opacity = "0";
    content.style.transform = "translateY(40px)";

    bar.style.opacity = "0";
    bar.style.transform = "translate(-50%,60px)";

    requestAnimationFrame(() => {

        content.style.transition =
            "opacity .9s ease, transform .9s ease";

        bar.style.transition =
            "opacity 1.1s ease .25s, transform 1.1s ease .25s";

        content.style.opacity = "1";
        content.style.transform = "translateY(0)";

        bar.style.opacity = "1";
        bar.style.transform = "translate(-50%,0)";

    });

    /*=========================================
      Parallax fondo (Desktop)
    =========================================*/

    if (window.innerWidth > 992) {

        section.addEventListener("mousemove", (e) => {

            const rect = section.getBoundingClientRect();

            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;

            const moveX = (x - 0.5) * 18;
            const moveY = (y - 0.5) * 18;

            container.style.backgroundPosition =
                `calc(50% + ${moveX}px) calc(50% + ${moveY}px)`;

        });

        section.addEventListener("mouseleave", () => {

            container.style.backgroundPosition = "center";

        });

    }

    /*=========================================
      Scroll Animation
    =========================================*/

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                content.classList.add("show-contact");
                bar.classList.add("show-contact");

            }

        });

    }, {

        threshold: .35

    });

    observer.observe(section);

});


/*==================================================
Hover dinámico botones
==================================================*/

document.querySelectorAll(".contact-links a").forEach(link => {

    link.addEventListener("mouseenter", () => {

        link.style.transform = "translateY(-5px) scale(1.03)";

    });

    link.addEventListener("mouseleave", () => {

        link.style.transform = "";

    });

});


/*==================================================
Respeta Reduce Motion
==================================================*/

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    document.querySelectorAll("*").forEach(el => {

        el.style.animation = "none";
        el.style.transition = "none";

    });

}



// Año automático del copyright
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("current-year");
  year.textContent = new Date().getFullYear();
});










