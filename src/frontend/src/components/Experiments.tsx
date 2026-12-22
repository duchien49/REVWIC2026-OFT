'use client'

import { useState, type ReactElement } from 'react'
import { Download, FlaskConical, Play } from 'lucide-react'
import { labConfig } from '../../../../config/lab'
import { experiment, type ExperimentReport } from '../entities/experiments'
import './experiments.css'

const slots = ['A', 'B']
const milliseconds = { type: 'number', required: true, min: 0, max: 60000 }
const fields = [
  ['delayMs', 'Độ trễ', 80, 80],
  ['jitterMs', 'Jitter', 30, 120],
  ['outageMs', 'Gián đoạn', 0, 4500],
] as const
const rules = ['threshold', 'context'] as const
const kinds = { normal: 'Không vượt', burst: 'Burst', recovery: 'Gửi bù', unknown: 'Chưa rõ' }
const metrics = [
  ['fp', 'FP · Báo nhầm'],
  ['fn', 'FN · Bỏ sót'],
  ['recall', 'Recall'],
  ['fpr', 'FPR'],
  ['coverage', 'Độ phủ'],
  ['unknown', 'Chưa rõ'],
] as const

function ProfileFields({ slot }: { slot: string }) {
  return (
    <fieldset>
      <legend>Cấu hình {slot} · ms</legend>
      <label>
        Nhãn mạng
        <select name={`${slot}label`} aria-label={`Nhãn mạng ${slot}`}>
          {['Giả định', 'Wi-Fi', '4G', '5G', 'Ethernet'].map((label) => (
            <option key={label}>{label}</option>
          ))}
        </select>
      </label>
      {fields.map(([key, title, a, b]) => (
        <label key={key}>
          {title}
          <input
            name={slot + key}
            aria-label={`${title} ${slot} (ms)`}
            {...milliseconds}
            defaultValue={slot === 'A' ? a : b}
          />
        </label>
      ))}
    </fieldset>
  )
}

type Profile = ExperimentReport['profiles'][number]

function Results({ profile, slot }: { profile: Profile; slot: string }) {
  const title = `${slot} · ${profile.config.label}`
  return (
    <div>
      <h3>{title}</h3>
      <p>
        Trễ trung bình <b>{profile.meanMs.toFixed(1)} ms</b> · P95 <b>{profile.p95Ms} ms</b>
      </p>
      <table aria-label={`Đối chứng ${title}`}>
        <thead>
          <tr>
            <th scope="col">Chỉ số</th>
            <th scope="col">Ngưỡng</th>
            <th scope="col">Ngữ cảnh</th>
          </tr>
        </thead>
        <tbody>
          {metrics.map(([key, label]) => (
            <tr key={key}>
              <th scope="row">{label}</th>
              {rules.map((rule) => {
                const n = profile[rule][key]
                const count = key === 'fp' || key === 'fn' || key === 'unknown'
                return <td key={rule}>{n === null ? 'N/A' : count ? n : `${Math.round(n * 1000) / 10}%`}</td>
              })}
            </tr>
          ))}
        </tbody>
        <tbody>
          {profile.traces.map((t) => (
            <tr key={t.name}>
              <th scope="row">
                {t.name}
                <small>Nhãn: {t.truth === 'burst' ? 'burst' : 'không burst'}</small>
              </th>
              {rules.map((rule) => (
                <td key={rule} data-kind={t[rule]}>
                  {kinds[t[rule]]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <details>
        <summary>Mốc tạo → nhận {slot} (ms)</summary>
        {profile.traces.map((t) => (
          <p key={t.name}>
            {t.name} · Đỉnh {Math.max(...t.windows.map((w) => w.count))} tin/cửa sổ
            <code>{t.samples.map((s) => `${s.generatedAt}→${s.receivedAt}`).join(' · ')}</code>
          </p>
        ))}
      </details>
    </div>
  )
}

function download(report: ExperimentReport) {
  const file = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(file)
  link.download = `cellguard-experiment-${report.seed}.json`
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}

function run(data: FormData) {
  const configs = slots.map((slot) => ({
    label: String(data.get(`${slot}label`)),
    delayMs: Number(data.get(`${slot}delayMs`)),
    jitterMs: Number(data.get(`${slot}jitterMs`)),
    outageMs: Number(data.get(`${slot}outageMs`)),
  }))
  return experiment(Number(data.get('seed')), configs)
}

export function Experiments(): ReactElement {
  const [report, setReport] = useState<ExperimentReport>()
  return (
    <section className="panel experiments" aria-label="Thí nghiệm so sánh mạng">
      <h2>
        <FlaskConical aria-hidden="true" />
        So sánh mạng và luật phát hiện burst
      </h2>
      <p>
        Phát lại dữ liệu mô phỏng ngay trên trình duyệt, không cần mạng. Trên cùng lịch tạo tin, so sánh
        ngưỡng &gt;{labConfig.threshold} tin/{labConfig.windowMs / 1000} giây với luật xét thời điểm tạo, nhận
        và kết nối lại.
      </p>
      <form
        onChange={() => setReport(undefined)}
        onSubmit={(e) => {
          e.preventDefault()
          setReport(run(new FormData(e.currentTarget)))
        }}
      >
        <div className="exp-pair">
          {slots.map((slot) => (
            <ProfileFields key={slot} slot={slot} />
          ))}
        </div>
        <p className="muted">
          Nhãn mạng không đổi thông số. Đây không phải số đo thực. Jitter cộng thêm từ 0 đến mức đã chọn. Gián
          đoạn tính từ 0 ms, gộp với khoảng mất kết nối của từng trace.
        </p>
        <div className="tools filters">
          <label>
            Seed
            <input type="number" name="seed" min={0} max={4294967295} required defaultValue={2026} />
          </label>
          <button className="primary" type="submit">
            <Play aria-hidden="true" />
            Chạy đối chứng
          </button>
          <button
            className="secondary"
            type="button"
            disabled={!report}
            onClick={() => report && download(report)}
          >
            <Download aria-hidden="true" />
            Xuất JSON thí nghiệm
          </button>
        </div>
      </form>
      <p className="exp-note">
        Thiếu bằng chứng: “Chưa rõ” (unknown) không có nghĩa là an toàn. Không tự chặn thiết bị.
      </p>
      <p role="status">
        {report && `Đã chạy ${report.profiles[0].traces.length} trace mỗi cấu hình · Seed ${report.seed}`}
      </p>
      {report && (
        <>
          <div className="exp-pair">
            {report.profiles.map((profile, i) => (
              <Results key={slots[i]} profile={profile} slot={slots[i]} />
            ))}
          </div>
          <p className="muted">
            Mỗi trace tính một lần, ưu tiên Burst → Chưa rõ → Gửi bù → Không vượt. Nhãn gốc cố định. Độ phủ là
            tỷ lệ trace có kết luận; chỉ tính FP, FN, recall và FPR trên phần này. N/A khi mẫu số bằng 0. Trễ
            tính từ lúc tạo đến lúc nhận trên mọi tin, kể cả thời gian chờ gửi bù.
          </p>
        </>
      )}
    </section>
  )
}
