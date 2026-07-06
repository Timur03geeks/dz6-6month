import { create } from "zustand";
import { getProducts, getProduct, createProduct, updateProduct, deleteProduct, getCategories } from "../api/productsApi";

export const useProductStore = create((set) => ({
  products: [],
  selectedProduct: null,
  categories: [],
  loading: false,
  error: null,

  fetchProducts: async () => {
    try {
      set({ loading: true, error: null });
      const data = await getProducts();

      set({
        products: data,
        loading: false,
      });

    } catch (error) {
      set({
        error: error.message,
        loading: false,
      });
    }
  },

  fetchProduct: async (id) => {
    try {
      set({ loading: true, error: null });
      const data = await getProduct(id);

      set({
        selectedProduct: data,
        loading: false,
      });

    } catch (error) {
      set({
        error: error.message,
        loading: false,
      });
    }
  },

  addProduct: async (product) => {
    try {
      const data = await createProduct(product);
      set((state) => ({
        products: [...state.products, data],
      }));

    } catch (error) {
      set({
        error: error.message,
      });
    }
  },

  editProduct: async (id, product) => {
    try {
      const data = await updateProduct(id, product);
      set((state) => ({
        products: state.products.map((item) =>
          item.id === id ? data : item
        ),
      }));

    } catch (error) {
      set({
        error: error.message,
      });
    }
  },

  fetchCategories: async () => {
    try {
      const data = await getCategories();
      set({
        categories: data,
      });

    } catch (error) {
      set({
        error: error.message,
      });
    }
  },

  removeProduct: async (id) => {
    try {
      await deleteProduct(id);
      set((state) => ({
        products: state.products.filter(
          (item) => item.id !== id
        ),
      }));
      
    } catch (error) {
      set({
        error: error.message,
      });
    }
  },
}));