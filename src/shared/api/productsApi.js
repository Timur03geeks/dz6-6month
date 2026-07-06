import axios from "axios";

const API = "https://api.escuelajs.co/api/v1/products";

export const getProducts = async () => {
  const { data } = await axios.get(API);
  return data;
};

export const getProduct = async (id) => {
  const { data } = await axios.get(`${API}/${id}`);
  return data;
};

export const createProduct = async (product) => {
  const { data } = await axios.post(API, product);
  return data;
};

export const updateProduct = async (id, product) => {
  const { data } = await axios.put(`${API}/${id}`, product);
  return data;
};

export const getCategories = async () => {
  const { data } = await axios.get("https://api.escuelajs.co/api/v1/categories");
  return data;
};

export const deleteProduct = async (id) => {
  await axios.delete(`${API}/${id}`);
};

export const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const { data } = await axios.post(
    "https://api.escuelajs.co/api/v1/files/upload",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return data.location;
};