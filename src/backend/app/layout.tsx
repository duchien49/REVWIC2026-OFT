import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '@fontsource/patrick-hand/400.css'
import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/500.css'
import '@fontsource/be-vietnam-pro/600.css'
import '@fontsource/be-vietnam-pro/700.css'
import '../../frontend/src/styles/paper.css'
import '../../frontend/src/styles/dashboard.css'

export const metadata: Metadata = {
  title: 'CellGuard 5G | MQTT Lab',
  description: 'Phòng lab Zero Trust cho thiết bị IIoT mô phỏng.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('cellguard-theme')==='light')document.documentElement.dataset.theme='light'}catch{}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
