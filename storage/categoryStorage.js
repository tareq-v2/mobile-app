import AsyncStorage from '@react-native-async-storage/async-storage';

const CATEGORIES_KEY = '@categories';

const DEFAULT_CATEGORIES = ['General', 'Work', 'Personal', 'Shopping', 'Health', 'Other'];

export const getCategories = async () => {
  try {
    const json = await AsyncStorage.getItem(CATEGORIES_KEY);
    return json ? JSON.parse(json) : DEFAULT_CATEGORIES;
  } catch (e) {
    return DEFAULT_CATEGORIES;
  }
};

export const addCategory = async (name) => {
  try {
    const cats = await getCategories();
    if (cats.includes(name)) return cats;
    const updated = [...cats, name];
    await AsyncStorage.setItem(CATEGORIES_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    return [];
  }
};