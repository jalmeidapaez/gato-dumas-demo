import { useEffect, useRef, useState } from 'react'

/* ── Sample data (demo) ── */
const kpis = [
  { label: 'Prospectos', value: 128, delta: '+18%', up: true, icon: <UsersIcon /> },
  { label: 'Conversaciones', value: 342, delta: '+24%', up: true, icon: <ChatIcon /> },
  { label: 'Escalados a admisiones', value: 46, delta: '+9%', up: true, icon: <FlagIcon /> },
]

// Teal categorical ramp — institutional palette, reads as one system
const CAT = ['#00707C', '#45A898', '#75C2B8', '#C7E4E0', '#9CA1A5']
const carreras = [
  { name: 'Tecnicatura en Gastronomía', value: 42 },
  { name: 'Pastelería Profesional', value: 28 },
  { name: 'Cursos cortos', value: 19 },
  { name: 'Sommelier', value: 11 },
  { name: 'Otros', value: 8 },
]
const semana = [
  { d: 'Lun', v: 14 }, { d: 'Mar', v: 22 }, { d: 'Mié', v: 18 },
  { d: 'Jue', v: 27 }, { d: 'Vie', v: 31 }, { d: 'Sáb', v: 12 }, { d: 'Dom', v: 6 },
]
const funnel = [
  { label: 'Consultaron', value: 342, color: '#00707C' },
  { label: 'Calificados', value: 128, color: '#0E8A88' },
  { label: 'Escalados', value: 46, color: '#45A898' },
  { label: 'Inscriptos', value: 19, color: '#75C2B8' },
]
const leads = [
  { n: 'María Gómez', c: 'Tecnicatura en Gastronomía', e: 'Escalado', when: 'Hoy · 11:20' },
  { n: 'Juan Pérez', c: 'Pastelería Profesional', e: 'Calificado', when: 'Hoy · 10:04' },
  { n: 'Sofía Ruiz', c: 'Curso corto de panadería', e: 'Nuevo', when: 'Ayer · 19:47' },
  { n: 'Diego Sosa', c: 'Sommelier Profesional', e: 'Calificado', when: 'Ayer · 16:12' },
  { n: 'Lucía Fernández', c: 'Tecnicatura en Gastronomía', e: 'Inscripto', when: 'Lun · 09:30' },
]
const estadoStyle = {
  Nuevo: 'bg-ink-100 text-ink-600',
  Calificado: 'bg-brand-100 text-brand-700',
  Escalado: 'bg-amber-100 text-amber-800',
  Inscripto: 'bg-emerald-100 text-emerald-700',
}

