import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { ArrowLeft } from 'lucide-react'

interface InnerPageLayoutProps {
  title: string
  subtitle: string
  eyebrow: string
  updatedAt: string
  children: React.ReactNode
}

export default function InnerPageLayout({
  title,
  subtitle,
  eyebrow,
  updatedAt,
  children
}: InnerPageLayoutProps) {
  return (
    <>
      <Navbar />

      {/* Page hero */}
      <header className="bg-hero-gradient pt-32 pb-16 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg,transparent,transparent 63px,rgba(255,255,255,0.5) 63px,rgba(255,255,255,0.5) 64px),' +
              'repeating-linear-gradient(90deg,transparent,transparent 63px,rgba(255,255,255,0.5) 63px,rgba(255,255,255,0.5) 64px)'
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-px
                        bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-navy-400 hover:text-gold-400
                       text-sm font-medium transition-colors duration-200 mb-8 group"
          >
            <ArrowLeft
              size={15}
              className="group-hover:-translate-x-1 transition-transform duration-200"
            />
            Voltar ao site
          </Link>

          <div className="flex items-center gap-3 mb-4">
            <span className="gold-line" />
            <span className="text-gold-400 text-xs font-semibold tracking-[0.18em] uppercase">
              {eyebrow}
            </span>
          </div>

          <h1 className="font-display text-4xl md:text-5xl text-white leading-tight mb-4">
            {title}
          </h1>
          <p className="text-navy-300 text-lg leading-relaxed mb-6 max-w-2xl">
            {subtitle}
          </p>
          <p className="text-navy-500 text-xs tracking-wide">
            Última atualização: <span className="text-navy-400">{updatedAt}</span>
          </p>
        </div>
      </header>

      {/* Content */}
      <main className="bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="prose-layout">
            {children}
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
