import React from 'react';
import { View, StyleSheet, ScrollView, Linking } from 'react-native';
import { 
  Card, 
  Title, 
  Paragraph, 
  List,
  Button,
  Divider,
  Text
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SettingsScreen() {
  const openPrivacyPolicy = () => {
    // This would open your privacy policy URL
    Linking.openURL('https://your-privacy-policy-url.com');
  };

  const openSupport = () => {
    // This would open your support email or contact form
    Linking.openURL('mailto:support@hingeanalytics.com');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Card style={styles.card}>
          <Card.Content>
            <Title>About Hinge Analytics</Title>
            <Paragraph style={styles.description}>
              Get deep insights into your Hinge dating journey with comprehensive 
              analytics and visualizations. All processing happens on your device 
              for maximum privacy.
            </Paragraph>
            <Text style={styles.version}>Version 1.0.0</Text>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Title>Privacy & Security</Title>
            <List.Item
              title="Data Processing"
              description="All data is processed locally on your device"
              left={props => <List.Icon {...props} icon="shield-check" />}
            />
            <List.Item
              title="No Data Collection"
              description="We never collect, store, or share your personal data"
              left={props => <List.Icon {...props} icon="eye-off" />}
            />
            <List.Item
              title="Open Source"
              description="Our code is transparent and auditable"
              left={props => <List.Icon {...props} icon="code-tags" />}
            />
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Title>Features</Title>
            <List.Item
              title="Match Analytics"
              description="Conversion rates, trends, and patterns"
              left={props => <List.Icon {...props} icon="chart-line" />}
            />
            <List.Item
              title="Conversation Insights"
              description="Message analysis and engagement metrics"
              left={props => <List.Icon {...props} icon="message-text" />}
            />
            <List.Item
              title="Timeline Analysis"
              description="Activity patterns over time"
              left={props => <List.Icon {...props} icon="clock" />}
            />
            <List.Item
              title="Export Reports"
              description="Save your insights as PDF reports"
              left={props => <List.Icon {...props} icon="file-export" />}
            />
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Title>Support</Title>
            <Paragraph style={styles.description}>
              Need help or have questions? We're here to assist you.
            </Paragraph>
            <Button
              mode="outlined"
              onPress={openSupport}
              style={styles.button}
              icon="email"
            >
              Contact Support
            </Button>
            <Button
              mode="outlined"
              onPress={openPrivacyPolicy}
              style={styles.button}
              icon="shield-account"
            >
              Privacy Policy
            </Button>
          </Card.Content>
        </Card>

        <Card style={styles.card}>
          <Card.Content>
            <Title>How to Export Your Data</Title>
            <View style={styles.stepContainer}>
              <Text style={styles.stepTitle}>From Hinge App:</Text>
              <Text style={styles.stepText}>1. Open Hinge app</Text>
              <Text style={styles.stepText}>2. Go to Settings</Text>
              <Text style={styles.stepText}>3. Tap "Download My Data"</Text>
              <Text style={styles.stepText}>4. Wait for email with download link</Text>
              <Text style={styles.stepText}>5. Extract ZIP file and upload matches.json</Text>
            </View>
          </Card.Content>
        </Card>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Made with ❤️ for better dating insights
          </Text>
        </View>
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
  card: {
    marginBottom: 16,
    elevation: 2,
  },
  description: {
    marginBottom: 16,
    lineHeight: 20,
  },
  version: {
    fontSize: 12,
    opacity: 0.6,
    fontStyle: 'italic',
  },
  button: {
    marginTop: 8,
    marginBottom: 8,
  },
  stepContainer: {
    marginTop: 8,
  },
  stepTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  stepText: {
    fontSize: 14,
    marginBottom: 4,
    paddingLeft: 8,
  },
  footer: {
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 16,
  },
  footerText: {
    fontSize: 14,
    opacity: 0.6,
    fontStyle: 'italic',
  },
});

