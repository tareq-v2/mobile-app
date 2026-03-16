import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_KEY = '@users';
const LOGGED_IN_KEY = '@loggedInUser';

// Register new user
export const registerUser = async (name, email, password) => {
  try {
    const json = await AsyncStorage.getItem(USERS_KEY);
    const users = json ? JSON.parse(json) : [];

    // Check if email already exists
    const exists = users.find((u) => u.email === email.toLowerCase());
    if (exists) {
      return { success: false, message: 'Email already registered.' };
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email: email.toLowerCase(),
      password, // In production, hash this!
    };

    await AsyncStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
    return { success: true, user: newUser };
  } catch (e) {
    return { success: false, message: 'Registration failed.' };
  }
};

// Login user
export const loginUser = async (email, password) => {
  try {
    const json = await AsyncStorage.getItem(USERS_KEY);
    const users = json ? JSON.parse(json) : [];

    const user = users.find(
      (u) => u.email === email.toLowerCase() && u.password === password
    );

    if (!user) {
      return { success: false, message: 'Invalid email or password.' };
    }

    // Save logged in user session
    await AsyncStorage.setItem(LOGGED_IN_KEY, JSON.stringify(user));
    return { success: true, user };
  } catch (e) {
    return { success: false, message: 'Login failed.' };
  }
};

// Get current logged in user
export const getLoggedInUser = async () => {
  try {
    const json = await AsyncStorage.getItem(LOGGED_IN_KEY);
    return json ? JSON.parse(json) : null;
  } catch (e) {
    return null;
  }
};

// Logout
export const logoutUser = async () => {
  await AsyncStorage.removeItem(LOGGED_IN_KEY);
};