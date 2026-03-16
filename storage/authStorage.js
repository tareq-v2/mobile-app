import AsyncStorage from '@react-native-async-storage/async-storage';
import api from './api';

export const registerUser = async (name, email, password) => {
  try {
    const res = await api.post('/register', { name, email, password });
    await AsyncStorage.setItem('@token', res.data.token);
    await AsyncStorage.setItem('@user', JSON.stringify(res.data.user));
    return { success: true, user: res.data.user };
  } catch (e) {
    const msg = e.response?.data?.errors
      ? Object.values(e.response.data.errors)[0][0]
      : 'Registration failed.';
    return { success: false, message: msg };
  }
};

export const loginUser = async (email, password) => {
  try {
    const res = await api.post('/login', { email, password });
    await AsyncStorage.setItem('@token', res.data.token);
    await AsyncStorage.setItem('@user', JSON.stringify(res.data.user));
    return { success: true, user: res.data.user };
  } catch (e) {
    return { success: false, message: 'Invalid email or password.' };
  }
};

export const getLoggedInUser = async () => {
  try {
    const json = await AsyncStorage.getItem('@user');
    return json ? JSON.parse(json) : null;
  } catch (e) {
    return null;
  }
};

export const updateUserProfile = async (id, updatedData) => {
  try {
    const res = await api.put('/profile', updatedData);
    await AsyncStorage.setItem('@user', JSON.stringify(res.data.user));
    return { success: true, user: res.data.user };
  } catch (e) {
    return { success: false, message: 'Profile update failed.' };
  }
};

export const logoutUser = async () => {
  try {
    await api.post('/logout');
  } catch (e) {}
  await AsyncStorage.removeItem('@token');
  await AsyncStorage.removeItem('@user');
};