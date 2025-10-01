const express = require('express');
const router = express.Router();

// Productos de ejemplo
let productos = [
  { id: 1, nombre: "Sombrero de paja toquilla", precio: 25 },
  { id: 2, nombre: "Manta artesanal", precio: 40 },
  { id: 3, nombre: "Taza de cerámica", precio: 15 }
];

// GET: obtener todos
router.get('/', (req, res) => {
  res.json(productos);
});

// POST: agregar producto
router.post('/', (req, res) => {
  const nuevo = {
    id: productos.length + 1,
    nombre: req.body.nombre,
    precio: req.body.precio
  };
  productos.push(nuevo);
  res.status(201).json(nuevo);
});

// DELETE: eliminar por id
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  productos = productos.filter(p => p.id !== id);
  res.json({ mensaje: `Producto con id ${id} eliminado` });
});

module.exports = router;
