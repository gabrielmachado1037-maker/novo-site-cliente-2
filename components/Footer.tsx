'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Scale,
  Instagram,
  Facebook,
  Youtube,
  ArrowUpRight,
  Heart
} from 'lucide-react'

/* ─────────────────────────────────────────
   Data
───────────────────────────────────────── */
const NAV_COLS = [
  {
    title: 'Navegação',
    links: [
      { label: 'Início',          href: '#hero'     },
      { label: 'Pautas & Atuação',href: '#atuacao'  },
      { label: 'Depoimentos',     href: '#imprensa' },
      { label: 'Serviços',        href: '#servicos' },
      { label: 'Perguntas',       href: '#faq'      },
      { label: 'Contato',         href: '#contato'  }
    ]
  },
  {
    title: 'Advocacia',
    links: [
      { label: 'Direito Eleitoral',   href: '#servicos' },
      { label: 'Direito Municipal',   href: '#servicos' },
      { label: 'Registro de Candidatura', href: '#servicos' },
      { label: 'Assessoria a Gestores',   href: '#servicos' },
      { label: 'Consulta Jurídica',       href: '#contato'  }
    ]
  },
  {
    title: 'Mandato',
    links: [
      { label: 'Políticas da Juventude',  href: '#atuacao' },
      { label: 'Controle Público',        href: '#atuacao' },
      { label: 'Comissões',               href: '#atuacao' },
      { label: 'ALECE — Portal',          href: 'https://www.al.ce.gov.br/deputados/leonardo-araujo', external: true },
      { label: 'Imprensa',                href: '#imprensa' }
    ]
  }
]

const SOCIAL = [
  { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/deputadoleonardoaraujo/' },
  { icon: Facebook,  label: 'Facebook',  href: 'https://www.facebook.com/deputadoleonardoaraujo/'  },
  { icon: Youtube,   label: 'YouTube',   href: '#'  }
]

const LEGAL_LINKS = [
  { label: 'Política de Privacidade', href: '/politica-de-privacidade' },
  { label: 'Termos de Uso',           href: '/termos-de-uso'           },
  { label: 'Transparência',           href: '/transparencia'           }
]

/* ─────────────────────────────────────────
   Sub-components
───────────────────────────────────────── */
function SocialButton({ icon: Icon, label, href }: { icon: React.ElementType; label: string; href: string }) {
  return (
    <motion.a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noopener noreferrer"
      aria-label={label}
      whileHover={{ scale: 1.1, y: -2 }}
      whileTap={{ scale: 0.92 }}
      className="w-10 h-10 rounded-xl bg-navy-800 border border-white/[0.08]
                 flex items-center justify-center
                 hover:bg-navy-700 hover:border-gold-400/30
                 transition-all duration-200 group"
    >
      <Icon size={16} className="text-navy-400 group-hover:text-gold-400 transition-colors" />
    </motion.a>
  )
}

/* ─────────────────────────────────────────
   Main export
───────────────────────────────────────── */
export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-950 relative overflow-hidden" role="contentinfo">
      {/* Top gold separator */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" />

      {/* Decorative glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2
                   w-[700px] h-40 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(197,160,40,0.06) 0%, transparent 70%)'
        }}
      />

      {/* ── Main footer body ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-10 lg:gap-8">

          {/* ── Brand column ── */}
          <div className="sm:col-span-2 lg:col-span-1">
            {/* Logo */}
            <a href="#hero" className="inline-flex items-center gap-3 group mb-5">
              <div className="w-10 h-10 rounded-xl bg-gold-400 flex items-center justify-center
                              group-hover:scale-105 transition-transform shadow-gold">
                <Scale size={20} className="text-navy-900" strokeWidth={2.5} />
              </div>
              <div className="leading-none">
                <span className="block text-white font-bold text-sm tracking-wide">
                  Leonardo Araújo
                </span>
                <span className="block text-gold-400 text-[10px] font-medium tracking-[0.14em] uppercase mt-0.5">
                  Deputado · Advogado · OAB-CE
                </span>
              </div>
            </a>

            {/* Description */}
            <p className="text-navy-400 text-sm leading-relaxed max-w-xs mb-6">
              Compromisso com a lei, a juventude e o desenvolvimento do Ceará —
              dentro e fora da Assembleia Legislativa.
            </p>

            {/* Institutional badges */}
            <div className="flex flex-wrap gap-2 mb-7">
              {['MDB · Ceará', 'OAB-CE', 'ALECE'].map(badge => (
                <span
                  key={badge}
                  className="text-[10px] font-semibold tracking-[0.12em] uppercase
                             text-navy-400 bg-navy-800 border border-white/[0.06]
                             px-3 py-1.5 rounded-lg"
                >
                  {badge}
                </span>
              ))}
            </div>

            {/* Social icons */}
            <div className="flex gap-2.5">
              {SOCIAL.map(s => (
                <SocialButton key={s.label} icon={s.icon} label={s.label} href={s.href} />
              ))}
            </div>
          </div>

          {/* ── Navigation columns ── */}
          {NAV_COLS.map(col => (
            <div key={col.title}>
              <h3 className="text-white font-bold text-xs tracking-[0.14em] uppercase mb-4">
                {col.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {col.links.map(link => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={'external' in link && link.external ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1
                                 text-navy-400 hover:text-gold-400
                                 text-sm transition-colors duration-200"
                    >
                      {link.label}
                      {'external' in link && link.external && (
                        <ArrowUpRight
                          size={11}
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                        />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="relative z-10 border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5
                        flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <p className="text-navy-600 text-xs text-center sm:text-left">
            © {year} Leonardo Araújo de Souza · Todos os direitos reservados.
          </p>

          {/* Legal links */}
          <nav className="flex items-center gap-4" aria-label="Links legais">
            {LEGAL_LINKS.map((l, i) => (
              <span key={l.label} className="flex items-center gap-4">
                {i > 0 && <span className="text-navy-800" aria-hidden="true">·</span>}
                <Link
                  href={l.href}
                  className="text-navy-600 hover:text-navy-400 text-xs transition-colors"
                >
                  {l.label}
                </Link>
              </span>
            ))}
          </nav>

          {/* Made with care */}
          <p className="text-navy-700 text-xs flex items-center gap-1.5">
            Feito com
            <Heart size={11} className="text-gold-600 fill-gold-600" aria-hidden="true" />
            no Ceará
          </p>
        </div>
      </div>
    </footer>
  )
}
