import axios from 'axios';

// Use relative URL — Vite proxy forwards /api/* to backend
// This way it works regardless of which port frontend runs on
const API = axios.create({
  baseURL: '/api',
});

// Attach JWT token to every request automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
