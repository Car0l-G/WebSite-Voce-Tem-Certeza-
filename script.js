/* =========================================
   MENU MOBILE
========================================= */

const menuButton = document.getElementById("menuButton");
const nav = document.querySelector(".navbar nav");

menuButton.addEventListener("click", () => {
    nav.classList.toggle("active");
});


/* Fecha o menu quando clicar em algum link */

const navLinks = document.querySelectorAll(".navbar nav a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {
        nav.classList.remove("active");
    });

});


/* =========================================
   SISTEMA DE RECURSOS
========================================= */

const moneyElement = document.getElementById("money");
const spendButton = document.getElementById("spendButton");

let money = 120;

spendButton.addEventListener("click", () => {

    if (money >= 20) {

        money -= 20;

        moneyElement.textContent = money;

        spendButton.textContent = "RECURSOS UTILIZADOS";

        setTimeout(() => {

            spendButton.textContent = "GASTAR RECURSOS";

        }, 1200);

    } else {

        spendButton.textContent = "RECURSOS INSUFICIENTES";

        setTimeout(() => {

            spendButton.textContent = "GASTAR RECURSOS";

        }, 1500);

    }

});


/* =========================================
   ANIMAÇÃO AO ENTRAR NA TELA
========================================= */

const elements = document.querySelectorAll(
    ".mechanic, .timeline-item, .mode-card, .classified-card"
);

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    },

    {
        threshold: 0.15
    }

);


elements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "opacity 0.7s ease, transform 0.7s ease";

    observer.observe(element);

});