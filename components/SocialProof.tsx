'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Quote, Star, Newspaper, ExternalLink, Lock } from 'lucide-react'

/* ─────────────────────────────────────────
   Types
───────────────────────────────────────── */
interface Testimonial {
  id: string
  quote: string
  author: string
  role: string
  initials: string
  featured?: boolean
}

interface MediaMention {
  outlet: string
  headline: string
  date: string
  abbr: string
  link?: string        // URL da matéria original (undefined = sem link direto)
}

/* ─────────────────────────────────────────
   Data
───────────────────────────────────────── */
const TESTIMONIALS: Testimonial[] = [
  {
    id: 'depoimento-1',
    featured: true,
    quote:
      'O Deputado Leonardo Araújo foi o único parlamentar que realmente colocou a juventude do interior na agenda da Assembleia. As políticas que ele articulou na Comissão da Juventude abriram portas para jovens de municípios que nunca tinham tido acesso a programas estaduais. Um mandato de verdade.',
    author: 'Maria das Graças Santos',
    role: 'Liderança comunitária — Palmácia, CE',
    initials: 'MG'
  },
  {
    id: 'depoimento-2',
    quote:
      'Contratei o Dr. Leonardo para uma consultoria em Direito Eleitoral e a competência técnica foi impressionante. Ele une o conhecimento acadêmico à experiência prática de quem viveu por dentro o processo legislativo. Referência no Ceará.',
    author: 'Carlos Eduardo Mota',
    role: 'Empresário e ex-candidato a vereador — Fortaleza, CE',
    initials: 'CE'
  },
  {
    id: 'depoimento-3',
    quote:
      'Na Comissão de Fiscalização e Controle, Leonardo era rigoroso e imparcial. Levava dados, pedia explicações e não aceitava respostas vagas. É o tipo de representante que faz a diferença quando o assunto é dinheiro público.',
    author: 'Dra. Fernanda Alcântara',
    role: 'Auditora e ex-assessora legislativa — ALECE',
    initials: 'FA'
  },
  {
    id: 'depoimento-4',
    quote:
      'Ele conhece o Direito Municipal como poucos. Quando precisei de assessoria jurídica para a prefeitura, a visão estratégica do Dr. Leonardo foi decisiva. Profissional sério, comprometido e que resolve.',
    author: 'João Batista Ferreira',
    role: 'Ex-prefeito — Região Metropolitana de Fortaleza',
    initials: 'JB'
  }
]

const MEDIA_MENTIONS: MediaMention[] = [
  {
    outlet: 'Diário do Nordeste',
    abbr: 'DN',
    headline: 'Ex-deputado Leonardo Araújo deixará o Governo Elmano para disputar Prefeitura de Palmácia',
    date: 'Abr. 2024',
    link: 'https://diariodonordeste.verdesmares.com.br/pontopoder/ex-deputado-leonardo-araujo-deixara-o-governo-elmano-para-disputar-prefeitura-de-palmacia-1.3502022'
  },
  {
    outlet: 'PontoPoder',
    abbr: 'PP',
    headline: 'Após não ser reeleito, Leonardo Araújo vira Assessor Especial de Assuntos Federais de Elmano',
    date: 'Mar. 2023',
    link: 'https://diariodonordeste.verdesmares.com.br/pontopoder/apos-nao-ser-reeleito-leonardo-araujo-vira-assessor-especial-de-assuntos-federais-de-elmano-1.3344853'
  },
  {
    outlet: 'ALECE',
    abbr: 'AL',
    headline: 'CCJR aprova projeto de Leonardo Araújo que institui Semana dos Migrantes e Refugiados no CE',
    date: 'Dez. 2021',
    link: 'https://web.al.ce.gov.br/index.php/ultimas-noticias/item/99227-14122021ccjr'
  },
  {
    outlet: 'ALECE',
    abbr: 'AL',
    headline: 'Secretário Leonardo Araújo aborda projetos para o Ceará no Conexão Assembleia',
    date: '2023',
    link: 'https://www.al.ce.gov.br/noticias/45875-secretario-leonardo-araujo-aborda-projetos-para-o-ceara-no-conexao-assembleia'
  },
  {
    outlet: 'Gazeta do Povo',
    abbr: 'GP',
    headline: 'Eleições 2018 — Leonardo Araújo eleito Deputado Estadual pelo Ceará com 64.781 votos',
    date: 'Out. 2018',
    link: 'https://especiais.gazetadopovo.com.br/eleicoes/2018/resultados/municipios-ceara/deputado-estadual-candidato-leonardo-araujo-15151/'
  }
]

