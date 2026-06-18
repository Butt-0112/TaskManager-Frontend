import { redirect } from 'next/navigation';
import apiClient from '../axios';
import { initCsrf } from '../csrf';
import axios, { AxiosError } from 'axios';

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  password_confirmation: string; // Laravel's 'confirmed' rule requires this
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  created_at: string;
}

export const register = async (payload: RegisterPayload): Promise<User| null> => {
  try {
    
    await initCsrf(); // always fetch CSRF cookie before any state-changing request
    const res = await apiClient.post('/api/register', payload);
    return res.data;
  } catch (error) {
    console.error(error)
    return null
  }
};

export const login = async (payload: LoginPayload): Promise<User> => {
 
    
    await initCsrf();
    const res = await apiClient.post('/api/login', payload);
    console.log(res, 'res')
    return res.data;
  
};

export const logout = async (): Promise<void> => {
  await apiClient.post('/api/logout');
};

export const getAuthUser = async (): Promise<User>  => {
  try {
    
    const res = await apiClient.get('/api/user');
    
    return res.data;
  } catch (error:any) {
    console.log(error);
    return error
  }
};