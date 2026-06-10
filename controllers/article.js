const ArticleDbModel = require('../models/article');

const articleModel = new ArticleDbModel();

class ArticleController {
  constructor() {
    this.articles = [];
  }

  async getAllArticles(req, res) {
    const articles = await articleModel.findAll();
    res.status(201).json({ articles });
  }
}

module.exports = ArticleController;
