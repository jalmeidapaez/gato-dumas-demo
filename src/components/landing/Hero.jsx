import { useNavigate } from 'react-router-dom'

const convo = [
  { from: 'user', text: 'Hola! Quiero info sobre las carreras de gastronomía 😊' },
  { from: 'bot',  text: '¡Hola! Con gusto 🍳 ¿Te interesa más una carrera larga con título, o un curso corto para arrancar?' },
  { from: 'user', text: 'Una carrera larga, quiero el título' },
  { from: 'bot',  text: '¡Perfecto! La Tecnicatura Superior en Gastronomía es nuestra carrera bandera. Empieza en agosto. ¿Querés que te cuente más?' },
]

export default function Hero() {
  const navigate = useNavigate()
  return (
    <main className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 pb-20 pt-8 lg:grid-cols-2">
      {/* Left column */}
      <div className="animate-slideUp">
        <span className="chip bg-brand-100 text-brand-700">
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
          Agente Comercial con IA
        </span>

        <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
          Conocé a <span className="text-brand-600">Chef IA</span>,<br />
          el asesor que nunca duerme.
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-slate-600">
          Responde consultas de prospectos sobre carreras, aranceles e inscripciones
          las 24 horas. Califica el interés, deriva a la secretaria cuando hay
          intención real, y registra cada lead en el CRM.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button className="btn-primary text-base" onClick={() => navigate('/panel')}>
            Probar la demo
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
          <span className="text-sm text-slate-500">No necesitás instalar nada.</span>
        </div>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {['Sin consultas sin responder', 'Disponible 24/7', 'Habla como persona'].map(t => (
            <span key={t} className="inline-flex items-center gap-1.5 text-sm text-slate-600">
              <svg className="h-4 w-4 text-brand-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Right column — chat widget */}
      <div className="animate-pop mx-auto w-full max-w-sm overflow-hidden rounded-[2rem] border border-white bg-white shadow-soft">
        {/* Header */}
        <div className="flex items-center gap-3 bg-brand-600 px-5 py-4 text-white">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-xl">
            👨‍🍳
          </div>
          <div>
            <div className="font-semibold">Chef IA</div>
            <div className="flex items-center gap-1.5 text-xs text-brand-100">
              <span className="h-2 w-2 rounded-full bg-green-400 inline-block" />
              En línea
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="chat-bg space-y-2.5 px-4 py-5">
          {convo.map((m, i) => (
            <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className="max-w-[80%] px-4 py-2.5 text-sm leading-relaxed shadow-sm"
                style={{
                  borderRadius: m.from === 'user' ? '24px 2px 24px 24px' : '2px 24px 24px 24px',
                  background: m.from === 'user' ? '#2563EB' : '#fff',
                  color: m.from === 'user' ? '#fff' : '#334155',
                }}
              >
                {m.text}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
