import type { Metadata } from 'next'
import { Competition } from '../../../frontend/src/screens/Competition'
import '../../../frontend/src/styles/brief.css'

export const metadata: Metadata = { title: 'CellGuard 5G · Đối chiếu REV WIC 2026' }
export default function Page() {
  return <Competition />
}
