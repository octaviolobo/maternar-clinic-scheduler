import axios from "axios";

// Base URL automatically picked from environment variables.
// Support both REACT_APP_API_URL (used across most pages) and
// REACT_APP_API_BASE_URL for backwards compatibility.
const API_BASE_URL =
  process.env.REACT_APP_API_URL ||
  process.env.REACT_APP_API_BASE_URL ||
  "https://capstone-project-094h.onrender.com";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach the stored JWT to every outgoing request so protected
// backend endpoints receive the Authorization header.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// If the backend rejects the token (expired / invalid), clear the
// stored auth state and bounce the user to /login so they can
// re-authenticate instead of getting stuck on a broken screen.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("token");
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export default api;
