'use client'

import { useRef } from 'react'
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform
} from 'framer-motion'
import {
  Users,
  Scale,
  ShieldCheck,
  TrendingUp,
  CheckCircle2,
  ArrowUpRight
} from 'lucide-react'

/* ─────────────────────────────────────────
   Types
───────────────────────────────────────── */
interface Result {
  text: string
}

interface FeatureCard {
  id: string
  icon: React.ElementType
  eyebrow: string
  title: string
  description: string
  results: Result[]
  stat: { value: string; label: string }
  accent: string      // Tailwind bg for icon ring
  href: string
}

/* ─────────────────────────────────────────
   Data — personalizado com base no perfil
───────────────────────────────────────── */
const FEATURES: FeatureCard[] = [
  {
    id: 'juventude',
    icon: Users,
    eyebrow: 'Pauta Social',
    title: 'Políticas para a Juventude',
    description:
      'À frente da Comissão da Juventude na ALECE, Leonardo Araújo transformou demandas geracionais em legislação concreta — conectando jovens cearenses a direitos, oportunidades e voz política.',
    results: [
      { text: 'Presidente da Comissão da Juventude na ALECE' },
      { text: 'Lei estadual: Semana dos Migrantes e Refugiados no Ceará' },
      { text: 'Fomento à empregabilidade juvenil em municípios do interior' }
    ],
    stat: { value: '64.781', label: 'votos — mandato 2019–2022' },
    accent: 'from-gold-400/20 to-gold-400/5',
    href: '#atuacao'
  },
  {
    id: 'direito-eleitoral',
    icon: Scale,
    eyebrow: 'Advocacia Especializada',
    title: 'Direito Eleitoral e Municipal',
    description:
      'Com especialização pela Escola Superior da Magistratura e mestrado em Administração Pública (Universidade de Lisboa), Leonardo alia rigor técnico-jurídico à vivência parlamentar para oferecer assessoria de alto nível.',
    results: [
      { text: 'Especialista em Direito Eleitoral e Processual' },
      { text: 'Ex-Conselheiro Estadual da OAB-CE (2009–2012)' },
      { text: 'Ex-Procurador Municipal de Pacajus — recuperação de créditos públicos' }
    ],
    stat: { value: '20+ anos', label: 'de experiência jurídica' },
    accent: 'from-navy-500/30 to-navy-500/5',
    href: '#servicos'
  },
  {
    id: 'controle-publico',
    icon: ShieldCheck,
    eyebrow: 'Fiscalização & Transparência',
    title: 'Controle e Fiscalização Pública',
    description:
      'Membro titular das Comissões de Fiscalização e Controle e de Constituição, Justiça e Redação, Leonardo atuou na linha de frente do combate ao desperdício e na defesa dos direitos do consumidor cearense.',
    results: [
      { text: 'Membro titular — Comissão de Fiscalização e Controle' },
      { text: 'Membro titular — Comissão de Defesa do Consumidor' },
      { text: 'Membro titular — Comissão de Constituição, Justiça e Redação' }
    ],
    stat: { value: '3 comissões', label: 'de fiscalização e controle' },
    accent: 'from-graphite-500/20 to-graphite-500/5',
    href: '#atuacao'
  }
]

/* ─────────────────────────────────────────
   Animated stat number
───────────────────────────────────────── */
function AnimatedStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex items-center gap-2 pt-4 border-t border-white/10 mt-4">
      <TrendingUp size={14} className="text-gold-400 flex-shrink-0" />
      <p className="text-xs text-navy-300 leading-snug">
        <span className="text-white font-bold">{value}</span>
        {' '}— {label}
      </p>
    </div>
  )
}

