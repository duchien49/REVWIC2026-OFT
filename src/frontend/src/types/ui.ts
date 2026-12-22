import type { Alert, Decision, Operation, ResponseData, RunRecord } from '../../../backend/src/dto/contracts'

export type Page = 'overview' | 'devices' | 'alerts' | 'history' | 'metrics'
export type Dialog =
  | { kind: 'device'; id: string }
  | { kind: 'events'; events: Decision[]; run?: RunRecord }
  | { kind: 'run'; id: string }
  | { kind: 'evidence'; alert: Alert }
  | { kind: 'register' | 'map' | 'about' }
export interface Actions {
  busy: boolean
  execute: (op: Operation) => Promise<ResponseData | undefined>
  open: (dialog: Dialog) => void
}