export default function CRMView() {
  return (
    <div className="overflow-y-auto px-6 py-8">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-end justify-between">
          <div>
            <p className="eyebrow">Panel de leads</p>
            <h2 className="mt-1 font-serif text-3xl font-bold text-ink-900">CRM / Leads</h2>
            <p className="mt-1 text-ink-500">Cada prospecto y su carrera de interés, ordenados y a la vista.</p>
          </div>
          <span className="chip hidden bg-brand-50 text-brand-700 sm:inline-flex">Datos de ejemplo</span>
        </div>

        {/* KPIs */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {kpis.map(k => (
            <div key={k.label} className="rounded-2xl border border-ink-200 bg-white p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">{k.icon}</span>
                <span className={`text-xs font-semibold ${k.up ? 'text-emerald-600' : 'text-red-500'}`}>{k.delta}</span>
              </div>
              <p className="mt-4 font-serif text-3xl font-bold text-ink-900"><CountUp to={k.value} /></p>
              <p className="text-sm text-ink-500">{k.label}</p>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-5">
          {/* Donut — carreras */}
          <div className="rounded-2xl border border-ink-200 bg-white p-6 shadow-soft lg:col-span-2">
            <h3 className="font-serif text-lg font-semibold text-ink-900">Interés por carrera</h3>
            <p className="text-xs text-ink-400">Distribución de prospectos</p>
            <div className="mt-4 flex items-center gap-5">
              <Donut data={carreras} />
              <ul className="flex-1 space-y-2">
                {carreras.map((c, i) => (
                  <li key={c.name} className="flex items-center gap-2 text-xs">
                    <span className="h-2.5 w-2.5 flex-none rounded-full" style={{ background: CAT[i] }} />
                    <span className="flex-1 text-ink-600">{c.name}</span>
                    <span className="font-semibold text-ink-900">{c.value}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bars — semana */}
          <div className="rounded-2xl border border-ink-200 bg-white p-6 shadow-soft lg:col-span-3">
            <div className="flex items-end justify-between">
              <div>
                <h3 className="font-serif text-lg font-semibold text-ink-900">Consultas por día</h3>
                <p className="text-xs text-ink-400">Últimos 7 días</p>
              </div>
              <span className="text-xs font-semibold text-emerald-600">+24% vs. semana previa</span>
            </div>
            <Bars data={semana} />
          </div>
        </div>

        {/* Funnel */}
        <div className="mt-4 rounded-2xl border border-ink-200 bg-white p-6 shadow-soft">
          <h3 className="font-serif text-lg font-semibold text-ink-900">Embudo de conversión</h3>
          <p className="text-xs text-ink-400">De la primera consulta a la inscripción</p>
          <div className="mt-5 space-y-3">
            {funnel.map((f, i) => {
              const pct = Math.round((f.value / funnel[0].value) * 100)
              return (
                <div key={f.label} className="flex items-center gap-3">
                  <span className="w-24 flex-none text-sm text-ink-600">{f.label}</span>
                  <div className="h-8 flex-1 overflow-hidden rounded-lg bg-ink-100">
                    <div
                      className="flex h-full items-center justify-end rounded-lg px-3 text-xs font-semibold text-white transition-all duration-700"
                      style={{ width: `${pct}%`, background: f.color, transitionDelay: `${i * 120}ms` }}
                    >
                      {f.value}
                    </div>
                  </div>
                  <span className="w-10 flex-none text-right text-sm font-semibold text-ink-900">{pct}%</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Leads table */}
        <div className="mt-4 overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-soft">
          <div className="flex items-center justify-between px-6 py-4">
            <h3 className="font-serif text-lg font-semibold text-ink-900">Últimos leads</h3>
            <span className="text-xs text-ink-400">Se sincroniza con Airtable en producción</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-y border-ink-200 bg-ink-50 text-left text-xs uppercase tracking-wider text-ink-400">
                  <th className="px-6 py-3 font-semibold">Prospecto</th>
                  <th className="px-6 py-3 font-semibold">Carrera de interés</th>
                  <th className="px-6 py-3 font-semibold">Estado</th>
                  <th className="px-6 py-3 font-semibold">Última actividad</th>
                </tr>
              </thead>
              <tbody>
                {leads.map(l => (
                  <tr key={l.n} className="border-b border-ink-100 last:border-0 transition-colors hover:bg-brand-50/50">
                    <td className="px-6 py-3.5 font-medium text-ink-900">{l.n}</td>
                    <td className="px-6 py-3.5 text-ink-600">{l.c}</td>
                    <td className="px-6 py-3.5">
                      <span className={`chip ${estadoStyle[l.e]}`}>{l.e}</span>
                    </td>
                    <td className="px-6 py-3.5 text-ink-500">{l.when}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Info banner */}
        <div className="mt-4 flex gap-3 rounded-2xl border border-brand-200 bg-brand-50 px-5 py-4 text-sm text-ink-700">
          <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-brand-500 text-white">
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M12 16v-4M12 8h.01" /><circle cx="12" cy="12" r="10" /></svg>
          </span>
          <p>
            Los números de arriba son <strong>datos de ejemplo</strong> para mostrar el tablero.
            En producción, cada lead que contacte a Gatto queda registrado en <strong>Airtable</strong> con
            nombre, carrera de interés, estado y fecha — y estos gráficos se llenan solos.
          </p>
        </div>
      </div>
    </div>
  )
}

/* ── Charts (pure SVG/CSS) ── */
function Donut({ data }) {
  const total = data.reduce((s, d) => s + d.value, 0)
  const R = 52, C = 2 * Math.PI * R
  let offset = 0
  return (
    <svg viewBox="0 0 130 130" className="h-32 w-32 flex-none -rotate-90">
      <circle cx="65" cy="65" r={R} fill="none" stroke="#F5F1EA" strokeWidth="16" />
      {data.map((d, i) => {
        const len = (d.value / total) * C
        const el = (
          <circle
            key={d.name}
            cx="65" cy="65" r={R} fill="none"
            stroke={CAT[i]} strokeWidth="16"
            strokeDasharray={`${len} ${C - len}`}
            strokeDashoffset={-offset}
            strokeLinecap="butt"
          />
        )
        offset += len
        return el
      })}
      <text x="65" y="60" transform="rotate(90 65 65)" textAnchor="middle" className="fill-ink-900 font-serif" fontSize="22" fontWeight="700">128</text>
      <text x="65" y="78" transform="rotate(90 65 65)" textAnchor="middle" className="fill-ink-400" fontSize="9">prospectos</text>
    </svg>
  )
}

function Bars({ data }) {
  const max = Math.max(...data.map(d => d.v))
  const [run, setRun] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setRun(true); obs.disconnect() } }, { threshold: 0.4 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  const TRACK = 150 // px available for the tallest bar
  return (
    <div ref={ref} className="mt-5 flex items-end justify-between gap-2" style={{ height: `${TRACK + 24}px` }}>
      {data.map((d, i) => (
        <div key={d.d} className="flex flex-1 flex-col items-center justify-end gap-2">
          <span className="text-xs font-semibold text-ink-500">{d.v}</span>
          <div
            className="w-full rounded-t-lg bg-gold-grad transition-all duration-700 ease-out"
            style={{ height: `${run ? (d.v / max) * TRACK : 0}px`, transitionDelay: `${i * 70}ms` }}
            title={`${d.v} consultas`}
          />
          <span className="text-xs text-ink-400">{d.d}</span>
        </div>
      ))}
    </div>
  )
}

function CountUp({ to, duration = 1200 }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      obs.disconnect()
      const start = performance.now()
      const tick = now => {
        const p = Math.min((now - start) / duration, 1)
        setVal(Math.round((1 - Math.pow(1 - p, 3)) * to))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.5 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [to, duration])
  return <span ref={ref}>{val}</span>
}

function UsersIcon() { return <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /></svg> }
function ChatIcon() { return <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg> }
function FlagIcon() { return <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" /><line x1="4" y1="22" x2="4" y2="15" /></svg> }