/* ─────────────────────────────────────────
   Individual card
───────────────────────────────────────── */
function Card({ card, index }: { card: FeatureCard; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(cardRef, { once: true, margin: '-80px 0px' })

  // Magnetic hover effect
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 200, damping: 20 })
  const springY = useSpring(y, { stiffness: 200, damping: 20 })
  const rotateX = useTransform(springY, [-0.5, 0.5], [3, -3])
  const rotateY = useTransform(springX, [-0.5, 0.5], [-3, 3])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  const handleMouseLeave = () => { x.set(0); y.set(0) }

  const Icon = card.icon

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 48 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.14,
        ease: [0.22, 1, 0.36, 1]
      }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative flex flex-col rounded-2xl border border-white/[0.08]
                 bg-navy-800/70 backdrop-blur-sm overflow-hidden
                 hover:border-gold-400/30 hover:shadow-card-lg
                 transition-shadow duration-400 cursor-default"
    >
      {/* Top gradient shimmer on hover */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            'radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 0%), rgba(197,160,40,0.06), transparent 60%)'
        }}
      />

      {/* Gold top border accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/40 to-transparent
                      opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10 flex flex-col flex-1 p-7 lg:p-8">
        {/* Icon + eyebrow row */}
        <div className="flex items-start justify-between mb-6">
          <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${card.accent}
                          flex items-center justify-center
                          border border-white/10
                          group-hover:scale-110 group-hover:shadow-gold
                          transition-transform duration-300`}>
            <Icon size={26} className="text-gold-400" strokeWidth={1.75} />
          </div>
          <span className="text-[10px] font-semibold tracking-[0.15em] uppercase
                           text-gold-400/70 bg-gold-400/10 border border-gold-400/20
                           px-2.5 py-1 rounded-full">
            {card.eyebrow}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-white font-bold text-xl leading-snug mb-3
                       group-hover:text-gold-200 transition-colors duration-300">
          {card.title}
        </h3>

        {/* Description */}
        <p className="text-navy-300 text-sm leading-relaxed mb-6">
          {card.description}
        </p>

        {/* Results list */}
        <ul className="flex flex-col gap-2.5 mb-auto">
          {card.results.map((r, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -12 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.14 + 0.4 + i * 0.08, duration: 0.4 }}
              className="flex items-start gap-2.5"
            >
              <CheckCircle2
                size={14}
                className="text-gold-400 flex-shrink-0 mt-0.5"
                strokeWidth={2.5}
              />
              <span className="text-navy-200 text-sm leading-snug">{r.text}</span>
            </motion.li>
          ))}
        </ul>

        {/* Animated stat */}
        <AnimatedStat value={card.stat.value} label={card.stat.label} />

        {/* CTA link */}
        <motion.a
          href={card.href}
          whileHover={{ x: 3 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          className="inline-flex items-center gap-1.5 mt-5 text-gold-400
                     text-sm font-semibold group/link"
        >
          Saiba mais
          <ArrowUpRight
            size={15}
            className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5
                       transition-transform duration-200"
          />
        </motion.a>
      </div>
    </motion.div>
  )
}

/* ─────────────────────────────────────────
   Section header
───────────────────────────────────────── */
function SectionHeader() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px 0px' })

  return (
    <div ref={ref} className="max-w-2xl mb-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3 mb-4"
      >
        <span className="gold-line" />
        <span className="text-gold-500 text-xs font-semibold tracking-[0.18em] uppercase">
          Pautas & Áreas de Atuação
        </span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-4xl md:text-5xl text-white leading-tight mb-5"
      >
        Compromisso que se{' '}
        <span className="text-gold-400">prova</span>{' '}
        em resultados.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.22 }}
        className="text-graphite-300 text-lg leading-relaxed"
      >
        Três frentes de atuação — política, jurídica e fiscal — que definem
        um mandato orientado pelo interesse público e pela ética profissional.
      </motion.p>
    </div>
  )
}

/* ─────────────────────────────────────────
   Main export
───────────────────────────────────────── */
export default function Features() {
  return (
    <section
      id="atuacao"
      className="section-pad bg-navy-950 relative overflow-hidden"
    >
      {/* Subtle bg decoration */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-40
                        bg-gradient-to-b from-gold-400/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-96 h-96
                        bg-navy-800/50 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
        <div className="absolute top-1/4 right-0 w-64 h-64
                        bg-gold-400/[0.03] rounded-full blur-3xl translate-x-1/3" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader />

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((card, i) => (
            <Card key={card.id} card={card} index={i} />
          ))}
        </div>

        {/* Bottom divider */}
        <div className="mt-16 flex items-center gap-4">
          <div className="flex-1 h-px bg-white/[0.06]" />
          <span className="text-navy-500 text-xs tracking-widest uppercase font-medium">
            MDB · Ceará · OAB-CE
          </span>
          <div className="flex-1 h-px bg-white/[0.06]" />
        </div>
      </div>
    </section>
  )
}
