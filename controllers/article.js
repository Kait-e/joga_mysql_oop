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

  async getArticleBySlug(req, res) {
    const article = await articleModel.findOne(req.params.slug);
    res.status(201).json({ article });
  }
}

module.exports = ArticleController;
