import { useCallback, useEffect, useRef, useState } from 'react'
import type { Operation, Overview, ResponseData } from '../../../backend/src/dto/contracts'
import { api } from '../services/api'

const offline = 'Mất kết nối. Dữ liệu có thể đã cũ.'

export function useLab() {
  const [data, setData] = useState<Overview>()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const lock = useRef(false)
  const revision = useRef(0)
  const execute = useCallback(async (op: Operation): Promise<ResponseData | undefined> => {
    if (lock.current) return
    lock.current = true
    const turn = ++revision.current
    setBusy(true)
    setError('')
    try {
      const response = await api.run(op)
      setData(response.overview)
      return response
    } catch (e) {
      if (turn === revision.current) setError(e instanceof Error ? e.message : 'Không thể kết nối tới lab.')
    } finally {
      lock.current = false
      setBusy(false)
    }
  }, [])

  useEffect(() => {
    void execute({ type: 'bootstrap' })
    const refresh = async () => {
      if (lock.current || document.hidden) return
      const turn = ++revision.current
      try {
        const snapshot = await api.overview()
        if (turn === revision.current) {
          setData(snapshot)
          setError((previous) => (previous === offline ? '' : previous))
        }
      } catch {
        if (turn === revision.current) setError(offline)
      }
    }
    const interval = setInterval(refresh, 8000)
    return () => clearInterval(interval)
  }, [execute])
  function clearError() {
    revision.current++
    setError((previous) => (previous === offline ? previous : ''))
  }
  return { data, busy, execute, error, clearError, disconnected: error === offline }
}
