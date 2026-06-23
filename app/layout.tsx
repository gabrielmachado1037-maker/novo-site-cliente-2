import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Leonardo Araújo — Deputado e Advogado | Ceará',
  description:
    'Perfil profissional do Deputado Estadual e Advogado Leonardo Araújo de Souza. Especialista em Direito Eleitoral e Municipal. Atuação parlamentar comprometida com a juventude, a transparência e o interesse público no Ceará.',
  keywords: [
    'Leonardo Araújo',
    'Deputado Estadual Ceará',
    'Advogado Eleitoral',
    'MDB Ceará',
    'Direito Municipal',
    'Juventude Ceará',
    'Transparência',
    'Direito Público Ceará'
  ],
  openGraph: {
    title: 'Leonardo Araújo — Deputado e Advogado',
    description: 'Compromisso com a lei, a juventude e o desenvolvimento do Ceará.',
    type: 'website',
    locale: 'pt_BR'
  }
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  )
}
