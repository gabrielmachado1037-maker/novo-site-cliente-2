'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Scale } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { label: 'Sobre',        href: '#sobre'    },
  { label: 'Atuação',      href: '#atuacao'  },
  { label: 'Imprensa',     href: '#imprensa' },
  { label: 'Serviços',     href: '#servicos' },
  { label: 'Contato',      href: '#contato'  }
]

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false)
  const [mobileOpen,  setMobileOpen]  = useState(false)
  const [activeLink,  setActiveLink]  = useState('')

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Active section detection via IntersectionObserver
  useEffect(() => {
    const ids = NAV_LINKS.map(l => l.href.replace('#', ''))
    const observers: IntersectionObserver[] = []

    ids.forEach(id => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveLink(`#${id}`) },
        { rootMargin: '-40% 0px -55% 0px' }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach(o => o.disconnect())
  }, [])

  // Close mobile menu on resize
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMobileOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    setActiveLink(href)
  }

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0,   opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-navy-900/95 backdrop-blur-md shadow-[0_2px_24px_-4px_rgba(0,0,0,0.45)]'
            : 'bg-transparent'
        )}
        style={{ height: 'var(--navbar-height)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={() => handleNavClick('#hero')}
            className="flex items-center gap-3 group"
            aria-label="Leonardo Araújo — Página inicial"
          >
            <div className="w-9 h-9 rounded-lg bg-gold-400 flex items-center justify-center shadow-gold group-hover:scale-105 transition-transform">
              <Scale size={18} className="text-navy-900" strokeWidth={2.5} />
            </div>
            <div className="leading-none">
              <span className="block text-white font-bold text-sm tracking-wide">
                Leonardo Araújo
              </span>
              <span className="block text-gold-300 text-[10px] font-medium tracking-[0.12em] uppercase">
                Deputado · Advogado
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Navegação principal">
            {NAV_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className={cn(
                  'relative px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200',
                  activeLink === link.href
                    ? 'text-gold-400'
                    : 'text-navy-200 hover:text-white'
                )}
              >
                {link.label}
                {activeLink === link.href && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-gold-400 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* CTA Desktop */}
          <a
            href="#contato"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-lg
                       bg-gold-400 text-navy-900 text-sm font-semibold
                       hover:bg-gold-300 active:bg-gold-500
                       transition-colors duration-200 shadow-gold"
          >
            Fale com o Gabinete
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen(v => !v)}
            className="md:hidden p-2 rounded-lg text-white hover:bg-navy-700 transition-colors"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Overlay */}
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-navy-950/70 backdrop-blur-sm md:hidden"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />

            {/* Drawer */}
            <motion.div
              key="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-navy-900 shadow-2xl md:hidden flex flex-col"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-navy-700">
                <div className="flex items-center gap-2">
                  <Scale size={16} className="text-gold-400" />
                  <span className="text-white font-semibold text-sm">Leonardo Araújo</span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-1.5 rounded-md text-navy-300 hover:text-white hover:bg-navy-700 transition-colors"
                  aria-label="Fechar menu"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Links */}
              <nav className="flex-1 px-4 py-6 flex flex-col gap-1" aria-label="Menu mobile">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => handleNavClick(link.href)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.3 }}
                    className={cn(
                      'flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                      activeLink === link.href
                        ? 'bg-navy-700 text-gold-400'
                        : 'text-navy-200 hover:bg-navy-800 hover:text-white'
                    )}
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              {/* CTA mobile */}
              <div className="px-4 pb-8">
                <a
                  href="#contato"
                  onClick={() => handleNavClick('#contato')}
                  className="block w-full text-center py-3 rounded-xl bg-gold-400
                             text-navy-900 font-semibold text-sm
                             hover:bg-gold-300 transition-colors shadow-gold"
                >
                  Fale com o Gabinete
                </a>
                <p className="text-center text-navy-400 text-xs mt-4">
                  Ceará · MDB · OAB-CE
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
