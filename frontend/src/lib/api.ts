import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth-token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth-token');
      window.location.href = '/auth';
    }
    return Promise.reject(error);
  }
);

export interface User {
  _id: string;
  email: string;
  name: string;
  role: 'donor' | 'ngo' | 'admin';
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export const authAPI = {
  signIn: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post('/auth/signin', { email, password });
    return response.data;
  },

  signUp: async (email: string, password: string, name: string, role: 'donor' | 'ngo'): Promise<AuthResponse> => {
    const response = await api.post('/auth/signup', { email, password, name, role });
    return response.data;
  },

  getProfile: async (): Promise<User> => {
    const response = await api.get('/auth/profile');
    return response.data;
  },

  signOut: async (): Promise<void> => {
    await api.post('/auth/signout');
    localStorage.removeItem('auth-token');
  },
};