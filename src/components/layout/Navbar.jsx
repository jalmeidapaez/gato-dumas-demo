import { useNavigate } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate()
  return (
    <header>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2.5">
          <span className="text-3xl">🍳</span>
          <span className="text-xl font-extrabold tracking-tight text-slate-800">
            GatoDumas<span className="text-brand-600">AI</span>
          </span>
        </div>
        <button className="btn-ghost text-sm" onClick={() => navigate('/panel')}>
          Entrar al panel
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </header>
  )
}
