'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Award, BookOpen, Users, User } from 'lucide-react'

/* ---------- Animation variants ---------- */
const fadeUp = {
  hidden:  { opacity: 0, y: 28 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }
  })
}

const staggerContainer = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.12 } }
}

/* ---------- Stat badge ---------- */
function StatBadge({
  icon: Icon,
  value,
  label,
  delay
}: {
  icon: React.ElementType
  value: string
  label: string
  delay: number
}) {
  return (
    <motion.div
      variants={fadeUp}
      custom={delay}
      className="flex items-center gap-3 bg-white/[0.06] backdrop-blur-sm
                 border border-white/10 rounded-xl px-4 py-3
                 hover:bg-white/[0.10] hover:border-gold-400/40
                 transition-colors duration-300 cursor-default"
    >
      <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-gold-400/15 flex items-center justify-center">
        <Icon size={16} className="text-gold-400" />
      </div>
      <div>
        <p className="text-white font-bold text-sm leading-none">{value}</p>
        <p className="text-navy-300 text-xs mt-0.5 leading-tight">{label}</p>
      </div>
    </motion.div>
  )
}

/* ---------- Background decorations ---------- */
function BgRings() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full border border-navy-600/30" />
      <div className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full border border-navy-500/20" />
      <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-gold-400/[0.04] blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-[450px] h-[450px] rounded-full bg-navy-700/40 blur-3xl" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg,transparent,transparent 63px,rgba(255,255,255,0.5) 63px,rgba(255,255,255,0.5) 64px),' +
            'repeating-linear-gradient(90deg,transparent,transparent 63px,rgba(255,255,255,0.5) 63px,rgba(255,255,255,0.5) 64px)'
        }}
      />
    </div>
  )
}

