export function getRateLimitKey(socketId) {
  return `rate-limiting:${socketId}`;
}