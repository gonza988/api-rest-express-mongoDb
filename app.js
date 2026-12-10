const express = require("express");
const usuarioRoutes = require("./routes/usuario.routes");

const app = express();

app.use(express.json());
app.use("/api/usuarios", usuarioRoutes);

// Ruta inexistente
app.use((req, res) => {
  res.status(404).json({ message: "Ruta no encontrada" });
});

// JSON mal formado u otros errores no controlados
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "JSON inválido" });
  }
  res.status(500).json({ message: "Error interno del servidor" });
});

module.exports = app;