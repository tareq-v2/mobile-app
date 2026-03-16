import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView,
  ScrollView, ActivityIndicator, TouchableOpacity
} from 'react-native';
import { BarChart, PieChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import { getTaskStats } from '../storage/taskStorage';
import { useTheme } from '../storage/themeContext';

const SCREEN_WIDTH = Dimensions.get('window').width;

export default function StatsScreen({ navigation }) {
  const { theme } = useTheme();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    setLoading(true);
    const data = await getTaskStats();
    setStats(data);
    setLoading(false);
  };

  const chartConfig = {
    backgroundGradientFrom: theme.card,
    backgroundGradientTo:   theme.card,
    color: (opacity = 1) => `rgba(67, 97, 238, ${opacity})`,
    labelColor: () => theme.text,
    strokeWidth: 2,
    barPercentage: 0.6,
    decimalPlaces: 0,
  };

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
        <ActivityIndicator size="large" color={theme.primary} style={{ marginTop: 60 }} />
      </SafeAreaView>
    );
  }

  if (!stats) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
        <Text style={[styles.errorText, { color: theme.subtext }]}>
          Could not load statistics.
        </Text>
      </SafeAreaView>
    );
  }

  // Pie chart data — completed vs pending
  const pieData = [
    {
      name: 'Completed',
      count: stats.completed || 0,
      color: '#2a9d8f',
      legendFontColor: theme.text,
      legendFontSize: 13,
    },
    {
      name: 'Pending',
      count: stats.pending || 0,
      color: '#4361ee',
      legendFontColor: theme.text,
      legendFontSize: 13,
    },
    {
      name: 'Overdue',
      count: stats.overdue || 0,
      color: '#e63946',
      legendFontColor: theme.text,
      legendFontSize: 13,
    },
  ].filter(d => d.count > 0);

  // Bar chart data — priority breakdown
  const priorityData = {
    labels: ['High', 'Medium', 'Low'],
    datasets: [{
      data: [
        stats.byPriority?.high   || 0,
        stats.byPriority?.medium || 0,
        stats.byPriority?.low    || 0,
      ]
    }]
  };

  // Weekly activity bar chart
  const weeklyData = {
    labels: (stats.weekly || []).map(d => d.day),
    datasets: [{ data: (stats.weekly || []).map(d => d.count || 0) }]
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <ScrollView contentContainerStyle={styles.inner}>

        {/* Header */}
        <View style={styles.headerRow}>
          <Text style={[styles.heading, { color: theme.text }]}>📊 Statistics</Text>
          <TouchableOpacity onPress={loadStats}>
            <Text style={{ color: theme.primary, fontWeight: '700' }}>Refresh</Text>
          </TouchableOpacity>
        </View>

        {/* Summary Cards */}
        <View style={styles.cardRow}>
          <View style={[styles.summaryCard, { backgroundColor: '#4361ee' }]}>
            <Text style={styles.summaryNumber}>{stats.total}</Text>
            <Text style={styles.summaryLabel}>Total</Text>
          </View>
          <View style={[styles.summaryCard, { backgroundColor: '#2a9d8f' }]}>
            <Text style={styles.summaryNumber}>{stats.completed}</Text>
            <Text style={styles.summaryLabel}>Done</Text>
          </View>
          <View style={[styles.summaryCard, { backgroundColor: '#f4a261' }]}>
            <Text style={styles.summaryNumber}>{stats.pending}</Text>
            <Text style={styles.summaryLabel}>Pending</Text>
          </View>
          <View style={[styles.summaryCard, { backgroundColor: '#e63946' }]}>
            <Text style={styles.summaryNumber}>{stats.overdue}</Text>
            <Text style={styles.summaryLabel}>Overdue</Text>
          </View>
        </View>

        {/* Completion Rate */}
        {stats.total > 0 && (
          <View style={[styles.section, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Completion Rate</Text>
            <View style={styles.progressBar}>
              <View style={[
                styles.progressFill,
                { width: `${Math.round((stats.completed / stats.total) * 100)}%` }
              ]} />
            </View>
            <Text style={[styles.progressText, { color: theme.subtext }]}>
              {Math.round((stats.completed / stats.total) * 100)}% completed
            </Text>
          </View>
        )}

        {/* Pie Chart */}
        {pieData.length > 0 && (
          <View style={[styles.section, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Task Status</Text>
            <PieChart
              data={pieData}
              width={SCREEN_WIDTH - 48}
              height={180}
              chartConfig={chartConfig}
              accessor="count"
              backgroundColor="transparent"
              paddingLeft="16"
              absolute
            />
          </View>
        )}

        {/* Priority Bar Chart */}
        <View style={[styles.section, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>By Priority</Text>
          <BarChart
            data={priorityData}
            width={SCREEN_WIDTH - 48}
            height={180}
            chartConfig={{
              ...chartConfig,
              color: (opacity = 1, index) => {
                const colors = [
                  `rgba(230,57,70,${opacity})`,
                  `rgba(244,162,97,${opacity})`,
                  `rgba(42,157,143,${opacity})`
                ];
                return colors[index] || colors[0];
              }
            }}
            style={{ borderRadius: 10 }}
            fromZero
            showValuesOnTopOfBars
          />
        </View>

        {/* Weekly Activity */}
        {weeklyData.labels.length > 0 && (
          <View style={[styles.section, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>This Week</Text>
            <BarChart
              data={weeklyData}
              width={SCREEN_WIDTH - 48}
              height={180}
              chartConfig={chartConfig}
              style={{ borderRadius: 10 }}
              fromZero
              showValuesOnTopOfBars
            />
          </View>
        )}

        {/* Category Breakdown */}
        {stats.byCategory && Object.keys(stats.byCategory).length > 0 && (
          <View style={[styles.section, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>By Category</Text>
            {Object.entries(stats.byCategory).map(([cat, count]) => (
              <View key={cat} style={styles.catRow}>
                <Text style={[styles.catName, { color: theme.text }]}>🏷️ {cat}</Text>
                <View style={styles.catBarWrap}>
                  <View style={[
                    styles.catBar,
                    { width: `${Math.round((count / stats.total) * 100)}%` }
                  ]} />
                </View>
                <Text style={[styles.catCount, { color: theme.subtext }]}>{count}</Text>
              </View>
            ))}
          </View>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  inner: { padding: 16, paddingBottom: 40 },
  headerRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 16,
  },
  heading: { fontSize: 24, fontWeight: '800' },
  cardRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  summaryCard: {
    flex: 1, borderRadius: 12, padding: 12, alignItems: 'center',
  },
  summaryNumber: { fontSize: 24, fontWeight: '800', color: '#fff' },
  summaryLabel: { fontSize: 11, color: 'rgba(255,255,255,0.85)', fontWeight: '600', marginTop: 2 },
  section: {
    borderRadius: 14, padding: 16, marginBottom: 14,
    borderWidth: 1,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12 },
  progressBar: {
    height: 10, backgroundColor: '#e0e0e0',
    borderRadius: 5, overflow: 'hidden', marginBottom: 6,
  },
  progressFill: { height: '100%', backgroundColor: '#4361ee', borderRadius: 5 },
  progressText: { fontSize: 13 },
  catRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 10 },
  catName: { fontSize: 13, fontWeight: '600', width: 90 },
  catBarWrap: { flex: 1, height: 8, backgroundColor: '#e0e0e0', borderRadius: 4, overflow: 'hidden' },
  catBar: { height: '100%', backgroundColor: '#4361ee', borderRadius: 4 },
  catCount: { fontSize: 13, fontWeight: '600', width: 24, textAlign: 'right' },
  errorText: { textAlign: 'center', marginTop: 60, fontSize: 16 },
});