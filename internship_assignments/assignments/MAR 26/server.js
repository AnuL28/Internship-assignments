const express = require("express");

const app = express();

app.get("/books", (req, res) => {
    res.send("Books Route");
});

app.get("/authors", (req, res) => {
    res.send("Authors Route");
});

app.listen(3000);