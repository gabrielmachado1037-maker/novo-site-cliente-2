'use client'

import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Send,
  CheckCircle2,
  ChevronDown
} from 'lucide-react'

/* ─────────────────────────────────────────
   Types
───────────────────────────────────────── */
type FormState = 'idle' | 'sending' | 'success' | 'error'

interface FormData {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

const SUBJECTS = [
  'Demanda ao Gabinete',
  'Consulta Jurídica — Direito Eleitoral',
  'Consulta Jurídica — Direito Municipal',
  'Imprensa / Assessoria',
  'Parcerias Institucionais',
  'Outro assunto'
]

/* ─────────────────────────────────────────
   Contact info items
───────────────────────────────────────── */
const INFO_ITEMS = [
  {
    icon: Phone,
    label: 'Telefone',
    value: '(85) 3277-2800',
    sub: 'Seg–Sex · 8h às 18h'
  },
  {
    icon: Mail,
    label: 'E-mail',
    value: 'gabinete@leonardoaraujo.com.br',
    sub: 'Resposta em até 48h úteis'
  },
  {
    icon: MapPin,
    label: 'Endereço',
    value: 'Assembleia Legislativa do Ceará',
    sub: 'Av. Desembargador Moreira, 2807 · Fortaleza, CE'
  }
]

const SOCIAL = [
  {
    icon: Instagram,
    label: 'Instagram',
    handle: '@deputadoleonardoaraujo',
    href: 'https://www.instagram.com/deputadoleonardoaraujo/'
  },
  {
    icon: Facebook,
    label: 'Facebook',
    handle: '/deputadoleonardoaraujo',
    href: 'https://www.facebook.com/deputadoleonardoaraujo/'
  }
]

/* ─────────────────────────────────────────
   Input helpers
───────────────────────────────────────── */
const inputBase =
  'w-full bg-navy-800 border border-white/[0.10] rounded-xl px-4 py-3.5 ' +
  'text-white text-sm placeholder-navy-500 ' +
  'focus:outline-none focus:border-gold-400/60 focus:bg-navy-700/80 ' +
  'transition-all duration-200'

/* ─────────────────────────────────────────
   Section header
───────────────────────────────────────── */
function SectionHeader({ inView }: { inView: boolean }) {
  return (
    <div className="mb-12 lg:mb-0">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3 mb-4"
      >
        <span className="gold-line" />
        <span className="text-gold-500 text-xs font-semibold tracking-[0.18em] uppercase">
          Contato
        </span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-4xl md:text-5xl text-white leading-tight mb-5"
      >
        Fale com o{' '}
        <span className="text-gold-400">Gabinete.</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.22 }}
        className="text-navy-300 text-lg leading-relaxed mb-10 max-w-md"
      >
        Cidadão, cliente ou parceiro — todas as mensagens são lidas
        e respondidas pela equipe do Dr. Leonardo Araújo.
      </motion.p>

