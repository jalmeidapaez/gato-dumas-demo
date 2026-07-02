const pasos = [
  {
    n: 1,
    titulo: 'Conectamos Chef IA al WhatsApp de Gato Dumas',
    desc: 'Usamos el número que ya tienen. Los prospectos escriben al mismo WhatsApp de siempre.',
  },
  {
    n: 2,
    titulo: 'Chef IA atiende, califica y orienta solo, 24/7',
    desc: 'Responde consultas, recomienda carreras y detecta quién tiene intención real de inscribirse.',
  },
  {
    n: 3,
    titulo: 'Cada lead queda en el CRM',
    desc: 'Nombre, carrera de interés y estado se guardan en Airtable automáticamente.',
  },
  {
    n: 4,
    titulo: 'La secretaria solo recibe los que van en serio',
    desc: 'Chef IA le pasa el prospecto calificado con todo el contexto. Cero tiempo perdido en consultas repetitivas.',
  },
]

const waConvo = [
  { from: 'user', text: 'Hola! Me interesa estudiar gastronomía, ¿tienen carreras con título?' },
  { from: 'bot',  text: '¡Hola! 😊 Sí, tenemos la Tecnicatura Superior en Gastronomía, que es título terciario oficial. ¿Ya tenés experiencia en cocina o sería tu primer acercamiento?' },
  { from: 'user', text: 'Sería mi primera carrera, no tengo experiencia' },
  { from: 'bot',  text: '¡Perfecto para arrancar! La Tecnicatura está hecha para eso. Inicia en agosto. ¿Querés que te conecte con alguien de la sede para hablar de la inscripción? 🎓' },
]

export default function ComoFuncionaView() {
  return (
    <div className="px-6 py-8 max-w-3xl">
      <h2 className="text-2xl font-bold text-slate-800">Cómo funciona</h2>
      <p className="mt-1 text-slate-500">En criollo, sin tecnicismos: qué es esto y por qué le sirve a Gato Dumas.</p>

      {/* Bloque 1 */}
      <div className="mt-6 rounded-2xl border border-slate-100 bg-white p-6">
        <h3 className="text-lg font-bold text-slate-800 mb-3">¿Qué es esto?</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          Chef IA es un asesor virtual con inteligencia artificial. Atiende a los prospectos
          que escriben por WhatsApp, les responde las dudas de siempre (qué carreras hay,
          cuándo arrancan, qué diferencia hay entre una y otra) y detecta quién tiene
          intención real de inscribirse para derivarlos a la secretaria.
        </p>
        <p className="mt-3 text-sm text-slate-600 leading-relaxed">
          Lo que estás viendo es una demo: podés escribirle desde la pestaña "Chat con Chef IA"
          como si fueras un prospecto y ver cómo respondería en la vida real.
        </p>
      </div>

      {/* Bloque 2 — Problema/Solución */}
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="rounded-2xl border border-slate-100 bg-white p-5">
          <h3 className="text-base font-bold text-slate-700 mb-3">El problema de todos los días</h3>
          <ul className="space-y-2 text-sm text-slate-600">
            <li>😰 Prospectos que escriben fuera de horario y no reciben respuesta.</li>
            <li>⏰ Horas perdidas contestando siempre las mismas preguntas.</li>
            <li>📋 Leads en Excel que se pierden o quedan desactualizados.</li>
            <li>😵 La secretaria desbordada entre atender alumnos y prospectos.</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-5">
          <h3 className="text-base font-bold text-slate-700 mb-3">Cómo lo resuelve Chef IA</h3>
          <ul className="space-y-2 text-sm text-slate-600">
            {[
              'Responde al instante, las 24 horas, los 365 días.',
              'Califica el interés y recomienda la carrera ideal.',
              'Registra cada lead automáticamente en Airtable.',
              'Solo deriva a la secretaria cuando vale la pena.',
            ].map(t => (
              <li key={t} className="flex items-start gap-2">
                <svg className="mt-0.5 h-4 w-4 flex-none text-brand-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bloque 3 — No reemplaza */}
      <div className="mt-4 rounded-2xl border border-slate-100 bg-white p-6 flex items-start gap-4">
        <span className="text-4xl">🤝</span>
        <div>
          <h3 className="font-bold text-slate-800">Chef IA no reemplaza a la secretaria: le saca el trabajo pesado</h3>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Se encarga de lo repetitivo — consultas, información, calificación — y deriva a la
            secretaria solo lo que de verdad necesita una persona: un prospecto listo para inscribirse
            o una consulta muy específica. El resultado: la secretaria libre para hacer lo que importa.
          </p>
        </div>
      </div>

      {/* Bloque 4 — Mockup WhatsApp + pasos */}
      <div className="mt-4 grid grid-cols-2 gap-8 items-center">
        {/* Phone mockup */}
        <div className="mx-auto w-56 rounded-[2rem] bg-slate-800 p-3 shadow-2xl">
          <div className="rounded-[1.5rem] bg-[#ECE5DD] overflow-hidden">
            {/* WA header */}
            <div className="flex items-center gap-3 bg-[#075E54] px-3 py-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-200 text-sm">🍳</div>
              <div>
                <p className="text-xs font-semibold text-white">Gato Dumas Pilar</p>
                <p className="text-[10px] text-green-300">en línea</p>
              </div>
            </div>
            {/* Messages */}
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
              <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
                {p.n}
              </div>
              <div>
                <h4 className="font-semibold text-slate-800 text-sm">{p.titulo}</h4>
                <p className="mt-0.5 text-xs text-slate-500">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA final */}
      <div className="relative mt-6 overflow-hidden rounded-3xl bg-brand-600 px-8 py-10 text-center">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
        <div className="absolute -bottom-12 -left-8 h-44 w-44 rounded-full bg-white/10" />
        <h3 className="relative text-2xl font-extrabold text-white">Imaginate esto andando en Gato Dumas</h3>
        <p className="relative mt-2 text-brand-100">
          Menos consultas sin responder, menos tiempo perdido en preguntas repetitivas.
          Más prospectos bien orientados, sin que la secretaria esté pendiente del teléfono.
        </p>
        <a
          href="mailto:pilar@gatodumas.com"
          className="relative mt-6 inline-flex items-center rounded-2xl bg-white px-6 py-3 font-semibold text-brand-700 hover:bg-brand-50"
        >
          Hablemos de cómo llevarlo a Gato Dumas →
        </a>
      </div>
    </div>
  )
}
