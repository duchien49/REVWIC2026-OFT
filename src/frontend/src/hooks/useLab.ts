import { useCallback, useEffect, useRef, useState } from 'react'
import type { Operation, Overview } from '../../../backend/src/dto/contracts'
import { api } from '../services/api'
import type { Actions } from '../types/ui'

interface Snapshot {
  data: Overview
  lastSyncedAt: string
}

interface LabState extends Pick<Actions, 'busy' | 'execute'>, Partial<Snapshot> {
  disconnected: boolean
  error: string
  success: string
  clearError: () => void
  clearSuccess: () => void
}

function actionLabel(op: Operation): string {
  switch (op.type) {
    case 'policy':
      return `${op.publish ? 'bật' : 'tắt'} quyền gửi của ${op.deviceId}`
    case 'status':
      if (op.status === 'active') return `khôi phục ${op.deviceId}`
      if (op.status === 'revoked') return `thu hồi quyền kết nối của ${op.deviceId}`
      return `cách ly ${op.deviceId}`
    case 'ack':
      return `xác nhận cảnh báo #${op.id}`
    case 'register':
      return `đăng ký thiết bị ${op.id}`
    case 'run':
      return `chạy kịch bản cho ${op.deviceId}`
    case 'fleet':
      return `chạy đội xe ${op.size} thiết bị`
    case 'bootstrap':
      return ''
  }
}

function successMessage(op: Operation, data: Overview): string {
  if (op.type === 'bootstrap' || op.type === 'run' || op.type === 'fleet') return ''
  const message = `Đã ${actionLabel(op)}`
  if (op.type === 'ack') {
    const alert = data.alerts.find((item) => item.id === op.id)
    return alert ? `${message} cho ${alert.deviceId}.` : `${message}.`
  }
  if (op.type !== 'status') return `${message}.`
  if (op.status !== 'active') return `${message}. Lần kết nối tiếp theo sẽ bị chặn.`
  const device = data.devices.find((item) => item.id === op.deviceId)
  return device ? `${message}. Quyền gửi đang ${device.publish ? 'bật' : 'tắt'}.` : `${message}.`
}

export function useLab(): LabState {
  const [snapshot, setSnapshot] = useState<Snapshot>()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [disconnected, setDisconnected] = useState(false)
  const mounted = useRef(false)
  const lock = useRef(false)
  const commandRevision = useRef(0)
  const accept = useCallback((data: Overview) => {
    setSnapshot({ data, lastSyncedAt: new Date().toISOString() })
    setDisconnected(false)
  }, [])

  const execute = useCallback<Actions['execute']>(
    async (op) => {
      if (!mounted.current || lock.current) return
      lock.current = true
      commandRevision.current++
      setBusy(true)
      setError('')
      setSuccess('')
      try {
        const response = await api.run(op)
        if (!mounted.current) return
        accept(response.overview)
        setSuccess(successMessage(op, response.overview))
        return response
      } catch (e) {
        if (!mounted.current) return
        const reason = e instanceof Error ? e.message : 'Không thể kết nối tới lab.'
        const action = actionLabel(op)
        setError(action ? `Không thể ${action}. ${reason}` : reason)
      } finally {
        lock.current = false
        if (mounted.current) setBusy(false)
      }
    },
    [accept],
  )

  useEffect(() => {
    mounted.current = true
    void execute({ type: 'bootstrap' })
    return () => {
      mounted.current = false
    }
  }, [execute])

  const initialized = !!snapshot
  useEffect(() => {
    if (!initialized) return
    let polling = false
    let disposed = false
    const refresh = async () => {
      if (disposed || polling || lock.current || document.hidden) return
      polling = true
      // Only a newer command can supersede this GET, not the next timer tick or a dialog change.
      const revision = commandRevision.current
      try {
        const data = await api.overview()
        if (!disposed && revision === commandRevision.current) accept(data)
      } catch {
        if (!disposed && revision === commandRevision.current) setDisconnected(true)
      } finally {
        polling = false
      }
    }
    const interval = setInterval(refresh, 8000)
    return () => {
      disposed = true
      clearInterval(interval)
    }
  }, [initialized, accept])

  return {
    ...snapshot,
    busy,
    execute,
    disconnected,
    error,
    success,
    clearError: () => setError(''),
    clearSuccess: () => setSuccess(''),
  }
}
