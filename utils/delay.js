const delay = (ms) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

const getRandomDelay = (min = 500, max = 1500) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

module.exports = {
  delay,
  getRandomDelay
};
