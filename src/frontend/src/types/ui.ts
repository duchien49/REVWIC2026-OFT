import type { Decision, Operation, ResponseData } from '../../../backend/src/dto/contracts'

export type Page = 'overview' | 'devices' | 'alerts' | 'history' | 'metrics'
export type Dialog =
  | { kind: 'device'; id: string }
  | { kind: 'events'; events: Decision[] }
  | { kind: 'evidence'; deviceId: string; runId: string }
  | { kind: 'register' | 'map' | 'about' }
export interface Actions {
  busy: boolean
  execute: (op: Operation) => Promise<ResponseData | undefined>
  open: (dialog: Dialog) => void
}
