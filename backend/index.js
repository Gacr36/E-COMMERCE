//CONFIGURAR EXPRESS
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

// Cargar variables de entorno primero
require("dotenv").config();

// Importar módulos que necesitan las variables de entorno
const initDB = require("./src/db/initDB");
const productsRoutes = require("./src/routes/products");

const app = express();

//MIDDLEWARES
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use("/api/productos", productsRoutes);

//RUTA INICIAL
app.get("/", (req, res) => {
  res.json({
    mensaje: "Bienvenido al backend de E-COMMERCE",
  });
});

const PORT = process.env.PORT || 3000;

//inicializar la base de datos y antes de iniciar el servidor
const startServer = async () => {
  try {
    await initDB();

    app.listen(PORT, () => {
      console.log(`Servidor corriendo en el puerto ${PORT}`);
    });
  } catch (error) {
    console.error("No se pudo iniciar el servidor:", error.message);
  }
};

startServer();
