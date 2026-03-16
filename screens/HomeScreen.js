import React, { useState, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet,
  SafeAreaView, Alert, TextInput, ScrollView, Image
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getTasks, deleteTask } from '../storage/taskStorage';
import { getLoggedInUser, logoutUser } from '../storage/authStorage';
import TaskItem from '../components/TaskItem';

const PRIORITY_FILTERS = ['All', 'High', 'Medium', 'Low'];
const CATEGORY_COLORS = {
  All: '#4361ee', Work: '#e63946', Personal: '#2a9d8f',
  Shopping: '#f4a261', Health: '#06d6a0', General: '#888', Other: '#aaa',
};

export default function HomeScreen({ navigation }) {
  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [categories, setCategories] = useState(['All']);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    const loggedInUser = await getLoggedInUser();
    setUser(loggedInUser);
    const data = await getTasks();
    const reversed = data.reverse();
    setTasks(reversed);

    // Build unique category list from tasks
    const cats = ['All', ...new Set(reversed.map(t => t.category).filter(Boolean))];
    setCategories(cats);
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    loadData();
  };

  const handleEdit = (task) => {
    navigation.navigate('EditTask', { task });
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout', style: 'destructive',
        onPress: async () => {
          await logoutUser();
          navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
        },
      },
    ]);
  };

  // Apply all filters
  const filteredTasks = tasks.filter(task => {
    const matchSearch = task.title.toLowerCase().includes(searchText.toLowerCase()) ||
      (task.description || '').toLowerCase().includes(searchText.toLowerCase());
    const matchPriority = priorityFilter === 'All' || task.priority === priorityFilter.toLowerCase();
    const matchCategory = categoryFilter === 'All' || task.category === categoryFilter;
    return matchSearch && matchPriority && matchCategory;
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
        <View style={styles.header}>
        <View>
            <Text style={styles.headerTitle}>My Tasks</Text>
            {user && <Text style={styles.welcome}>👋 Hello, {user.name}</Text>}
        </View>
        <View style={styles.headerActions}>
            {/* Profile Button */}
            <TouchableOpacity
            style={styles.profileBtn}
            onPress={() => navigation.navigate('Profile')}
            >
            {user?.profileImage ? (
                <Image source={{ uri: user.profileImage }} style={styles.profileThumb} />
            ) : (
                <View style={styles.profileInitials}>
                <Text style={styles.profileInitialsText}>
                    {user?.name ? user.name[0].toUpperCase() : '?'}
                </Text>
                </View>
            )}
            </TouchableOpacity>
            {/* Logout Button */}
            <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
        </View>
        </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search tasks..."
          value={searchText}
          onChangeText={setSearchText}
          placeholderTextColor="#aaa"
        />
        {searchText.length > 0 && (
          <TouchableOpacity onPress={() => setSearchText('')}>
            <Text style={styles.clearSearch}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Priority Filter Tabs */}
      <ScrollView
        horizontal showsHorizontalScrollIndicator={false}
        style={styles.filterScroll}
        contentContainerStyle={styles.filterRow}
      >
        {PRIORITY_FILTERS.map(f => (
          <TouchableOpacity
            key={f}
            style={[styles.filterTab, priorityFilter === f && styles.filterTabActive]}
            onPress={() => setPriorityFilter(f)}
          >
            <Text style={[styles.filterTabText, priorityFilter === f && styles.filterTabTextActive]}>
              {f === 'High' ? '🔴' : f === 'Medium' ? '🟡' : f === 'Low' ? '🟢' : '⚡'} {f}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Category Filter Tabs */}
      <ScrollView
        horizontal showsHorizontalScrollIndicator={false}
        style={styles.filterScroll}
        contentContainerStyle={styles.filterRow}
      >
        {categories.map(c => (
          <TouchableOpacity
            key={c}
            style={[
              styles.catTab,
              categoryFilter === c && { backgroundColor: CATEGORY_COLORS[c] || '#4361ee' }
            ]}
            onPress={() => setCategoryFilter(c)}
          >
            <Text style={[styles.catTabText, categoryFilter === c && { color: '#fff' }]}>
              {c}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Task Count */}
      <Text style={styles.taskCount}>
        {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'}
        {(searchText || priorityFilter !== 'All' || categoryFilter !== 'All') ? ' found' : ' total'}
      </Text>

      {/* Task List */}
      {filteredTasks.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>
            {searchText || priorityFilter !== 'All' || categoryFilter !== 'All'
              ? '🔍 No tasks match your filters'
              : '📋 No tasks yet!'}
          </Text>
          <Text style={styles.emptySubText}>
            {searchText || priorityFilter !== 'All' || categoryFilter !== 'All'
              ? 'Try changing your search or filters'
              : 'Tap + to add your first task'}
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredTasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TaskItem task={item} onEdit={handleEdit} onDelete={handleDelete} />
          )}
          contentContainerStyle={{ paddingVertical: 8, paddingBottom: 100 }}
        />
      )}

      {/* FAB */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddTask')}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4ff' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8,
  },
  headerTitle: { fontSize: 26, fontWeight: '800', color: '#1a1a2e' },
  welcome: { fontSize: 13, color: '#888', marginTop: 2 },
  logoutBtn: {
    backgroundColor: '#e63946', borderRadius: 8,
    paddingHorizontal: 14, paddingVertical: 8,
  },
  logoutText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  searchContainer: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', marginHorizontal: 16, marginVertical: 10,
    borderRadius: 12, paddingHorizontal: 14, borderWidth: 1, borderColor: '#dde1f0',
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, paddingVertical: 12, fontSize: 15, color: '#1a1a2e' },
  clearSearch: { color: '#aaa', fontSize: 16, padding: 4 },
  filterScroll: { maxHeight: 48 },
  filterRow: { paddingHorizontal: 16, gap: 8, alignItems: 'center' },
  filterTab: {
    paddingHorizontal: 14, paddingVertical: 6,
    borderRadius: 20, backgroundColor: '#fff',
    borderWidth: 1, borderColor: '#dde1f0',
  },
  filterTabActive: { backgroundColor: '#4361ee', borderColor: '#4361ee' },
  filterTabText: { fontSize: 13, fontWeight: '600', color: '#555' },
  filterTabTextActive: { color: '#fff' },
  catTab: {
    paddingHorizontal: 14, paddingVertical: 6,
    borderRadius: 20, backgroundColor: '#fff',
    borderWidth: 1, borderColor: '#dde1f0',
  },
  catTabText: { fontSize: 13, fontWeight: '600', color: '#555' },
  taskCount: {
    paddingHorizontal: 20, paddingTop: 8, paddingBottom: 4,
    fontSize: 12, color: '#aaa', fontWeight: '600',
  },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 18, fontWeight: '700', color: '#aaa' },
  emptySubText: { fontSize: 13, color: '#bbb', marginTop: 6 },
  fab: {
    position: 'absolute', bottom: 28, right: 24,
    backgroundColor: '#4361ee', width: 58, height: 58,
    borderRadius: 29, justifyContent: 'center', alignItems: 'center', elevation: 6,
  },
  fabText: { color: '#fff', fontSize: 30, fontWeight: '300', lineHeight: 34 },
});