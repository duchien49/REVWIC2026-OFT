export const labConfig = {
  threshold: 5,
  windowMs: 3000,
  burstSize: 8,
  fleetSizes: [30, 50, 100],
  scenarios: ['normal', 'unknown', 'invalid', 'wrong_topic', 'subscribe', 'burst', 'recovery'],
} as const
