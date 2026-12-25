
// ===================================
// BIRTHDAY SURPRISE FOR NAEL ❤️
// ===================================

// GANTI PIN INI SESUAI KEINGINANMU
const SECRET_PIN = "2512";

let enteredPin = "";

// 1. PASSWORD SYSTEM

function updatePinDisplay() {
    const display = document.getElementById("pin-display");
    display.textContent = "● ".repeat(enteredPin.length) +
        "○ ".repeat(4 - enteredPin.length);
}

function addPin(number) {
    if (enteredPin.length >= 4) return;

    enteredPin += number;
    updatePinDisplay();

    if (enteredPin.length === 4) {
        setTimeout(checkPin, 300);
    }
}

function clearPin() {
    enteredPin = "";
    updatePinDisplay();
    document.getElementById("pin-message").textContent = "";
}

function checkPin() {
    const message = document.getElementById("pin-message");

    if (enteredPin === SECRET_PIN) {
        message.textContent = "Correct! Welcome, birthday boy ❤️";

        setTimeout(() => {
            showScreen("birthday-screen");
            enteredPin = "";
            updatePinDisplay();
        }, 800);

    } else {
        message.textContent = "Wrong code! Try again 😝";
        enteredPin = "";

        setTimeout(updatePinDisplay, 500);
    }
}


// 2. SCREEN NAVIGATION

function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function showBouquet() {
    showScreen("bouquet-screen");
}

function showLetters() {
    showScreen("letters-screen");
}

function showGift() {
    showScreen("gift-screen");
}


// 3. DIGITAL FLOWERS

function showMessage(message) {
    const flowerMessage = document.getElementById("flower-message");

    flowerMessage.textContent = message;
    flowerMessage.style.animation = "none";

    setTimeout(() => {
        flowerMessage.style.animation = "fadeIn 0.6s ease";
    }, 10);
}


// 4. LOVE LETTER FOR NAEL

function openLetter() {
    const envelope = document.getElementById("letter-envelope");
    const paper = document.getElementById("letter-paper");

    envelope.style.transform = "scale(0.7)";
    envelope.style.opacity = "0";

    setTimeout(() => {
        envelope.classList.add("hidden");
        paper.classList.remove("hidden");

        paper.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }, 400);
}


// 5. SURPRISE GIFT

function openGift() {
    const giftBox = document.getElementById("gift-box");
    const giftMessage = document.getElementById("gift-message");

    giftBox.textContent = "🎉";
    giftBox.style.transform = "scale(1.3) rotate(10deg)";

    giftMessage.innerHTML =
        "SURPRISEEE NAEL!! 🎂🎊<br><br>" +
        "Hope you have the happiest birthday! " +
        "Stay awesome, birthday boy! ❤️<br><br>" +
        "Merry Christmas too! 🎄";

    giftMessage.style.color = "#ffc2d0";
    giftMessage.style.fontSize = "18px";
    giftMessage.style.animation = "fadeIn 1s ease";
}


// INITIALIZE WEBSITE

updatePinDisplay();

