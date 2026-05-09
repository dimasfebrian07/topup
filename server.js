const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Server hidup");
});

app.post("/login", (req, res) => {

    const { username, password } = req.body;

    if (username === "dimas" && password === "12345") {

        res.json({
            success: true
        });

    } else {

        res.json({
            success: false
        });

    }

});

app.listen(3000, () => {
    console.log("Server running di port 3000");
});
setInterval(() => {}, 1000);