import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api/v1' });

// This automatically attaches the JWT token to every request if it exists
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;