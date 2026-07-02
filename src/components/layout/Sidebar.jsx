import { useNavigate } from 'react-router-dom'

const items = [
  { id: 'chat',      label: 'Chat con Chef IA', icon: <MessageCircleIcon /> },
  { id: 'historial', label: 'Historial',         icon: <ClockIcon /> },
  { id: 'programas', label: 'Programas',         icon: <BookOpenIcon /> },
  { id: 'config',    label: 'Configuración',     icon: <SettingsIcon /> },
  { id: 'crm',       label: 'CRM / Leads',       icon: <UsersIcon /> },
  { id: 'como',      label: 'Cómo funciona',     icon: <HelpCircleIcon /> },
]

export default function Sidebar({ active, onChange, collapsed, onToggle }) {
  const navigate = useNavigate()

  return (
    <aside
      className={`flex h-screen flex-none flex-col border-r border-slate-100 bg-white transition-all duration-300 ease-in-out ${
        collapsed ? 'w-14' : 'w-60'
      }`}
    >
      {/* Logo / Toggle button */}
      <div
        className={`flex cursor-pointer items-center border-b border-slate-100 px-3 py-5 transition-all ${
          collapsed ? 'justify-center' : 'justify-between px-5'
        }`}
        onClick={onToggle}
      >
        {!collapsed && (
          <div className="flex items-center gap-2">
            <span className="text-2xl">🍳</span>
            <span className="text-lg font-extrabold tracking-tight text-slate-800">
              GatoDumas<span className="text-brand-600">AI</span>
            </span>
          </div>
        )}
        <button className={`flex h-8 w-8 flex-none items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 ${collapsed ? '' : ''}`}>
          {collapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
        </button>
      </div>

      {/* Nav items */}
      <nav className="flex flex-1 flex-col gap-1 px-1.5 py-4">
        {items.map(item => (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            title={collapsed ? item.label : undefined}
            className={`flex w-full items-center rounded-xl transition-colors ${
              collapsed ? 'justify-center p-2.5' : 'gap-3 px-3 py-2.5'
            } ${
              active === item.id
                ? 'bg-brand-600 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <span className="flex-none">{item.icon}</span>
            {!collapsed && (
              <span className="text-sm font-medium">{item.label}</span>
            )}
          </button>
        ))}
      </nav>

      {/* Back button */}
      <button
        onClick={() => navigate('/')}
        title={collapsed ? 'Volver al inicio' : undefined}
        className={`flex items-center border-t border-slate-100 py-4 text-sm text-slate-500 hover:text-slate-700 transition-colors ${
          collapsed ? 'justify-center px-2' : 'gap-2 px-5'
        }`}
      >
        <svg className="h-4 w-4 flex-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
        {!collapsed && 'Volver al inicio'}
      </button>
    </aside>
  )
}

function MessageCircleIcon() {
  return <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
}
function ClockIcon() {
  return <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
}
function BookOpenIcon() {
  return <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
}
function SettingsIcon() {
  return <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>
}
function UsersIcon() {
  return <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
}
function HelpCircleIcon() {
  return <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><path d="M12 17h.01" /></svg>
}
function ChevronLeftIcon() {
  return <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
}
function ChevronRightIcon() {
  return <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
}
