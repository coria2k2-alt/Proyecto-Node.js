import {
  getAllProductsModel,
  getProductByIdModel,
  createProductModel,
  deleteProductModel,
  updateProductModel
} from "../models/product.model.js";

export const getAllProductsService = async () => {
  return await getAllProductsModel();
};

export const getProductByIdService = async (id) => {
  return await getProductByIdModel(id);
};

export const createProductService = async (data) => {
  const { title, price, category } = data;

  if (!title || price === undefined || !category) {
    const error = new Error("Faltan campos obligatorios: title, price y category.");
    error.status = 400;
    throw error;
  }

  const nuevoProducto = {
    title: String(title),
    price: Number(price),
    category: String(category)
  };

  return await createProductModel(nuevoProducto);
};

export const deleteProductService = async (id) => {
  return await deleteProductModel(id);
};

export const updateProductService = async (id, data) => {
  return await updateProductModel(id, data);
};