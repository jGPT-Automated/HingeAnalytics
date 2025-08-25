import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Dimensions, TouchableOpacity } from 'react-native';
import { 
  Card, 
  Title, 
  Paragraph, 
  Text,
  Surface,
  Chip,
  Button,
  Modal,
  Portal,
  List,
  Divider
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LineChart, PieChart, BarChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

export default function AnalyticsScreen({ route }) {
  const [data, setData] = useState(null);
  const [selectedTab, setSelectedTab] = useState('overview');
  const [conversationModalVisible, setConversationModalVisible] = useState(false);
  const [selectedConversations, setSelectedConversations] = useState([]);

  useEffect(() => {
    if (route.params?.data) {
      setData(route.params.data);
    }
  }, [route.params]);

  if (!data) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyState}>
          <Title>No Data Available</Title>
          <Paragraph>Please upload your Hinge data first.</Paragraph>
        </View>
      </SafeAreaView>
    );
  }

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

  const handleMetricCardPress = (metricType) => {
    if (metricType === 'conversations') {
      setSelectedConversations(data.conversationDetails || []);
      setConversationModalVisible(true);
    }
  };

  const renderOverviewTab = () => (
    <ScrollView>
      <Card style={styles.card}>
        <Card.Content>
          <Title>Key Metrics</Title>
          <View style={styles.metricsGrid}>
            <TouchableOpacity onPress={() => handleMetricCardPress('matches')}>
              <Surface style={styles.metricCard}>
                <Text style={styles.metricNumber}>{data.totalMatches}</Text>
                <Text style={styles.metricLabel}>Total Matches</Text>
              </Surface>
            </TouchableOpacity>
            
            <TouchableOpacity onPress={() => handleMetricCardPress('conversations')}>
              <Surface style={styles.metricCard}>
                <Text style={styles.metricNumber}>{data.totalConversations}</Text>
                <Text style={styles.metricLabel}>Conversations</Text>
                <Text style={styles.clickHint}>Tap to explore</Text>
              </Surface>
            </TouchableOpacity>
            
            <Surface style={styles.metricCard}>
              <Text style={styles.metricNumber}>{data.totalLikes}</Text>
              <Text style={styles.metricLabel}>Likes Sent</Text>
            </Surface>
            
            <Surface style={styles.metricCard}>
              <Text style={styles.metricNumber}>{Math.round(data.matchRate * 100)}%</Text>
              <Text style={styles.metricLabel}>Match Rate</Text>
            </Surface>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Title>Enhanced Metrics</Title>
          <View style={styles.metricsGrid}>
            <Surface style={styles.metricCard}>
              <Text style={styles.metricNumber}>{data.likeWithComments}</Text>
              <Text style={styles.metricLabel}>Likes with Comments</Text>
            </Surface>
            
            <Surface style={styles.metricCard}>
              <Text style={styles.metricNumber}>{data.photoLikes}</Text>
              <Text style={styles.metricLabel}>Photo Likes</Text>
            </Surface>
            
            <Surface style={styles.metricCard}>
              <Text style={styles.metricNumber}>{data.deletedMatches}</Text>
              <Text style={styles.metricLabel}>Deleted Matches</Text>
            </Surface>
            
            <Surface style={styles.metricCard}>
              <Text style={styles.metricNumber}>{data.avgMessagesPerConversation}</Text>
              <Text style={styles.metricLabel}>Avg Messages/Chat</Text>
            </Surface>
          </View>
        </Card.Content>
      </Card>

      {data.conversationInitiatorData && (
        <Card style={styles.card}>
          <Card.Content>
            <Title>Who Starts Conversations</Title>
            <PieChart
              data={data.conversationInitiatorData}
              width={screenWidth - 64}
              height={220}
              chartConfig={chartConfig}
              accessor="count"
              backgroundColor="transparent"
              paddingLeft="15"
              absolute
            />
          </Card.Content>
        </Card>
      )}

      {data.likeInitiatorData && (
        <Card style={styles.card}>
          <Card.Content>
            <Title>Who Liked First</Title>
            <PieChart
              data={data.likeInitiatorData}
              width={screenWidth - 64}
              height={220}
              chartConfig={chartConfig}
              accessor="count"
              backgroundColor="transparent"
              paddingLeft="15"
              absolute
            />
          </Card.Content>
        </Card>
      )}

      {data.monthlyActivity && (
        <Card style={styles.card}>
          <Card.Content>
            <Title>Monthly Activity</Title>
            <LineChart
              data={data.monthlyActivity}
              width={screenWidth - 64}
              height={220}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
            />
          </Card.Content>
        </Card>
      )}
    </ScrollView>
  );

  const renderSentimentTab = () => (
    <ScrollView>
      {data.sentimentData && (
        <Card style={styles.card}>
          <Card.Content>
            <Title>Conversation Sentiment Analysis</Title>
            <PieChart
              data={data.sentimentData}
              width={screenWidth - 64}
              height={220}
              chartConfig={chartConfig}
              accessor="count"
              backgroundColor="transparent"
              paddingLeft="15"
              absolute
            />
          </Card.Content>
        </Card>
      )}

      <Card style={styles.card}>
        <Card.Content>
          <Title>Sentiment Insights</Title>
          <View style={styles.sentimentStats}>
            <Text style={styles.statText}>
              Positive conversations: {data.sentimentData?.find(s => s.name === 'Positive')?.count || 0}
            </Text>
            <Text style={styles.statText}>
              Neutral conversations: {data.sentimentData?.find(s => s.name === 'Neutral')?.count || 0}
            </Text>
            <Text style={styles.statText}>
              Negative conversations: {data.sentimentData?.find(s => s.name === 'Negative')?.count || 0}
            </Text>
          </View>
        </Card.Content>
      </Card>

      {data.conversationLengthDistribution && (
        <Card style={styles.card}>
          <Card.Content>
            <Title>Conversation Length Distribution</Title>
            <BarChart
              data={data.conversationLengthDistribution}
              width={screenWidth - 64}
              height={220}
              chartConfig={chartConfig}
              style={styles.chart}
            />
          </Card.Content>
        </Card>
      )}
    </ScrollView>
  );

  const renderTimelineTab = () => (
    <ScrollView>
      <Card style={styles.card}>
        <Card.Content>
          <Title>Activity Timeline</Title>
          <Paragraph>
            Your dating journey from {data.dateRange?.start} to {data.dateRange?.end}
          </Paragraph>
        </Card.Content>
      </Card>

      {data.weeklyActivity && (
        <Card style={styles.card}>
          <Card.Content>
            <Title>Weekly Activity Pattern</Title>
            <BarChart
              data={data.weeklyActivity}
              width={screenWidth - 64}
              height={220}
              chartConfig={chartConfig}
              style={styles.chart}
            />
          </Card.Content>
        </Card>
      )}

      {data.hourlyActivity && (
        <Card style={styles.card}>
          <Card.Content>
            <Title>Hourly Activity Pattern</Title>
            <LineChart
              data={data.hourlyActivity}
              width={screenWidth - 64}
              height={220}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
            />
          </Card.Content>
        </Card>
      )}

      <Card style={styles.card}>
        <Card.Content>
          <Title>Timing Insights</Title>
          <View style={styles.timingStats}>
            <Text style={styles.statText}>
              Average time to first message: {data.avgMatchToConversationTime || 0} hours
            </Text>
            <Text style={styles.statText}>
              Average conversation duration: {data.avgConversationDuration || 0} hours
            </Text>
            <Text style={styles.statText}>
              Longest conversation: {data.longestConversation || 0} messages
            </Text>
          </View>
        </Card.Content>
      </Card>
    </ScrollView>
  );

  const renderConversationModal = () => (
    <Portal>
      <Modal
        visible={conversationModalVisible}
        onDismiss={() => setConversationModalVisible(false)}
        contentContainerStyle={styles.modalContainer}
      >
        <ScrollView style={styles.modalContent}>
          <Title style={styles.modalTitle}>Conversation Details</Title>
          <Text style={styles.modalSubtitle}>
            {selectedConversations.length} conversations analyzed
          </Text>
          
          {selectedConversations.slice(0, 20).map((conversation, index) => (
            <Card key={index} style={styles.conversationCard}>
              <Card.Content>
                <View style={styles.conversationHeader}>
                  <Text style={styles.conversationMeta}>
                    {conversation.messageCount} messages • {conversation.sentiment}
                  </Text>
                  <Chip 
                    mode="outlined" 
                    compact
                    style={[styles.sentimentChip, 
                      conversation.sentiment === 'positive' && styles.positiveChip,
                      conversation.sentiment === 'negative' && styles.negativeChip
                    ]}
                  >
                    {conversation.sentiment}
                  </Chip>
                </View>
                
                <Text style={styles.conversationText} numberOfLines={2}>
                  First: "{conversation.firstMessage}"
                </Text>
                
                {conversation.likeComment && (
                  <Text style={styles.likeComment}>
                    Like comment: "{conversation.likeComment}"
                  </Text>
                )}
                
                <Text style={styles.conversationMeta}>
                  Duration: {Math.round(conversation.duration * 10) / 10} hours • 
                  Initiated by: {conversation.initiator}
                </Text>
              </Card.Content>
            </Card>
          ))}
          
          <Button 
            mode="contained" 
            onPress={() => setConversationModalVisible(false)}
            style={styles.closeButton}
          >
            Close
          </Button>
        </ScrollView>
      </Modal>
    </Portal>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.tabContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <Chip
            selected={selectedTab === 'overview'}
            onPress={() => setSelectedTab('overview')}
            style={styles.tabChip}
          >
            Overview
          </Chip>
          <Chip
            selected={selectedTab === 'sentiment'}
            onPress={() => setSelectedTab('sentiment')}
            style={styles.tabChip}
          >
            Sentiment
          </Chip>
          <Chip
            selected={selectedTab === 'timeline'}
            onPress={() => setSelectedTab('timeline')}
            style={styles.tabChip}
          >
            Timeline
          </Chip>
        </ScrollView>
      </View>

      <View style={styles.content}>
        {selectedTab === 'overview' && renderOverviewTab()}
        {selectedTab === 'sentiment' && renderSentimentTab()}
        {selectedTab === 'timeline' && renderTimelineTab()}
      </View>

      {renderConversationModal()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  tabContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#ffffff',
    elevation: 2,
  },
  tabChip: {
    marginRight: 8,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  card: {
    marginBottom: 16,
    elevation: 2,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  metricCard: {
    width: '48%',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    elevation: 1,
  },
  metricNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6366f1',
  },
  metricLabel: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  conversationStats: {
    marginTop: 16,
  },
  statText: {
    fontSize: 14,
    marginBottom: 8,
    lineHeight: 20,
  },
});


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  tabContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#ffffff',
    elevation: 2,
  },
  tabChip: {
    marginRight: 8,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  card: {
    marginBottom: 16,
    elevation: 2,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  metricCard: {
    width: '48%',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    elevation: 1,
  },
  metricNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6366f1',
  },
  metricLabel: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },
  clickHint: {
    fontSize: 10,
    color: '#6366f1',
    marginTop: 2,
    fontStyle: 'italic',
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  sentimentStats: {
    marginTop: 16,
  },
  timingStats: {
    marginTop: 16,
  },
  statText: {
    fontSize: 14,
    marginBottom: 8,
    lineHeight: 20,
  },
  modalContainer: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 16,
    maxHeight: '80%',
  },
  modalContent: {
    padding: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 16,
  },
  conversationCard: {
    marginBottom: 12,
    elevation: 1,
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  conversationMeta: {
    fontSize: 12,
    opacity: 0.7,
    flex: 1,
  },
  sentimentChip: {
    height: 24,
  },
  positiveChip: {
    backgroundColor: '#dcfce7',
  },
  negativeChip: {
    backgroundColor: '#fecaca',
  },
  conversationText: {
    fontSize: 14,
    marginBottom: 8,
    fontStyle: 'italic',
  },
  likeComment: {
    fontSize: 12,
    color: '#6366f1',
    marginBottom: 8,
    fontWeight: 'bold',
  },
  closeButton: {
    marginTop: 16,
  },
});

