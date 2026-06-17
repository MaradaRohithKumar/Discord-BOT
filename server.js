const express = require("express");
const mongoose = require("mongoose");

const URL = require("./models/url");

const app = express();

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/short-url")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Redirect Route
app.get("/:shortId", async (req, res) => {

    const entry = await URL.findOne({
        shortId: req.params.shortId,
    });

    if (!entry) {
        return res.status(404).send("URL Not Found");
    }

    res.redirect(entry.redirectURL);
});

app.listen(8000, () => {
    console.log("Server Started on Port 8000");
});