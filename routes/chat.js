const express = require('express');
const { processMessage } = require('../services/chatService');
const analyticsService = require('../services/analyticsService');

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { message, sessionId } = req.body;
    
    if (!message) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Message field is required'
      });
    }
    
    if (!sessionId) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Session ID is required'
      });
    }
    
    analyticsService.trackMessage(sessionId, message, true);
    
    const result = await processMessage(message, sessionId);
    
    analyticsService.trackMessage(sessionId, result.reply, false);
    
    res.json({
      reply: result.reply,
      sessionId: result.sessionId,
      timestamp: result.timestamp
    });
    
  } catch (error) {
    console.error('Chat API Error:', error);
    
    if (error.message.includes('Invalid message format') || 
        error.message.includes('empty') || 
        error.message.includes('too long')) {
      return res.status(400).json({
        error: 'Bad Request',
        message: error.message
      });
    }
    
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'An error occurred while processing your message. Please try again.'
    });
  }
});

router.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    service: 'chat-api',
    timestamp: new Date().toISOString() 
  });
});

module.exports = router;
