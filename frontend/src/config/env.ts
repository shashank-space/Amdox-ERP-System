const env = {
  API_URL:
    import.meta.env.VITE_API_URL ||
    "https://amdox-erp-api-zwos.onrender.com/api",

  APP_NAME: import.meta.env.VITE_APP_NAME || "Amdox ERP",

  NODE_ENV: import.meta.env.MODE,
};

export default env;
