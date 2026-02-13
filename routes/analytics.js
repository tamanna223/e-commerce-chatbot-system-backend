const express = require('express');
const analyticsService = require('../services/analyticsService');

const router = express.Router();

router.get('/', (req, res) => {
  try {
    const analytics = analyticsService.getAnalytics();
    
    res.json({
      ...analytics,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('Analytics API Error:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to retrieve analytics data'
    });
  }
});

router.get('/session/:sessionId', (req, res) => {
  try {
    const { sessionId } = req.params;
    const sessionAnalytics = analyticsService.getSessionAnalytics(sessionId);
    
    if (!sessionAnalytics) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Session not found'
      });
    }
    
    res.json({
      ...sessionAnalytics,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('Session Analytics Error:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to retrieve session analytics'
    });
  }
});

router.delete('/reset', (req, res) => {
  try {
    analyticsService.resetAnalytics();
    
    res.json({
      message: 'Analytics data reset successfully',
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('Analytics Reset Error:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to reset analytics data'
    });
  }
});

router.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    service: 'analytics-api',
    timestamp: new Date().toISOString() 
  });
});

module.exports = router;
