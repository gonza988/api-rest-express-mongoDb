const express = require("express");
const PORT = 3000;

const usuarioRoutes= require("./routes/usuario.routes");

const app = express();

app.use(express.json());
app.use('/api/usuarios', usuarioRoutes);

module.exports = app;