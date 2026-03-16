import api from './api';

export const getTasks = async (filters = {}) => {
  try {
    const res = await api.get('/tasks', { params: filters });
    return res.data.tasks || [];
  } catch (e) {
    console.error('getTasks error:', e);
    return [];
  }
};

export const addTask = async (task) => {
  try {
    const res = await api.post('/tasks', {
      title:       task.title,
      description: task.description || '',
      priority:    task.priority || 'medium',
      category:    task.category || 'General',
      due_date:    task.dueDate || null,
    });
    return res.data.task;
  } catch (e) {
    console.error('addTask error:', e);
    throw e;
  }
};

export const updateTask = async (id, data) => {
  try {
    const res = await api.put(`/tasks/${id}`, {
      title:       data.title,
      description: data.description,
      priority:    data.priority,
      category:    data.category,
      due_date:    data.dueDate || null,
      completed:   data.completed,
    });
    return res.data.task;
  } catch (e) {
    console.error('updateTask error:', e);
    throw e;
  }
};

export const deleteTask = async (id) => {
  try {
    await api.delete(`/tasks/${id}`);
    return true;
  } catch (e) {
    console.error('deleteTask error:', e);
    throw e;
  }
};

export const getTaskStats = async () => {
  try {
    const res = await api.get('/tasks/stats');
    return res.data.stats;
  } catch (e) {
    console.error('getTaskStats error:', e);
    return null;
  }
};