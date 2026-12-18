import type { Overview } from '../../../backend/src/dto/contracts'
import type { Actions } from '../types/ui'
import { stateLabel } from '../entities/labels'

export function PlantMap({ data, open }: { data: Overview; open: Actions['open'] }) {
  return (
    <div className="factory">
      <div className="drawing">
        {[1, 2, 3].map((n) => {
          const id = `AGV-0${n}`
          const device = data.devices.find((d) => d.id === id)
          if (!device) return null
          const state =
            device.status !== 'active' || !device.publish
              ? 'red'
              : data.alerts.some((a) => a.deviceId === id && !a.acknowledged)
                ? 'amber'
                : 'green'
          return (
            <button
              key={id}
              className={`marker pin-${n} ${state}`}
              onClick={() => open({ kind: 'device', id })}
              title={`${id} · Khu ${device.zone} · ${stateLabel[device.status]}`}
            >
              <i className="dot" />
              {id}
            </button>
          )
        })}
      </div>
    </div>
  )
}
