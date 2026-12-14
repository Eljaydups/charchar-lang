
/* =========================================
   ELEMENTS
========================================= */

const envelopeScreen = document.getElementById("envelopeScreen");
const invitationScreen = document.getElementById("invitationScreen");
const celebrationScreen = document.getElementById("celebrationScreen");

const openEnvelope = document.getElementById("openEnvelope");
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const replayButton = document.getElementById("replayButton");

const funnyMessage = document.getElementById("funnyMessage");
const buttonArea = document.getElementById("buttonArea");

const floatingHearts = document.getElementById("floatingHearts");
const confettiContainer = document.getElementById("confettiContainer");

/* =========================================
   FUNNY MESSAGES
========================================= */

const funnyMessages = [
    "Are you sure? My heart is buffering. 😭",
    "The NO button seems a little suspicious. 🤨",
    "Wait! Let me ask again... PLEASE? 🥹",
    "My confidence just dropped to 2%. 💀",
    "Even my JavaScript is begging you. 😂",
    "Error 404: Rejection not found. ❤️",
    "You really woke up and chose violence? 😭",
    "Think about the food we could eat together! 🍕",
    "My last two brain cells are rooting for YES.",
    "I'll even let you choose the restaurant! 😭"
];

let messageIndex = 0;

/* =========================================
   OPEN THE ENVELOPE
========================================= */

openEnvelope.addEventListener("click", () => {

    openEnvelope.classList.add("opened");

    openEnvelope.disabled = true;

    setTimeout(() => {

        envelopeScreen.classList.add("hidden");
        invitationScreen.classList.remove("hidden");

    }, 900);

});

/* =========================================
   MOVE THE NO BUTTON
========================================= */

function showFunnyMessage() {

    funnyMessage.textContent =
        funnyMessages[messageIndex];

    messageIndex = (messageIndex + 1) % funnyMessages.length;

}

function moveNoButton() {

    showFunnyMessage();

    const areaWidth = buttonArea.clientWidth;
    const areaHeight = buttonArea.clientHeight;

    const buttonWidth = noButton.offsetWidth;
    const buttonHeight = noButton.offsetHeight;

    const maxX = Math.max(0, areaWidth - buttonWidth);
    const maxY = Math.max(0, areaHeight - buttonHeight);

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noButton.style.left = `${randomX}px`;
    noButton.style.top = `${randomY}px`;
}

// Move when the mouse gets close.
noButton.addEventListener("pointerenter", (event) => {

    if (event.pointerType === "mouse") {
        moveNoButton();
    }

});

// Move if someone actually manages to click NO.
noButton.addEventListener("click", (event) => {

    event.preventDefault();
    moveNoButton();

});

// Also provide a playful response for touchscreens.
noButton.addEventListener("touchstart", () => {

    showFunnyMessage();

}, { passive: true });

/* =========================================
   YES BUTTON - CELEBRATION
========================================= */

yesButton.addEventListener("click", () => {

    invitationScreen.classList.add("hidden");
    celebrationScreen.classList.remove("hidden");

    createConfetti();

    // Return the NO button to its original position.
    noButton.style.left = "";
    noButton.style.top = "";

});

/* =========================================
   FLOATING HEARTS BACKGROUND
========================================= */

function createFloatingHeart() {

    const heart = document.createElement("span");

    const heartSymbols = ["♥", "♡", "💕", "💗"];

    heart.classList.add("floating-heart");

    heart.textContent =
        heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (Math.random() * 20 + 12) + "px";

    const duration = Math.random() * 5 + 6;

    heart.style.animationDuration = duration + "s";

    floatingHearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);

}

// Create hearts continuously.
setInterval(createFloatingHeart, 650);

/* =========================================
   CONFETTI CELEBRATION
========================================= */

function createConfetti() {

    confettiContainer.innerHTML = "";

    const colors = [
        "#f6a6bd",
        "#e8799c",
        "#ffd166",
        "#ffffff",
        "#d95f86",
        "#ffc8dd"
    ];

    for (let i = 0; i < 100; i++) {

        const piece = document.createElement("div");

        piece.classList.add("confetti");

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        piece.style.animationDelay =
            Math.random() * 1.5 + "s";

        piece.style.transform =
            `rotate(${Math.random() * 360}deg)`;

        confettiContainer.appendChild(piece);

    }

    // Remove confetti after the animation.
    setTimeout(() => {

        confettiContainer.innerHTML = "";

    }, 7000);

}

/* =========================================
   REPLAY THE SURPRISE
========================================= */

replayButton.addEventListener("click", () => {

    celebrationScreen.classList.add("hidden");
    invitationScreen.classList.add("hidden");

    envelopeScreen.classList.remove("hidden");

    openEnvelope.classList.remove("opened");
    openEnvelope.disabled = false;

    noButton.style.left = "";
    noButton.style.top = "";

    messageIndex = 0;

    funnyMessage.textContent =
        "Choose wisely. My happiness is in your hands. 🥹";

    confettiContainer.innerHTML = "";

});
