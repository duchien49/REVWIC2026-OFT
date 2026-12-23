import type {
  Alert,
  Evidence,
  History,
  Operation,
  Overview,
  ResponseData,
  RunRecord,
  RunDetail,
} from '../../../backend/src/dto/contracts'

async function request<T>(query: string, command?: Operation, signal?: AbortSignal): Promise<T> {
  const timeout = AbortSignal.timeout(15000)
  const res = await fetch(query, {
    cache: 'no-store',
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    ...(command
      ? {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-CellGuard': 'lab' },
          body: JSON.stringify(command),
        }
      : {}),
  })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(data.error || `HTTP ${res.status}`)
  }
  return res.json()
}

const routes = {
  bootstrap: 'lab',
  run: 'lab',
  fleet: 'lab',
  register: 'devices',
  status: 'devices',
  policy: 'policies',
  ack: 'alerts',
}
export const api = {
  run: (command: Operation): Promise<ResponseData> => request(`/api/${routes[command.type]}`, command),
  overview: (): Promise<Overview> => request('/api/lab'),
  health: (): Promise<{ storage: string; api: string; broker: string }> => request('/health'),
  alerts: (query: URLSearchParams, signal: AbortSignal): Promise<{ items: Alert[]; total: number }> =>
    request(`/api/alerts?${query}`, undefined, signal),
  history: (query: URLSearchParams, signal?: AbortSignal): Promise<History> =>
    request(`/api/decisions?${query}`, undefined, signal),
  evidence: (id: number, signal: AbortSignal): Promise<Evidence> =>
    request(`/api/evidence?alertId=${id}`, undefined, signal),
  runs: (offset: number, signal: AbortSignal): Promise<{ items: RunRecord[]; total: number }> =>
    request(`/api/runs?limit=10&offset=${offset}`, undefined, signal),
  runDetail: (id: string, signal: AbortSignal): Promise<RunDetail> =>
    request(`/api/runs?runId=${encodeURIComponent(id)}`, undefined, signal),
}
