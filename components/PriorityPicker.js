import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const PRIORITIES = [
  { label: 'High',   value: 'high',   color: '#e63946', bg: '#fdecea' },
  { label: 'Medium', value: 'medium', color: '#f4a261', bg: '#fff4e6' },
  { label: 'Low',    value: 'low',    color: '#2a9d8f', bg: '#e8f8f5' },
];

export default function PriorityPicker({ selected, onSelect }) {
  return (
    <View style={styles.container}>
      {PRIORITIES.map((p) => (
        <TouchableOpacity
          key={p.value}
          style={[
            styles.btn,
            { backgroundColor: p.bg, borderColor: p.color },
            selected === p.value && { backgroundColor: p.color },
          ]}
          onPress={() => onSelect(p.value)}
        >
          <View style={[styles.dot, { backgroundColor: selected === p.value ? '#fff' : p.color }]} />
          <Text style={[styles.label, { color: selected === p.value ? '#fff' : p.color }]}>
            {p.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  btn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    borderWidth: 1.5, borderRadius: 8, paddingVertical: 10, gap: 6,
  },
  dot: { width: 8, height: 8, borderRadius: 4 },
  label: { fontSize: 13, fontWeight: '700' },
});