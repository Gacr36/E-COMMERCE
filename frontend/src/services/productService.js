import api from "./api";

// Consultar todos los productos
export const getProducts = async () => {
  const response = await api.get("/productos");
  return response.data;
};

// Registrar un producto
export const createProduct = async (product) => {
  const response = await api.post("/productos", product);
  return response.data;
};

// Actualizar un producto
export const updateProduct = async (id, product) => {
  const response = await api.put(`/productos/${id}`, product);
  return response.data;
};

// Eliminar un producto
export const deleteProduct = async (id) => {
  const response = await api.delete(`/productos/${id}`);
  return response.data;
};
