import { useNavigate } from 'react-router-dom'

export default function CTASection() {
  const navigate = useNavigate()
  return (
    <section className="py-16">
      <div className="mx-auto max-w-4xl px-6">
        <div className="relative overflow-hidden rounded-3xl bg-brand-600 px-8 py-12 text-center shadow-soft">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
          <div className="absolute -bottom-12 -left-8 h-44 w-44 rounded-full bg-white/10" />

          <h2 className="relative text-3xl font-extrabold text-white">
            Mirá a Chef IA en acción
          </h2>
          <p className="relative mx-auto mt-3 max-w-lg text-brand-100">
            Entrá al panel, escribile como si fueras un prospecto y descubrí
            cómo atendería a los interesados en estudiar en Gato Dumas.
          </p>
          <button
            className="relative mt-8 inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-base font-semibold text-brand-700 shadow-lg transition-all hover:bg-brand-50 active:scale-[0.98]"
            onClick={() => navigate('/panel')}
          >
            Entrar al panel
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
