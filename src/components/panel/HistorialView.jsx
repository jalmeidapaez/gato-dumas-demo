export default function HistorialView() {
  return (
    <div className="px-6 py-8 max-w-4xl">
      <h2 className="text-2xl font-bold text-slate-800">Historial de conversaciones</h2>
      <p className="mt-1 text-slate-500">
        Todo lo que se habló con Chef IA, en vivo. Se actualiza solo.
      </p>

      <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-slate-400">
        CONVERSACIONES RECIENTES
      </p>

      <div className="mt-4 rounded-2xl border border-dashed border-slate-200 bg-white/60 px-6 py-12 text-center">
        <div className="text-3xl">💬</div>
        <p className="mt-3 text-sm text-slate-400">
          Todavía no hay conversaciones. Iniciá una desde la pestaña Chat.
        </p>
        <p className="mt-1 text-xs text-slate-300">
          En producción, este panel muestra en tiempo real cada lead que contacta al instituto.
        </p>
      </div>
    </div>
  )
}
