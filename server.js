
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Food = require("./models/Food");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");
    })
    .catch(err => {
        console.log("MongoDB Connection Failed:", err);
    });

app.get("/foods", async (req, res) => {
    const foods = await Food.find();
    res.json(foods);
});

app.post("/foods", async (req, res) => {
    const food = await Food.create(req.body);
    res.json(food);
});

app.put("/foods/:id", async (req, res) => {
    const food = await Food.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
    );
    res.json(food);
});

app.delete("/foods/:id", async (req, res) => {
    const food = await Food.findByIdAndDelete(req.params.id);
    res.json(food);
});

mongoose.connection.once("open", () => {
    app.listen(process.env.PORT || 3000, () => {
        console.log("Server running on port 3000");
    });
});
