import axios from "axios";

// Base URL automatically picked from environment variables
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "https://capstone-project-094h.onrender.com"; 

const api = axios.create({
  baseURL: API_BASE_URL,  // all requests will prepend this
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;