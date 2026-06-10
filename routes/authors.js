const express = require('express');

const router = express.Router();
const AuthorControllerClass = require('../controllers/author');

const authorController = new AuthorControllerClass();

router.get('/author/:id', (req, res) => authorController.getAuthorById(req, res));

module.exports = router;
