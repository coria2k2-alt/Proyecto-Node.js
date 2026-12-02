import { db } from "../config/firebase.js";
import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  deleteDoc,
  updateDoc,
  doc
} from "firebase/firestore";

const productsCollection = collection(db, "products");


export const getAllProductsModel = async () => {
  const snapshot = await getDocs(productsCollection);

  return snapshot.docs.map((documento) => ({
    ...documento.data(),
    id: documento.id
  }));
};



export const getProductByIdModel = async (id) => {
  const productRef = doc(db, "products", id);
  const productSnap = await getDoc(productRef);

  if (!productSnap.exists()) {
    return null;
  }

  return {
    ...productSnap.data(),
    id: productSnap.id
  };
};


export const createProductModel = async (productData) => {
  const docRef = await addDoc(productsCollection, productData);
  return {
    id: docRef.id,
    ...productData
  };
};

export const deleteProductModel = async (id) => {
  const productRef = doc(db, "products", id);
  const productSnap = await getDoc(productRef);

  if (!productSnap.exists()) {
    return false;
  }

  await deleteDoc(productRef);
  return true;
};

export const updateProductModel = async (id, productData) => {
  const productRef = doc(db, "products", id);
  const productSnap = await getDoc(productRef);

  if (!productSnap.exists()) {
    return null;
  }

  await updateDoc(productRef, productData);
  return {
    id,
    ...productSnap.data(),
    ...productData
  };
};