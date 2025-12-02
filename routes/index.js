var express = require('express');
var router = express.Router();
var postService = require('../services/postService');
const authMiddleware = require('../middleware/authMiddleware');

/* GET home page. */
router.get('/', authMiddleware, async function(req, res, next) {
  res.redirect('/posts');
});

module.exports = router;
