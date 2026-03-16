import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  TextInput,
  ScrollView,
  Image,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getTasks, deleteTask } from '../storage/taskStorage';
import { getLoggedInUser, logoutUser } from '../storage/authStorage';
import { useTheme } from '../storage/themeContext';
import TaskItem from '../components/TaskItem';

const PRIORITY_FILTERS = ['All', 'High', 'Medium', 'Low'];

const CATEGORY_COLORS = {
  All:      '#4361ee',
  Work:     '#e63946',
  Personal: '#2a9d8f',
  Shopping: '#f4a261',
  Health:   '#06d6a0',
  General:  '#888888',
  Other:    '#aaaaaa',
};

export default function HomeScreen({ navigation }) {
  const { theme, isDark, toggleTheme } = useTheme();

  const [tasks,          setTasks]          = useState([]);
  const [user,           setUser]           = useState(null);
  const [searchText,     setSearchText]     = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [categories,     setCategories]     = useState(['All']);
  const [loading,        setLoading]        = useState(true);
  const [refreshing,     setRefreshing]     = useState(false);

  // ─── Reload every time the screen is focused ───────────────────────────────
  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  // ─── Load user + tasks ─────────────────────────────────────────────────────
  const loadData = async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);

    try {
      const loggedInUser = await getLoggedInUser();
      setUser(loggedInUser);

      const data = await getTasks();
      const reversed = [...data].reverse();
      setTasks(reversed);

      // Build unique category list dynamically from actual tasks
      const uniqueCats = ['All', ...new Set(reversed.map(t => t.category).filter(Boolean))];
      setCategories(uniqueCats);
    } catch (e) {
      console.error('loadData error:', e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // ─── Handlers ──────────────────────────────────────────────────────────────
  const handleDelete = async (id) => {
    await deleteTask(id);
    loadData();
  };

  const handleEdit = (task) => {
    navigation.navigate('EditTask', { task });
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logoutUser();
            navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
          },
        },
      ]
    );
  };

  // ─── Filtering ─────────────────────────────────────────────────────────────
  const filteredTasks = tasks.filter(task => {
    const matchSearch =
      task.title.toLowerCase().includes(searchText.toLowerCase()) ||
      (task.description || '').toLowerCase().includes(searchText.toLowerCase());

    const matchPriority =
      priorityFilter === 'All' ||
      task.priority === priorityFilter.toLowerCase();

    const matchCategory =
      categoryFilter === 'All' ||
      task.category === categoryFilter;

    return matchSearch && matchPriority && matchCategory;
  });

  const isFiltered =
    searchText.length > 0 ||
    priorityFilter !== 'All' ||
    categoryFilter !== 'All';

  // ─── Stats summary (quick inline counts) ───────────────────────────────────
  const totalTasks     = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const overdueTasks   = tasks.filter(t => {
    if (!t.dueDate || t.completed) return false;
    return new Date(t.dueDate) < new Date();
  }).length;

  // ─── Dynamic styles using theme ────────────────────────────────────────────
  const s = makeStyles(theme);

  // ─── Loading state ─────────────────────────────────────────────────────────
  if (loading) {
    return (
      <SafeAreaView style={s.container}>
        <ActivityIndicator
          size="large"
          color={theme.primary}
          style={{ marginTop: 80 }}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.container}>

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <View style={s.header}>
        <View>
          <Text style={s.headerTitle}>My Tasks</Text>
          {user && (
            <Text style={s.welcome}>👋 Hello, {user.name}</Text>
          )}
        </View>

        <View style={s.headerActions}>

          {/* Dark Mode Toggle */}
          <TouchableOpacity style={s.iconBtn} onPress={toggleTheme}>
            <Text style={s.iconBtnText}>{isDark ? '☀️' : '🌙'}</Text>
          </TouchableOpacity>

          {/* Stats Button */}
          <TouchableOpacity
            style={s.iconBtn}
            onPress={() => navigation.navigate('Stats')}
          >
            <Text style={s.iconBtnText}>📊</Text>
          </TouchableOpacity>

          {/* Profile Avatar Button */}
          <TouchableOpacity
            style={s.profileBtn}
            onPress={() => navigation.navigate('Profile')}
          >
            {user?.profileImage ? (
              <Image
                source={{ uri: user.profileImage }}
                style={s.profileThumb}
              />
            ) : (
              <View style={s.profileInitials}>
                <Text style={s.profileInitialsText}>
                  {user?.name ? user.name[0].toUpperCase() : '?'}
                </Text>
              </View>
            )}
          </TouchableOpacity>

          {/* Logout Button */}
          <TouchableOpacity style={s.logoutBtn} onPress={handleLogout}>
            <Text style={s.logoutText}>Logout</Text>
          </TouchableOpacity>

        </View>
      </View>

      {/* ── Quick Stats Bar ─────────────────────────────────────────────────── */}
      <View style={s.statsBar}>
        <TouchableOpacity
          style={[s.statChip, { borderColor: theme.primary }]}
          onPress={() => navigation.navigate('Stats')}
        >
          <Text style={[s.statChipNum, { color: theme.primary }]}>{totalTasks}</Text>
          <Text style={s.statChipLabel}>Total</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[s.statChip, { borderColor: '#2a9d8f' }]}
          onPress={() => navigation.navigate('Stats')}
        >
          <Text style={[s.statChipNum, { color: '#2a9d8f' }]}>{completedTasks}</Text>
          <Text style={s.statChipLabel}>Done</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[s.statChip, { borderColor: '#f4a261' }]}
          onPress={() => navigation.navigate('Stats')}
        >
          <Text style={[s.statChipNum, { color: '#f4a261' }]}>
            {totalTasks - completedTasks}
          </Text>
          <Text style={s.statChipLabel}>Pending</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[s.statChip, { borderColor: '#e63946' }]}
          onPress={() => navigation.navigate('Stats')}
        >
          <Text style={[s.statChipNum, { color: '#e63946' }]}>{overdueTasks}</Text>
          <Text style={s.statChipLabel}>Overdue</Text>
        </TouchableOpacity>
      </View>

      {/* ── Search Bar ──────────────────────────────────────────────────────── */}
      <View style={s.searchContainer}>
        <Text style={s.searchIcon}>🔍</Text>
        <TextInput
          style={s.searchInput}
          placeholder="Search tasks by title or description..."
          placeholderTextColor={theme.placeholder}
          value={searchText}
          onChangeText={setSearchText}
        />
        {searchText.length > 0 && (
          <TouchableOpacity onPress={() => setSearchText('')}>
            <Text style={s.clearSearch}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* ── Priority Filter Tabs ─────────────────────────────────────────────── */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={s.filterScroll}
        contentContainerStyle={s.filterRow}
      >
        {PRIORITY_FILTERS.map(f => (
          <TouchableOpacity
            key={f}
            style={[
              s.filterTab,
              priorityFilter === f && s.filterTabActive,
            ]}
            onPress={() => setPriorityFilter(f)}
          >
            <Text style={[
              s.filterTabText,
              priorityFilter === f && s.filterTabTextActive,
            ]}>
              {f === 'High'   ? '🔴' :
               f === 'Medium' ? '🟡' :
               f === 'Low'    ? '🟢' : '⚡'} {f}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* ── Category Filter Tabs ─────────────────────────────────────────────── */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={s.filterScroll}
        contentContainerStyle={s.filterRow}
      >
        {categories.map(c => (
          <TouchableOpacity
            key={c}
            style={[
              s.catTab,
              categoryFilter === c && {
                backgroundColor: CATEGORY_COLORS[c] || theme.primary,
                borderColor:     CATEGORY_COLORS[c] || theme.primary,
              },
            ]}
            onPress={() => setCategoryFilter(c)}
          >
            <Text style={[
              s.catTabText,
              categoryFilter === c && { color: '#fff' },
            ]}>
              {c}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* ── Task Count ──────────────────────────────────────────────────────── */}
      <Text style={s.taskCount}>
        {filteredTasks.length}{' '}
        {filteredTasks.length === 1 ? 'task' : 'tasks'}
        {isFiltered ? ' found' : ' total'}
        {isFiltered && (
          <Text
            style={s.clearFilters}
            onPress={() => {
              setSearchText('');
              setPriorityFilter('All');
              setCategoryFilter('All');
            }}
          >
            {' '}— Clear filters
          </Text>
        )}
      </Text>

      {/* ── Task List / Empty State ──────────────────────────────────────────── */}
      {filteredTasks.length === 0 ? (
        <View style={s.empty}>
          <Text style={s.emptyEmoji}>{isFiltered ? '🔍' : '📋'}</Text>
          <Text style={s.emptyText}>
            {isFiltered ? 'No tasks match your filters' : 'No tasks yet!'}
          </Text>
          <Text style={s.emptySubText}>
            {isFiltered
              ? 'Try changing your search or filters'
              : 'Tap + to add your first task'}
          </Text>
          {isFiltered && (
            <TouchableOpacity
              style={s.clearFiltersBtn}
              onPress={() => {
                setSearchText('');
                setPriorityFilter('All');
                setCategoryFilter('All');
              }}
            >
              <Text style={s.clearFiltersBtnText}>Clear All Filters</Text>
            </TouchableOpacity>
          )}
        </View>
      ) : (
        <FlatList
          data={filteredTasks}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
          contentContainerStyle={{ paddingVertical: 8, paddingBottom: 110 }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => loadData(true)}
              colors={[theme.primary]}
              tintColor={theme.primary}
            />
          }
        />
      )}

      {/* ── FAB ─────────────────────────────────────────────────────────────── */}
      <TouchableOpacity
        style={s.fab}
        onPress={() => navigation.navigate('AddTask')}
        activeOpacity={0.85}
      >
        <Text style={s.fabText}>+</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
}

// ─── Theme-aware styles ───────────────────────────────────────────────────────
const makeStyles = (theme) => StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: theme.bg,
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: theme.text,
  },
  welcome: {
    fontSize: 13,
    color: theme.subtext,
    marginTop: 2,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.card,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.border,
  },
  iconBtnText: {
    fontSize: 16,
  },
  profileBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: theme.primary,
  },
  profileThumb: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  profileInitials: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInitialsText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 15,
  },
  logoutBtn: {
    backgroundColor: theme.danger,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  logoutText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 12,
  },

  // Quick Stats Bar
  statsBar: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 8,
  },
  statChip: {
    flex: 1,
    backgroundColor: theme.card,
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: 'center',
    borderWidth: 1.5,
  },
  statChipNum: {
    fontSize: 18,
    fontWeight: '800',
  },
  statChipLabel: {
    fontSize: 10,
    color: theme.subtext,
    fontWeight: '600',
    marginTop: 1,
  },

  // Search
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.inputBg,
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: theme.border,
  },
  searchIcon: {
    fontSize: 15,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 11,
    fontSize: 14,
    color: theme.text,
  },
  clearSearch: {
    color: theme.subtext,
    fontSize: 15,
    padding: 4,
  },

  // Filters
  filterScroll: {
    maxHeight: 44,
    marginBottom: 4,
  },
  filterRow: {
    paddingHorizontal: 16,
    gap: 8,
    alignItems: 'center',
  },
  filterTab: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: theme.card,
    borderWidth: 1,
    borderColor: theme.border,
  },
  filterTabActive: {
    backgroundColor: theme.primary,
    borderColor: theme.primary,
  },
  filterTabText: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.subtext,
  },
  filterTabTextActive: {
    color: '#fff',
  },
  catTab: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: theme.card,
    borderWidth: 1,
    borderColor: theme.border,
  },
  catTabText: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.subtext,
  },

  // Task count
  taskCount: {
    paddingHorizontal: 20,
    paddingTop: 6,
    paddingBottom: 4,
    fontSize: 12,
    color: theme.subtext,
    fontWeight: '600',
  },
  clearFilters: {
    color: theme.primary,
    fontWeight: '700',
  },

  // Empty state
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyEmoji: {
    fontSize: 52,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.subtext,
    textAlign: 'center',
  },
  emptySubText: {
    fontSize: 13,
    color: theme.subtext,
    marginTop: 6,
    textAlign: 'center',
    opacity: 0.7,
  },
  clearFiltersBtn: {
    marginTop: 20,
    backgroundColor: theme.primary,
    borderRadius: 10,
    paddingHorizontal: 24,
    paddingVertical: 10,
  },
  clearFiltersBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },

  // FAB
  fab: {
    position: 'absolute',
    bottom: 28,
    right: 24,
    backgroundColor: theme.primary,
    width: 58,
    height: 58,
    borderRadius: 29,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: theme.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  fabText: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '300',
    lineHeight: 34,
  },
});