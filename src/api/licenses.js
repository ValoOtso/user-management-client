import axios from "axios";

const API = "http://localhost:5000";

export const getLicenses = async () => {
  const token = localStorage.getItem("access_token");

  console.log("TOKEN:", token);

  const response = await axios.get(`${API}/users/licenses/`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};
