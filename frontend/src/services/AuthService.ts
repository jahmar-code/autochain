// services/authService.ts
import api from './api';
import axios from 'axios';
import Cookies from 'js-cookie';

interface LoginResponse {
  jwt: string;
}

export const login = async (username: string, password: string): Promise<string> => {
  const response = await api.post<LoginResponse>('/auth/login', { username, password });
  return response.data.jwt;
};

export const logout = () => {
  Cookies.remove('jwt');
};
