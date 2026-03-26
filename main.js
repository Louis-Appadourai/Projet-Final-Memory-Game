// -----------------------------
// VARIABLES
// -----------------------------
 
const cards = Array.from(document.querySelectorAll(".card"));
const game = document.getElementById("game");
const validateButton = document.getElementById("validateButton");
 
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let hasFlippedCard = false;
 
// -----------------------------
// 1. Mélange des cartes
// -----------------------------
 
// Shuffle classique (Fisher-Yates)
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}
 
function initGame() {
    shuffle(cards);
 
    // Ajout des cartes mélangées dans le DOM
    cards.forEach(card => {
        card.classList.remove('flipped');
        card.style.pointerEvents = "auto"; 
        game.appendChild(card);
        card.addEventListener("click", flipCard);
    });
 
    resetBoard();
}
 
initGame();

// -----------------------------
// 2. Flip des cartes
// -----------------------------
 
function flipCard() {

    if (lockBoard) return;                
    if (this === firstCard) return;       

    this.classList.add("flipped");

    if (!hasFlippedCard) {
        hasFlippedCard = true;
        firstCard = this;
        return;
    }

    secondCard = this;

    // 🔥 Empêche de retourner une 3e carte
    lockBoard = true;
}

 
// -----------------------------
// 3. Vérification des paires
// -----------------------------
 
function checkForMatch() {
    if (!firstCard || !secondCard) return;
 
    const img1 = firstCard.querySelector('img').src;
    const img2 = secondCard.querySelector('img').src;
 
    if (img1 === img2) {
        disableCards();
    } else {
        unflipCards();
    }
}
 
function disableCards() {
    firstCard.style.pointerEvents = "none";
    secondCard.style.pointerEvents = "none";
    resetBoard();
}
 
function unflipCards() {
    lockBoard = true;
 
    setTimeout(() => {
        firstCard.classList.remove("flipped");
        secondCard.classList.remove("flipped");
        resetBoard();
    }, 800);
}
 
function resetBoard() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}
 
// -----------------------------
// 4. Bouton "Valider la paire"
// -----------------------------
 
validateButton.addEventListener("click", () => {
    checkForMatch();
});