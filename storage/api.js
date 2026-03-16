import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Change this to your PC's IP when testing on phone
// Change to your production domain when live
export const BASE_URL = 'http://192.168.0.240:8000/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Auto-attach JWT token to every request
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('@token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await AsyncStorage.removeItem('@token');
      await AsyncStorage.removeItem('@user');
    }
    return Promise.reject(error);
  }
);

export default api;