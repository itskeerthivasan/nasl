'use client'

import { useState, useEffect } from 'react'
import { THEMES, STORAGE_KEY } from './themes'

export function applyTheme(id: string) {
  const theme = THEMES.find((t) => t.id === id)
  if (!theme) return
  const root = document.documentElement
  Object.entries(theme.vars).forEach(([prop, val]) => {
    root.style.setProperty(prop, val)
  })
}

export function ThemeSwitcher() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('navy-orange')

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) ?? 'navy-orange'
    setActive(saved)
    applyTheme(saved)
  }, [])

  const select = (id: string) => {
    setActive(id)
    applyTheme(id)
    localStorage.setItem(STORAGE_KEY, id)
  }

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-[998]"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Slide-up panel */}
      <div
        className={`fixed bottom-0 left-0 z-[999] w-72 rounded-tr-2xl border-r border-t border-border bg-white shadow-2xl transition-transform duration-300 ease-out ${
          open ? 'translate-y-0' : 'translate-y-full'
        }`}
        role="dialog"
        aria-label="Theme switcher"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div>
            <span className="font-poppins text-sm font-semibold text-near-black">Colour Theme</span>
            <p className="text-[10px] text-mid-grey">Changes apply instantly</p>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="rounded-md p-1.5 text-mid-grey hover:bg-surface-light"
            aria-label="Close theme switcher"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Theme options */}
        <div className="space-y-1.5 p-3">
          {THEMES.map(({ id, name, desc, primary, cta }) => (
            <button
              key={id}
              onClick={() => select(id)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all ${
                active === id
                  ? 'bg-surface-blue ring-2 ring-offset-1'
                  : 'hover:bg-surface-light'
              }`}
              style={active === id ? { '--tw-ring-color': primary } as React.CSSProperties : {}}
            >
              {/* Colour swatches */}
              <div className="flex flex-shrink-0 overflow-hidden rounded-lg shadow-sm">
                <div className="h-8 w-8" style={{ backgroundColor: primary }} />
                <div className="h-8 w-8" style={{ backgroundColor: cta }} />
              </div>

              {/* Labels */}
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-near-black">{name}</div>
                <div className="text-xs text-mid-grey truncate">{desc}</div>
              </div>

              {/* Active tick */}
              {active === id && (
                <svg className="h-4 w-4 flex-shrink-0 text-near-black" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </button>
          ))}
        </div>

        <div className="border-t border-border px-4 py-2.5">
          <p className="text-[10px] text-mid-grey">
            Dev preview only — will be removed before launch
          </p>
        </div>
      </div>

      {/* Floating trigger */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 left-6 z-[999] flex h-12 w-12 items-center justify-center rounded-full border border-border bg-white shadow-lg transition-all hover:scale-110 hover:shadow-xl"
        aria-label="Open theme switcher"
        aria-expanded={open}
      >
        <svg className="h-5 w-5 text-near-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.486M7 17h.01" />
        </svg>
      </button>
    </>
  )
}
