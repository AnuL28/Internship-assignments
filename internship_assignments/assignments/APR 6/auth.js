const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const password = "mypassword";

bcrypt.hash(password, 10, (err, hash) => {
    console.log("Hashed Password:", hash);

    const token = jwt.sign(
        { username: "Anusha" },
        "secretkey",
        { expiresIn: "1h" }
    );

    console.log("JWT Token:", token);
});