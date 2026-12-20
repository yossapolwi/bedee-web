'use client'

import { useEffect, useId, useState } from 'react'
import Link from 'next/link'

import { APPSTORE_URL, PLAYSTORE_URL } from '@/lib/companyContact'
import { CONVERSION_NAV_LINKS, LINE_OFFICIAL_URL } from '@/lib/conversionLinks'

export function FloatingConversionMenu() {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className="pointer-events-none fixed bottom-6 right-4 z-[55] flex flex-col items-end gap-2 md:right-6">
      {open ? (
        <nav
          id={panelId}
          aria-label="เมนูบริการ BeDee"
          className="pointer-events-auto w-[min(100vw-2rem,17rem)] rounded-2xl border border-[#d8e6fc] bg-white p-3 shadow-lg"
        >
          <p className="px-2 pb-2 text-sm font-semibold text-primary">บริการยอดนิยม</p>
          <ul className="space-y-1 text-sm">
            {CONVERSION_NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-lg px-2 py-2 font-medium text-ink hover:bg-panel-2"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={LINE_OFFICIAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg px-2 py-2 font-medium text-ink hover:bg-panel-2"
                onClick={() => setOpen(false)}
              >
                แชทผ่าน LINE
              </a>
            </li>
            <li className="border-t border-[#eee] pt-2">
              <a
                href={APPSTORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg px-2 py-2 font-medium text-secondary hover:bg-panel-2"
              >
                ดาวน์โหลดแอป (iOS)
              </a>
            </li>
            <li>
              <a
                href={PLAYSTORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg px-2 py-2 font-medium text-secondary hover:bg-panel-2"
              >
                ดาวน์โหลดแอป (Android)
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-lg font-semibold text-white shadow-lg transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:[box-shadow:0_0_0_3px_rgba(49,125,245,0.5)]"
      >
        <span className="sr-only">{open ? 'ปิดเมนูบริการ' : 'เปิดเมนูบริการ'}</span>
        <span aria-hidden>{open ? '×' : 'BeDee'}</span>
      </button>
    </div>
  )
}