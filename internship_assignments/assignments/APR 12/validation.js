function validateInput(username) {

    if(username.trim() === "") {
        return "Invalid Input";
    }

    return "Valid Input";
}

console.log(validateInput("Anusha"));
console.log(validateInput(""));