
// ב

// משתנים
let secretWord = "Apple";
let hiddenWord = "";
let wrongGuesses = 0;

// פונקציות
function start() {
    hiddenWord = "_".repeat(secretWord.length);
    render();
}

function renderWord() {
    document.body.innerHTML += `<p>${hiddenWord.split("").join(" ")}</p>`;
}

function renderImage() {
    document.body.innerHTML += `<img src="images/${wrongGuesses}.svg">`;
}

function renderKeyboard() {
    let firstLetter = "a".charCodeAt(0);
    let lastLetter = "z".charCodeAt(0);

    for (let i = firstLetter; i <= lastLetter; i++) {
        let letter = String.fromCharCode(i);
        document.body.innerHTML += `<button onclick="chooseLetter('${letter}')">${letter}</button>`;
    }
}

function render() {
    document.body.innerHTML = '';
    renderImage();

    if (hiddenWord != secretWord && wrongGuesses < 7) {
        renderKeyboard();
        renderWord();
    } else {
        if (hiddenWord == secretWord) {
            document.body.innerHTML += `<p>You win! The word was ${secretWord}</p>`;
        } else {
            document.body.innerHTML += `<p>You lose! The word was ${secretWord}</p>`;
        }
    }
}

function chooseLetter(letter) {
    let lowerSecretWord = secretWord.toLowerCase();
    let lowerLetter = letter.toLowerCase();
    let position = 0;

    if (lowerSecretWord.includes(lowerLetter, position)) {
        while (position < lowerSecretWord.length) {
            position = lowerSecretWord.indexOf(lowerLetter, position);

            if (position == -1) {
                break;
            }

            hiddenWord = hiddenWord.slice(0, position) +
                secretWord.charAt(position) +
                hiddenWord.slice(position + 1);

            position++;
        }
    } else {
        wrongGuesses++;
    }

    render();
}

start();
