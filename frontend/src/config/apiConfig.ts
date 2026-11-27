import env from "./env";

export const API_CONFIG = {
  BASE_URL: env.API_URL,

  TIMEOUT: 30000,

  HEADERS: {
    "Content-Type": "application/json",
  },
};