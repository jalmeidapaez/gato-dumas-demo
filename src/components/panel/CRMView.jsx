export default function CRMView() {
  const stats = [
    { label: 'Prospectos', value: '0', icon: '👥' },
    { label: 'Conversaciones', value: '0', icon: '💬' },
    { label: 'Escalados a secretaria', value: '0', icon: '🎓' },
  ]

  return (
    <div className="px-6 py-8">
      <h2 className="text-2xl font-bold text-slate-800">CRM / Leads</h2>
      <p className="mt-1 text-slate-500">Cada prospecto y su carrera de interés, ordenados y a la vista.</p>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        {stats.map(s => (
          <div key={s.label} className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5">
            <span className="text-3xl">{s.icon}</span>
            <div>
              <p className="text-3xl font-bold text-slate-800">{s.value}</p>
              <p className="text-sm text-slate-500">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Info banner */}
      <div className="mt-4 rounded-2xl bg-brand-50 border border-brand-100 px-5 py-4 text-sm text-slate-600 flex gap-3">
        <span className="text-lg">ℹ️</span>
        <p>
          En esta demo, el CRM muestra solo los contadores. En producción, cada lead que
          contacte a Chef IA queda registrado en <strong>Airtable</strong> con nombre,
          carrera de interés, estado y fecha — accesible desde cualquier dispositivo.
        </p>
      </div>

      {/* Empty state */}
      <div className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-white/60 px-6 py-12 text-center">
        <div className="text-3xl">📋</div>
        <p className="mt-3 text-sm text-slate-400">
          Todavía no hay leads registrados. Iniciá una conversación en la pestaña Chat
          y los prospectos aparecerán acá.
        </p>
      </div>
    </div>
  )
}
