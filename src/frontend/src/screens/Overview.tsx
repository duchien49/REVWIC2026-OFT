import {
  Activity,
  ArrowRight,
  BellRing,
  Cpu,
  Expand,
  Map as MapIcon,
  ShieldCheck,
  ShieldX,
} from 'lucide-react'
import { useState } from 'react'
import type { Overview as Data } from '../../../backend/src/dto/contracts'
import type { Actions, Page } from '../types/ui'
import { PlantMap } from '../components/Map'
import { Simulator } from '../components/Simulator'
import { Decisions } from '../components/Decisions'

interface Props extends Actions {
  data: Data
  navigate: (page: Page, filter?: string) => void
  selected: string
  select: (id: string) => void
}

export function Overview({ data, navigate, ...actions }: Props) {
  const [filter, setFilter] = useState('all')
  const { stats, devices } = data
  const cards = [
    { name: 'Thiết bị đã đăng ký', value: devices.length, icon: Cpu, color: 'blue', page: 'devices' },
    {
      name: 'Lượt cho phép',
      value: stats.allow,
      icon: ShieldCheck,
      color: 'green',
      page: 'history',
      result: 'allow',
    },
    { name: 'Lượt từ chối', value: stats.deny, icon: ShieldX, color: 'red', page: 'history', result: 'deny' },
    { name: 'Cảnh báo mở', value: stats.alerts, icon: BellRing, color: 'amber', page: 'alerts' },
  ] as const
  const unique = data.decisions.filter(
    (d, i, list) => list.findIndex((other) => other.deviceId === d.deviceId && other.runId === d.runId) === i,
  )
  const visible = unique.filter((d) => filter === 'all' || d.result === filter)
  return (
    <>
      <div className="stats">
        {cards.map((card) => (
          <button
            className="panel stat"
            key={card.name}
            onClick={() => navigate(card.page, 'result' in card ? card.result : 'all')}
          >
            <span className={`tile ${card.color}`}>
              <card.icon />
            </span>
            <span>
              {card.name}
              <b>{card.value.toLocaleString('vi-VN')}</b>
            </span>
          </button>
        ))}
      </div>
      <div className="workbench">
        <section className="panel map-panel">
          <div className="row panel-title">
            <h2>
              <MapIcon />
              Sơ đồ nhà máy
            </h2>
            <button
              className="icon"
              aria-label="Phóng to sơ đồ"
              onClick={() => actions.open({ kind: 'map' })}
            >
              <Expand />
            </button>
          </div>
          <PlantMap data={data} open={actions.open} />
          <div className="legend">
            {[
              ['green', 'Bình thường'],
              ['amber', 'Cảnh báo'],
              ['red', 'Hạn chế'],
            ].map(([color, label]) => (
              <span key={color}>
                <i className={`dot ${color}`} />
                {label}
              </span>
            ))}
            <small>3 xe minh họa</small>
          </div>
        </section>
        <Simulator devices={devices} {...actions} />
      </div>
      <section className="panel">
        <div className="row panel-title">
          <h2>
            <Activity />
            Hoạt động gần đây
          </h2>
          <div className="tools">
            <select aria-label="Lọc quyết định" value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">Tất cả</option>
              <option value="allow">Cho phép</option>
              <option value="deny">Từ chối</option>
            </select>
            <button className="link" onClick={() => navigate('history', filter)}>
              Xem tất cả <ArrowRight />
            </button>
          </div>
        </div>
        <Decisions items={visible.slice(0, 6)} open={actions.open} />
      </section>
    </>
  )
}
