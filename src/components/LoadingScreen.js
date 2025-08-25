import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ActivityIndicator, Text, Title, ProgressBar } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoadingScreen({ 
  title = "Processing Data", 
  subtitle = "Analyzing your Hinge data...", 
  progress = null,
  showProgress = false 
}) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <ActivityIndicator size="large" color="#6366f1" style={styles.spinner} />
        <Title style={styles.title}>{title}</Title>
        <Text style={styles.subtitle}>{subtitle}</Text>
        
        {showProgress && progress !== null && (
          <View style={styles.progressContainer}>
            <ProgressBar 
              progress={progress} 
              color="#6366f1" 
              style={styles.progressBar}
            />
            <Text style={styles.progressText}>
              {Math.round(progress * 100)}% complete
            </Text>
          </View>
        )}
        
        <View style={styles.tipsContainer}>
          <Text style={styles.tipsTitle}>💡 Did you know?</Text>
          <Text style={styles.tip}>
            We analyze conversation patterns, sentiment, and timing to give you 
            insights into your dating journey that you've never seen before.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  spinner: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    color: '#1f2937',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.7,
    marginBottom: 32,
  },
  progressContainer: {
    width: '100%',
    marginBottom: 32,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: 8,
  },
  progressText: {
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '500',
    color: '#6366f1',
  },
  tipsContainer: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
    elevation: 1,
    maxWidth: 300,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#1f2937',
  },
  tip: {
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.8,
  },
});

