const features = [
  {
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: 'Responde al instante',
    desc: 'Consultas sobre carreras, aranceles y fechas en segundos, de día y de noche, sin esperas.',
  },
  {
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
      </svg>
    ),
    title: 'Califica prospectos',
    desc: 'Pregunta objetivos, experiencia previa y cuatrimestre de interés para entender quién está listo para inscribirse.',
  },
  {
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
    title: 'Conoce toda la oferta',
    desc: 'Tecnicaturas, profesionales, cursos cortos, alianzas con École Ducasse y Universidad de Palermo.',
  },
  {
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
        <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
      </svg>
    ),
    title: 'Deriva a secretaria',
    desc: 'Cuando hay intención real de inscripción, conecta al prospecto con la secretaria con todo el contexto listo.',
  },
  {
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    ),
    title: 'Habla como persona',
    desc: 'Cálido, profesional y sin sonar a bot. El prospecto siente que lo atiende alguien del instituto.',
  },
  {
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
    title: 'Registra cada lead',
    desc: 'Nombre, carrera de interés y estado quedan guardados en el CRM automáticamente, sin trabajo manual.',
  },
]

export default function Features() {
  return (
    <section className="border-t border-slate-100 bg-white/60 py-16">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-2xl font-bold text-slate-800">
          Lo que Chef IA hace por Gato Dumas Pilar
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-slate-500">
          Menos tiempo respondiendo lo mismo de siempre. Más prospectos bien atendidos.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="flex gap-4">
              <div className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                {f.icon}
              </div>
              <div>
                <h3 className="font-semibold text-slate-800">{f.title}</h3>
                <p className="mt-0.5 text-sm leading-relaxed text-slate-500">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
