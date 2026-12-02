const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;
const requestLog = new Map();

/**
 * Simple in-memory sliding-window rate limiter for contact submissions.
 */
export function contactRateLimiter(req, res, next) {
  const key = req.ip || req.socket?.remoteAddress || 'unknown';
  const now = Date.now();
  const timestamps = (requestLog.get(key) || []).filter((ts) => now - ts < WINDOW_MS);

  if (timestamps.length >= MAX_REQUESTS) {
    return res.status(429).json({
      success: false,
      error: 'Too many messages sent recently. Please try again in a few minutes.',
    });
  }

  timestamps.push(now);
  requestLog.set(key, timestamps);
  return next();
}
