const { generateCode, validateCode } = require('./utils/codes')
require('dotenv').config()
const express = require('express');
const cors = require('cors');

const port = process.env.PORT;

const app = express();

const links = new Map(); // Võlts andmebaas testimiseks


app.use(express.json());
app.use(cors({ origin: process.env.CLIENT_ORIGIN, credentials: true }));

app.get("/api/health", (req, res) => {
    console.log("Health check request received")
    res.json({healthy: true})
})

app.post("/api/shorten", (req, res) => {
    console.log("URL Shorten request received")
    const url = req.body.url;
    const code = generateCode();
    const shortUrl = process.env.BASE_URL + '/' + code;
    links.set(code, url);
    res.status(201).json({ code: code, originalUrl: url, shortUrl: shortUrl });
})

app.get("/:code", (req, res) => {
    const code = req.params.code;
    if (!validateCode(code)) {
        res.status(400).json("Wrong link format")
        return;
    }
    if (!links.has(code)) {
        res.status(404).json("Link not found");
        return;
    }
    res.redirect(302, links.get(code))
})


app.listen(port, () => {
    console.log("Server is listening to port " + port)
});



