import axios from "axios";

// Backend API base URL
const API = axios.create({
  baseURL: "http://localhost:5000/api", // your Node.js/Express backend
});

// Add JWT token to headers if logged in
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
