const mongoose = require('mongoose');

const schema = new mongoose.Schema({
    // define the structure of this collection
    quote: String,
    author: String,
    category: String,
    color: String,
    angle: Number,
    image: Number,
    likes: Number,
});

module.exports = mongoose.model('Quotes', schema,'Quotes');