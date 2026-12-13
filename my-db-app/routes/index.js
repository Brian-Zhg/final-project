var express = require('express');
var router = express.Router();

const Quotes = require('../models/quotes');

var categories = ["Motivation", "Life", "Love", "Friendship", "Wisdom", "Philosophy", "Humor", "Personal Growth"];

router.get('/', async function (req, res, next) {
    try {
        const data = await Quotes.find().lean();

        console.log(data);
        console.log(data.length);

        res.render('index', {
            title: 'Quotes',
            quotes: data
        });
    }
    catch (error) {
        console.log(error);
        res.send('Something went wrong');
    }
});



module.exports = router;