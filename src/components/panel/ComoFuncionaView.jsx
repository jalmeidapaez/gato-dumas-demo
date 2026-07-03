const pasos = [
  {
    n: 1,
    titulo: 'Conectamos Gatto al WhatsApp de Gato Dumas',
    desc: 'Usamos el número que ya tienen. Los prospectos escriben al mismo WhatsApp de siempre.',
  },
  {
    n: 2,
    titulo: 'Gatto atiende, califica y orienta solo, 24/7',
    desc: 'Responde consultas, recomienda carreras y detecta quién tiene intención real de inscribirse.',
  },
  {
    n: 3,
    titulo: 'Cada lead queda en el CRM',
    desc: 'Nombre, carrera de interés y estado se guardan en Airtable automáticamente.',
  },
  {
    n: 4,
    titulo: 'El asistente de admisiones solo recibe los que van en serio',
    desc: 'Gatto le pasa el prospecto calificado con todo el contexto. Cero tiempo perdido en consultas repetitivas.',
  },
]

const waConvo = [
  { from: 'user', text: 'Hola! Me interesa estudiar gastronomía, ¿tienen carreras con título?' },
  { from: 'bot',  text: '¡Hola! 😊 Sí, tenemos la Tecnicatura Superior en Gastronomía, que es título terciario oficial. ¿Ya tenés experiencia en cocina o sería tu primer acercamiento?' },
  { from: 'user', text: 'Sería mi primera carrera, no tengo experiencia' },
  { from: 'bot',  text: '¡Perfecto para arrancar! La Tecnicatura está hecha para eso. Inicia en agosto. ¿Querés que te conecte con alguien de la sede para hablar de la inscripción? 🎓' },
]

const problemas = [
  'Prospectos que escriben fuera de horario y no reciben respuesta.',
  'Horas perdidas contestando siempre las mismas preguntas.',
  'Leads en Excel que se pierden o quedan desactualizados.',
  'El asistente de admisiones desbordado entre atender alumnos y prospectos.',
]
const soluciones = [
  'Responde al instante, las 24 horas, los 365 días.',
  'Califica el interés y recomienda la carrera ideal.',
  'Registra cada lead automáticamente en Airtable.',
  'Solo deriva al asistente de admisiones cuando vale la pena.',
]

export default function ComoFuncionaView() {
  return (
    <div className="max-w-3xl px-6 py-8">
      <p className="eyebrow">La idea, en criollo</p>
      <h2 className="mt-1 font-serif text-3xl font-bold text-ink-900">Cómo funciona</h2>
      <p className="mt-1 text-ink-500">Sin tecnicismos: qué es esto y por qué le sirve a Gato Dumas.</p>

      {/* Bloque 1 */}
      <div className="mt-6 rounded-2xl border border-ink-200 bg-white p-6 shadow-soft">
        <h3 className="mb-3 font-serif text-xl font-bold text-ink-900">¿Qué es esto?</h3>
        <p className="text-sm leading-relaxed text-ink-600">
          Gatto es un asesor virtual con inteligencia artificial. Atiende a los prospectos
          que escriben por WhatsApp, les responde las dudas de siempre (qué carreras hay,
          cuándo arrancan, qué diferencia hay entre una y otra) y detecta quién tiene
          intención real de inscribirse para derivarlos al asistente de admisiones.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-ink-600">
          Lo que estás viendo es una demo: podés escribirle desde la pestaña "Chat con Gatto"
          como si fueras un prospecto y ver cómo respondería en la vida real.
        </p>
      </div>

      {/* Bloque 2 — Problema/Solución */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-ink-200 bg-white p-5 shadow-soft">
          <h3 className="mb-3 text-base font-bold text-ink-800">El problema de todos los días</h3>
          <ul className="space-y-2.5 text-sm text-ink-600">
            {problemas.map(t => (
              <li key={t} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-4 w-4 flex-none items-center justify-center rounded-full bg-red-100 text-red-500">
                  <svg className="h-2.5 w-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M18 6 6 18M6 6l12 12" /></svg>
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-ink-200 bg-white p-5 shadow-soft">
          <h3 className="mb-3 text-base font-bold text-ink-800">Cómo lo resuelve Gatto</h3>
          <ul className="space-y-2.5 text-sm text-ink-600">
            {soluciones.map(t => (
              <li key={t} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-4 w-4 flex-none items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <svg className="h-2.5 w-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6 9 17l-5-5" /></svg>
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bloque 3 — No reemplaza */}
      <div className="mt-4 flex items-start gap-4 rounded-2xl border border-ink-200 bg-white p-6 shadow-soft">
        <span className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-gold-grad text-2xl shadow-gold">🤝</span>
        <div>
          <h3 className="font-serif text-lg font-bold text-ink-900">Gatto no reemplaza al asistente de admisiones: le saca el trabajo pesado</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-600">
            Se encarga de lo repetitivo — consultas, información, calificación — y deriva al
            asistente de admisiones solo lo que de verdad necesita una persona: un prospecto listo para inscribirse
            o una consulta muy específica. El resultado: el asistente de admisiones libre para hacer lo que importa.
          </p>
        </div>
      </div>

      {/* Bloque 4 — Mockup WhatsApp + pasos */}
      <div className="mt-4 grid grid-cols-1 items-center gap-8 sm:grid-cols-2">
        {/* Phone mockup */}
        <div className="mx-auto w-56 rounded-[2rem] bg-ink-900 p-3 shadow-float">
          <div className="overflow-hidden rounded-[1.5rem] bg-[#ECE5DD]">
            <div className="flex items-center gap-3 bg-[#075E54] px-3 py-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-grad text-sm">🍳</div>
              <div>
                <p className="text-xs font-semibold text-white">Gato Dumas Pilar</p>
                <p className="text-[10px] text-green-300">en línea</p>
              </div>
            </div>
            <div className="space-y-1.5 p-3">
              {waConvo.map((m, i) => (
                <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className="max-w-[85%] rounded-lg px-2.5 py-1.5 text-[10px] leading-relaxed shadow-sm"
                    style={{ background: m.from === 'user' ? '#DCF8C6' : '#fff' }}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Steps */}
        <div>
          {pasos.map(p => (
            <div key={p.n} className="mb-5 flex items-start gap-4">
              <div className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white shadow-soft">
                {p.n}
              </div>
              <div>
                <h4 className="text-sm font-semibold text-ink-900">{p.titulo}</h4>
                <p className="mt-0.5 text-xs text-ink-500">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA final */}
      <div className="grain relative mt-6 overflow-hidden rounded-3xl bg-ink-grad px-8 py-12 text-center shadow-float">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-500/25 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-8 h-44 w-44 rounded-full bg-brand-600/20 blur-2xl" />
        <h3 className="relative font-serif text-2xl font-bold text-white">Imaginate esto andando en Gato Dumas</h3>
        <p className="relative mx-auto mt-2 max-w-lg text-ink-200">
          Menos consultas sin responder, menos tiempo perdido en preguntas repetitivas.
          Más prospectos bien orientados, sin que el asistente de admisiones esté pendiente del teléfono.
        </p>
        <a href="mailto:automatizacioneshcg@gmail.com" className="btn-gold relative mt-6 text-sm">
          Hablemos de cómo llevarlo a Gato Dumas
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>
      </div>
    </div>
  )
}
