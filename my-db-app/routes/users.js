var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', function (req, res, next) {
    res.send('respond with a resource');
});

var colors = ["#FAEDCB", "#C9E4DE", "#C6DEF1", "#DBCDF0", "#F2C6DE", "#F7D9C4"];

const Quotes = require('../models/quotes');

router.post('/', async (req, res) => {
    try {
        var color = colors[Math.floor(Math.random() * colors.length)];
        var image = Math.floor(Math.random() * 6) + 1;
        var likes = 0;
        const { name, quote, author, category } = req.body;


        await Quotes.create({
            name,
            quote,
            author,
            category,
            color,
            image,
            likes
        });

        res.redirect('/');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error adding quote');
    }
});



module.exports = router;