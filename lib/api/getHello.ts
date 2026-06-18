// lib/api/index.ts
import apiClient from '../axios';

export const getHello = async () => {
  const response = await apiClient.get('/api/hello');
  return response.data; // { message: 'Hello from Laravel!', status: 'ok' }
};