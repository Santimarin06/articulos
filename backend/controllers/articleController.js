const Article = require('../models/article');

exports.createArticle = async (req, res) => {
  try {
    const { titulo, descripcion, precio, categoria } = req.body;

    if (!titulo || !titulo.trim()) {
      return res.status(400).json({ success: false, error: 'El título es requerido' });
    }

    if (!precio || Number(precio) <= 0) {
      return res.status(400).json({ success: false, error: 'El precio debe ser mayor a 0' });
    }

    const article = new Article({
      titulo: titulo.trim(),
      descripcion,
      precio: Number(precio),
      categoria
    });

    if (req.file) {
      article.imagen = req.file.filename;
    }

    const savedArticle = await article.save();
    return res.status(201).json({ success: true, data: savedArticle });
  } catch (error) {
    return res.status(400).json({ success: false, error: error.message });
  }
};

exports.getAllArticles = async (req, res) => {
  try {
    const articles = await Article.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: articles });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

exports.getArticleById = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({ success: false, error: 'Artículo no encontrado' });
    }

    return res.status(200).json({ success: true, data: article });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

exports.updateArticle = async (req, res) => {
  try {
    const { precio, descripcion } = req.body;
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({ success: false, error: 'Artículo no encontrado' });
    }

    if (precio !== undefined) {
      if (Number(precio) <= 0) {
        return res.status(400).json({ success: false, error: 'El precio debe ser mayor a 0' });
      }
      article.precio = Number(precio);
    }

    if (descripcion !== undefined) {
      article.descripcion = descripcion;
    }

    const updatedArticle = await article.save();
    return res.status(200).json({ success: true, data: updatedArticle });
  } catch (error) {
    return res.status(400).json({ success: false, error: error.message });
  }
};

exports.deleteArticle = async (req, res) => {
  try {
    const deletedArticle = await Article.findByIdAndDelete(req.params.id);

    if (!deletedArticle) {
      return res.status(404).json({ success: false, error: 'Artículo no encontrado' });
    }

    return res.status(200).json({ message: 'Artículo eliminado' });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
