import axios, {
  type AxiosError,
  type InternalAxiosRequestConfig,
} from "axios";
import env from "../config/env";
import { API_TIMEOUT, STORAGE_KEYS } from "../utils/constants";

const api = axios.create({
  baseURL: env.API_URL,
  timeout: API_TIMEOUT,
  headers: {
    "Content-Type": "application/json",
  },
});

// ==================================================
// REQUEST INTERCEPTOR
// ==================================================

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);

    if (import.meta.env.DEV) {
      console.log(
        `API REQUEST: ${config.method?.toUpperCase()} ${config.url}`,
        "Token:",
        token ? "EXISTS" : "MISSING"
      );
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ==================================================
// RESPONSE INTERCEPTOR
// ==================================================

api.interceptors.response.use(
  (response) => {
    return response;
  },

  (error: AxiosError) => {
    if (import.meta.env.DEV) {
      console.error("API ERROR:", {
        url: error.config?.url,
        method: error.config?.method,
        status: error.response?.status,
        response: error.response?.data,
      });
    }

    // ----------------------------------------------
    // 401
    // ----------------------------------------------

    if (error.response?.status === 401) {
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);

      const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
      const publicPaths = ["/login", "/register", "/forgot-password"];
      if (!publicPaths.includes(currentPath)) {
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);

export default api;