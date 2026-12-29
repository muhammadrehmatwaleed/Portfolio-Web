import axios from 'axios';

// Create Axios client with base URL pointing to /api
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach JWT token if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('mrw_admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Profile endpoints
export const getProfile = () => api.get('/profile').then((res) => res.data);
export const updateProfile = (data) => api.put('/profile', data).then((res) => res.data);

// Projects endpoints
export const getProjects = (category) =>
  api.get('/projects', { params: { category } }).then((res) => res.data);
export const getProjectById = (id) => api.get(`/projects/${id}`).then((res) => res.data);
export const createProject = (data) => api.post('/projects', data).then((res) => res.data);
export const updateProject = (id, data) => api.put(`/projects/${id}`, data).then((res) => res.data);
export const deleteProject = (id) => api.delete(`/projects/${id}`).then((res) => res.data);

// Testimonials endpoints
export const getTestimonials = () => api.get('/testimonials').then((res) => res.data);
export const createTestimonial = (data) => api.post('/testimonials', data).then((res) => res.data);
export const updateTestimonial = (id, data) => api.put(`/testimonials/${id}`, data).then((res) => res.data);
export const deleteTestimonial = (id) => api.delete(`/testimonials/${id}`).then((res) => res.data);

// Services endpoints
export const getServices = () => api.get('/services').then((res) => res.data);
export const createService = (data) => api.post('/services', data).then((res) => res.data);
export const updateService = (id, data) => api.put(`/services/${id}`, data).then((res) => res.data);
export const deleteService = (id) => api.delete(`/services/${id}`).then((res) => res.data);

// Messages endpoints
export const sendMessage = (data) => api.post('/messages', data).then((res) => res.data);
export const getMessages = () => api.get('/messages').then((res) => res.data);
export const toggleMessageRead = (id, isRead) => api.patch(`/messages/${id}`, { isRead }).then((res) => res.data);
export const deleteMessage = (id) => api.delete(`/messages/${id}`).then((res) => res.data);

// Chatbot endpoint
export const sendChatMessage = (message, conversationHistory) =>
  api.post('/chat', { message, conversationHistory }).then((res) => res.data);

// Image & Document upload endpoints
export const uploadImageFile = (image, folder) =>
  api.post('/upload', { image, folder }).then((res) => res.data);

export const uploadResumeFile = (file, fileName, folder = 'mrw_resume') =>
  api.post('/upload', { file, fileName, folder, resourceType: 'raw' }).then((res) => res.data);

// Auth endpoints
export const loginAdmin = (credentials) => api.post('/auth/login', credentials).then((res) => res.data);
export const checkAdminAuth = () => api.get('/auth/me').then((res) => res.data);

export default api;
