const envelope = document.getElementById("envelope");
const openBtn = document.getElementById("openBtn");
const moreBtn = document.getElementById("moreBtn");
const secondLetter = document.getElementById("secondLetter");
const contenido = document.getElementById("contenido");

/* BOTÓN 1 */
openBtn.addEventListener("click", () => {
    envelope.classList.add("open");
    moreBtn.classList.remove("hidden");
    contenido.classList.remove("hidden");
});


/* BOTÓN 2 */
moreBtn.addEventListener("click", () => {
    secondLetter.classList.remove("hidden");
    moreBtn.classList.add("hidden");
});

/* PÉTALOS */
const petalsContainer = document.getElementById("petals-container");

function createPetal() {
    const petal = document.createElement("div");
    petal.className = "petal";
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.animationDuration = 5 + Math.random() * 4 + "s";
    petalsContainer.appendChild(petal);
    setTimeout(() => petal.remove(), 9000);
}

setInterval(createPetal, 500);
