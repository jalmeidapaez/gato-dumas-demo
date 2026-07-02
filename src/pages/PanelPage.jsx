import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import ChatView from '../components/panel/ChatView'
import HistorialView from '../components/panel/HistorialView'
import ProgramasView from '../components/panel/ProgramasView'
import ConfigView from '../components/panel/ConfigView'
import CRMView from '../components/panel/CRMView'
import ComoFuncionaView from '../components/panel/ComoFuncionaView'

const views = {
  chat:      <ChatView />,
  historial: <HistorialView />,
  programas: <ProgramasView />,
  config:    <ConfigView />,
  crm:       <CRMView />,
  como:      <ComoFuncionaView />,
}

const navItems = [
  { id: 'chat',      label: 'Chat',      icon: '💬' },
  { id: 'programas', label: 'Programas', icon: '📚' },
  { id: 'crm',       label: 'Leads',     icon: '👥' },
  { id: 'como',      label: 'Cómo',      icon: '❓' },
]

export default function PanelPage() {
  const [active, setActive] = useState('chat')
  const navigate = useNavigate()

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Sidebar — solo desktop */}
      <div className="hidden lg:flex">
        <Sidebar active={active} onChange={setActive} />
      </div>

      {/* Contenido principal */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header mobile */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-white px-4 py-3 lg:hidden">
          <div className="flex items-center gap-2">
            <span className="text-xl">🍳</span>
            <span className="font-extrabold tracking-tight text-slate-800">
              GatoDumas<span className="text-brand-600">AI</span>
            </span>
          </div>
          <button
            onClick={() => navigate('/')}
            className="text-sm text-slate-500 hover:text-slate-700"
          >
            ← Inicio
          </button>
        </div>

        {/* Vista activa */}
        <main className="flex-1 overflow-y-auto">
          {views[active]}
        </main>

        {/* Bottom nav — solo mobile */}
        <nav className="flex border-t border-slate-100 bg-white lg:hidden">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={`flex flex-1 flex-col items-center gap-0.5 py-2.5 text-xs font-medium transition-colors ${
                active === item.id
                  ? 'text-brand-600'
                  : 'text-slate-400'
              }`}
            >
              <span className="text-lg leading-none">{item.icon}</span>
              {item.label}
              {active === item.id && (
                <span className="mt-0.5 h-0.5 w-6 rounded-full bg-brand-600" />
              )}
            </button>
          ))}
        </nav>
      </div>
    </div>
  )
}
