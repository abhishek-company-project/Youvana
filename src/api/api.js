import axios from "axios";

// Create axios instance
const api = axios.create({
  baseURL: "http://localhost:3000/api/v1", // 🔥 your base URL here
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// 🔹 Request Interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 🔹 Response Interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      // Example: redirect to login
      console.log("Unauthorized - redirecting...");
    }

    return Promise.reject(error);
  }
);

export default api;