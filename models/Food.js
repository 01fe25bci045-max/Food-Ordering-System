
const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({
    food_name: {
        type: String,
        required: true
    },
    category: String,
    price: Number,
    description: String,
    availability: {
        type: Boolean,
        default: true
    }
});

module.exports = mongoose.model("Food", foodSchema, "food_items");
