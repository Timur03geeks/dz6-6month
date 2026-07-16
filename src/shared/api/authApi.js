import axios from "axios";

const API = "https://api.escuelajs.co/api/v1";

export const login = async (user) => {
  const response = await axios.post(`${API}/auth/login`, user);
  return response.data;
}

export const getProfile = async () => {
  const token = localStorage.getItem("access"); 
  const response = await axios.get(`${API}/auth/profile`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
}
