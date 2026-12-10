/*==========================================================
                CONTACT SECTION
==========================================================*/

/*------------------------------------
    Fade In Animation
------------------------------------*/

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: .15

});


document.querySelectorAll(

    ".contact-content, .contact-card, .info-card, .social-btn"

).forEach(el => observer.observe(el));



/*------------------------------------
        Ripple Effect
------------------------------------*/

document.querySelectorAll(".social-btn").forEach(button => {

    button.addEventListener("click", function(e){

        const circle = document.createElement("span");

        circle.classList.add("ripple");

        const rect = this.getBoundingClientRect();

        circle.style.left = (e.clientX - rect.left) + "px";

        circle.style.top = (e.clientY - rect.top) + "px";

        this.appendChild(circle);

        setTimeout(() => {

            circle.remove();

        },600);

    });

});


/*------------------------------------
        Hover Glow
------------------------------------*/

document.querySelectorAll(".social-btn").forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect=card.getBoundingClientRect();

        const x=e.clientX-rect.left;

        const y=e.clientY-rect.top;

        card.style.setProperty("--x",`${x}px`);

        card.style.setProperty("--y",`${y}px`);

    });

});


/*------------------------------------
    Copy Email
------------------------------------*/

const emailCard=document.querySelector(".gmail");

if(emailCard){

emailCard.addEventListener("contextmenu",(e)=>{

e.preventDefault();

navigator.clipboard.writeText("contacto@tuempresa.com");

showToast("Email copiado.");

});

}


/*------------------------------------
    Toast
------------------------------------*/

function showToast(message){

let toast=document.createElement("div");

toast.className="toast";

toast.innerHTML=message;

document.body.appendChild(toast);

setTimeout(()=>{

toast.classList.add("active");

},20);

setTimeout(()=>{

toast.classList.remove("active");

setTimeout(()=>{

toast.remove();

},300);

},2200);

}

