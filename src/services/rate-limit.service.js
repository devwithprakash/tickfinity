import { redis } from "../redis-connection.js";
import { RATE_LIMIT_TIME } from "../config/constants.js";
import { getRateLimitKey } from "../utils/redis-keys.js";

export async function canPerformAction(socketId) {
  const key = getRateLimitKey(socketId);

  const lastOperationTime = await redis.get(key);

  if (!lastOperationTime) {
    return true;
  }

  const timeElapsed = Date.now() - Number(lastOperationTime);

  return timeElapsed >= RATE_LIMIT_TIME;
}

export async function updateRateLimit(socketId) {
  const key = getRateLimitKey(socketId);

  console.log("Key is ", key)

  await redis.set(key, Date.now());
}
