const redis = require('redis');
const logger = require('./logger');

let client = null;
let isConnected = false;

const connect = async () => {
  try {
    client = redis.createClient({
      url: process.env.REDIS_URL || 'redis://localhost:6379',
    });

client.on('error', (err) => {
  if (isConnected) {
    logger.warn(`Redis error: ${err.message} — caching disabled`);
  }
  isConnected = false;
});

    client.on('connect', () => {
      logger.info('Redis connected — caching enabled');
      isConnected = true;
    });
    client.on('reconnecting', () => {
  // Silent reconnect
});

    client.on('end', () => {
      isConnected = false;
    });

    await client.connect();
  } catch (err) {
    logger.warn(`Redis not available: ${err.message} — app will run without cache`);
    isConnected = false;
  }
};

// GET from cache
const get = async (key) => {
  if (!isConnected || !client) return null;
  try {
    const data = await client.get(key);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
};

// SET in cache with TTL (seconds)
const set = async (key, value, ttlSeconds = 60) => {
  if (!isConnected || !client) return;
  try {
    await client.setEx(key, ttlSeconds, JSON.stringify(value));
  } catch {
    // Silent fail — cache is optional
  }
};

// DELETE from cache
const del = async (key) => {
  if (!isConnected || !client) return;
  try {
    await client.del(key);
  } catch {}
};

// DELETE keys matching pattern
const delPattern = async (pattern) => {
  if (!isConnected || !client) return;
  try {
    const keys = await client.keys(pattern);
    if (keys.length > 0) await client.del(keys);
  } catch {}
};

const isAvailable = () => isConnected;

module.exports = { connect, get, set, del, delPattern, isAvailable };
