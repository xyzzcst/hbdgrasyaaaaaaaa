// ============================
// ELEMENTS
// ============================

const gift = document.getElementById("gift");
const home = document.getElementById("home");
const cakePage = document.getElementById("cakePage");
const restart = document.getElementById("restart");
const music = document.getElementById("music");
const bouquetPage = document.getElementById("bouquetPage");
const bouquet = document.getElementById("bouquet");
const letterPage = document.getElementById("letterPage");

// ============================
// OPEN GIFT
// ============================

gift.addEventListener("click", () => {

    gift.style.pointerEvents = "none";

    gift.style.transition = ".6s";
    gift.style.transform = "scale(1.2)";
    gift.style.opacity = "0";

    // Create lots of tulips
    for (let i = 0; i < 180; i++) {
        createTulip();
    }

    setTimeout(() => {

        home.style.opacity = "0";

        setTimeout(() => {

            home.style.display = "none";

            cakePage.classList.add("show");

            music.play().catch(() => { });

        }, 600);

    }, 3500);

});

// ============================
// RESTART
// ============================

restart.addEventListener("click", () => {

    cakePage.classList.remove("show");

    setTimeout(() => {

        bouquetPage.classList.add("show");

    }, 500);

});

cakePage.classList.remove("show");

setTimeout(() => {

    home.style.display = "flex";

    setTimeout(() => {

        home.style.opacity = "1";

        gift.style.opacity = "1";
        gift.style.transform = "scale(1)";
        gift.style.pointerEvents = "auto";

    }, 100);

}, 400);


// ============================
// FLOATING HEARTS
// ============================

function createHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = "♡";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.top = window.innerHeight + "px";

    heart.style.fontSize = (12 + Math.random() * 20) + "px";
    heart.style.color = "rgba(255,255,255,.8)";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "999";

    heart.style.transition = "4s linear";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.style.transform =
            `translateY(-${window.innerHeight + 200}px)
             translateX(${Math.random() * 150 - 75}px)
             rotate(${Math.random() * 360}deg)`;

        heart.style.opacity = "0";

    }, 100);

    setTimeout(() => {
        heart.remove();
    }, 4500);

}

setInterval(createHeart, 900);

// ============================
// CANDLE FLICKER RANDOMNESS
// ============================

const flames = document.querySelectorAll(".flame");

setInterval(() => {

    flames.forEach(flame => {

        const scale = 0.85 + Math.random() * 0.4;

        flame.style.transform = `scale(${scale})`;

    });

}, 150);

// ============================
// NOTES FLOAT
// ============================

const notes = document.querySelectorAll(".note");

notes.forEach((note, index) => {

    note.animate(
        [
            {
                transform: "translateY(0px) rotate(-1deg)"
            },
            {
                transform: "translateY(-8px) rotate(2deg)"
            },
            {
                transform: "translateY(0px) rotate(-1deg)"
            }
        ],
        {
            duration: 3500 + index * 400,
            iterations: Infinity
        }
    );

});

function createTulip() {

    const tulip = document.createElement("div");

    tulip.innerHTML = "🌷";

    tulip.style.position = "fixed";
    tulip.style.left = window.innerWidth / 2 + "px";
    tulip.style.top = window.innerHeight / 2 + "px";

    tulip.style.fontSize = (20 + Math.random() * 35) + "px";

    tulip.style.pointerEvents = "none";
    tulip.style.zIndex = "9999";

    document.body.appendChild(tulip);

    const x = (Math.random() - 0.5) * window.innerWidth * 1.8;
    const y = -Math.random() * window.innerHeight * 1.3;
    const rotate = Math.random() * 720 - 360;
    const duration = 2500 + Math.random() * 1500;

    tulip.animate(
        [
            {
                transform: "translate(0,0) rotate(0deg) scale(0.5)",
                opacity: 1
            },
            {
                transform: `translate(${x}px, ${y}px) rotate(${rotate}deg) scale(1.4)`,
                opacity: 1,
                offset: 0.8
            },
            {
                transform: `translate(${x}px, ${y - 150}px) rotate(${rotate + 180}deg) scale(0.8)`,
                opacity: 0
            }
        ],
        {
            duration: duration,
            easing: "ease-out",
            fill: "forwards"
        }
    );

    setTimeout(() => {
        tulip.remove();
    }, duration);

}

bouquet.addEventListener("click", () => {

    bouquet.style.transform = "scale(1.2)";
    bouquet.style.opacity = "0";

    setTimeout(() => {

        bouquetPage.classList.remove("show");

        letterPage.classList.add("show");

    }, 700);

});