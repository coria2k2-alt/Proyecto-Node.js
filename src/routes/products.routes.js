import { Router } from "express";
import {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct,
  updateProduct
} from "../controllers/products.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = Router();

// Rutas públicas de lectura
router.get("/", getAllProducts);
router.get("/:id", getProductById);

// Rutas protegidas con JWT
router.post("/create", verifyToken, createProduct);
router.put("/:id", verifyToken, updateProduct);
router.delete("/:id", verifyToken, deleteProduct);

export default router;