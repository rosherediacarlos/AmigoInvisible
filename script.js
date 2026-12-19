
// Unas estrellas para darle un poco de vida al cielo.

const sky = document.getElementById("sky");

for (let i = 0; i < 45; i++) {
    const star = document.createElement("span");

    star.className = "star";
    star.textContent = Math.random() > 0.5 ? "✦" : "·";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.fontSize = (8 + Math.random() * 15) + "px";
    star.style.animationDelay = Math.random() * 4 + "s";

    sky.appendChild(star);
}


// Copos de nieve cayendo por la pantalla.

for (let i = 0; i < 75; i++) {
    const snow = document.createElement("span");

    snow.className = "snowflake";
    snow.textContent = Math.random() > 0.5 ? "❄" : "·";
    snow.style.left = Math.random() * 100 + "%";
    snow.style.fontSize = (8 + Math.random() * 12) + "px";
    snow.style.animationDuration = (7 + Math.random() * 12) + "s";
    snow.style.animationDelay = (-Math.random() * 18) + "s";

    sky.appendChild(snow);
}


// Música de fondo.

const music = document.getElementById("music");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", async () => {
    if (music.paused) {
        try {
            await music.play();
            musicButton.textContent = "🔇 Pausar música";
        } catch (error) {
            musicButton.textContent = "⚠️ No se pudo cargar la música";
        }
    } else {
        music.pause();
        musicButton.textContent = "🎵 Encender la música";
    }
});


// Apertura del sobre y presentación de la carta.

const envelope = document.getElementById("envelope");
const envelopeButton = document.getElementById("envelopeButton");
const envelopeHint = document.getElementById("envelopeHint");
const modal = document.getElementById("letterModal");
const closeButton = document.getElementById("closeModal");

let envelopeOpened = false;
let modalTimer;


function openLetter() {
    if (modal.classList.contains("visible")) return;

    modal.classList.add("visible");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    closeButton.focus();
}


function closeLetter() {
    modal.classList.remove("visible");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    envelopeButton.focus();
}


// Al pulsar el sobre.

envelopeButton.addEventListener("click", () => {
    if (!envelopeOpened) {
        envelopeOpened = true;

        envelope.classList.add("open");
        envelopeButton.setAttribute("aria-expanded", "true");
        envelopeHint.textContent = "💗 Una sorpresa preparada para ti";

        // La carta aparece después de abrir el sobre.

        clearTimeout(modalTimer);
        modalTimer = setTimeout(openLetter, 700);

    } else {
        // Si ya está abierto, podemos volver a leer la carta.
        openLetter();
    }
});


// Botón para cerrar la carta.

closeButton.addEventListener("click", closeLetter);


// Cerrar al pulsar fuera de la carta.

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        closeLetter();
    }
});


// También se puede cerrar con la tecla Escape.

document.addEventListener("keydown", (event) => {
    if (
        event.key === "Escape" &&
        modal.classList.contains("visible")
    ) {
        closeLetter();
    }
});
