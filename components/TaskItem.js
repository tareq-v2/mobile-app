import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';

const PRIORITY_CONFIG = {
  high:   { color: '#e63946', bg: '#fdecea', label: 'High' },
  medium: { color: '#f4a261', bg: '#fff4e6', label: 'Medium' },
  low:    { color: '#2a9d8f', bg: '#e8f8f5', label: 'Low' },
};

function formatDate(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

function isOverdue(iso) {
  if (!iso) return false;
  return new Date(iso) < new Date();
}

export default function TaskItem({ task, onEdit, onDelete }) {
  const priority = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.medium;
  const overdue = isOverdue(task.dueDate);

  const confirmDelete = () => {
    Alert.alert(
      '🗑️ Delete Task',
      `Are you sure you want to delete "${task.title}"? This cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await onDelete(task.id);
            // ✅ Success message after delete
            Alert.alert('🗑️ Deleted!', `"${task.title}" has been removed.`);
          },
        },
      ]
    );
  };

  return (
    <View style={styles.card}>
      <View style={[styles.strip, { backgroundColor: priority.color }]} />
      <View style={styles.body}>
        <View style={styles.topRow}>
          <Text style={styles.title} numberOfLines={1}>{task.title}</Text>
          <View style={[styles.priorityBadge, { backgroundColor: priority.bg }]}>
            <View style={[styles.dot, { backgroundColor: priority.color }]} />
            <Text style={[styles.priorityText, { color: priority.color }]}>
              {priority.label}
            </Text>
          </View>
        </View>

        {task.description ? (
          <Text style={styles.desc} numberOfLines={2}>{task.description}</Text>
        ) : null}

        <View style={styles.metaRow}>
          {task.category ? (
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>🏷️ {task.category}</Text>
            </View>
          ) : null}
          {task.dueDate ? (
            <View style={[styles.dateBadge, overdue && styles.overdueBadge]}>
              <Text style={[styles.dateText, overdue && styles.overdueText]}>
                {overdue ? '⚠️ ' : '📅 '}{formatDate(task.dueDate)}
              </Text>
            </View>
          ) : null}
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.editBtn} onPress={() => onEdit(task)}>
            <Text style={styles.btnText}>✏️ Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.deleteBtn} onPress={confirmDelete}>
            <Text style={styles.btnText}>🗑️ Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff', borderRadius: 12, marginHorizontal: 16,
    marginVertical: 6, flexDirection: 'row',
    shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 6, elevation: 3,
    overflow: 'hidden',
  },
  strip: { width: 5 },
  body: { flex: 1, padding: 12 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 },
  title: { fontSize: 15, fontWeight: '700', color: '#1a1a2e', flex: 1, marginRight: 8 },
  priorityBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20,
  },
  dot: { width: 7, height: 7, borderRadius: 4 },
  priorityText: { fontSize: 11, fontWeight: '700' },
  desc: { fontSize: 13, color: '#666', marginBottom: 8, lineHeight: 18 },
  metaRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', marginBottom: 10 },
  categoryBadge: {
    backgroundColor: '#f0f4ff', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20,
  },
  categoryText: { fontSize: 11, color: '#4361ee', fontWeight: '600' },
  dateBadge: {
    backgroundColor: '#f0fff4', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20,
  },
  overdueBadge: { backgroundColor: '#fff0f0' },
  dateText: { fontSize: 11, color: '#2a9d8f', fontWeight: '600' },
  overdueText: { color: '#e63946' },
  actions: { flexDirection: 'row', gap: 8 },
  editBtn: {
    backgroundColor: '#4361ee', borderRadius: 6, paddingHorizontal: 14, paddingVertical: 6,
  },
  deleteBtn: {
    backgroundColor: '#e63946', borderRadius: 6, paddingHorizontal: 14, paddingVertical: 6,
  },
  btnText: { color: '#fff', fontSize: 12, fontWeight: '700' },
});