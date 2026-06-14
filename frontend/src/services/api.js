import axios from 'axios';
// Line 4 mein badlav kiya ja raha hai
const API_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
 baseURL: API_URL,
 headers: {
 'Content-Type': 'application/json'
 }
});

// Add auth token to requests
api.interceptors.request.use(
(config) => {
 const token = localStorage.getItem('token');
 if (token) {
 config.headers.Authorization = `Bearer ${token}`;
 }
 return config;
 },
(error) => {
return Promise.reject(error);
 }
);

// Auth API
export const authAPI = {
register: (userData) => api.post('/auth/register', userData),
login: (credentials) => api.post('/auth/login', credentials),
 getMe: () => api.get('/auth/me'),
};

// Complaints API
export const complaintsAPI = {
 getAll: (params) => api.get('/complaints', { params }),
 getComplainant: () => api.get('/complainant/data'),
 getComplaint: (id) => api.get(`/complaints/${id}`),
 create: (complaintData) => api.post('/complaints', complaintData),
 update: (id, updateData) => api.put(`/complaints/${id}`, updateData),
 delete: (id) => api.delete(`/complaints/${id}`)
};

// Helper functions
export const setAuthToken = (token) => { localStorage.setItem('token', token);
};

export const removeAuthToken = () => {
 localStorage.removeItem('token');
};

export const getAuthToken = () => {
 return localStorage.getItem('token');
};

export const removeAuthData = () => {
 localStorage.removeItem('token');
 localStorage.removeItem('user');
};


export default api;