/* ---------- Photo column ---------- */
function PhotoColumn() {
  const [imgError, setImgError] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="hidden lg:flex flex-col items-center justify-center relative"
    >
      {/* Outer glow ring */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[420px] h-[420px] rounded-full border border-gold-400/15 animate-[spin_30s_linear_infinite]" />
        <div className="absolute w-[360px] h-[360px] rounded-full border border-white/05" />
      </div>

      {/* Decorative dots */}
      <div aria-hidden="true" className="absolute top-8 right-4 flex flex-col gap-1.5">
        {Array.from({ length: 5 }).map((_, r) => (
          <div key={r} className="flex gap-1.5">
            {Array.from({ length: 5 }).map((_, c) => (
              <div key={c} className="w-1 h-1 rounded-full bg-gold-400/20" />
            ))}
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="absolute bottom-8 left-4 flex flex-col gap-1.5">
        {Array.from({ length: 4 }).map((_, r) => (
          <div key={r} className="flex gap-1.5">
            {Array.from({ length: 4 }).map((_, c) => (
              <div key={c} className="w-1 h-1 rounded-full bg-white/10" />
            ))}
          </div>
        ))}
      </div>

      {/* Photo frame */}
      <div className="relative z-10 w-[340px] h-[440px]">
        {/* Gold border ring */}
        <div className="absolute -inset-1 rounded-3xl bg-gradient-to-b from-gold-400/50 via-gold-400/20 to-transparent p-px">
          <div className="w-full h-full rounded-3xl bg-navy-900" />
        </div>

        {/* Photo or placeholder */}
        <div className="relative w-full h-full rounded-3xl overflow-hidden z-10">
          {!imgError ? (
            <Image
              src="/foto-leonardo-araujo.jpg"
              alt="Deputado e Advogado Leonardo Araújo de Souza"
              fill
              priority
              className="object-cover object-top"
              onError={() => setImgError(true)}
              sizes="340px"
            />
          ) : (
            /* Fallback elegante enquanto a foto não é inserida */
            <div className="w-full h-full bg-gradient-to-b from-navy-700 to-navy-900
                            flex flex-col items-center justify-center gap-4">
              <div className="w-24 h-24 rounded-full bg-navy-600 border-2 border-gold-400/30
                              flex items-center justify-center">
                <User size={40} className="text-navy-400" />
              </div>
              <div className="text-center px-6">
                <p className="text-navy-400 text-xs leading-relaxed">
                  Adicione a foto em
                </p>
                <p className="text-gold-400/70 text-[11px] font-mono mt-1">
                  /public/foto-leonardo-araujo.jpg
                </p>
              </div>
            </div>
          )}

          {/* Gradient overlay bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-32
                          bg-gradient-to-t from-navy-950/80 to-transparent" />

          {/* Name badge */}
          <div className="absolute bottom-5 left-5 right-5">
            <div className="bg-navy-900/80 backdrop-blur-sm border border-white/10
                            rounded-xl px-4 py-3">
              <p className="text-white font-bold text-sm leading-tight">Leonardo Araújo</p>
              <p className="text-gold-400 text-[11px] font-medium tracking-wide mt-0.5">
                Deputado Estadual · Advogado OAB-CE
              </p>
            </div>
          </div>
        </div>

        {/* Floating badge — MDB */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ delay: 0.9, duration: 0.5, type: 'spring' }}
          className="absolute -right-6 top-12 z-20
                     bg-navy-800 border border-white/10 rounded-xl
                     px-3 py-2 shadow-card"
        >
          <p className="text-gold-400 text-[10px] font-bold tracking-widest uppercase">MDB</p>
          <p className="text-navy-400 text-[9px]">Ceará</p>
        </motion.div>

        {/* Floating badge — OAB */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: -20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ delay: 1.1, duration: 0.5, type: 'spring' }}
          className="absolute -left-6 bottom-24 z-20
                     bg-navy-800 border border-white/10 rounded-xl
                     px-3 py-2 shadow-card"
        >
          <p className="text-gold-400 text-[10px] font-bold tracking-widest uppercase">OAB-CE</p>
          <p className="text-navy-400 text-[9px]">Advogado</p>
        </motion.div>
      </div>
    </motion.div>
  )
}

/* ---------- Main component ---------- */
export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bgY     = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const textY   = useTransform(scrollYProgress, [0, 1], ['0%', '8%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden bg-hero-gradient"
    >
      {/* Parallax background */}
      <motion.div aria-hidden="true" style={{ y: bgY }} className="absolute inset-0">
        <BgRings />
        <div className="absolute bottom-0 left-0 right-0 h-px
                        bg-gradient-to-r from-transparent via-gold-400/50 to-transparent" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
                   pt-32 pb-24 md:pt-40 md:pb-32"
      >
        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── Left: text content ── */}
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <motion.div
              variants={fadeUp} custom={0}
              initial="hidden" animate="visible"
              className="inline-flex items-center gap-2 mb-8"
            >
              <span className="gold-line" />
              <span className="text-gold-400 text-xs font-semibold tracking-[0.18em] uppercase">
                Deputado Estadual · Advogado · OAB-CE
              </span>
            </motion.div>

            {/* Headline */}
            <motion.div
              variants={staggerContainer} initial="hidden" animate="visible"
              className="mb-6"
            >
              <motion.h1
                variants={fadeUp} custom={0.1}
                className="font-display text-5xl md:text-6xl lg:text-[3.6rem] xl:text-7xl text-white leading-tight"
              >
                O Ceará merece{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 text-gold-400">representação</span>
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.9, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gold-400/60 origin-left"
                    aria-hidden="true"
                  />
                </span>
                <br />com propósito.
              </motion.h1>
            </motion.div>

            {/* Subheadline */}
            <motion.p
              variants={fadeUp} custom={0.35}
              initial="hidden" animate="visible"
              className="text-navy-200 text-lg md:text-xl leading-relaxed mb-10"
            >
              Leonardo Araújo une{' '}
              <strong className="text-white font-semibold">rigor jurídico</strong> e{' '}
              <strong className="text-white font-semibold">mandato ativo</strong> para defender a
              juventude, a transparência e o desenvolvimento municipal do Ceará.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp} custom={0.5}
              initial="hidden" animate="visible"
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <motion.a
                href="#contato"
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4
                           bg-gold-400 text-navy-900 text-base font-bold rounded-xl
                           hover:bg-gold-300 active:bg-gold-500
                           transition-colors duration-200 shadow-gold"
              >
                Fale com o Gabinete
                <ArrowRight size={18} strokeWidth={2.5} />
              </motion.a>
              <motion.a
                href="#atuacao"
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 px-7 py-4
                           border border-white/20 text-white text-base font-semibold rounded-xl
                           hover:bg-white/[0.08] hover:border-white/30
                           transition-all duration-200"
              >
                Conheça o Mandato
              </motion.a>
            </motion.div>

            {/* Stat badges */}
            <motion.div
              variants={staggerContainer} initial="hidden" animate="visible"
              className="flex flex-wrap gap-3"
            >
              <StatBadge icon={Award}    value="2 Mandatos"      label="Deputado Estadual – Ceará"          delay={0.6}  />
              <StatBadge icon={BookOpen} value="Direito Eleitoral" label="Especialista & Mestre em Adm. Pública" delay={0.72} />
              <StatBadge icon={Users}    value="Juventude"        label="Pres. da Comissão da Juventude"      delay={0.84} />
            </motion.div>
          </div>

          {/* ── Right: photo ── */}
          <PhotoColumn />
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2
                   flex flex-col items-center gap-2 z-10"
      >
        <span className="text-navy-400 text-[10px] tracking-[0.2em] uppercase font-medium">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-gold-400/70 to-transparent"
        />
      </motion.div>
    </section>
  )
}
