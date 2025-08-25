export class HingeDataProcessor {
  constructor() {
    this.processedData = null;
  }

  async processData(jsonData, progressCallback = null) {
    if (!Array.isArray(jsonData)) {
      throw new Error('Invalid data format. Expected an array of match entries.');
    }

    const totalEntries = jsonData.length;
    let processedEntries = 0;

    // Initialize comprehensive counters and data structures
    const stats = {
      totalMatches: 0,
      totalLikes: 0,
      totalConversations: 0,
      totalMessages: 0,
      conversationInitiators: {
        you: 0,
        them: 0,
        unclear: 0
      },
      likeInitiators: {
        you: 0,
        them: 0,
        mutual: 0
      },
      monthlyActivity: {},
      weeklyActivity: {},
      hourlyActivity: {},
      conversationLengths: [],
      messagesByMonth: {},
      deletedMatches: 0,
      conversationDetails: [],
      likeWithComments: 0,
      likeWithoutComments: 0,
      averageResponseTime: [],
      sentimentScores: {
        positive: 0,
        neutral: 0,
        negative: 0
      },
      photoLikes: 0,
      promptLikes: 0,
      matchToConversationTime: [],
      conversationDurations: []
    };

    // Process each entry
    for (let i = 0; i < jsonData.length; i++) {
      const entry = jsonData[i];
      
      // Update progress
      processedEntries++;
      if (progressCallback) {
        progressCallback(processedEntries / totalEntries);
      }

      let matchTimestamp = null;
      let likeTimestamp = null;
      let hasUserLike = false;
      let likeComment = null;

      // Process match
      if (entry.match && entry.match.length > 0) {
        stats.totalMatches++;
        matchTimestamp = new Date(entry.match[0].timestamp);
        
        const monthKey = `${matchTimestamp.getFullYear()}-${String(matchTimestamp.getMonth() + 1).padStart(2, '0')}`;
        stats.monthlyActivity[monthKey] = (stats.monthlyActivity[monthKey] || 0) + 1;
        
        const dayOfWeek = matchTimestamp.getDay();
        stats.weeklyActivity[dayOfWeek] = (stats.weeklyActivity[dayOfWeek] || 0) + 1;
        
        const hour = matchTimestamp.getHours();
        stats.hourlyActivity[hour] = (stats.hourlyActivity[hour] || 0) + 1;
      }

      // Process likes (enhanced analysis)
      if (entry.like && entry.like.length > 0) {
        stats.totalLikes++;
        hasUserLike = true;
        likeTimestamp = new Date(entry.like[0].timestamp);
        
        // Check for nested like structure with comments
        if (entry.like[0].like && entry.like[0].like.length > 0) {
          const nestedLike = entry.like[0].like[0];
          if (nestedLike.comment) {
            stats.likeWithComments++;
            likeComment = nestedLike.comment;
            
            // Analyze if it's a photo or prompt like based on comment content
            if (this.isPhotoComment(nestedLike.comment)) {
              stats.photoLikes++;
            } else {
              stats.promptLikes++;
            }
          } else {
            stats.likeWithoutComments++;
            stats.photoLikes++; // Assume general likes are photo likes
          }
        }
        
        stats.likeInitiators.you++;
      } else if (entry.match && !entry.like) {
        // They liked first (no like entry from user)
        stats.likeInitiators.them++;
      }

      // Process conversations (enhanced analysis)
      if (entry.chats && entry.chats.length > 0) {
        stats.totalConversations++;
        stats.totalMessages += entry.chats.length;
        stats.conversationLengths.push(entry.chats.length);

        // Sort messages by timestamp for proper analysis
        const sortedChats = entry.chats.sort((a, b) => 
          new Date(a.timestamp) - new Date(b.timestamp)
        );

        // Determine conversation initiator with enhanced logic
        const firstMessage = sortedChats[0];
        let conversationInitiator = 'unclear';
        
        if (firstMessage.body.toLowerCase().includes('invited you to start the chat')) {
          conversationInitiator = 'them';
          stats.conversationInitiators.them++;
        } else {
          // Check if this was a like comment that started the conversation
          if (likeComment && firstMessage.body.includes(likeComment)) {
            conversationInitiator = 'you_via_like';
          } else {
            conversationInitiator = 'you';
          }
          stats.conversationInitiators.you++;
        }

        // Calculate conversation duration
        const firstMessageTime = new Date(sortedChats[0].timestamp);
        const lastMessageTime = new Date(sortedChats[sortedChats.length - 1].timestamp);
        const durationHours = (lastMessageTime - firstMessageTime) / (1000 * 60 * 60);
        stats.conversationDurations.push(durationHours);

        // Calculate match to conversation time
        if (matchTimestamp) {
          const timeToFirstMessage = (firstMessageTime - matchTimestamp) / (1000 * 60 * 60);
          stats.matchToConversationTime.push(timeToFirstMessage);
        }

        // Analyze message sentiment (basic keyword-based)
        const sentiment = this.analyzeSentiment(entry.chats);
        stats.sentimentScores[sentiment]++;

        // Store conversation details for deeper analysis
        stats.conversationDetails.push({
          messageCount: entry.chats.length,
          duration: durationHours,
          initiator: conversationInitiator,
          sentiment: sentiment,
          hasLikeComment: !!likeComment,
          likeComment: likeComment,
          firstMessage: firstMessage.body,
          lastMessage: sortedChats[sortedChats.length - 1].body,
          matchTimestamp: matchTimestamp,
          firstMessageTimestamp: firstMessageTime
        });

        // Track messages by month
        entry.chats.forEach(chat => {
          const chatDate = new Date(chat.timestamp);
          const monthKey = `${chatDate.getFullYear()}-${String(chatDate.getMonth() + 1).padStart(2, '0')}`;
          stats.messagesByMonth[monthKey] = (stats.messagesByMonth[monthKey] || 0) + 1;
        });
      }

      // Process deleted/blocked matches
      if (entry.block && entry.block.length > 0) {
        stats.deletedMatches++;
      }

      // Yield control periodically to prevent UI blocking
      if (i % 50 === 0) {
        await new Promise(resolve => setTimeout(resolve, 0));
      }
    }

    // Calculate derived metrics
    const processedData = this.calculateDerivedMetrics(stats);
    this.processedData = processedData;
    
    return processedData;
  }

  // Helper methods for enhanced analysis
  isPhotoComment(comment) {
    // Simple heuristic to determine if a comment is about a photo
    const photoKeywords = ['photo', 'picture', 'pic', 'look', 'smile', 'cute', 'handsome', 'beautiful', 'hot', 'gorgeous'];
    const lowerComment = comment.toLowerCase();
    return photoKeywords.some(keyword => lowerComment.includes(keyword));
  }

  analyzeSentiment(messages) {
    // Basic sentiment analysis using keyword matching
    const positiveWords = ['love', 'like', 'great', 'awesome', 'amazing', 'wonderful', 'fantastic', 'good', 'nice', 'happy', 'excited', 'fun'];
    const negativeWords = ['hate', 'dislike', 'terrible', 'awful', 'bad', 'horrible', 'sad', 'angry', 'annoyed', 'frustrated', 'boring'];
    
    let positiveScore = 0;
    let negativeScore = 0;
    
    messages.forEach(message => {
      const lowerBody = message.body.toLowerCase();
      positiveWords.forEach(word => {
        if (lowerBody.includes(word)) positiveScore++;
      });
      negativeWords.forEach(word => {
        if (lowerBody.includes(word)) negativeScore++;
      });
    });
    
    if (positiveScore > negativeScore) return 'positive';
    if (negativeScore > positiveScore) return 'negative';
    return 'neutral';
  }

  calculateDerivedMetrics(stats) {
    // Calculate rates
    const matchRate = stats.totalLikes > 0 ? stats.totalMatches / stats.totalLikes : 0;
    const conversationRate = stats.totalMatches > 0 ? stats.totalConversations / stats.totalMatches : 0;
    const responseRate = stats.totalConversations > 0 ? 
      stats.conversationInitiators.them / stats.totalConversations : 0;

    // Calculate averages
    const avgMessagesPerConversation = stats.totalConversations > 0 ? 
      stats.totalMessages / stats.totalConversations : 0;
    const longestConversation = stats.conversationLengths.length > 0 ? 
      Math.max(...stats.conversationLengths) : 0;
    const avgConversationDuration = stats.conversationDurations.length > 0 ?
      stats.conversationDurations.reduce((a, b) => a + b, 0) / stats.conversationDurations.length : 0;
    const avgMatchToConversationTime = stats.matchToConversationTime.length > 0 ?
      stats.matchToConversationTime.reduce((a, b) => a + b, 0) / stats.matchToConversationTime.length : 0;

    // Prepare enhanced chart data
    const conversationInitiatorData = [
      {
        name: 'You',
        count: stats.conversationInitiators.you,
        color: '#6366f1',
        legendFontColor: '#1f2937',
        legendFontSize: 12,
      },
      {
        name: 'Them',
        count: stats.conversationInitiators.them,
        color: '#ec4899',
        legendFontColor: '#1f2937',
        legendFontSize: 12,
      }
    ];

    const likeInitiatorData = [
      {
        name: 'You Liked First',
        count: stats.likeInitiators.you,
        color: '#6366f1',
        legendFontColor: '#1f2937',
        legendFontSize: 12,
      },
      {
        name: 'They Liked First',
        count: stats.likeInitiators.them,
        color: '#ec4899',
        legendFontColor: '#1f2937',
        legendFontSize: 12,
      }
    ];

    const sentimentData = [
      {
        name: 'Positive',
        count: stats.sentimentScores.positive,
        color: '#10b981',
        legendFontColor: '#1f2937',
        legendFontSize: 12,
      },
      {
        name: 'Neutral',
        count: stats.sentimentScores.neutral,
        color: '#6b7280',
        legendFontColor: '#1f2937',
        legendFontSize: 12,
      },
      {
        name: 'Negative',
        count: stats.sentimentScores.negative,
        color: '#ef4444',
        legendFontColor: '#1f2937',
        legendFontSize: 12,
      }
    ];

    // Monthly activity chart data
    const monthlyActivityData = {
      labels: Object.keys(stats.monthlyActivity).sort().slice(-6), // Last 6 months
      datasets: [{
        data: Object.keys(stats.monthlyActivity).sort().slice(-6).map(month => 
          stats.monthlyActivity[month] || 0
        )
      }]
    };

    // Weekly activity chart data
    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const weeklyActivityData = {
      labels: weekDays,
      datasets: [{
        data: weekDays.map((_, index) => stats.weeklyActivity[index] || 0)
      }]
    };

    // Hourly activity chart data
    const hourlyActivityData = {
      labels: Array.from({length: 24}, (_, i) => `${i}:00`),
      datasets: [{
        data: Array.from({length: 24}, (_, i) => stats.hourlyActivity[i] || 0)
      }]
    };

    // Conversation length distribution
    const lengthBuckets = { '1': 0, '2-5': 0, '6-10': 0, '11-20': 0, '21+': 0 };
    stats.conversationLengths.forEach(length => {
      if (length === 1) lengthBuckets['1']++;
      else if (length <= 5) lengthBuckets['2-5']++;
      else if (length <= 10) lengthBuckets['6-10']++;
      else if (length <= 20) lengthBuckets['11-20']++;
      else lengthBuckets['21+']++;
    });

    const conversationLengthDistribution = {
      labels: Object.keys(lengthBuckets),
      datasets: [{
        data: Object.values(lengthBuckets)
      }]
    };

    // Date range
    const allDates = Object.keys(stats.monthlyActivity).sort();
    const dateRange = {
      start: allDates[0] || 'N/A',
      end: allDates[allDates.length - 1] || 'N/A'
    };

    return {
      // Basic stats
      totalMatches: stats.totalMatches,
      totalLikes: stats.totalLikes,
      totalConversations: stats.totalConversations,
      totalMessages: stats.totalMessages,
      deletedMatches: stats.deletedMatches,
      likeWithComments: stats.likeWithComments,
      likeWithoutComments: stats.likeWithoutComments,
      photoLikes: stats.photoLikes,
      promptLikes: stats.promptLikes,

      // Calculated metrics
      matchRate,
      conversationRate,
      responseRate,
      avgMessagesPerConversation: Math.round(avgMessagesPerConversation * 10) / 10,
      longestConversation,
      avgConversationDuration: Math.round(avgConversationDuration * 10) / 10,
      avgMatchToConversationTime: Math.round(avgMatchToConversationTime * 10) / 10,

      // Chart data
      conversationInitiatorData,
      likeInitiatorData,
      sentimentData,
      monthlyActivity: monthlyActivityData,
      weeklyActivity: weeklyActivityData,
      hourlyActivity: hourlyActivityData,
      conversationLengthDistribution,

      // Additional data
      dateRange,
      conversationDetails: stats.conversationDetails,
      
      // Raw stats for further analysis
      rawStats: stats
  }

  getProcessedData() {
    return this.processedData;
  }

  // Helper method to analyze specific aspects
  analyzeConversationPatterns() {
    if (!this.processedData) {
      throw new Error('No processed data available. Call processData first.');
    }

    const conversations = this.processedData.conversationDetails;
    
    // Analyze conversation timing patterns
    const timingPatterns = {
      quickResponders: conversations.filter(c => c.duration < 1).length, // Less than 1 hour
      slowResponders: conversations.filter(c => c.duration > 24).length, // More than 24 hours
      averageFirstMessageDelay: this.processedData.avgMatchToConversationTime
    };

    // Analyze conversation success patterns
    const successPatterns = {
      longConversations: conversations.filter(c => c.messageCount > 10).length,
      shortConversations: conversations.filter(c => c.messageCount <= 3).length,
      positiveConversations: conversations.filter(c => c.sentiment === 'positive').length
    };

    return {
      timingPatterns,
      successPatterns,
      totalAnalyzed: conversations.length
    };
  }

  // Method to get conversation details for drill-down
  getConversationDetails(filters = {}) {
    if (!this.processedData) {
      throw new Error('No processed data available. Call processData first.');
    }

    let conversations = this.processedData.conversationDetails;

    // Apply filters
    if (filters.sentiment) {
      conversations = conversations.filter(c => c.sentiment === filters.sentiment);
    }
    if (filters.minMessages) {
      conversations = conversations.filter(c => c.messageCount >= filters.minMessages);
    }
    if (filters.maxMessages) {
      conversations = conversations.filter(c => c.messageCount <= filters.maxMessages);
    }
    if (filters.initiator) {
      conversations = conversations.filter(c => c.initiator === filters.initiator);
    }

    return conversations;
  }
}
