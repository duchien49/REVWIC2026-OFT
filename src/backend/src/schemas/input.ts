import { z } from 'zod'
import { labConfig } from '../../../../config/lab'

const deviceId = z.string().regex(/^[A-Z][A-Z0-9]{1,9}-[0-9]{2,4}$/)
const kind = z.enum(['AGV', 'Gateway', 'Sensor'])
const zone = z.enum(['A', 'B', 'C'])
const status = z.enum(['active', 'quarantined', 'revoked'])
const version = z.int().positive()
const registration = z.strictObject({ id: deviceId, kind, zone })
export const device = registration.extend({ status, publish: z.boolean(), version: z.int().positive() })

export const operation = z.discriminatedUnion('type', [
  z.strictObject({ type: z.literal('bootstrap') }),
  z.strictObject({ type: z.literal('run'), deviceId, scenario: z.enum(labConfig.scenarios) }),
  z.strictObject({ type: z.literal('fleet'), size: z.literal(labConfig.fleetSizes) }),
  registration.extend({ type: z.literal('register') }),
  z.strictObject({ type: z.literal('status'), deviceId, status, version }),
  z.strictObject({ type: z.literal('policy'), deviceId, publish: z.boolean(), version }),
  z.strictObject({ type: z.literal('ack'), id: z.int().positive() }),
])

export const pageQuery = z.object({
  offset: z.coerce.number().int().min(0).max(1_000_000).default(0),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().max(80).default(''),
})
export const recordQuery = pageQuery.extend({ result: z.enum(['all', 'open', 'closed']).default('all') })
const utcTimestamp = z
  .string()
  .datetime()
  .transform((value) => new Date(value).toISOString())
const runId = z.string().regex(/^[a-f0-9-]{12}$/)
export const runQuery = pageQuery.extend({ runId: runId.optional() })
export const evidenceQuery = z.object({ alertId: z.coerce.number().int().positive() })
export const historyQuery = pageQuery
  .extend({
    result: z.enum(['allow', 'deny', 'all']).default('all'),
    action: z.enum(['all', 'publish', 'connect', 'subscribe']).default('all'),
    deviceId: deviceId.optional(),
    runId: runId.optional(),
    from: utcTimestamp.optional(),
    to: utcTimestamp.optional(),
  })
  .superRefine((query, context) => {
    if (Boolean(query.from) !== Boolean(query.to)) {
      context.addIssue({ code: 'custom', message: 'Cần cung cấp đồng thời from và to.', path: ['from'] })
    }
    if (query.from && query.to && query.from > query.to) {
      context.addIssue({ code: 'custom', message: 'from phải trước hoặc bằng to.', path: ['from'] })
    }
  })
