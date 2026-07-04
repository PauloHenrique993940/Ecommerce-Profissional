import { useEffect, useState } from 'react'

const STORAGE_KEY = 'lumina-cookie-consent'

export const CookieNotice = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(localStorage.getItem(STORAGE_KEY) !== 'accepted')
  }, [])

  if (!isVisible) return null

  return (
    <aside className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-300 bg-white px-4 py-3 shadow-2xl shadow-slate-950/20">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-6 text-slate-700">
          Este site usa cookies para melhorar sua experiência, lembrar preferências e analisar o consumo de navegação.
        </p>
        <button
          type="button"
          className="rounded-md bg-[#ffd814] px-5 py-2 text-sm font-bold text-slate-950 transition hover:bg-[#f7ca00]"
          onClick={() => {
            localStorage.setItem(STORAGE_KEY, 'accepted')
            setIsVisible(false)
          }}
        >
          Entendi
        </button>
      </div>
    </aside>
  )
}