import { useState, useEffect } from 'react'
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

export default function PanelPage() {
  const [active, setActive] = useState('chat')
  // En mobile (< 1024px) empieza colapsado; en desktop expandido
  const [collapsed, setCollapsed] = useState(() => window.innerWidth < 1024)

  useEffect(() => {
    function onResize() {
      if (window.innerWidth >= 1024) setCollapsed(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  function handleNavChange(id) {
    setActive(id)
    // En mobile, cerrar sidebar al seleccionar una vista
    if (window.innerWidth < 1024) setCollapsed(true)
  }

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar
        active={active}
        onChange={handleNavChange}
        collapsed={collapsed}
        onToggle={() => setCollapsed(c => !c)}
      />
      <main className="flex flex-1 flex-col overflow-hidden">
        {views[active]}
      </main>
    </div>
  )
}
