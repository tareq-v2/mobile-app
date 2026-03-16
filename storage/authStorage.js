import AsyncStorage from '@react-native-async-storage/async-storage';
import api from './api';

// REGISTER
export const registerUser = async (name, email, password) => {
  try {
    const res = await api.post('/register', {
      name,
      email,
      password,
    });

    if (res.data.success) {
      await AsyncStorage.setItem('@token', res.data.token);
      await AsyncStorage.setItem('@user',  JSON.stringify(res.data.user));
      return { success: true, user: res.data.user };
    }

    return { success: false, message: 'Registration failed.' };

  } catch (e) {
    console.error('registerUser error:', e.response?.data);

    // Extract Laravel validation error messages
    if (e.response?.data?.errors) {
      const firstError = Object.values(e.response.data.errors)[0];
      return {
        success: false,
        message: Array.isArray(firstError) ? firstError[0] : firstError,
      };
    }

    if (e.response?.data?.message) {
      return { success: false, message: e.response.data.message };
    }

    return {
      success: false,
      message: 'Cannot connect to server. Check your internet or API URL.',
    };
  }
};

// LOGIN
export const loginUser = async (email, password) => {
  try {
    const res = await api.post('/login', { email, password });

    if (res.data.success) {
      await AsyncStorage.setItem('@token', res.data.token);
      await AsyncStorage.setItem('@user',  JSON.stringify(res.data.user));
      return { success: true, user: res.data.user };
    }

    return { success: false, message: 'Login failed.' };

  } catch (e) {
    console.error('loginUser error:', e.response?.data);

    if (e.response?.data?.message) {
      return { success: false, message: e.response.data.message };
    }

    return {
      success: false,
      message: 'Cannot connect to server. Check your internet or API URL.',
    };
  }
};

// GET LOGGED IN USER
export const getLoggedInUser = async () => {
  try {
    const json = await AsyncStorage.getItem('@user');
    return json ? JSON.parse(json) : null;
  } catch (e) {
    return null;
  }
};

// UPDATE PROFILE
export const updateUserProfile = async (id, updatedData) => {
  try {
    const res = await api.put('/profile', updatedData);

    if (res.data.success) {
      await AsyncStorage.setItem('@user', JSON.stringify(res.data.user));
      return { success: true, user: res.data.user };
    }

    return { success: false, message: 'Update failed.' };

  } catch (e) {
    console.error('updateUserProfile error:', e.response?.data);
    return { success: false, message: 'Profile update failed.' };
  }
};

// LOGOUT
export const logoutUser = async () => {
  try {
    await api.post('/logout');
  } catch (e) {
    console.log('Logout API error (ignored):', e.message);
  }
  await AsyncStorage.removeItem('@token');
  await AsyncStorage.removeItem('@user');
};