import axios from "axios";

const API = "https://dummyjson.com/posts";

export const getPosts = async () => {
  const { data } = await axios.get(API);
  return data.posts;
};

export const getPost = async (id) => {
  const { data } = await axios.get(`${API}/${id}`);
  return data;
};