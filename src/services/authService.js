import axios from "axios";

const API_URL =
  "http://localhost:3000/api/auth";

export const login = async (
  usuario,
  password
) => {

  const respuesta =
    await axios.post(
      `${API_URL}/login`,
      {
        usuario,
        password
      }
    );

  return respuesta.data;

};