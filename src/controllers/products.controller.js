import {
  getAllProductsService,
  getProductByIdService,
  createProductService,
  deleteProductService,
  updateProductService
} from "../services/products.service.js";

export const getAllProducts = async (req, res) => {
  try {
    const products = await getAllProductsService();
    return res.status(200).json(products);
  } catch (error) {
    return res.status(500).json({
      error: "Error interno al obtener los productos.",
      detalle: error.message
    });
  }
};

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await getProductByIdService(id);

    if (!product) {
      return res.status(404).json({
        error: `No se encontró ningún producto con el ID: ${id}`
      });
    }

    return res.status(200).json(product);
  } catch (error) {
    return res.status(500).json({
      error: "Error interno al buscar el producto.",
      detalle: error.message
    });
  }
};

export const createProduct = async (req, res) => {
  try {
    const newProduct = await createProductService(req.body);
    return res.status(201).json({
      mensaje: "Producto creado exitosamente",
      producto: newProduct
    });
  } catch (error) {
    const statusCode = error.status || 500;
    return res.status(statusCode).json({
      error: error.message || "Error interno al crear el producto."
    });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await deleteProductService(id);

    if (!deleted) {
      return res.status(404).json({
        error: `No se pudo eliminar. Producto con ID ${id} no encontrado.`
      });
    }

    return res.status(200).json({
      mensaje: `Producto con ID ${id} eliminado correctamente.`
    });
  } catch (error) {
    return res.status(500).json({
      error: "Error interno al eliminar el producto.",
      detalle: error.message
    });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedProduct = await updateProductService(id, req.body);

    if (!updatedProduct) {
      return res.status(404).json({
        error: `No se pudo actualizar. Producto con ID ${id} no encontrado.`
      });
    }

    return res.status(200).json({
      mensaje: "Producto actualizado correctamente",
      producto: updatedProduct
    });
  } catch (error) {
    return res.status(500).json({
      error: "Error interno al actualizar el producto.",
      detalle: error.message
    });
  }
};