var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

module.exports = router;


router.post('/', async (req, res) => {
    // Create quote in db
    const { name, quote, author, category, color } = req.body;
    await Quotes.create({
    name,
    quote,
    author,
    category,
    color,
    angle
});
});