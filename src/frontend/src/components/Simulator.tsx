import { useState } from 'react'
import { Cpu, Play, RadioTower, SlidersHorizontal } from 'lucide-react'
import { labConfig } from '../../../../config/lab'
import type { Device, Scenario } from '../../../backend/src/dto/contracts'
import { scenarioLabels } from '../entities/labels'
import type { Actions } from '../types/ui'

interface SimulatorProps extends Actions {
  devices: Device[]
  selected: string
  select: (id: string) => void
}

export function Simulator({ devices, selected, select, busy, open, execute }: SimulatorProps) {
  const [fleet, setFleet] = useState(false)
  const [size, setSize] = useState<(typeof labConfig.fleetSizes)[number]>(30)
  const [scenario, setScenario] = useState<Scenario>('normal')
  async function run() {
    const response = await execute(
      fleet ? { type: 'fleet', size } : { type: 'run', deviceId: selected, scenario },
    )
    if (response) open({ kind: 'events', events: response.events, run: response.run })
  }
  return (
    <section className="panel simulator">
      <h2>
        <SlidersHorizontal />
        Mô phỏng MQTT
      </h2>
      <div className="tabs">
        <button aria-pressed={!fleet} onClick={() => setFleet(false)}>
          Một thiết bị
        </button>
        <button aria-pressed={fleet} onClick={() => setFleet(true)}>
          Đội xe
        </button>
      </div>
      {fleet ? (
        <>
          <label>
            Số client MQTT
            <select value={size} onChange={(e) => setSize(Number(e.target.value) as typeof size)}>
              {labConfig.fleetSizes.map((n) => (
                <option key={n} value={n}>
                  {n} xe AGV
                </option>
              ))}
            </select>
          </label>
          <p className="muted">
            Mỗi xe mở một phiên riêng và gửi một bản tin vào topic được cấp. Xe mẫu chưa có sẽ được đăng ký tự
            động.
          </p>
        </>
      ) : (
        <>
          <label>
            Thiết bị
            <div className="field">
              <Cpu />
              <select
                value={scenario === 'unknown' ? 'UNREGISTERED' : selected}
                disabled={scenario === 'unknown'}
                onChange={(e) => select(e.target.value)}
              >
                {scenario === 'unknown' && <option value="UNREGISTERED">UNREGISTERED</option>}
                {devices.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.id} · Khu {d.zone}
                  </option>
                ))}
              </select>
            </div>
          </label>
          <label>
            Kịch bản
            <div className="field">
              <RadioTower />
              <select value={scenario} onChange={(e) => setScenario(e.target.value as Scenario)}>
                {Object.entries(scenarioLabels).map(([key, name]) => (
                  <option key={key} value={key}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
            {scenario === 'recovery' && (
              <small className="muted">
                8 mẫu sinh cách nhau 1 giây, gửi dồn khi kết nối. Không ngắt mạng thật.
              </small>
            )}
          </label>
        </>
      )}
      <p className="muted">
        Kết nối không cần người duyệt từng lần: broker tự kiểm tra CONNECT, sau đó xét riêng quyền PUBLISH
        hoặc SUBSCRIBE. Kết quả và lý do được ghi trong chi tiết lượt chạy.
      </p>
      <button className="primary" disabled={busy} onClick={run}>
        <Play size={16} fill="currentColor" />
        {busy ? 'Đang chạy…' : fleet ? 'Chạy đội xe' : 'Chạy kịch bản'}
      </button>
    </section>
  )
}
