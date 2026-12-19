import { test } from 'node:test'
import assert from 'node:assert/strict'
import { handle } from '../../src/api/controller'

process.env.CELLGUARD_DB = ':memory:'
const base = 'http://127.0.0.1:3000'
function send(path: string, command?: unknown): Promise<Response> {
  return handle(
    new Request(`${base}${path}`, {
      method: command ? 'POST' : 'GET',
      headers: {
        host: '127.0.0.1:3000',
        origin: base,
        'x-cellguard': 'lab',
        'content-type': 'application/json',
      },
      body: command ? JSON.stringify(command) : undefined,
    }),
  )
}

test('Next handlers: health, bootstrap once, filters and event trace', async () => {
  assert.equal((await (await send('/health')).json()).storage, 'ok')
  const first = await (await send('/api/lab', { type: 'bootstrap' })).json()
  assert.equal(first.events.length, 65)
  assert.equal((await (await send('/api/lab', { type: 'bootstrap' })).json()).events.length, 0)
  const {
    items: [alert],
  } = await (await send('/api/alerts?result=open')).json()
  const history = await (await send(`/api/decisions?search=${alert.runId}&action=publish`)).json()
  assert.equal(history.total, 34)
  assert.equal((await (await send('/api/decisions?result=deny&search=zone-x')).json()).total, 1)
  assert.equal((await send('/api/decisions?offset=-1')).status, 400)
  assert.equal((await send('/api/devices?limit=50000')).status, 400)
  assert.equal((await (await send('/api/devices?search=agv-01')).json()).total, 1)
  assert.equal(
    (await send('/api/policies', { type: 'status', deviceId: 'AGV-01', status: 'revoked', version: 1 }))
      .status,
    422,
  )
  assert.equal(
    (await send('/api/devices', { type: 'status', deviceId: 'AGV-01', status: 'quarantined', version: 1 }))
      .status,
    200,
  )
  assert.equal((await (await send('/api/audit')).json()).total, 1)
  assert.equal((await send('/api/alerts', { type: 'ack', id: alert.id })).status, 200)
  assert.equal((await (await send('/api/alerts?result=open')).json()).total, 0)
  assert.equal((await send('/api/unknown')).status, 404)
})

test('Failed writes return actionable HTTP errors and do not alter device state', async () => {
  assert.equal((await send('/api/lab', { type: 'run', scenario: 'normal', deviceId: 'GW-88' })).status, 404)
  assert.equal(
    (await send('/api/devices', { type: 'register', id: 'AGV-88', kind: 'AGV', zone: 'A' })).status,
    409,
  )
  assert.equal(
    (await send('/api/policies', { type: 'policy', deviceId: 'AGV-02', version: 1, publish: true })).status,
    409,
  )
  assert.equal((await send('/api/lab', { type: 'fleet', size: 101 })).status, 422)
  assert.equal((await send('/api/alerts', { type: 'ack', id: 1000000 })).status, 404)
  const exportData = await send('/api/lab?view=export')
  assert.match(exportData.headers.get('content-disposition') ?? '', /cellguard-lab.json/)
  assert.equal((await exportData.json()).devices.length, 30)
})
