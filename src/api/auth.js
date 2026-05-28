import axios from "axios";

const API = "http://localhost:5000";

console.log(import.meta.env.VITE_CLIENT_ID);
console.log(import.meta.env.VITE_CLIENT_SECRET);

export const login = async (email, password) => {
  const params = new URLSearchParams();

  params.append("grant_type", "password");
  params.append("username", email);
  params.append("password", password);
  params.append("client_id", import.meta.env.VITE_CLIENT_ID);
  params.append("client_secret", import.meta.env.VITE_CLIENT_SECRET);

  const response = await axios.post(`${API}/o/token/`, params, {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  });

  return response.data;
};
