'use client'

import { Moon, Sun } from 'lucide-react'

function toggleTheme(): void {
  const root = document.documentElement
  const next = root.dataset.theme === 'light' ? 'dark' : 'light'
  root.dataset.theme = next
  try {
    localStorage.setItem('cellguard-theme', next)
  } catch {
    // Private browsing may only allow a temporary theme for the current document.
  }
}

export function ThemeSwitch() {
  return (
    <button className="theme-switch" onClick={toggleTheme}>
      <span className="to-light">
        <Sun />
        <span>Chế độ sáng</span>
      </span>
      <span className="to-dark">
        <Moon />
        <span>Chế độ tối</span>
      </span>
    </button>
  )
}
