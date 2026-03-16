import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  SafeAreaView, Alert, KeyboardAvoidingView, Platform,
  ScrollView, Modal, FlatList
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { addTask } from '../storage/taskStorage';
import { getCategories } from '../storage/categoryStorage';
import PriorityPicker from '../components/PriorityPicker';
import * as Notifications from 'expo-notifications';

// Configure notifications
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function AddTaskScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [category, setCategory] = useState('General');
  const [categories, setCategories] = useState([]);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadCategories();
    requestNotificationPermission();
  }, []);

  const loadCategories = async () => {
    const cats = await getCategories();
    setCategories(cats);
  };

  const requestNotificationPermission = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
      console.log('Notification permission not granted');
    }
  };

  const scheduleNotification = async (taskTitle, dueDateISO) => {
    if (!dueDateISO) return;
    const triggerDate = new Date(dueDateISO);
    triggerDate.setHours(9, 0, 0, 0); // notify at 9am on due date
    if (triggerDate <= new Date()) return; // skip if date is in the past

    await Notifications.scheduleNotificationAsync({
      content: {
        title: '⏰ Task Due Today!',
        body: taskTitle,
        sound: true,
      },
      trigger: triggerDate,
    });
  };

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Validation', 'Task title is required.');
      return;
    }
    setLoading(true);
    const task = {
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate: dueDate ? dueDate.toISOString() : null,
      category,
    };
    await addTask(task);
    await scheduleNotification(title.trim(), task.dueDate);
    setLoading(false);
    navigation.goBack();
  };

  const onDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) setDueDate(selectedDate);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.inner}>
          <Text style={styles.heading}>New Task</Text>

          {/* Title */}
          <Text style={styles.label}>Title *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter task title..."
            value={title}
            onChangeText={setTitle}
            maxLength={100}
          />

          {/* Description */}
          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Add details (optional)..."
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />

          {/* Priority */}
          <Text style={styles.label}>Priority</Text>
          <PriorityPicker selected={priority} onSelect={setPriority} />

          {/* Category */}
          <Text style={styles.label}>Category</Text>
          <TouchableOpacity
            style={styles.selector}
            onPress={() => setShowCategoryModal(true)}
          >
            <Text style={styles.selectorText}>🏷️  {category}</Text>
            <Text style={styles.arrow}>▼</Text>
          </TouchableOpacity>

          {/* Due Date */}
          <Text style={styles.label}>Due Date</Text>
          <View style={styles.dateRow}>
            <TouchableOpacity
              style={styles.dateBtn}
              onPress={() => setShowDatePicker(true)}
            >
              <Text style={styles.dateBtnText}>
                {dueDate ? `📅  ${dueDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}` : '📅  Select due date'}
              </Text>
            </TouchableOpacity>
            {dueDate && (
              <TouchableOpacity style={styles.clearBtn} onPress={() => setDueDate(null)}>
                <Text style={styles.clearBtnText}>✕</Text>
              </TouchableOpacity>
            )}
          </View>

          {showDatePicker && (
            <DateTimePicker
              value={dueDate || new Date()}
              mode="date"
              display="default"
              minimumDate={new Date()}
              onChange={onDateChange}
            />
          )}

          {/* Save / Cancel */}
          <TouchableOpacity
            style={[styles.saveBtn, loading && { opacity: 0.7 }]}
            onPress={handleSave}
            disabled={loading}
          >
            <Text style={styles.saveBtnText}>{loading ? 'Saving...' : 'Save Task'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.cancelBtnText}>Cancel</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Category Modal */}
      <Modal visible={showCategoryModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Select Category</Text>
            <FlatList
              data={categories}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[styles.catItem, category === item && styles.catItemActive]}
                  onPress={() => { setCategory(item); setShowCategoryModal(false); }}
                >
                  <Text style={[styles.catItemText, category === item && { color: '#fff' }]}>
                    {item}
                  </Text>
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity style={styles.modalClose} onPress={() => setShowCategoryModal(false)}>
              <Text style={styles.modalCloseText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4ff' },
  inner: { padding: 20, paddingBottom: 40 },
  heading: { fontSize: 24, fontWeight: '800', color: '#1a1a2e', marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '#555', marginBottom: 6 },
  input: {
    backgroundColor: '#fff', borderRadius: 10, padding: 14,
    fontSize: 15, borderWidth: 1, borderColor: '#dde1f0', marginBottom: 16,
  },
  textArea: { height: 90 },
  selector: {
    backgroundColor: '#fff', borderRadius: 10, padding: 14,
    borderWidth: 1, borderColor: '#dde1f0', marginBottom: 16,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  selectorText: { fontSize: 15, color: '#1a1a2e' },
  arrow: { color: '#888', fontSize: 12 },
  dateRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  dateBtn: {
    flex: 1, backgroundColor: '#fff', borderRadius: 10, padding: 14,
    borderWidth: 1, borderColor: '#dde1f0',
  },
  dateBtnText: { fontSize: 15, color: '#1a1a2e' },
  clearBtn: {
    backgroundColor: '#fff', borderRadius: 10, padding: 14,
    borderWidth: 1, borderColor: '#dde1f0', alignItems: 'center', justifyContent: 'center',
  },
  clearBtnText: { color: '#e63946', fontWeight: '700' },
  saveBtn: {
    backgroundColor: '#4361ee', borderRadius: 10,
    padding: 16, alignItems: 'center', marginTop: 8,
  },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  cancelBtn: { padding: 16, alignItems: 'center' },
  cancelBtnText: { color: '#888', fontSize: 15 },
  modalOverlay: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalBox: {
    backgroundColor: '#fff', borderTopLeftRadius: 20,
    borderTopRightRadius: 20, padding: 20, maxHeight: '60%',
  },
  modalTitle: { fontSize: 18, fontWeight: '800', color: '#1a1a2e', marginBottom: 16 },
  catItem: {
    padding: 14, borderRadius: 10, marginBottom: 8,
    backgroundColor: '#f0f4ff',
  },
  catItemActive: { backgroundColor: '#4361ee' },
  catItemText: { fontSize: 15, fontWeight: '600', color: '#1a1a2e' },
  modalClose: {
    marginTop: 8, padding: 14, alignItems: 'center',
    backgroundColor: '#f0f4ff', borderRadius: 10,
  },
  modalCloseText: { color: '#888', fontWeight: '600' },
});