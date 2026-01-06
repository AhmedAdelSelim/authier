import axios from 'axios';
import type { SignUpData, SignInData, AuthResponse, User } from '../types/types';

const API_BASE_URL = 'http://localhost:3000';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const authApi = {
    signUp: async (data: SignUpData): Promise<{ message: string; user: User }> => {
        const response = await api.post('/auth/signup', data);
        return response.data;
    },

    signIn: async (data: SignInData): Promise<AuthResponse> => {
        const response = await api.post('/auth/signin', data);
        const { accessToken } = response.data;
        localStorage.setItem('token', accessToken);
        return response.data;
    },

    getProfile: async (): Promise<User> => {
        const response = await api.get('/auth/profile');
        return response.data;
    },

    logout: () => {
        localStorage.removeItem('token');
    },
};

export default api;
