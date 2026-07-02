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
    <div className="px-6 py-8 max-w-4xl">
      <h2 className="text-2xl font-bold text-slate-800">Programas académicos</h2>
      <p className="mt-1 text-slate-500">Oferta completa de Gato Dumas sede Pilar para el segundo cuatrimestre 2026.</p>

      {/* Carreras largas */}
      <p className="mt-8 mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">
        CARRERAS LARGAS — TÍTULO OFICIAL
      </p>
      <div className="space-y-2">
        {carreras.map(c => (
          <div key={c.nombre} className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-4">
            <div>
              <p className="font-medium text-slate-800">{c.nombre}</p>
              <p className="text-xs text-slate-400 mt-0.5">Inicio: {c.inicio} · 100% presencial · Las Palmas del Pilar</p>
            </div>
            <span className={`chip text-xs ${tipoColor[c.tipo]}`}>{c.tipo}</span>
          </div>
        ))}
      </div>

      {/* Cursos cortos */}
      <p className="mt-8 mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">
        CURSOS CORTOS
      </p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {cursos.map(c => (
          <div key={c} className="rounded-2xl border border-slate-100 bg-white p-4 text-sm text-slate-700">
            {c}
          </div>
        ))}
      </div>

      {/* Info banner */}
      <div className="mt-6 rounded-2xl bg-brand-50 border border-brand-100 px-5 py-4 text-sm text-slate-600">
        📌 <strong>Inscripciones abiertas ahora.</strong> Chef IA califica el interés de cada prospecto
        y cuando confirma intención de inscribirse, lo deriva a la secretaria con todo el contexto.
      </div>
    </div>
  )
}
