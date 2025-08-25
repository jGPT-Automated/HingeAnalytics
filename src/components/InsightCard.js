import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Title, Text, Chip } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function InsightCard({ 
  title, 
  insight, 
  value, 
  trend = null, 
  icon = "lightbulb-outline",
  color = "#6366f1",
  actionable = false 
}) {
  const getTrendIcon = () => {
    if (!trend) return null;
    if (trend > 0) return "trending-up";
    if (trend < 0) return "trending-down";
    return "trending-neutral";
  };

  const getTrendColor = () => {
    if (!trend) return "#6b7280";
    if (trend > 0) return "#10b981";
    if (trend < 0) return "#ef4444";
    return "#6b7280";
  };

  return (
    <Card style={[styles.card, actionable && styles.actionableCard]}>
      <Card.Content>
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <MaterialCommunityIcons 
              name={icon} 
              size={20} 
              color={color} 
              style={styles.icon}
            />
            <Title style={[styles.title, { color }]}>{title}</Title>
          </View>
          
          {trend !== null && (
            <View style={styles.trendContainer}>
              <MaterialCommunityIcons 
                name={getTrendIcon()} 
                size={16} 
                color={getTrendColor()} 
              />
              <Text style={[styles.trendText, { color: getTrendColor() }]}>
                {Math.abs(trend)}%
              </Text>
            </View>
          )}
        </View>
        
        {value && (
          <Text style={styles.value}>{value}</Text>
        )}
        
        <Text style={styles.insight}>{insight}</Text>
        
        {actionable && (
          <Chip 
            mode="outlined" 
            compact 
            style={styles.actionChip}
            textStyle={styles.actionChipText}
          >
            💡 Actionable
          </Chip>
        )}
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    elevation: 1,
  },
  actionableCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#10b981',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  icon: {
    marginRight: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  trendText: {
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  value: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  insight: {
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.8,
    marginBottom: 8,
  },
  actionChip: {
    alignSelf: 'flex-start',
    backgroundColor: '#dcfce7',
  },
  actionChipText: {
    fontSize: 12,
  },
});

