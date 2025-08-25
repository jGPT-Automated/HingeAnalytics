import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Surface, Text } from 'react-native-paper';

export default function MetricCard({ 
  value, 
  label, 
  onPress, 
  clickable = false, 
  color = '#6366f1',
  subtitle = null 
}) {
  const CardComponent = clickable ? TouchableOpacity : Surface;
  
  return (
    <CardComponent 
      style={[styles.metricCard, clickable && styles.clickableCard]} 
      onPress={onPress}
    >
      <Text style={[styles.metricNumber, { color }]}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
      {subtitle && <Text style={styles.metricSubtitle}>{subtitle}</Text>}
      {clickable && <Text style={styles.clickHint}>Tap to explore</Text>}
    </CardComponent>
  );
}

const styles = StyleSheet.create({
  metricCard: {
    width: '48%',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    elevation: 1,
    backgroundColor: '#ffffff',
  },
  clickableCard: {
    elevation: 2,
  },
  metricNumber: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  metricLabel: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
    fontWeight: '500',
  },
  metricSubtitle: {
    fontSize: 10,
    marginTop: 2,
    textAlign: 'center',
    opacity: 0.7,
  },
  clickHint: {
    fontSize: 10,
    color: '#6366f1',
    marginTop: 4,
    fontStyle: 'italic',
  },
});

