import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Title, Button, Card } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function ErrorScreen({ 
  title = "Something went wrong", 
  message = "We encountered an error while processing your data.", 
  onRetry = null,
  onGoBack = null,
  showTroubleshooting = true 
}) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <MaterialCommunityIcons 
          name="alert-circle-outline" 
          size={64} 
          color="#ef4444" 
          style={styles.icon}
        />
        
        <Title style={styles.title}>{title}</Title>
        <Text style={styles.message}>{message}</Text>
        
        <View style={styles.buttonContainer}>
          {onRetry && (
            <Button 
              mode="contained" 
              onPress={onRetry}
              style={styles.button}
              icon="refresh"
            >
              Try Again
            </Button>
          )}
          
          {onGoBack && (
            <Button 
              mode="outlined" 
              onPress={onGoBack}
              style={styles.button}
              icon="arrow-left"
            >
              Go Back
            </Button>
          )}
        </View>
        
        {showTroubleshooting && (
          <Card style={styles.troubleshootingCard}>
            <Card.Content>
              <Text style={styles.troubleshootingTitle}>
                🔧 Troubleshooting Tips
              </Text>
              
              <View style={styles.tipsList}>
                <Text style={styles.tipItem}>
                  • Make sure your JSON file is from Hinge data export
                </Text>
                <Text style={styles.tipItem}>
                  • Check that the file isn't corrupted or empty
                </Text>
                <Text style={styles.tipItem}>
                  • Try uploading a smaller file first to test
                </Text>
                <Text style={styles.tipItem}>
                  • Ensure you have a stable internet connection
                </Text>
              </View>
              
              <Text style={styles.supportText}>
                Still having issues? Contact support for help.
              </Text>
            </Card.Content>
          </Card>
        )}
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
  icon: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    color: '#1f2937',
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.7,
    marginBottom: 32,
    lineHeight: 24,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 32,
  },
  button: {
    minWidth: 120,
  },
  troubleshootingCard: {
    width: '100%',
    maxWidth: 350,
    elevation: 2,
  },
  troubleshootingTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#1f2937',
  },
  tipsList: {
    marginBottom: 16,
  },
  tipItem: {
    fontSize: 14,
    marginBottom: 8,
    lineHeight: 20,
    opacity: 0.8,
  },
  supportText: {
    fontSize: 12,
    textAlign: 'center',
    opacity: 0.6,
    fontStyle: 'italic',
  },
});

