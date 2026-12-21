import axios from 'axios';
import type { User } from '../../types';

const api = axios.create({ baseURL: 'https://dummyjson.com', timeout: 10000 });

export const loginUser = async (username: string, password: string) => {
  const response = await api.post<User>('/auth/login', { username, password });
  return response.data;
};

export const isNetworkError = (error: unknown): boolean => {
  return axios.isAxiosError(error) && !error.response;
};
