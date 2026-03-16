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
    const existing = await AsyncStorage.getItem(TASKS_KEY);
    const tasks    = existing ? JSON.parse(existing) : [];

    const newTask = {
      id:          Date.now().toString(),
      title:       task.title,
      description: task.description || '',
      priority:    task.priority    || 'medium',
      dueDate:     task.dueDate     || null,
      category:    task.category    || 'General',
      completed:   false,
      createdAt:   new Date().toISOString(),
    };

    tasks.push(newTask);
    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    return newTask;
  } catch (e) {
    console.error('addTask error:', e);
    throw e;
  }
};

export const updateTask = async (id, data) => {
  try {
    const existing = await AsyncStorage.getItem(TASKS_KEY);
    const tasks    = existing ? JSON.parse(existing) : [];

    const updated = tasks.map((t) =>
      t.id === id ? { ...t, ...data } : t
    );

    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('updateTask error:', e);
    throw e;
  }
};

export const deleteTask = async (id) => {
  try {
    const existing = await AsyncStorage.getItem(TASKS_KEY);
    const tasks    = existing ? JSON.parse(existing) : [];
    const filtered = tasks.filter((t) => t.id !== id);
    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(filtered));
    return true;
  } catch (e) {
    console.error('deleteTask error:', e);
    throw e;
  }
};

// Stats calculated locally from AsyncStorage
export const getTaskStats = async () => {
  try {
    const existing = await AsyncStorage.getItem(TASKS_KEY);
    const tasks    = existing ? JSON.parse(existing) : [];

    const total     = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending   = total - completed;

    const byPriority = {
      high:   tasks.filter(t => t.priority === 'high').length,
      medium: tasks.filter(t => t.priority === 'medium').length,
      low:    tasks.filter(t => t.priority === 'low').length,
    };

    const categoryGroups = {};
    tasks.forEach(t => {
      const cat = t.category || 'General';
      categoryGroups[cat] = (categoryGroups[cat] || 0) + 1;
    });

    const overdue = tasks.filter(t => {
      if (!t.dueDate || t.completed) return false;
      return new Date(t.dueDate) < new Date();
    }).length;

    // Weekly activity — last 7 days
    const weekly = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr  = date.toISOString().split('T')[0];
      const dayLabel = date.toLocaleDateString('en-US', { weekday: 'short' });
      weekly.push({
        day:   dayLabel,
        count: tasks.filter(t => t.createdAt && t.createdAt.startsWith(dateStr)).length,
      });
    }

    return {
      total,
      completed,
      pending,
      byPriority,
      byCategory: categoryGroups,
      overdue,
      weekly,
    };
  } catch (e) {
    console.error('getTaskStats error:', e);
    return null;
  }
};