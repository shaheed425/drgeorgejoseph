import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || (import.meta.env.PROD ? 'https://drgeorgebackend.vercel.app/api' : '/api'),
  withCredentials: true, // Send HttpOnly cookies
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercept requests to attach token from localStorage if cookie isn't available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('stride_admin_token');
  if (token && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

// Intercept responses for global 401 handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Clear token if unauthorized in admin route
      if (window.location.pathname.startsWith('/dr-portal') && window.location.pathname !== '/dr-portal/login') {
        localStorage.removeItem('stride_admin_token');
        localStorage.removeItem('stride_admin_user');
        window.location.href = '/dr-portal/login?sessionExpired=true';
      }
    }
    return Promise.reject(error);
  }
);

export default api;

