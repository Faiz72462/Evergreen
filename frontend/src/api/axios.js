import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for JWT
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token');
    }
    return Promise.reject(error);
  }
);

// ── API Functions ──
export const fetchProducts = () => API.get('/products/');
export const fetchProduct = (slug) => API.get(`/products/${slug}/`);
export const fetchTestimonials = () => API.get('/testimonials/');
export const fetchAwards = () => API.get('/awards/');
export const fetchGallery = () => API.get('/gallery/');
export const fetchStats = () => API.get('/stats/');
export const submitContact = (data) => API.post('/contact/', data);
export const submitNewsletter = (email) => API.post('/newsletter/', { email });

export default API;
