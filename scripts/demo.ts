import { Lab } from '../src/backend/src/services/lab'
import { Repository } from '../src/backend/src/repositories/repository'
import { operation } from '../src/backend/src/schemas/input'

const value = process.argv[2] ?? '30'
const command = operation.parse(
  /^\d+$/.test(value)
    ? { type: 'fleet', size: Number(value) }
    : { type: 'run', scenario: value, deviceId: process.argv[3] ?? 'AGV-01' },
)
const store = new Repository(':memory:')
try {
  const { events, overview, run } = await new Lab(store).execute(command)
  process.stdout.write(
    JSON.stringify({ source: 'synthetic-loopback', run, stats: overview.stats, events }, null, 2) + '\n',
  )
} finally {
  store.close()
}
