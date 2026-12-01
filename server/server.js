require('dotenv').config()
const express = require('express');
const cors = require('cors');

const port = process.env.PORT;

const app = express();


app.use(express.json());
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));

app.get("/api/health", (req, res) => {
    console.log("Health check request")
    res.json({healthy: true})
})

app.listen(port, () => {
    console.log("Server is listening to port " + port)
});