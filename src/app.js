const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware para archivos estáticos
app.use(express.static(path.join(__dirname, "views")));

// Ruta principal
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

// Ruta de productos
app.get("/api/productos", (req, res) => {
  res.json([
    { id: 1, nombre: "Collar artesanal", precio: 15.5 },
    { id: 2, nombre: "Bolso tejido", precio: 25.0 },
    { id: 3, nombre: "Taza pintada a mano", precio: 12.75 }
  ]);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
