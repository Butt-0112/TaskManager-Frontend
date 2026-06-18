// lib/csrf.ts
import apiClient from './axios';

// Call this once before login/register, not before every request
export const initCsrf = () => apiClient.get('/sanctum/csrf-cookie');