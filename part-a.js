
// א1

function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}

function reverseText(text) {
    let reversed = "";

    for (let letter of text) {
        reversed = letter + reversed;
    }

    return reversed;
}

function getUserName(email) {
    return email.slice(0, email.indexOf("@")).toLowerCase();
}

console.log(capitalize("hello"));
console.log(reverseText("shalom"));
console.log(getUserName("Rachel.Cohen@Mail.com"));


// א2

function randomBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

let highest = 0;
let lowest = 0;
let sum = 0;

for (let i = 1; i <= 5; i++) {
    let roll = randomBetween(1, 6);

    console.log("הטלה מספר " + i + ": " + roll);

    if (i == 1) {
        highest = roll;
        lowest = roll;
    } else {
        highest = Math.max(highest, roll);
        lowest = Math.min(lowest, roll);
    }

    sum += roll;
}

let average = Math.round((sum / 5) * 100) / 100;

console.log("הגבוה ביותר: " + highest);
console.log("הנמוך ביותר: " + lowest);
console.log("ממוצע: " + average);
