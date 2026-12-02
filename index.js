
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";

import productsRoutes from "./src/routes/products.routes.js";
import authRoutes from "./src/routes/auth.routes.js";

// Cargar variables de entorno
dotenv.config();

// Crear aplicación Express
const app = express();

// Middlewares globales
app.use(cors());
app.use(bodyParser.json());

// Ruta principal para comprobar que funciona
app.get("/", (req, res) => {
  res.status(200).send("API Node.js funcionando correctamente");
});

// Rutas principales
app.use("/api/products", productsRoutes);
app.use("/auth", authRoutes);

// Middleware para manejar rutas desconocidas (404)
app.use((req, res) => {
  res.status(404).json({
    error: "Ruta no encontrada",
    mensaje: `La ruta ${req.originalUrl} no existe en este servidor.`
  });
});

export default app;
