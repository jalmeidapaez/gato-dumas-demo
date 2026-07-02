import { useState } from 'react'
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
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar active={active} onChange={setActive} />
      <main className="flex-1 overflow-y-auto">
        {views[active]}
      </main>
    </div>
  )
}
