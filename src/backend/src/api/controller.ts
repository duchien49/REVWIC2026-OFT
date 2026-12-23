import { LabError, verifyRequest } from '../middleware/local'
import { Repository } from '../repositories/repository'
import { evidenceQuery, historyQuery, operation, recordQuery, runQuery } from '../schemas/input'
import { Lab } from '../services/lab'
import { resolve } from 'node:path'

const runtime = globalThis as typeof globalThis & { cellGuard?: Lab }

function currentLab(): Lab {
  const path =
    process.env.CELLGUARD_DB ||
    resolve(process.env.npm_config_local_prefix || process.cwd(), 'cellguard.sqlite3')
  return (runtime.cellGuard ??= new Lab(new Repository(path)))
}

const targets = {
  bootstrap: 'lab',
  run: 'lab',
  fleet: 'lab',
  register: 'devices',
  status: 'devices',
  policy: 'policies',
  ack: 'alerts',
}

async function action(request: Request, path: string): Promise<Response> {
  const text = await request.text()
  if (text.length > 2048) throw new LabError(413, 'Yêu cầu quá lớn.')
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    throw new LabError(400, 'JSON không hợp lệ.')
  }
  const input = operation.safeParse(data)
  if (!input.success || path !== `/api/${targets[input.data.type]}`)
    throw new LabError(422, 'Thông tin thiết bị hoặc kịch bản không hợp lệ.')
  return Response.json(await currentLab().execute(input.data))
}

function read(url: URL): Response {
  const { pathname: path, searchParams: query } = url
  const lab = currentLab()
  const { store } = lab
  if (path === '/health') return Response.json(lab.health())
  if (path === '/api/evidence') {
    const input = evidenceQuery.safeParse(Object.fromEntries(query))
    if (!input.success) throw new LabError(400, 'Mã cảnh báo không hợp lệ.')
    return Response.json(store.evidence(input.data.alertId))
  }
  if (path === '/api/runs') {
    const input = runQuery.safeParse(Object.fromEntries(query))
    if (!input.success) throw new LabError(400, 'Bộ lọc lượt chạy không hợp lệ.')
    const { runId, offset, limit } = input.data
    if (!runId) return Response.json(store.runPage(offset, limit))
    const detail = store.detail(runId)
    return Response.json(
      detail,
      query.get('view') === 'export'
        ? { headers: { 'Content-Disposition': `attachment; filename="run-${runId}.json"` } }
        : undefined,
    )
  }
  if (path === '/api/lab') {
    if (query.get('view') === 'export')
      return Response.json(store.export(), {
        headers: { 'Content-Disposition': 'attachment; filename="cellguard-lab.json"' },
      })
    return Response.json(store.overview())
  }
  if (path === '/api/decisions') {
    const input = historyQuery.safeParse(Object.fromEntries(query))
    if (!input.success) throw new LabError(400, 'Bộ lọc không hợp lệ.')
    const { offset, result, search, action, limit, deviceId, runId, from, to } = input.data
    return Response.json(store.history(offset, result, search, action, limit, deviceId, runId, from, to))
  }
  const input = recordQuery.safeParse(Object.fromEntries(query))
  if (!input.success) throw new LabError(400, 'Bộ lọc không hợp lệ.')
  const { offset, limit, result, search } = input.data
  if (path === '/api/devices') {
    const list = store.devices().filter((d) => d.id.includes(search.toUpperCase()))
    return Response.json({ items: list.slice(offset, offset + limit), total: list.length })
  }
  if (path === '/api/alerts' || path === '/api/audit') {
    return Response.json(
      store.records(path === '/api/alerts' ? 'alerts' : 'audit', offset, limit, result, search),
    )
  }
  throw new LabError(404, 'Không tìm thấy tài nguyên.')
}

export async function handle(request: Request): Promise<Response> {
  try {
    verifyRequest(request)
    const url = new URL(request.url)
    const response = request.method === 'POST' ? await action(request, url.pathname) : read(url)
    response.headers.set('Cache-Control', 'no-store')
    return response
  } catch (error) {
    if (error instanceof LabError) return Response.json({ error: error.message }, { status: error.status })
    console.error('CellGuard lab failure', error instanceof Error ? error.name : 'unknown')
    return Response.json(
      { error: 'Không thể hoàn thành lượt chạy. Kiểm tra MQTT và SQLite trên máy.' },
      { status: 503 },
    )
  }
}
