import { useState, useEffect, useRef } from 'react'

const WEBHOOK_URL = 'https://n8n.highcoachinggroup.com/webhook/gd-demo-chat'

function genSessionId() {
  return 'demo-' + Math.random().toString(36).slice(2, 10)
}

const SUGERENCIAS = [
  '¿Qué carreras tienen?',
  '¿Cuándo arranca el próximo cuatrimestre?',
  '¿Cuánto sale la Tecnicatura?',
  '¿Hay cursos cortos de pastelería?',
]

export default function ChatView() {
  const [sessionId] = useState(genSessionId)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  async function sendMessage(text) {
    if (!text.trim() || loading) return
    const userMsg = { from: 'user', text }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, sessionId }),
      })
      const data = await res.json()
      setMessages(prev => [...prev, { from: 'bot', text: data.response || '...' }])
    } catch {
      setMessages(prev => [...prev, { from: 'bot', text: 'Ups, algo salió mal. Intentá de nuevo.' }])
    } finally {
      setLoading(false)
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    sendMessage(input)
  }

  const isEmpty = messages.length === 0

  return (
    <div className="flex h-full flex-col" style={{ minHeight: 0 }}>
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 bg-white px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-xl">
            👨‍🍳
          </div>
          <div>
            <div className="font-semibold text-slate-800">Chef IA</div>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <span className="inline-block h-2 w-2 rounded-full bg-green-400" />
              Asesor virtual · En línea
            </div>
          </div>
        </div>
        <button
          className="btn-ghost text-sm"
          onClick={() => window.location.reload()}
        >
          + Nueva conversación
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4 chat-bg">
        {/* Welcome + suggestions */}
        {isEmpty && (
          <div>
            <div className="flex justify-start">
              <div
                className="max-w-[80%] px-4 py-2.5 text-sm leading-relaxed shadow-sm bg-white text-slate-700"
                style={{ borderRadius: '2px 24px 24px 24px' }}
              >
                ¡Hola! 😊 Soy Chef IA, el asesor virtual de Gato Dumas Pilar. ¿En qué te puedo ayudar hoy?
              </div>
            </div>
            <p className="mt-6 mb-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
              Probá con...
            </p>
            <div className="grid grid-cols-2 gap-2">
              {SUGERENCIAS.map(s => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left text-sm text-brand-600 transition-all hover:border-brand-200 hover:bg-brand-50"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Conversation */}
        {messages.map((m, i) => (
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

        {/* Typing indicator */}
        {loading && (
          <div className="flex justify-start">
            <div
              className="px-4 py-3 bg-white shadow-sm"
              style={{ borderRadius: '2px 24px 24px 24px' }}
            >
              <div className="flex gap-1">
                {[0, 1, 2].map(i => (
                  <span
                    key={i}
                    className="block h-2 w-2 rounded-full bg-slate-300"
                    style={{ animation: `bounce 1s ${i * 0.15}s infinite` }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="border-t border-slate-100 bg-white px-4 py-3">
        <form onSubmit={handleSubmit} className="flex items-center gap-3">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Escribile a Chef IA como si fueras un prospecto..."
            className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-brand-300 focus:bg-white"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="rounded-full bg-brand-600 p-2.5 text-white hover:bg-brand-700 disabled:opacity-40"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="m22 2-7 20-4-9-9-4 20-7z" /><path d="M22 2 11 13" />
            </svg>
          </button>
        </form>
        <p className="mt-2 text-center text-xs text-slate-400">
          Demo. En producción, Chef IA atiende desde el WhatsApp de Gato Dumas.
        </p>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-6px); }
        }
      `}</style>
    </div>
  )
}
