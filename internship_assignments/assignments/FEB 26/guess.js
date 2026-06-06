const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function askGuess() {
    rl.question("Enter your guess (1-100) or 'exit': ", (input) => {

        if (input === "exit") {
            console.log("Game exited. Number was:", randomNumber);
            rl.close();
            return;
        }

        let guess = Number(input);
        attempts++;

        if (guess === randomNumber) {
            console.log("🎉 Correct! Attempts:", attempts);
            rl.close();
        } 
        else if (guess > randomNumber) {
            console.log("📉 Too high!");
            askGuess();
        } 
        else if (guess < randomNumber) {
            console.log("📈 Too low!");
            askGuess();
        } 
        else {
            console.log("⚠️ Invalid input!");
            askGuess();
        }
    });
}

console.log("🎯 Guess a number between 1 and 100");
askGuess();