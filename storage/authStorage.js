import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_KEY      = '@users';
const LOGGED_IN_KEY  = '@loggedInUser';

// REGISTER
export const registerUser = async (name, email, password) => {
  try {
    const json  = await AsyncStorage.getItem(USERS_KEY);
    const users = json ? JSON.parse(json) : [];

    const exists = users.find((u) => u.email === email.toLowerCase());
    if (exists) {
      return { success: false, message: 'Email already registered.' };
    }

    const newUser = {
      id:           Date.now().toString(),
      name,
      email:        email.toLowerCase(),
      password,
      profileImage: null,
      createdAt:    new Date().toISOString(),
    };

    await AsyncStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
    return { success: true, user: newUser };
  } catch (e) {
    console.error('registerUser error:', e);
    return { success: false, message: 'Registration failed.' };
  }
};

// LOGIN
export const loginUser = async (email, password) => {
  try {
    const json  = await AsyncStorage.getItem(USERS_KEY);
    const users = json ? JSON.parse(json) : [];

    const user = users.find(
      (u) => u.email === email.toLowerCase() && u.password === password
    );

    if (!user) {
      return { success: false, message: 'Invalid email or password.' };
    }

    await AsyncStorage.setItem(LOGGED_IN_KEY, JSON.stringify(user));
    return { success: true, user };
  } catch (e) {
    console.error('loginUser error:', e);
    return { success: false, message: 'Login failed.' };
  }
};

// GET LOGGED IN USER
export const getLoggedInUser = async () => {
  try {
    const json = await AsyncStorage.getItem(LOGGED_IN_KEY);
    return json ? JSON.parse(json) : null;
  } catch (e) {
    return null;
  }
};

// UPDATE PROFILE
export const updateUserProfile = async (id, updatedData) => {
  try {
    const json  = await AsyncStorage.getItem(USERS_KEY);
    const users = json ? JSON.parse(json) : [];

    const updated = users.map((u) =>
      u.id === id ? { ...u, ...updatedData } : u
    );

    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(updated));

    // Update session
    const current = await getLoggedInUser();
    if (current && current.id === id) {
      const updatedUser = { ...current, ...updatedData };
      await AsyncStorage.setItem(LOGGED_IN_KEY, JSON.stringify(updatedUser));
    }

    return { success: true };
  } catch (e) {
    console.error('updateUserProfile error:', e);
    return { success: false, message: 'Profile update failed.' };
  }
};

// LOGOUT
export const logoutUser = async () => {
  await AsyncStorage.removeItem(LOGGED_IN_KEY);
};