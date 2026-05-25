import { Redis } from '@upstash/redis'

type RedisClient = ReturnType<typeof Redis.fromEnv>

const hasUpstashEnv = Boolean(
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
)

const noopRedis = {
  async lpush() { return 0 },
  async ltrim() { return 'OK' },
  async hincrby() { return 0 },
  async hgetall() { return null },
  async lrange() { return [] },
  async flushdb() { return 'OK' },
} as unknown as RedisClient

export const redis: RedisClient = hasUpstashEnv ? Redis.fromEnv() : noopRedis
export const isRedisConfigured = hasUpstashEnv
