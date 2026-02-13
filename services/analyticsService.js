const { v4: uuidv4 } = require('uuid');

class AnalyticsService {
  constructor() {
    this.sessions = new Map();
    this.messageCount = 0;
    this.sessionCount = 0;
  }

  trackMessage(sessionId, message, isUserMessage = true) {
    const now = new Date().toISOString();
    
    if (!this.sessions.has(sessionId)) {
      this.sessions.set(sessionId, {
        id: sessionId,
        startTime: now,
        lastActivity: now,
        messageCount: 0,
        userMessages: 0,
        botMessages: 0
      });
      this.sessionCount++;
    }
    
    const session = this.sessions.get(sessionId);
    session.lastActivity = now;
    session.messageCount++;
    
    if (isUserMessage) {
      session.userMessages++;
    } else {
      session.botMessages++;
    }
    
    this.messageCount++;
    
    return {
      sessionId,
      timestamp: now,
      totalMessages: this.messageCount,
      sessionMessageCount: session.messageCount
    };
  }

  getAnalytics() {
    const activeSessions = Array.from(this.sessions.values()).filter(
      session => {
        const lastActivity = new Date(session.lastActivity);
        const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000);
        return lastActivity > thirtyMinutesAgo;
      }
    );

    return {
      totalMessages: this.messageCount,
      totalSessions: this.sessionCount,
      activeSessions: activeSessions.length,
      averageMessagesPerSession: this.sessionCount > 0 ? 
        Math.round(this.messageCount / this.sessionCount * 100) / 100 : 0,
      sessionDetails: Array.from(this.sessions.values()).map(session => ({
        id: session.id,
        startTime: session.startTime,
        lastActivity: session.lastActivity,
        messageCount: session.messageCount,
        userMessages: session.userMessages,
        botMessages: session.botMessages,
        duration: this.calculateSessionDuration(session.startTime, session.lastActivity)
      }))
    };
  }

  calculateSessionDuration(startTime, lastActivity) {
    const start = new Date(startTime);
    const end = new Date(lastActivity);
    const durationMs = end - start;
    
    const minutes = Math.floor(durationMs / 60000);
    const seconds = Math.floor((durationMs % 60000) / 1000);
    
    return `${minutes}m ${seconds}s`;
  }

  resetAnalytics() {
    this.sessions.clear();
    this.messageCount = 0;
    this.sessionCount = 0;
  }

  getSessionAnalytics(sessionId) {
    const session = this.sessions.get(sessionId);
    if (!session) {
      return null;
    }
    
    return {
      sessionId: session.id,
      startTime: session.startTime,
      lastActivity: session.lastActivity,
      messageCount: session.messageCount,
      userMessages: session.userMessages,
      botMessages: session.botMessages,
      duration: this.calculateSessionDuration(session.startTime, session.lastActivity)
    };
  }
}

module.exports = new AnalyticsService();
