var express = require('express');
var router = express.Router();

const Quotes = require('../models/quotes');


router.get('/', async function (req, res, next) {
    try {
        const { category, author } = req.query;

        const filter = [];

        if (category) filter.push({ category });

        if (author) {
            filter.push({
                author: { $regex: author, $options: 'i' }
            });
        }

        const data = await Quotes.find(
            filter.length ? { $and: filter } : {}
        )
        .sort({ _id: -1 })
        .lean();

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
router.get('/authors', async (req, res) => {
    try {
        const search = req.query.search;

        if (!search) {
            return res.json([]);
        }

        const authors = await Quotes.distinct("author", {
            author: { $regex: search, $options: "i" }
        });

        res.json(authors);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/like/:id', async (req, res) => {
    try {
        const quote = await Quotes.findByIdAndUpdate(
            req.params.id,
            { $inc: { likes: 1 } },
            { returnDocument: 'after' }
        );

        res.json({ likes: quote.likes });

    } catch (err) {
        console.error(err);
        res.status(500).send('Error updating likes');
    }
});

router.post('/unlike/:id', async (req, res) => {
    try {
        const quote = await Quotes.findByIdAndUpdate(
            req.params.id,
            { $inc: { likes: -1 } },
            { returnDocument: 'after' }
        );
        
        res.json({ likes: quote.likes });
    } catch (err) {
        console.error(err);
        res.status(500).send('Error updating likes');
    }
});


module.exports = router;