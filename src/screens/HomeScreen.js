import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { 
  Card, 
  Title, 
  Paragraph, 
  Button, 
  ProgressBar, 
  Text,
  Surface,
  Divider
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';

// Import data processor and components
import { HingeDataProcessor } from '../utils/HingeDataProcessor';
import LoadingScreen from '../components/LoadingScreen';
import ErrorScreen from '../components/ErrorScreen';

export default function HomeScreen({ navigation }) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [processedData, setProcessedData] = useState(null);
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState(null);

  const pickDocument = async () => {
    try {
      setError(null);
      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/json',
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const file = result.assets[0];
        setFileName(file.name);
        await processFile(file.uri);
      }
    } catch (error) {
      console.error('Error picking document:', error);
      setError({
        title: 'File Selection Error',
        message: 'Failed to select the file. Please try again.',
      });
    }
  };

  const processFile = async (fileUri) => {
    setIsProcessing(true);
    setProgress(0);

    try {
      // Read file content
      const fileContent = await FileSystem.readAsStringAsync(fileUri);
      const jsonData = JSON.parse(fileContent);

      // Validate data structure
      if (!Array.isArray(jsonData)) {
        throw new Error('Invalid file format. Expected an array of match entries.');
      }

      if (jsonData.length === 0) {
        throw new Error('The file appears to be empty or contains no match data.');
      }

      // Initialize data processor
      const processor = new HingeDataProcessor();
      
      // Process data with progress updates
      const processed = await processor.processData(jsonData, (progressValue) => {
        setProgress(progressValue);
      });

      setProcessedData(processed);
      setIsProcessing(false);
      
      // Navigate to analytics screen
      navigation.navigate('Analytics', { data: processed });
      
    } catch (error) {
      console.error('Error processing file:', error);
      setIsProcessing(false);
      
      let errorMessage = 'Failed to process the file. ';
      
      if (error.message.includes('JSON')) {
        errorMessage += 'The file doesn\'t appear to be valid JSON.';
      } else if (error.message.includes('array')) {
        errorMessage += 'The file format is not recognized as Hinge data.';
      } else if (error.message.includes('empty')) {
        errorMessage += 'The file appears to be empty.';
      } else {
        errorMessage += error.message;
      }
      
      setError({
        title: 'Processing Error',
        message: errorMessage,
      });
    }
  };

  const handleRetry = () => {
    setError(null);
    if (fileName) {
      pickDocument();
    }
  };

  const handleGoBack = () => {
    setError(null);
    setFileName('');
  };

  if (error) {
    return (
      <ErrorScreen
        title={error.title}
        message={error.message}
        onRetry={handleRetry}
        onGoBack={handleGoBack}
      />
    );
  }

  if (isProcessing) {
    return (
      <LoadingScreen
        title="Processing Your Data"
        subtitle={`Analyzing ${fileName || 'your Hinge data'}...`}
        progress={progress}
        showProgress={true}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Surface style={styles.headerSurface}>
          <Title style={styles.title}>Hinge Dating Analytics</Title>
          <Paragraph style={styles.subtitle}>
            Upload your Hinge data export to get detailed insights about your dating journey
          </Paragraph>
        </Surface>

        <Card style={styles.card}>
          <Card.Content>
            <Title>Upload Your Data</Title>
            <Paragraph style={styles.description}>
              To get started, you'll need to export your data from Hinge:
            </Paragraph>
            
            <View style={styles.stepContainer}>
              <Text style={styles.stepText}>1. Open Hinge app → Settings → Download My Data</Text>
              <Text style={styles.stepText}>2. Wait for email with download link</Text>
              <Text style={styles.stepText}>3. Extract the ZIP file</Text>
              <Text style={styles.stepText}>4. Upload the matches.json file below</Text>
            </View>

            <Divider style={styles.divider} />

            <Button
              mode="contained"
              onPress={pickDocument}
              style={styles.uploadButton}
              icon="upload"
              disabled={isProcessing}
            >
              Select matches.json File
            </Button>

            {fileName && (
              <Surface style={styles.filePreview}>
                <Text style={styles.fileName}>📄 {fileName}</Text>
                <Text style={styles.fileStatus}>Ready to process</Text>
              </Surface>
            )}
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Title>What You'll Discover</Title>
            <View style={styles.featureList}>
              <View style={styles.featureItem}>
                <Text style={styles.featureIcon}>📊</Text>
                <View style={styles.featureContent}>
                  <Text style={styles.featureTitle}>Match Analytics</Text>
                  <Text style={styles.featureDescription}>
                    Conversion rates, success patterns, and timing insights
                  </Text>
                </View>
              </View>
              
              <View style={styles.featureItem}>
                <Text style={styles.featureIcon}>💬</Text>
                <View style={styles.featureContent}>
                  <Text style={styles.featureTitle}>Conversation Analysis</Text>
                  <Text style={styles.featureDescription}>
                    Sentiment analysis, message patterns, and engagement metrics
                  </Text>
                </View>
              </View>
              
              <View style={styles.featureItem}>
                <Text style={styles.featureIcon}>⏰</Text>
                <View style={styles.featureContent}>
                  <Text style={styles.featureTitle}>Activity Patterns</Text>
                  <Text style={styles.featureDescription}>
                    When you're most active and successful on the platform
                  </Text>
                </View>
              </View>
              
              <View style={styles.featureItem}>
                <Text style={styles.featureIcon}>🔍</Text>
                <View style={styles.featureContent}>
                  <Text style={styles.featureTitle}>Deep Insights</Text>
                  <Text style={styles.featureDescription}>
                    Photo vs prompt likes, conversation starters, and actionable tips
                  </Text>
                </View>
              </View>
            </View>
          </Card.Content>
        </Card>

        <Card style={styles.privacyCard}>
          <Card.Content>
            <Title style={styles.privacyTitle}>🔒 Privacy First</Title>
            <Paragraph>
              Your data is processed entirely on your device. We never upload, store, 
              or share your personal information. All analysis happens locally for 
              maximum privacy and security.
            </Paragraph>
          </Card.Content>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollContent: {
    padding: 16,
  },
  headerSurface: {
    padding: 24,
    marginBottom: 16,
    borderRadius: 12,
    elevation: 2,
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    color: '#1f2937',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.7,
  },
  card: {
    marginBottom: 16,
    elevation: 2,
  },
  description: {
    marginBottom: 16,
    lineHeight: 20,
  },
  stepContainer: {
    marginBottom: 16,
  },
  stepText: {
    fontSize: 14,
    marginBottom: 8,
    paddingLeft: 8,
    lineHeight: 20,
  },
  divider: {
    marginVertical: 16,
  },
  uploadButton: {
    marginTop: 8,
  },
  filePreview: {
    marginTop: 16,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#f0f9ff',
    alignItems: 'center',
    elevation: 1,
  },
  fileName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1f2937',
  },
  fileStatus: {
    fontSize: 12,
    color: '#6366f1',
    marginTop: 4,
  },
  featureList: {
    marginTop: 8,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  featureIcon: {
    fontSize: 24,
    marginRight: 12,
    marginTop: 2,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#1f2937',
  },
  featureDescription: {
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.7,
  },
  privacyCard: {
    marginBottom: 16,
    elevation: 2,
    backgroundColor: '#f0fdf4',
  },
  privacyTitle: {
    color: '#059669',
    marginBottom: 8,
  },
});

