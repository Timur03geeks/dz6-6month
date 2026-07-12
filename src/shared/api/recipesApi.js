import axios from "axios";

const API = "https://dummyjson.com/recipes";

export const getRecipes = async () => {
    const { data } = await axios.get(API);
    return data.recipes;
};

export const createRecipe = async (recipe) => {
    const { data } = await axios.post(`${API}/add`, recipe);
    return data;
};

export const searchRecipes = async (query) => {
    const { data } = await axios.get(`${API}/search?q=${query}`);
    return data.recipes;
};

export const getTags = async () => {
    const { data } = await axios.get(`${API}/tags`);
    return data;
};

export const getRecipesByTag = async (tag) => {
    const { data } = await axios.get(`${API}/tag/${tag}`);
    return data.recipes;
}