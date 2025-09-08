var express = require('express');
var router = express.Router();

/* GET User */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router

module.exports = router;
