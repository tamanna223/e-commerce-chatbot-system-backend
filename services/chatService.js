const { getRandomDelay } = require('../utils/delay');

const productDatabase = {
  shirts: {
    office: [
      { name: "Formal Dress Shirt", price: "₹1,299", link: "#product/formal-shirt", description: "Premium cotton dress shirt perfect for office meetings" },
      { name: "Office Polo Shirt", price: "₹899", link: "#product/polo-shirt", description: "Comfortable polo shirt for business casual" },
      { name: "Business Suit", price: "₹4,999", link: "#product/business-suit", description: "Complete business suit with jacket and trousers" }
    ],
    casual: [
      { name: "Casual T-Shirt", price: "₹499", link: "#product/casual-tshirt", description: "Soft cotton t-shirt perfect for weekends" }
    ]
  },
  shoes: {
    formal: [
      { name: "Formal Oxford Shoes", price: "₹2,499", link: "#product/oxford-shoes", description: "Classic leather oxford shoes for professional look" }
    ],
    casual: [
      { name: "Running Shoes", price: "₹1,899", link: "#product/running-shoes", description: "Comfortable running shoes with advanced cushioning" },
      { name: "Casual Sneakers", price: "₹1,299", link: "#product/casual-sneakers", description: "Trendy sneakers for everyday comfort" }
    ]
  },
  accessories: [
    { name: "Silk Tie", price: "₹699", link: "#product/silk-tie", description: "Elegant silk tie for formal wear" },
    { name: "Leather Watch", price: "₹3,499", link: "#product/leather-watch", description: "Classic leather strap watch" }
  ],
  jeans: [
    { name: "Slim Fit Jeans", price: "₹1,299", link: "#product/slim-jeans", description: "Modern slim fit jeans with stretch comfort" }
  ],
  dresses: [
    { name: "Formal Dress", price: "₹2,799", link: "#product/formal-dress", description: "Elegant formal dress for business meetings" }
  ],
  blazers: [
    { name: "Casual Blazer", price: "₹2,199", link: "#product/casual-blazer", description: "Stylish blazer for smart casual occasions" }
  ]
};

const generateProductResponse = (category, occasion = null) => {
  let products = [];
  
  if (category === 'shirts') {
    if (occasion && (occasion.includes('office') || occasion.includes('work') || occasion.includes('formal'))) {
      products = productDatabase.shirts.office;
    } else if (occasion && (occasion.includes('casual') || occasion.includes('weekend'))) {
      products = productDatabase.shirts.casual;
    } else {
      products = [...productDatabase.shirts.office, ...productDatabase.shirts.casual];
    }
  } else if (category === 'shoes') {
    if (occasion && (occasion.includes('office') || occasion.includes('formal') || occasion.includes('work'))) {
      products = productDatabase.shoes.formal;
    } else {
      products = [...productDatabase.shoes.formal, ...productDatabase.shoes.casual];
    }
  } else if (productDatabase[category]) {
    products = productDatabase[category];
  }
  
  if (products.length === 0) {
    return "I don't have specific products for that category. Would you like me to show you our shirts, shoes, or accessories instead?";
  }
  
  let response = `Here are some great ${category} options:\n\n`;
  
  products.slice(0, 3).forEach((product, index) => {
    response += `${index + 1}. ${product.name} - ${product.price}\n`;
    response += `   ${product.description}\n`;
    response += `   🔗 View: ${product.link}\n\n`;
  });
  
  response += `Would you like more details about any of these ${category}?`;
  
  return response;
};

const priceResponses = {
  under: {
    500: "Under ₹500, you can find:\n• Casual T-Shirt - ₹499 [View](#product/casual-tshirt)\n• Silk Tie - ₹699 [View](#product/silk-tie)\n\nGreat budget options for casual wear!",
    1000: "Under ₹1000, we have:\n• Casual T-Shirt - ₹499 [View](#product/casual-tshirt)\n• Office Polo Shirt - ₹899 [View](#product/polo-shirt)\n• Silk Tie - ₹699 [View](#product/silk-tie)\n• Slim Fit Jeans - ₹1,299 [View](#product/slim-jeans)\n• Casual Sneakers - ₹1,299 [View](#product/casual-sneakers)\n\nPerfect for casual and office wear!",
    2000: "Under ₹2000 gives you more options:\n• Formal Dress Shirt - ₹1,299 [View](#product/formal-shirt)\n• Running Shoes - ₹1,899 [View](#product/running-shoes)\n• Casual Sneakers - ₹1,299 [View](#product/casual-sneakers)\n• Slim Fit Jeans - ₹1,299 [View](#product/slim-jeans)\n• Casual Blazer - ₹2,199 [View](#product/casual-blazer)\n\nGreat value for quality items!",
    3000: "Under ₹3000 opens up premium options:\n• Formal Oxford Shoes - ₹2,499 [View](#product/oxford-shoes)\n• Casual Blazer - ₹2,199 [View](#product/casual-blazer)\n• Formal Dress - ₹2,799 [View](#product/formal-dress)\n• Leather Watch - ₹3,499 [View](#product/leather-watch)\n\nExcellent choices for professional wear!"
  }
};

