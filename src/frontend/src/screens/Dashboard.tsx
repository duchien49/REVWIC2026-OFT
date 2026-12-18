'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import {
  ArrowUpRight,
  BookOpen,
  ChartNoAxesCombined,
  CircleHelp,
  Cpu,
  Download,
  LayoutDashboard,
  Logs,
  Radio,
  ShieldAlert,
  X,
} from 'lucide-react'
import type { Dialog, Page } from '../types/ui'
import { useLab } from '../hooks/useLab'
import { Dialogs } from '../components/Dialogs'
import { ThemeSwitch } from '../components/ThemeSwitch'
import { Overview } from './Overview'
import { Alerts, Devices, History, Metrics } from './Records'

const pages = {
  overview: { label: 'Tổng quan', title: 'Tổng quan an ninh', icon: LayoutDashboard, screen: Overview },
  devices: { label: 'Thiết bị', title: 'Quản lý thiết bị', icon: Cpu, screen: Devices },
  alerts: { label: 'Cảnh báo', title: 'Cảnh báo hành vi', icon: ShieldAlert, screen: Alerts },
  history: { label: 'Nhật ký', title: 'Nhật ký hệ thống', icon: Logs, screen: History },
  metrics: { label: 'Đánh giá', title: 'Đánh giá chính sách', icon: ChartNoAxesCombined, screen: Metrics },
}

export function Dashboard() {
  const [page, setPage] = useState<Page>('overview')
  const [current, setCurrent] = useState<Dialog>()
  const [selected, setSelected] = useState('AGV-01')
  const [session, setSession] = useState(0)
  const [filter, setFilter] = useState('all')
  const context = useRef(0)
  const { data, error, busy, execute, clearError, disconnected } = useLab()
  function navigate(next: Page, initialResult = 'all') {
    if (page === next && !current) return
    context.current++
    clearError()
    setFilter(initialResult)
    setPage(next)
    setCurrent(undefined)
    window.scrollTo(0, 0)
  }
  const revision = context.current
  const open = (modal: Dialog) => {
    if (revision !== context.current) return
    context.current++
    clearError()
    setCurrent(modal)
  }
  const Screen = pages[page].screen
  const actions = { execute, open, busy }
  return (
    <div className="notebook">
      <aside className="rail">
        <div className="brand">
          <svg
            viewBox="0 0 56 56"
            width="44"
            height="44"
            aria-hidden="true"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.4"
          >
            <path
              fill="var(--accent)"
              stroke="var(--ink)"
              d="M8 13Q17 10 27 5Q37 10 48 12C49 30 44 42 29 51Q8 42 8 13Z"
            />
            <g fill="none" stroke="#302016">
              <path d="M18 22q10-10 21 0m-17 5q6-6 13 0" />
              <circle cx="28.5" cy="32.5" r="2.6" fill="#302016" />
            </g>
            <path fill="none" stroke="var(--accent)" d="M44 5l2-3m4 6 4-2M4 28l-2-5" />
          </svg>
          CellGuard <b>5G</b>
        </div>
        <button
          className="identity"
          disabled={!data}
          aria-label="Trạng thái lab"
          onClick={() => open({ kind: 'about' })}
        >
          <span className="team-mark">04</span>
          <span>
            Team 04
            <small className={error ? 'red' : 'green'}>
              <i className="dot" />
              {error ? 'Kiểm tra lab' : !data ? 'Khởi tạo' : busy ? 'Đang chạy' : 'Lab sẵn sàng'}
            </small>
          </span>
        </button>
        <nav aria-label="Điều hướng">
          {(Object.keys(pages) as Page[]).map((key) => {
            const { label, icon: Icon } = pages[key]
            return (
              <button
                key={key}
                aria-current={key === page ? 'page' : undefined}
                onClick={() => navigate(key)}
              >
                <Icon />
                {label}
                {key === 'alerts' && !!data?.stats.alerts && (
                  <span className="nav-count" aria-hidden="true">
                    {data.stats.alerts}
                  </span>
                )}
              </button>
            )
          })}
        </nav>
        <div className="rail-actions">
          <ThemeSwitch />
          <button
            className="guide"
            aria-label="Hướng dẫn"
            disabled={!data}
            onClick={() => open({ kind: 'about' })}
          >
            <CircleHelp />
            <span>Hướng dẫn</span>
          </button>
          <Link
            href="/rev-wic"
            prefetch={false}
            className="brief-link"
            title="Hồ sơ, khung điểm và yêu cầu 5G"
          >
            <BookOpen />
            REV WIC <ArrowUpRight />
          </Link>
        </div>
      </aside>
      <main className="workspace">
        <div className="lab-strip">
          <Radio />
          <span>
            Phòng lab 5G <i>/</i> Nhà máy mô phỏng
          </span>
          <small>MQTT · localhost</small>
        </div>
        <div className="row heading">
          <h1>
            {pages[page].title}
            <svg viewBox="0 0 200 11" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M2 8 Q72 -1 198 4 Q169 3 102 9"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </h1>
          <a className="secondary" href="/api/lab?view=export" aria-label="Xuất dữ liệu" download>
            <Download />
            <span>Xuất dữ liệu</span>
          </a>
        </div>
        {error && !current && (
          <div className="row error" role="alert">
            {error}
            <button className="link" onClick={() => execute({ type: 'bootstrap' })}>
              {data ? 'Tải lại dữ liệu' : 'Thử lại'}
            </button>
            {data && !disconnected && (
              <button className="icon" onClick={clearError} aria-label="Đóng lỗi">
                <X />
              </button>
            )}
          </div>
        )}
        {data ? (
          <Screen
            key={`${page}-${session}`}
            data={data}
            initialResult={filter}
            navigate={navigate}
            selected={selected}
            select={setSelected}
            {...actions}
          />
        ) : (
          !error && (
            <div className="loading" role="status">
              Đang kết nối các client MQTT mô phỏng…
            </div>
          )
        )}
        {data && current && (
          <Dialogs
            {...actions}
            data={data}
            current={current}
            close={() => {
              context.current++
              setCurrent(undefined)
              clearError()
            }}
            error={error}
            select={(id) => {
              setSelected(id)
              setSession((s) => s + 1)
              navigate('overview')
            }}
          />
        )}
        <footer>
          CellGuard 5G · Team 04 <span>MQTT qua localhost · Dữ liệu mô phỏng, không phải mạng 5G thực</span>
        </footer>
      </main>
    </div>
  )
}
