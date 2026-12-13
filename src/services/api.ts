import axios, { type InternalAxiosRequestConfig } from "axios";
import { firebaseAuth } from "../config/firebase";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
});

api.interceptors.request.use(
  async (
    config: InternalAxiosRequestConfig,
  ): Promise<InternalAxiosRequestConfig> => {
    const user = firebaseAuth.currentUser;

    try {
      if (user) {
        const token = await user.getIdToken();

        config.headers.setAuthorization(`Bearer ${token}`);
      }
    } catch (error) {
      console.error("Erro ao obter token do usuário no Firebase.", error);
    }

    return config;
  },
);
