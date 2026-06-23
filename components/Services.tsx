'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Users,
  Scale,
  Building2,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Phone
} from 'lucide-react'

/* ─────────────────────────────────────────
   Types
───────────────────────────────────────── */
interface ServiceItem {
  text: string
}

interface ServiceCard {
  id: string
  icon: React.ElementType
  eyebrow: string
  title: string
  subtitle: string
  description: string
  items: ServiceItem[]
  cta: string
  ctaHref: string
  featured?: boolean
  badge?: string
}

/* ─────────────────────────────────────────
   Data
───────────────────────────────────────── */
const SERVICES: ServiceCard[] = [
  {
    id: 'cidadania',
    icon: Users,
    eyebrow: 'Atuação Parlamentar',
    title: 'Atendimento ao Cidadão',
    subtitle: 'Via Gabinete — Gratuito',
    description:
      'O gabinete de Leonardo Araújo está aberto a toda a população cearense. Demandas sociais, encaminhamentos legislativos e acompanhamento de políticas públicas — sem burocracia.',
    items: [
      { text: 'Encaminhamento de demandas à ALECE' },
      { text: 'Acompanhamento de projetos e votações' },
      { text: 'Indicações a secretarias estaduais' },
      { text: 'Recepção de lideranças comunitárias' },
      { text: 'Atendimento presencial e remoto' }
    ],
    cta: 'Falar com o Gabinete',
    ctaHref: '#contato'
  },
  {
    id: 'eleitoral',
    icon: Scale,
    eyebrow: 'Advocacia Especializada',
    title: 'Direito Eleitoral',
    subtitle: 'Consultoria & Representação',
    description:
      'Especialização pela Escola Superior da Magistratura e anos de vivência parlamentar. Do registro de candidatura à defesa em impugnações — assessoria técnica de alto nível para campanhas e partidos.',
    items: [
      { text: 'Registro e impugnação de candidatura' },
      { text: 'Recursos eleitorais no TRE-CE e TSE' },
      { text: 'Compliance eleitoral e prestação de contas' },
      { text: 'Direito Partidário e filiação' },
      { text: 'Consultoria para gestores em ano eleitoral' },
      { text: 'Assessoria em propaganda eleitoral' }
    ],
    cta: 'Solicitar Consulta',
    ctaHref: '#contato',
    featured: true,
    badge: 'Mais Procurado'
  },
  {
    id: 'municipal',
    icon: Building2,
    eyebrow: 'Direito Público',
    title: 'Direito Municipal',
    subtitle: 'Gestão & Administração Pública',
    description:
      'Experiência como Procurador Municipal de Pacajus e mestrando em Administração Pública. Suporte jurídico estratégico para prefeituras, autarquias e gestores públicos do Ceará.',
    items: [
      { text: 'Recuperação de créditos tributários municipais' },
      { text: 'Licitações, contratos e convênios' },
      { text: 'Pareceres e assessoria à procuradoria' },
      { text: 'Defesa em ações de improbidade' },
      { text: 'Consultoria em gestão fiscal (LRF)' }
    ],
    cta: 'Solicitar Proposta',
    ctaHref: '#contato'
  }
]

