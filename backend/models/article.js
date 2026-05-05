const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: [true, 'El título es requerido'],
    trim: true,
    minlength: [3, 'El título debe tener al menos 3 caracteres'],
    maxlength: [100, 'El título no puede exceder 100 caracteres']
  },
  descripcion: {
    type: String,
    trim: true,
    maxlength: [500, 'La descripción no puede exceder 500 caracteres']
  },
  precio: {
    type: Number,
    required: [true, 'El precio es requerido'],
    min: [0.01, 'El precio debe ser mayor a 0']
  },
  categoria: {
    type: String,
    required: [true, 'La categoría es requerida'],
    enum: {
      values: ['tecnología', 'ropa', 'otros'],
      message: 'Categoría no válida. Debe ser: tecnología, ropa u otros'
    }
  },
  imagen: {
    type: String,
    default: null
  }
}, { timestamps: true });

module.exports = mongoose.model('Article', articleSchema);