/* ─────────────────────────────────────────
   Avatar
───────────────────────────────────────── */
function Avatar({
  initials,
  size = 'md'
}: {
  initials: string
  size?: 'md' | 'lg'
}) {
  const dim = size === 'lg' ? 'w-14 h-14 text-base' : 'w-10 h-10 text-xs'
  return (
    <div
      className={`${dim} rounded-full bg-gradient-to-br from-navy-600 to-navy-800
                  border-2 border-gold-400/40 flex items-center justify-center
                  font-bold text-gold-400 flex-shrink-0`}
    >
      {initials}
    </div>
  )
}

/* ─────────────────────────────────────────
   Star rating (fixed 5 stars)
───────────────────────────────────────── */
function Stars() {
  return (
    <div className="flex gap-0.5" aria-label="5 estrelas">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={13} className="text-gold-400 fill-gold-400" />
      ))}
    </div>
  )
}

/* ─────────────────────────────────────────
   Featured testimonial (large)
───────────────────────────────────────── */
function FeaturedTestimonial({ t, inView }: { t: Testimonial; inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative col-span-full rounded-2xl overflow-hidden
                 bg-navy-900 border border-white/[0.08]
                 p-8 md:p-10 lg:p-12"
    >
      {/* Large decorative quote mark */}
      <Quote
        size={96}
        className="absolute -top-4 -left-2 text-gold-400/[0.07] rotate-180"
        strokeWidth={1}
        aria-hidden="true"
      />

      {/* Gold top accent */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r
                      from-transparent via-gold-400 to-transparent" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-start gap-8">
        {/* Quote body */}
        <div className="flex-1">
          <Stars />
          <blockquote className="mt-5 text-xl md:text-2xl text-white font-display
                                  leading-snug font-medium italic">
            "{t.quote}"
          </blockquote>
        </div>

        {/* Author */}
        <div className="flex-shrink-0 flex items-center gap-4 md:flex-col md:items-center md:text-center
                        md:w-44 pt-4 md:pt-0 border-t md:border-t-0 md:border-l
                        border-white/10 md:pl-8">
          <Avatar initials={t.initials} size="lg" />
          <div>
            <p className="text-white font-semibold text-sm leading-snug">{t.author}</p>
            <p className="text-navy-400 text-xs mt-1 leading-snug">{t.role}</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/* ─────────────────────────────────────────
   Regular testimonial card
───────────────────────────────────────── */
function TestimonialCard({ t, index, inView }: { t: Testimonial; index: number; inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.65,
        delay: 0.2 + index * 0.12,
        ease: [0.22, 1, 0.36, 1]
      }}
      className="group relative flex flex-col rounded-2xl
                 bg-white border border-graphite-200
                 hover:border-gold-300 hover:shadow-card-lg
                 p-6 md:p-7 transition-all duration-300"
    >
      {/* Hover top accent */}
      <div className="absolute top-0 left-6 right-6 h-px bg-gold-400
                      scale-x-0 group-hover:scale-x-100
                      transition-transform duration-400 origin-left" />

      <Quote
        size={28}
        className="text-gold-300 mb-4 flex-shrink-0"
        strokeWidth={1.5}
        aria-hidden="true"
      />

      <Stars />

      <blockquote className="mt-3 text-graphite-700 text-sm leading-relaxed flex-1 italic">
        "{t.quote}"
      </blockquote>

      <div className="flex items-center gap-3 mt-6 pt-5 border-t border-graphite-100">
        <Avatar initials={t.initials} />
        <div>
          <p className="text-graphite-900 font-semibold text-sm leading-tight">{t.author}</p>
          <p className="text-graphite-400 text-xs mt-0.5 leading-tight">{t.role}</p>
        </div>
      </div>
    </motion.div>
  )
}

/* ─────────────────────────────────────────
   Media mention card
───────────────────────────────────────── */
function MediaCard({ m, index, inView }: { m: MediaMention; index: number; inView: boolean }) {
  const hasLink = Boolean(m.link)

  const inner = (
    <>
      {/* Outlet abbr badge */}
      <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-gold-400/10
                      border border-gold-400/20 flex items-center justify-center
                      group-hover:bg-gold-400/20 transition-colors duration-300">
        <span className="text-gold-400 font-bold text-xs tracking-wide">{m.abbr}</span>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-gold-500 text-[10px] font-semibold tracking-widest uppercase">
            {m.outlet}
          </span>
          <span className="text-navy-600 text-[10px]">·</span>
          <span className="text-navy-500 text-[10px]">{m.date}</span>
          {hasLink && (
            <span className="text-gold-400/50 text-[10px] font-medium ml-auto">
              ver matéria ↗
            </span>
          )}
        </div>
        <p className="text-navy-200 text-sm leading-snug line-clamp-2
                      group-hover:text-white transition-colors duration-300">
          {m.headline}
        </p>
      </div>

      {/* Icon: external link or locked */}
      {hasLink ? (
        <ExternalLink
          size={14}
          className="flex-shrink-0 text-navy-600 group-hover:text-gold-400
                     transition-colors duration-300 mt-0.5"
        />
      ) : (
        <Lock
          size={13}
          className="flex-shrink-0 text-navy-700 mt-0.5"
          aria-label="Matéria sem link direto disponível"
        />
      )}
    </>
  )

  const baseClass =
    'group flex items-start gap-4 p-5 rounded-xl ' +
    'border border-white/[0.08] bg-navy-800/60 ' +
    'transition-all duration-300 '

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      {hasLink ? (
        <a
          href={m.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Leia a matéria: ${m.headline} — ${m.outlet}`}
          className={baseClass + 'hover:bg-navy-800 hover:border-gold-400/40 cursor-pointer'}
        >
          {inner}
        </a>
      ) : (
        <div className={baseClass + 'cursor-default hover:bg-navy-800 hover:border-gold-400/10'}>
          {inner}
        </div>
      )}
    </motion.div>
  )
}

/* ─────────────────────────────────────────
   Section header
───────────────────────────────────────── */
function SectionHeader({ inView }: { inView: boolean }) {
  return (
    <div className="mb-14">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3 mb-4"
      >
        <span className="gold-line" style={{ background: '#C5A028' }} />
        <span className="text-gold-500 text-xs font-semibold tracking-[0.18em] uppercase">
          Prova Social
        </span>
      </motion.div>

      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl md:text-5xl text-graphite-900 leading-tight max-w-xl"
        >
          Quem conhece o mandato,{' '}
          <span className="text-navy-700">reconhece o trabalho.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.22 }}
          className="text-graphite-500 text-base leading-relaxed max-w-sm lg:text-right"
        >
          Eleitores, clientes e colegas de instituição falam sobre
          o impacto real da atuação de Leonardo Araújo.
        </motion.p>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────
   Main export
───────────────────────────────────────── */
export default function SocialProof() {
  const sectionRef = useRef<HTMLElement>(null)
  const mediaRef   = useRef<HTMLDivElement>(null)

  const sectionInView = useInView(sectionRef, { once: true, margin: '-60px 0px' })
  const mediaInView   = useInView(mediaRef,   { once: true, margin: '-60px 0px' })

  const [featured, ...rest] = TESTIMONIALS

  return (
    <section
      id="imprensa"
      ref={sectionRef}
      className="section-pad bg-graphite-50 relative overflow-hidden"
    >
      {/* Subtle bg texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 80% 20%, rgba(197,160,40,0.04) 0%, transparent 50%),' +
            'radial-gradient(circle at 20% 80%, rgba(11,31,58,0.05) 0%, transparent 50%)'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader inView={sectionInView} />

        {/* ── Testimonials ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {/* Featured spans full width */}
          <FeaturedTestimonial t={featured} inView={sectionInView} />

          {/* Regular cards */}
          {rest.map((t, i) => (
            <TestimonialCard key={t.id} t={t} index={i} inView={sectionInView} />
          ))}
        </div>

        {/* ── Media mentions ── */}
        <div ref={mediaRef}>
          {/* Sub-header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={mediaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="flex-1 h-px bg-graphite-200" />
            <div className="flex items-center gap-2">
              <Newspaper size={14} className="text-navy-700" />
              <span className="text-graphite-500 text-xs font-semibold tracking-[0.14em] uppercase whitespace-nowrap">
                Destaque na Imprensa
              </span>
            </div>
            <div className="flex-1 h-px bg-graphite-200" />
          </motion.div>

          {/* Media cards — dark bg panel */}
          <div className="rounded-2xl bg-navy-900 border border-white/[0.06] p-6 md:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {MEDIA_MENTIONS.map((m, i) => (
                <MediaCard key={m.outlet} m={m} index={i} inView={mediaInView} />
              ))}
            </div>

            {/* Disclaimer */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={mediaInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="mt-6 text-center text-navy-600 text-[11px] tracking-wide"
            >
              Menções baseadas em cobertura jornalística pública disponível.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  )
}