/* ─────────────────────────────────────────
   Card component
───────────────────────────────────────── */
function Card({ s, index, inView }: { s: ServiceCard; index: number; inView: boolean }) {
  const Icon = s.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 52 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.72,
        delay: index * 0.14,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={[
        'relative flex flex-col rounded-2xl overflow-hidden transition-all duration-300',
        s.featured
          ? 'bg-navy-900 border-2 border-gold-400 shadow-gold scale-[1.02] md:scale-[1.03] z-10'
          : 'bg-navy-800/70 border border-white/[0.08] hover:border-gold-400/30 hover:shadow-card-lg'
      ].join(' ')}
    >
      {/* Featured glow */}
      {s.featured && (
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 50% -10%, #C5A028 0%, transparent 60%)'
          }}
        />
      )}

      {/* Badge */}
      {s.badge && (
        <div className="absolute -top-px left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-b-xl
                           bg-gold-400 text-navy-900 text-[11px] font-bold tracking-wide uppercase">
            <Sparkles size={11} />
            {s.badge}
          </span>
        </div>
      )}

      <div className={`relative z-10 flex flex-col flex-1 p-7 lg:p-8 ${s.badge ? 'pt-10' : ''}`}>
        {/* Icon + eyebrow */}
        <div className="flex items-start justify-between mb-6">
          <div className={[
            'w-12 h-12 rounded-xl flex items-center justify-center',
            s.featured
              ? 'bg-gold-400/20 border border-gold-400/40'
              : 'bg-navy-700 border border-white/10'
          ].join(' ')}>
            <Icon
              size={22}
              strokeWidth={1.75}
              className={s.featured ? 'text-gold-400' : 'text-navy-300'}
            />
          </div>
          <span className={[
            'text-[10px] font-semibold tracking-[0.14em] uppercase px-2.5 py-1 rounded-full',
            s.featured
              ? 'text-gold-400 bg-gold-400/10 border border-gold-400/20'
              : 'text-navy-400 bg-navy-700/60 border border-white/05'
          ].join(' ')}>
            {s.eyebrow}
          </span>
        </div>

        {/* Title + subtitle */}
        <h3 className={`font-bold text-xl leading-snug mb-1 ${
          s.featured ? 'text-white' : 'text-navy-100'
        }`}>
          {s.title}
        </h3>
        <p className={`text-sm font-medium mb-4 ${
          s.featured ? 'text-gold-400' : 'text-navy-400'
        }`}>
          {s.subtitle}
        </p>

        {/* Divider */}
        <div className={`h-px mb-5 ${
          s.featured ? 'bg-gold-400/20' : 'bg-white/[0.06]'
        }`} />

        {/* Description */}
        <p className="text-navy-300 text-sm leading-relaxed mb-6">
          {s.description}
        </p>

        {/* Items */}
        <ul className="flex flex-col gap-2.5 mb-8 flex-1">
          {s.items.map((item, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.14 + 0.45 + i * 0.07, duration: 0.38 }}
              className="flex items-start gap-2.5"
            >
              <CheckCircle2
                size={14}
                strokeWidth={2.5}
                className={`flex-shrink-0 mt-0.5 ${
                  s.featured ? 'text-gold-400' : 'text-navy-400'
                }`}
              />
              <span className={`text-sm leading-snug ${
                s.featured ? 'text-navy-200' : 'text-navy-300'
              }`}>
                {item.text}
              </span>
            </motion.li>
          ))}
        </ul>

        {/* CTA */}
        <motion.a
          href={s.ctaHref}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={[
            'w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl',
            'text-sm font-bold transition-all duration-200',
            s.featured
              ? 'bg-gold-400 text-navy-900 hover:bg-gold-300 shadow-gold'
              : 'bg-navy-700 text-navy-200 border border-white/10 hover:bg-navy-600 hover:text-white'
          ].join(' ')}
        >
          <Phone size={15} strokeWidth={2.5} />
          {s.cta}
          <ArrowRight size={15} strokeWidth={2.5} />
        </motion.a>
      </div>
    </motion.div>
  )
}

/* ─────────────────────────────────────────
   Section header
───────────────────────────────────────── */
function SectionHeader({ inView }: { inView: boolean }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-14">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-center gap-3 mb-4"
      >
        <span className="gold-line" />
        <span className="text-gold-500 text-xs font-semibold tracking-[0.18em] uppercase">
          Serviços & Pautas
        </span>
        <span className="gold-line" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-4xl md:text-5xl text-white leading-tight mb-5"
      >
        Como Leonardo Araújo{' '}
        <span className="text-gold-400">pode servir a você.</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.22 }}
        className="text-navy-300 text-lg leading-relaxed"
      >
        Seja como cidadão que busca representação, candidato que precisa de
        assessoria jurídica ou gestor público em busca de suporte técnico —
        há uma forma de contar com este trabalho.
      </motion.p>
    </div>
  )
}

/* ─────────────────────────────────────────
   Main export
───────────────────────────────────────── */
export default function Services() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px 0px' })

  return (
    <section
      id="servicos"
      ref={ref}
      className="section-pad bg-navy-950 relative overflow-hidden"
    >
      {/* Background decorations */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px
                        bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px
                        bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2
                        w-[600px] h-[600px] rounded-full
                        bg-navy-800/40 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader inView={inView} />

        {/* Cards — featured card has slight scale transform */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {SERVICES.map((s, i) => (
            <Card key={s.id} s={s} index={i} inView={inView} />
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="text-center text-navy-600 text-xs mt-10 tracking-wide"
        >
          Atendimento presencial em Fortaleza-CE · Consultas remotas disponíveis para todo o Estado.
        </motion.p>
      </div>
    </section>
  )
}
