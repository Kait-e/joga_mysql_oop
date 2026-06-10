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

  async createNewArticle(req, res) {
    const newArticle = {
      name: req.body.name,
      slug: req.body.slug,
      image: req.body.image,
      body: req.body.body,
      published: new Date().toISOString().slice(0, 19).replace('T', ' '),
      author_id: req.body.author_id,
    };
    const articleId = await articleModel.create(newArticle);

    res.status(201).json({
      message: `created article with id ${articleId}`,
      article: { id: articleId, ...newArticle },
    });
  }

  async updateArticle(req, res) {
    const updatedArticle = {
      name: req.body.name,
      slug: req.body.slug,
      image: req.body.image,
      body: req.body.body,
      author_id: req.body.author_id,
    };
    const affectedRows = await articleModel.update(
      req.params.id,
      updatedArticle
    );

    res.status(201).json({
      message: `updated article with id ${req.params.id}`,
      affectedRows,
      article: { id: req.params.id, ...updatedArticle },
    });
  }

  async deleteArticle(req, res) {
    const affectedRows = await articleModel.delete(req.params.id);

    res.status(201).json({
      message: `deleted article with id ${req.params.id}`,
      affectedRows,
    });
  }
}

module.exports = ArticleController;
