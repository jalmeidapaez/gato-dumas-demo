const carreras = [
  { nombre: 'Tecnicatura Superior en Gastronomía', tipo: 'Terciario', inicio: 'Agosto 2026' },
  { nombre: 'Profesional en Gastronomía', tipo: 'Profesional', inicio: 'Agosto 2026' },
  { nombre: 'Licenciatura en Gastronomía', tipo: 'Universitario', inicio: 'Agosto 2026' },
  { nombre: 'Pastelería y Panadería Profesional', tipo: 'Profesional', inicio: 'Agosto 2026' },
  { nombre: 'Sommelier Profesional', tipo: 'Profesional', inicio: 'Agosto 2026' },
  { nombre: 'Organización de Eventos', tipo: 'Profesional', inicio: 'Agosto 2026' },
  { nombre: 'Gerenciamiento Gastronómico', tipo: 'Profesional', inicio: 'Agosto 2026' },
  { nombre: 'Administración Hotelera', tipo: 'Profesional', inicio: 'Agosto 2026' },
]

const cursos = [
  'Cocina Española · 4 clases',
  'Cocina Italiana · 4 clases',
  'Pastelería Francesa · 6 clases',
  'Panadería Artesanal · 4 clases',
  'Vinos y Maridaje · 3 clases',
  'Clases Especiales con Chef invitado',
]

const tipoColor = {
  Terciario:    'bg-brand-100 text-brand-700',
  Universitario:'bg-purple-100 text-purple-700',
  Profesional:  'bg-emerald-100 text-emerald-700',
}

export default function ProgramasView() {
  return (
    <div className="max-w-4xl px-6 py-8">
      <p className="eyebrow">Oferta académica</p>
      <h2 className="mt-1 font-serif text-3xl font-bold text-ink-900">Programas académicos</h2>
      <p className="mt-1 text-ink-500">Oferta completa de Gato Dumas sede Pilar para el segundo cuatrimestre 2026.</p>

      {/* Carreras largas */}
      <p className="mb-4 mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">
        Carreras largas — título oficial
      </p>
      <div className="space-y-2">
        {carreras.map(c => (
          <div key={c.nombre} className="flex items-center justify-between rounded-2xl border border-ink-200 bg-white p-4 transition-all hover:border-brand-300 hover:shadow-soft">
            <div>
              <p className="font-medium text-ink-900">{c.nombre}</p>
              <p className="mt-0.5 text-xs text-ink-400">Inicio: {c.inicio} · 100% presencial · Las Palmas del Pilar</p>
            </div>
            <span className={`chip text-xs ${tipoColor[c.tipo]}`}>{c.tipo}</span>
          </div>
        ))}
      </div>

      {/* Cursos cortos */}
      <p className="mb-4 mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">
        Cursos cortos
      </p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {cursos.map(c => (
          <div key={c} className="rounded-2xl border border-ink-200 bg-white p-4 text-sm text-ink-700 transition-all hover:border-brand-300 hover:shadow-soft">
            {c}
          </div>
        ))}
      </div>

      {/* Info banner */}
      <div className="mt-6 flex gap-3 rounded-2xl border border-brand-200 bg-brand-50 px-5 py-4 text-sm text-ink-700">
        <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-brand-500 text-white">
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 13l4 4L19 7" /></svg>
        </span>
        <p><strong>Inscripciones abiertas ahora.</strong> Gatto califica el interés de cada prospecto
        y cuando confirma intención de inscribirse, lo deriva al asistente de admisiones con todo el contexto.</p>
      </div>
    </div>
  )
}