      {/* Info items */}
      <div className="flex flex-col gap-5">
        {INFO_ITEMS.map((item, i) => {
          const Icon = item.icon
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.35 + i * 0.1 }}
              className="flex items-start gap-4"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gold-400/10
                              border border-gold-400/20 flex items-center justify-center">
                <Icon size={16} className="text-gold-400" strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-navy-400 text-xs font-semibold tracking-widest uppercase mb-0.5">
                  {item.label}
                </p>
                <p className="text-white text-sm font-medium leading-snug">{item.value}</p>
                <p className="text-navy-500 text-xs mt-0.5">{item.sub}</p>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Social links */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55, delay: 0.7 }}
        className="mt-8 flex flex-col gap-3"
      >
        <p className="text-navy-500 text-xs font-semibold tracking-widest uppercase">
          Redes Sociais
        </p>
        <div className="flex gap-3">
          {SOCIAL.map(s => {
            const Icon = s.icon
            return (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.06, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl
                           bg-navy-800 border border-white/[0.08]
                           hover:border-gold-400/30 hover:bg-navy-700
                           transition-all duration-200 group"
                aria-label={s.label}
              >
                <Icon size={15} className="text-navy-400 group-hover:text-gold-400 transition-colors" />
                <span className="text-navy-300 text-xs font-medium group-hover:text-white transition-colors">
                  {s.handle}
                </span>
              </motion.a>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}

/* ─────────────────────────────────────────
   Contact form
───────────────────────────────────────── */
function ContactForm({ inView }: { inView: boolean }) {
  const [form, setForm] = useState<FormData>({
    name: '', email: '', phone: '', subject: '', message: ''
  })
  const [state, setState] = useState<FormState>('idle')

  const update = (field: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm(prev => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setState('sending')
    // Simulate async submit — connect to your backend/email service here
    await new Promise(r => setTimeout(r, 1400))
    setState('success')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative rounded-2xl bg-navy-800/60 border border-white/[0.08]
                 backdrop-blur-sm p-7 md:p-8 overflow-hidden"
    >
      {/* Gold top accent */}
      <div className="absolute top-0 left-0 right-0 h-0.5
                      bg-gradient-to-r from-transparent via-gold-400/60 to-transparent" />

      <AnimatePresence mode="wait">
        {state === 'success' ? (
          /* Success state */
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-center justify-center text-center py-12 gap-5"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
              className="w-16 h-16 rounded-full bg-gold-400/15 border border-gold-400/30
                         flex items-center justify-center"
            >
              <CheckCircle2 size={32} className="text-gold-400" />
            </motion.div>
            <div>
              <h3 className="text-white font-bold text-xl mb-2">Mensagem recebida!</h3>
              <p className="text-navy-300 text-sm leading-relaxed max-w-xs">
                Nossa equipe retornará em até <strong className="text-white">48 horas úteis</strong>.
                Obrigado pelo contato, {form.name.split(' ')[0]}.
              </p>
            </div>
          </motion.div>
        ) : (
          /* Form state */
          <motion.form
            key="form"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
            noValidate
          >
            <h3 className="text-white font-bold text-lg mb-1">
              Envie sua mensagem
            </h3>

            {/* Name + Email row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-navy-400 text-xs font-semibold tracking-wide uppercase">
                  Nome completo *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={update('name')}
                  placeholder="Seu nome"
                  className={inputBase}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-navy-400 text-xs font-semibold tracking-wide uppercase">
                  E-mail *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={update('email')}
                  placeholder="seu@email.com"
                  className={inputBase}
                />
              </div>
            </div>

            {/* Phone + Subject row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-navy-400 text-xs font-semibold tracking-wide uppercase">
                  Telefone
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={update('phone')}
                  placeholder="(85) 9 0000-0000"
                  className={inputBase}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-navy-400 text-xs font-semibold tracking-wide uppercase">
                  Assunto *
                </label>
                <div className="relative">
                  <select
                    required
                    value={form.subject}
                    onChange={update('subject')}
                    className={`${inputBase} appearance-none pr-10 cursor-pointer`}
                  >
                    <option value="" disabled>Selecione…</option>
                    {SUBJECTS.map(s => (
                      <option key={s} value={s} className="bg-navy-800">{s}</option>
                    ))}
                  </select>
                  <ChevronDown
                    size={15}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-navy-500 pointer-events-none"
                  />
                </div>
              </div>
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1.5">
              <label className="text-navy-400 text-xs font-semibold tracking-wide uppercase">
                Mensagem *
              </label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={update('message')}
                placeholder="Descreva brevemente sua demanda ou dúvida…"
                className={`${inputBase} resize-none`}
              />
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={state === 'sending'}
              whileHover={state === 'idle' ? { scale: 1.02 } : {}}
              whileTap={state === 'idle' ? { scale: 0.98 } : {}}
              className="w-full flex items-center justify-center gap-2.5 py-4 rounded-xl
                         bg-gold-400 text-navy-900 font-bold text-sm
                         hover:bg-gold-300 active:bg-gold-500
                         disabled:opacity-60 disabled:cursor-not-allowed
                         transition-colors shadow-gold mt-1"
            >
              {state === 'sending' ? (
                <>
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}
                    className="w-4 h-4 border-2 border-navy-900/40 border-t-navy-900
                               rounded-full inline-block"
                  />
                  Enviando…
                </>
              ) : (
                <>
                  <Send size={16} strokeWidth={2.5} />
                  Enviar mensagem
                </>
              )}
            </motion.button>

            <p className="text-navy-600 text-[11px] text-center leading-snug">
              Seus dados são tratados com sigilo e não serão compartilhados com terceiros.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* ─────────────────────────────────────────
   Main export
───────────────────────────────────────── */
export default function Contact() {
  const ref    = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px 0px' })

  return (
    <section
      id="contato"
      ref={ref}
      className="section-pad bg-navy-900 relative overflow-hidden"
    >
      {/* Decorative bg */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px
                        bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />
        <div className="absolute -top-40 left-1/4 w-[500px] h-[500px]
                        rounded-full bg-navy-800/60 blur-3xl -translate-x-1/2" />
        <div className="absolute bottom-0 right-0 w-80 h-80
                        bg-gold-400/[0.03] rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <SectionHeader inView={inView} />
          <ContactForm inView={inView} />
        </div>
      </div>
    </section>
  )
}
