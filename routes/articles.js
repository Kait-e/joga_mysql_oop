const express = require('express');

const router = express.Router();
const ArticleControllerClass = require('../controllers/article');

const articleController = new ArticleControllerClass();

router.get('/', (req, res) => articleController.getAllArticles(req, res));

module.exports = router;
