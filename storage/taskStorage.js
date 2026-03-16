import AsyncStorage from '@react-native-async-storage/async-storage';

const TASKS_KEY = '@tasks';

export const getTasks = async () => {
  try {
    const json = await AsyncStorage.getItem(TASKS_KEY);
    return json ? JSON.parse(json) : [];
  } catch (e) {
    return [];
  }
};

export const addTask = async (task) => {
  try {
    const tasks = await getTasks();
    const newTask = {
      id: Date.now().toString(),
      title: task.title,
      description: task.description || '',
      priority: task.priority || 'medium',   // NEW: high | medium | low
      dueDate: task.dueDate || null,          // NEW: ISO date string or null
      category: task.category || 'General',  // NEW: category label
      createdAt: new Date().toISOString(),
    };
    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify([...tasks, newTask]));
    return newTask;
  } catch (e) {
    console.error('Failed to add task', e);
  }
};

export const updateTask = async (id, updatedData) => {
  try {
    const tasks = await getTasks();
    const updated = tasks.map((t) =>
      t.id === id ? { ...t, ...updatedData } : t
    );
    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to update task', e);
  }
};

export const deleteTask = async (id) => {
  try {
    const tasks = await getTasks();
    const filtered = tasks.filter((t) => t.id !== id);
    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(filtered));
  } catch (e) {
    console.error('Failed to delete task', e);
  }
};