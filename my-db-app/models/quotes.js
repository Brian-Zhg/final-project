const mongoose = require('mongoose');

const schema = new mongoose.Schema({
    // define the structure of this collection
    name: String,
    quote: String,
    author: String,
    category: String,
    color: String,
    angle: Number,
    image: Number,
});

module.exports = mongoose.model('Quotes', schema,'Quotes');