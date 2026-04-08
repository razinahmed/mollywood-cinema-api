import { createClient, RedisClientType } from 'redis';
import dotenv from 'dotenv';

dotenv.config();

let redisClient: RedisClientType;

const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';
const DEFAULT_TTL = 3600; // 1 hour

export async function initCache(): Promise<void> {
  try {
    redisClient = createClient({ url: REDIS_URL });

    redisClient.on('error', (err) => console.warn('Redis Client Error:', err));
    redisClient.on('connect', () => console.log('Connected to Redis'));

    await redisClient.connect();
  } catch (error) {
    console.warn('Redis connection failed, running without cache:', error);
  }
}

export async function getFromCache<T>(key: string): Promise<T | null> {
  if (!redisClient?.isOpen) return null;

  try {
    const data = await redisClient.get(key);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export async function setCache(key: string, data: unknown, ttl: number = DEFAULT_TTL): Promise<void> {
  if (!redisClient?.isOpen) return;

  try {
    await redisClient.setEx(key, ttl, JSON.stringify(data));
  } catch (error) {
    console.warn('Cache write failed:', error);
  }
}

export async function invalidateCache(pattern: string): Promise<void> {
  if (!redisClient?.isOpen) return;

  try {
    const keys = await redisClient.keys(pattern);
    if (keys.length > 0) {
      await redisClient.del(keys);
    }
  } catch (error) {
    console.warn('Cache invalidation failed:', error);
  }
}
