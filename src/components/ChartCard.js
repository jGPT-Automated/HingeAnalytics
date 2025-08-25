import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Card, Title, Paragraph, Text } from 'react-native-paper';
import { LineChart, PieChart, BarChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

const chartConfig = {
  backgroundColor: '#ffffff',
  backgroundGradientFrom: '#ffffff',
  backgroundGradientTo: '#ffffff',
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(99, 102, 241, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(31, 41, 55, ${opacity})`,
  style: {
    borderRadius: 16,
  },
  propsForDots: {
    r: '6',
    strokeWidth: '2',
    stroke: '#6366f1',
  },
};

export default function ChartCard({ 
  title, 
  subtitle, 
  data, 
  type = 'line', 
  style = {},
  showValues = false,
  height = 220 
}) {
  if (!data) {
    return (
      <Card style={[styles.card, style]}>
        <Card.Content>
          <Title>{title}</Title>
          {subtitle && <Paragraph>{subtitle}</Paragraph>}
          <View style={styles.noDataContainer}>
            <Text style={styles.noDataText}>No data available</Text>
          </View>
        </Card.Content>
      </Card>
    );
  }

  const renderChart = () => {
    switch (type) {
      case 'pie':
        return (
          <PieChart
            data={data}
            width={screenWidth - 64}
            height={height}
            chartConfig={chartConfig}
            accessor="count"
            backgroundColor="transparent"
            paddingLeft="15"
            absolute={!showValues}
          />
        );
      case 'bar':
        return (
          <BarChart
            data={data}
            width={screenWidth - 64}
            height={height}
            chartConfig={chartConfig}
            style={styles.chart}
          />
        );
      case 'line':
      default:
        return (
          <LineChart
            data={data}
            width={screenWidth - 64}
            height={height}
            chartConfig={chartConfig}
            bezier
            style={styles.chart}
          />
        );
    }
  };

  return (
    <Card style={[styles.card, style]}>
      <Card.Content>
        <Title>{title}</Title>
        {subtitle && <Paragraph style={styles.subtitle}>{subtitle}</Paragraph>}
        <View style={styles.chartContainer}>
          {renderChart()}
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    elevation: 2,
  },
  subtitle: {
    marginBottom: 16,
    opacity: 0.7,
  },
  chartContainer: {
    alignItems: 'center',
    marginTop: 8,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  noDataContainer: {
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    marginTop: 16,
  },
  noDataText: {
    opacity: 0.5,
    fontStyle: 'italic',
  },
});