const generateResponse = (message, conversationHistory = []) => {
  const lowerMessage = message.toLowerCase();
  
  // Check for occasion + product combinations
  if (lowerMessage.includes('shirt') && (lowerMessage.includes('office') || lowerMessage.includes('work'))) {
    return generateProductResponse('shirts', 'office');
  }
  
  if (lowerMessage.includes('shirt') && (lowerMessage.includes('casual') || lowerMessage.includes('weekend'))) {
    return generateProductResponse('shirts', 'casual');
  }
  
  if (lowerMessage.includes('shoes') && (lowerMessage.includes('office') || lowerMessage.includes('formal') || lowerMessage.includes('work'))) {
    return generateProductResponse('shoes', 'formal');
  }
  
  // Product-specific responses
  if (lowerMessage.includes('shirt')) {
    return generateProductResponse('shirts');
  }
  
  if (lowerMessage.includes('shoes')) {
    return generateProductResponse('shoes');
  }
  
  if (lowerMessage.includes('jean')) {
    return generateProductResponse('jeans');
  }
  
  if (lowerMessage.includes('dress')) {
    return generateProductResponse('dresses');
  }
  
  if (lowerMessage.includes('blazer')) {
    return generateProductResponse('blazers');
  }
  
  if (lowerMessage.includes('accessories') || lowerMessage.includes('tie') || lowerMessage.includes('watch')) {
    return generateProductResponse('accessories');
  }
  
  // Price range responses
  if (lowerMessage.includes('under') || lowerMessage.includes('below') || lowerMessage.includes('less than')) {
    const priceMatch = message.match(/\d+/);
    if (priceMatch) {
      const price = parseInt(priceMatch[0]);
      
      if (price <= 500) {
        return priceResponses.under[500];
      } else if (price <= 1000) {
        return priceResponses.under[1000];
      } else if (price <= 2000) {
        return priceResponses.under[2000];
      } else if (price <= 3000) {
        return priceResponses.under[3000];
      } else {
        return `Under ₹${price}! That gives you access to our entire collection including premium business suits and accessories. What specific product are you interested in?`;
      }
    }
  }
  
  if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('how much')) {
    return `Our prices in Indian Rupees:\n\n💰 Budget (Under ₹1000):\n• T-Shirts - ₹499\n• Polo Shirts - ₹899\n• Ties - ₹699\n\n💼 Mid-Range (₹1000-₹2500):\n• Dress Shirts - ₹1,299\n• Jeans - ₹1,299\n• Sneakers - ₹1,299\n• Running Shoes - ₹1,899\n• Oxford Shoes - ₹2,499\n\n🏢 Premium (₹2500+):\n• Blazers - ₹2,199\n• Formal Dresses - ₹2,799\n• Watches - ₹3,499\n• Business Suits - ₹4,999\n\nWhat's your budget range?`;
  }
  
  // Greeting responses
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return "Hello! 👋 I'm your shopping assistant. I can help you find:\n\n👔 Office wear (shirts, suits, shoes)\n🎽 Casual wear (t-shirts, jeans, sneakers)\n⌚ Accessories (watches, ties)\n💰 Price-based recommendations\n\nWhat are you looking for today?";
  }
  
  if (lowerMessage.includes('help') || lowerMessage.includes('what can you do')) {
    return "I can help you with:\n\n🔍 **Product Search**: 'show me shirts for office'\n💰 **Budget Shopping**: 'shoes under 2000'\n🏷️ **Category Browse**: 'show me accessories'\n📊 **Price Info**: 'how much are dress shirts'\n🔗 **Product Links**: Get direct links to products\n\nTry asking: 'office shirt under 1500' or 'casual shoes'";
  }
  
  if (lowerMessage.includes('thank')) {
    return "You're welcome! 😊 Is there anything else I can help you with today?";
  }
  
  if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye')) {
    return "Thank you for visiting! 👋 Feel free to come back if you need more help. Happy shopping! 🛍️";
  }
  
  // Context-aware follow-ups
  if (conversationHistory.length > 0) {
    const lastMessage = conversationHistory[conversationHistory.length - 1];
    if (lastMessage.sender === 'bot' && lastMessage.text.includes('Would you like more details')) {
      if (lowerMessage.includes('yes') || lowerMessage.includes('sure') || lowerMessage.includes('details')) {
        return "Great! I can provide more specific information about:\n\n• Material and fabric details\n• Size and fit information\n• Care instructions\n• Return policy\n• Similar products\n\nWhat would you like to know more about?";
      }
    }
  }
  
  // Fallback responses
  const fallbackResponses = [
    "I'd be happy to help you! You can ask me about:\n\n👔 Shirts (office/casual)\n👟 Shoes (formal/casual)\n👖 Jeans\n👗 Dresses\n⌚ Accessories\n\nOr tell me your budget like 'shirts under 1000'. What interests you?",
    "I can assist you with product recommendations! Try asking:\n\n• 'show me office shirts'\n• 'shoes under 2000'\n• 'casual wear'\n• 'accessories for men'\n\nWhat would you like to explore?",
    "Let me help you find the perfect product! I know about our collection of shirts, shoes, jeans, dresses, and accessories. What catches your interest?",
    "I'm here to help with your shopping needs! You can ask about specific products, price ranges, or get recommendations. What are you looking for today?"
  ];
  
  return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
};

const processMessage = async (message, sessionId, conversationHistory = []) => {
  if (!message || typeof message !== 'string') {
    throw new Error('Invalid message format');
  }
  
  const trimmedMessage = message.trim();
  if (trimmedMessage.length === 0) {
    throw new Error('Message cannot be empty');
  }
  
  if (trimmedMessage.length > 1000) {
    throw new Error('Message too long (max 1000 characters)');
  }
  
  await getRandomDelay(500, 1500);
  
  const reply = generateResponse(trimmedMessage, conversationHistory);
  
  return {
    reply,
    sessionId,
    timestamp: new Date().toISOString(),
    processedMessage: trimmedMessage
  };
};

module.exports = {
  processMessage,
  generateResponse
};
