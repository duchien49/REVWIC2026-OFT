'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ThemeSwitch } from '../components/ThemeSwitch'
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  FileText,
  Monitor,
  RadioTower,
  Router,
  Truck,
  Printer,
  Play,
  ScrollText,
} from 'lucide-react'
import { criteria, forms, networks, rounds, rules, sections } from '../entities/competition'

function Rubric() {
  const [index, select] = useState(0)
  const round = rounds[index]
  return (
    <section className="brief-section" id="khung-diem">
      <div className="row">
        <h2>Trọng số theo vòng thi</h2>
        <div className="tabs">
          {rounds.map((r, i) => (
            <button key={r.name} aria-pressed={index === i} onClick={() => select(i)}>
              {r.name}
            </button>
          ))}
        </div>
      </div>
      <div className="rubric-layout">
        <aside aria-live="polite">
          <span className="eyebrow">Demo / PoC</span>
          <b>{round.weights[7]}/100</b>
          <strong>{round.date}</strong>
          <p>{round.focus}</p>
          <p className="hint">
            Đây là trọng số của ban tổ chức, không phải điểm đội tự chấm. Chọn từng tiêu chí để xem nhận xét.
          </p>
        </aside>
        <div>
          {criteria.map(([title, note], i) => (
            <details key={title}>
              <summary>
                <span>{title}</span>
                <meter min="0" max="35" value={round.weights[i]} aria-label={`Trọng số ${title}`} />
                <b>{round.weights[i]}</b>
                <ChevronDown />
              </summary>
              <p>{note}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function NetworkPlan() {
  const [choice, choose] = useState(0)
  const selected = networks[choice]
  return (
    <section className="brief-section" id="ket-noi">
      <h2>5G giúp gì khi xe qua vùng phủ khác?</h2>
      <p className="intro">
        Kỹ sư IT/OT cần biết xe nào được gửi dữ liệu và vì sao một bản tin bị chặn. MQTT giải quyết phân quyền
        ở tầng ứng dụng. Phần cần thử với 5G là khả năng duy trì luồng dữ liệu khi xe di chuyển giữa các khu.
      </p>
      <div className="flow">
        {[
          { icon: Truck, title: 'Xe AGV', text: 'MQTT.js · Mô phỏng' },
          { icon: RadioTower, title: 'Kết nối dự kiến', text: selected[0] },
          { icon: Router, title: 'Máy chủ biên', text: 'Aedes · Chính sách' },
          { icon: Monitor, title: 'Giám sát', text: 'Next.js · SQLite' },
        ].map((n) => (
          <div key={n.title}>
            <n.icon />
            <div>
              <strong>{n.title}</strong>
              <small>{n.text}</small>
            </div>
          </div>
        ))}
      </div>
      <div className="network-plan">
        <div>
          <div className="tabs">
            {networks.map(([name], i) => (
              <button key={name} aria-pressed={i === choice} onClick={() => choose(i)}>
                {name}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <h3>{selected[1]}</h3>
            <p>{selected[2]}</p>
          </div>
        </div>
        <div>
          <h3>Phép thử đề xuất · Chưa đo</h3>
          <p>
            Giữ cùng đường đi, kích thước bản tin, QoS và số xe. So sánh p95 thời gian gửi–nhận, tỷ lệ bản tin
            đến đích và khoảng gián đoạn dài nhất khi chuyển vùng. Chốt ngưỡng với người vận hành trước khi
            đo.
          </p>
          <p>
            Thiếu vùng phủ: thử Wi-Fi hoặc 4G, lưu đệm có giới hạn và loại bản tin quá hạn. Chưa triển khai
            chuyển mạng tự động trong lab.
          </p>
        </div>
      </div>
    </section>
  )
}

function Submission() {
  return (
    <section className="brief-section" id="ho-so">
      <h2>Hồ sơ sơ loại · 9 mục WIC-02</h2>
      <p className="intro">
        Thuyết minh Word/PDF tối đa 5 trang kể cả bìa. Dữ liệu công khai, tổng hợp hoặc mẫu được chấp nhận nếu
        ghi rõ loại. Video 2–3 phút được khuyến khích.
      </p>
      <div className="submission">
        {sections.map(([title, status, note], i) => (
          <details key={title}>
            <summary>
              <span className="n">0{i + 1}</span>
              <span>{title}</span>
              <small className={status.startsWith('Có') ? 'ready' : ''}>{status}</small>
              <ChevronDown />
            </summary>
            <p>{note}</p>
          </details>
        ))}
      </div>
      <p className="hint">
        WIC-01: đội 2–5 sinh viên đang theo học, mỗi đội một ý tưởng. Đội trưởng ở dòng 1, chỉ tham gia một
        đội khác với tư cách thành viên. Khuyến khích cố vấn. Các thông tin đăng ký và chữ ký cần người đại
        diện xác nhận.
      </p>
    </section>
  )
}

export function Competition() {
  return (
    <div className="brief">
      <header>
        <div className="shell row">
          <Link href="/">
            <ArrowLeft />
            Trở về dashboard
          </Link>
          <ThemeSwitch />
          <button onClick={() => window.print()}>
            <Printer />
            In tổng quan
          </button>
        </div>
      </header>
      <main className="shell">
        <section className="brief-cover">
          <div>
            <div className="eyebrow">REV WIC 2026 &nbsp; / &nbsp; OFT TEAM</div>
            <h1>
              CellGuard <em>5G</em>
            </h1>
            <p>Quản lý định danh và quyền gửi dữ liệu MQTT của xe tự hành trong nhà máy.</p>
            <div className="tools">
              <Link className="primary" href="/">
                <Play fill="currentColor" />
                Mở lab MQTT
              </Link>
              <a href="#ho-so">
                Rà soát hồ sơ <ChevronDown />
              </a>
            </div>
          </div>
          <div className="cover-art" role="img" aria-label="Minh họa nhà kho, xe tự hành và trạm 5G" />
        </section>
        <div className="brief-verdict">
          <div>
            <span className="eyebrow">Nhận định nội bộ · 18/12/2026</span>
            <h2>Đúng nhóm đề tài, chưa đủ bằng chứng về 5G.</h2>
            <p>
              Đề xuất chọn <b>Sản xuất thông minh và khu công nghiệp</b>. Lab được thiết kế để quan sát quyền
              tại broker và giao nhận bản tin trên localhost. Chưa chứng minh 5G tốt hơn Wi-Fi hoặc nhu cầu
              thực tế của nhà máy.
            </p>
          </div>
          <div>
            <span>Hạn nhận hồ sơ</span>
            <strong>31/12/2026</strong>
            <a href="https://revwic.vn/#dang-ky" target="_blank" rel="noreferrer">
              Cổng ban tổ chức <ArrowUpRight />
            </a>
          </div>
        </div>
        <NetworkPlan />
        <Rubric />
        <Submission />
        <section className="brief-section" id="nguon">
          <h2>Thể lệ và biểu mẫu chính thức</h2>
          <div className="sources">
            {forms.map((form) => (
              <a href={form.url} key={form.code} target="_blank" rel="noreferrer">
                <FileText />
                <span>
                  {form.code}
                  <small>{form.label} · DOCX</small>
                </span>
                <ArrowUpRight />
              </a>
            ))}
          </div>
          <div className="tools">
            <a href={rules} target="_blank" rel="noreferrer">
              <ScrollText />
              Đề án 61/QĐ-REV · §3.3, §4, §5, §6 <ArrowUpRight />
            </a>
            <a href="https://revwic.vn/#cong-nghe-5g" target="_blank" rel="noreferrer">
              Yêu cầu 5G <ArrowUpRight />
            </a>
          </div>
          <p className="hint">
            Đối chiếu công khai ngày 18/12/2026. Chưa xác minh các trường bắt buộc trong Google Form đăng
            nhập. Bản tổng quan này không thay thế hồ sơ có chữ ký.
          </p>
        </section>
      </main>
    </div>
  )
}
