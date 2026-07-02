import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ChatView from '../components/panel/ChatView'
import HistorialView from '../components/panel/HistorialView'
import ProgramasView from '../components/panel/ProgramasView'
import ConfigView from '../components/panel/ConfigView'
import CRMView from '../components/panel/CRMView'
import ComoFuncionaView from '../components/panel/ComoFuncionaView'

const items = [
  { id: 'chat',      label: 'Chat con Chef IA', icon: '💬' },
  { id: 'historial', label: 'Historial',         icon: '🕐' },
  { id: 'programas', label: 'Programas',         icon: '📚' },
  { id: 'config',    label: 'Configuración',     icon: '⚙️'  },
  { id: 'crm',       label: 'CRM / Leads',       icon: '👥' },
  { id: 'como',      label: 'Cómo funciona',     icon: '❓' },
]

const views = {
  chat:      <ChatView />,
  historial: <HistorialView />,
  programas: <ProgramasView />,
  config:    <ConfigView />,
  crm:       <CRMView />,
  como:      <ComoFuncionaView />,
}

const viewLabels = {
  chat:      'Chat con Chef IA',
  historial: 'Historial',
  programas: 'Programas',
  config:    'Configuración',
  crm:       'CRM / Leads',
  como:      'Cómo funciona',
}

export default function PanelPage() {
  const [active, setActive] = useState('chat')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const navigate = useNavigate()

  function selectView(id) {
    setActive(id)
    setDrawerOpen(false)
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-slate-50 lg:flex-row">

      {/* ── DESKTOP SIDEBAR (oculto en mobile) ── */}
      <aside className="hidden lg:flex lg:h-screen lg:w-60 lg:flex-none lg:flex-col lg:border-r lg:border-slate-100 lg:bg-white">
        <div className="flex items-center gap-2.5 border-b border-slate-100 px-5 py-5">
          <span className="text-2xl">🍳</span>
          <span className="text-lg font-extrabold tracking-tight text-slate-800">
            GatoDumas<span className="text-brand-600">AI</span>
          </span>
        </div>
        <nav className="flex flex-1 flex-col gap-1 px-3 py-4">
          {items.map(item => (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                active === item.id
                  ? 'bg-brand-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 border-t border-slate-100 px-5 py-4 text-sm text-slate-500 hover:text-slate-700"
        >
          <ArrowLeftIcon /> Volver al inicio
        </button>
      </aside>

      {/* ── MOBILE HEADER ── */}
      <header className="flex items-center justify-between border-b border-slate-100 bg-white px-4 py-3 lg:hidden">
        <button
          onClick={() => setDrawerOpen(true)}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
        >
          <HamburgerIcon />
        </button>
        <div className="flex items-center gap-2">
          <span className="text-lg">🍳</span>
          <span className="font-extrabold tracking-tight text-slate-800">
            GatoDumas<span className="text-brand-600">AI</span>
          </span>
        </div>
        <div className="w-9" />
      </header>

      {/* ── DRAWER OVERLAY (mobile) ── */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      {/* ── DRAWER PANEL (mobile) ── */}
      <div
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-white shadow-2xl transition-transform duration-300 lg:hidden ${
          drawerOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl">🍳</span>
            <span className="text-lg font-extrabold tracking-tight text-slate-800">
              GatoDumas<span className="text-brand-600">AI</span>
            </span>
          </div>
          <button
            onClick={() => setDrawerOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Nav items */}
        <nav className="flex flex-1 flex-col gap-1 px-3 py-4">
          {items.map(item => (
            <button
              key={item.id}
              onClick={() => selectView(item.id)}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                active === item.id
                  ? 'bg-brand-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* Volver */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 border-t border-slate-100 px-5 py-4 text-sm text-slate-500 hover:text-slate-700"
        >
          <ArrowLeftIcon /> Volver al inicio
        </button>
      </div>

      {/* ── CONTENIDO PRINCIPAL ── */}
      <main className="flex flex-1 flex-col overflow-hidden">
        {views[active]}
      </main>
    </div>
  )
}

function HamburgerIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="3" y1="6"  x2="21" y2="6"  />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  )
}
function CloseIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6"  y1="6" x2="18" y2="18" />
    </svg>
  )
}
function ArrowLeftIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  )
}
