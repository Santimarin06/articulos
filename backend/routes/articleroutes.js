const express = require('express');
const multer = require('multer');
const controller = require('../controllers/articleController');

// ============================================
// CONFIGURACIÓN DE MULTER
// ============================================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './upload/articles/');
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
    return;
  }

  cb(new Error('Tipo de archivo no permitido. Solo jpg, jpeg, png, gif'));
};

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter
});

const router = express.Router();

//Probar servidor: GET || http://localhost:3000/

//Obtener articulo: GET || http://localhost:3000/articles
router.get('/', controller.getAllArticles);

//Obtener articulo por id: GET || http://localhost:3000/articles/{{id}}
router.get('/:id', controller.getArticleById);

//Crear artículo: POST || http://localhost:3000/articles
router.post('/', upload.single('imagen'), controller.createArticle);

//Actualizar artículo: PUT || http://localhost:3000/articles/{{id}}
router.put('/:id', controller.updateArticle);

//Eliminar artículo: DELETE || http://localhost:3000/articles/{{id}}
router.delete('/:id', controller.deleteArticle);

module.exports = router;