const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter first number: ", (num1) => {
    rl.question("Enter second number: ", (num2) => {
        rl.question("Enter operator (+, -, *, /): ", (operator) => {

            num1 = parseFloat(num1);
            num2 = parseFloat(num2);
            let result;

            switch(operator) {
                case "+": result = num1 + num2; break;
                case "-": result = num1 - num2; break;
                case "*": result = num1 * num2; break;
                case "/": result = (num2 !== 0) ? num1 / num2 : "Cannot divide by zero"; break;
                default: result = "Invalid operator";
            }

            console.log("Result:", result);
            rl.close();
        });
    });
});