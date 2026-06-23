import type { Metadata } from 'next'
import InnerPageLayout from '@/components/InnerPageLayout'
import { ExternalLink } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Transparência — Leonardo Araújo',
  description:
    'Acesso às informações públicas sobre o mandato parlamentar e a atuação jurídica de Leonardo Araújo de Souza — compromisso com a transparência e o controle social.'
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="text-xl font-bold text-navy-800 mb-4 pb-2
                     border-b border-graphite-100 flex items-center gap-3">
        <span className="w-1 h-5 bg-gold-400 rounded-full flex-shrink-0" />
        {title}
      </h2>
      <div className="text-graphite-700 text-sm leading-relaxed space-y-3">
        {children}
      </div>
    </section>
  )
}

function PortalCard({
  title,
  description,
  href,
  label
}: {
  title: string
  description: string
  href: string
  label: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-start justify-between gap-4 p-4 rounded-xl
                 border border-graphite-200 bg-graphite-50
                 hover:border-gold-300 hover:bg-gold-50
                 transition-all duration-200 group"
    >
      <div>
        <p className="font-semibold text-graphite-900 text-sm group-hover:text-navy-800 transition-colors">
          {title}
        </p>
        <p className="text-graphite-500 text-xs mt-0.5 leading-snug">{description}</p>
      </div>
      <div className="flex-shrink-0 flex items-center gap-1.5
                      text-gold-500 text-xs font-semibold whitespace-nowrap mt-0.5">
        {label}
        <ExternalLink size={12} />
      </div>
    </a>
  )
}

export default function Transparencia() {
  return (
    <InnerPageLayout
      eyebrow="Acesso à Informação"
      title="Transparência"
      subtitle="O exercício do mandato parlamentar e da advocacia pública exige clareza, prestação de contas e acesso aberto às informações. Aqui você encontra os canais e dados disponíveis sobre a atuação de Leonardo Araújo."
      updatedAt="Junho de 2026"
    >
      <Section title="1. Compromisso com a Transparência">
        <p>
          Transparência não é opcional na vida pública — é um dever. Leonardo Araújo pauta sua atuação parlamentar e jurídica pelo princípio da publicidade, garantindo que eleitores, cidadãos e parceiros tenham acesso fácil a informações sobre seu mandato, votações, projetos e posicionamentos.
        </p>
        <p>
          Esta página centraliza os principais canais de acesso à informação pública relacionados à trajetória parlamentar e profissional de Leonardo Araújo de Souza.
        </p>
      </Section>

      <Section title="2. Perfil Parlamentar Oficial">
        <p>
          Todas as informações oficiais sobre o mandato — incluindo projetos de lei apresentados, votações, participação em comissões e presença nas sessões — estão disponíveis no portal da Assembleia Legislativa do Estado do Ceará (ALECE):
        </p>
        <div className="mt-4 space-y-3">
          <PortalCard
            title="Perfil Oficial — ALECE"
            description="Dados do mandato, projetos de lei, comissões e histórico parlamentar completo."
            href="https://www.al.ce.gov.br/deputados/leonardo-araujo"
            label="Acessar portal"
          />
          <PortalCard
            title="Sistema de Acompanhamento da ALECE"
            description="Busque proposições legislativas, requerimentos e pronunciamentos em plenário."
            href="https://www.al.ce.gov.br"
            label="Acessar ALECE"
          />
        </div>
      </Section>

      <Section title="3. Projetos de Lei e Iniciativas Legislativas">
        <p>
          Dentre as iniciativas legislativas de destaque apresentadas durante o mandato 2019–2022 na ALECE:
        </p>
        <ul className="list-disc pl-5 space-y-2 mt-3">
          <li>
            <strong className="text-graphite-900">Semana Estadual dos Migrantes e Refugiados no Ceará</strong>
            {' '}— Lei aprovada que institui data comemorativa e ações de acolhimento, promovendo visibilidade às populações migrantes no Estado.
          </li>
          <li>
            <strong className="text-graphite-900">Pautas da Comissão da Juventude</strong>
            {' '}— Enquanto presidente da comissão, conduziu debates e projetos sobre empregabilidade juvenil, acesso à educação no interior e combate à vulnerabilidade social entre jovens cearenses.
          </li>
          <li>
            <strong className="text-graphite-900">Fiscalização do Orçamento Estadual</strong>
            {' '}— Atuação na Comissão de Fiscalização e Controle, com requerimentos de informação e auditorias sobre aplicação de recursos públicos estaduais.
          </li>
        </ul>
        <p className="mt-3 text-xs text-graphite-500">
          Para a lista completa de proposições, acesse o portal da ALECE com o filtro pelo nome do autor.
        </p>
      </Section>

      <Section title="4. Comissões e Funções Exercidas">
        <p>
          Durante o mandato 2019–2022, Leonardo Araújo exerceu as seguintes funções na Assembleia Legislativa do Ceará:
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-navy-900 text-white">
                <th className="text-left px-4 py-2.5 rounded-tl-lg font-semibold tracking-wide">Comissão / Função</th>
                <th className="text-left px-4 py-2.5 font-semibold tracking-wide">Tipo</th>
                <th className="text-left px-4 py-2.5 rounded-tr-lg font-semibold tracking-wide">Período</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Comissão da Juventude', 'Presidente', '2019–2022'],
                ['Comissão de Fiscalização e Controle', 'Membro Titular', '2019–2022'],
                ['Comissão de Constituição, Justiça e Redação (CCJR)', 'Membro Titular', '2019–2022'],
                ['Comissão de Defesa do Consumidor', 'Membro Titular', '2019–2022'],
                ['Comissão de Orçamento, Finanças e Tributação', 'Membro Suplente', '2019–2022'],
                ['Comissão de Agricultura', 'Membro Suplente', '2019–2022'],
                ['Vice-Líder do MDB', 'Liderança Partidária', '2019–2022']
              ].map(([nome, tipo, periodo], i) => (
                <tr
                  key={i}
                  className={i % 2 === 0 ? 'bg-graphite-50' : 'bg-white'}
                >
                  <td className="px-4 py-2.5 text-graphite-800 font-medium">{nome}</td>
                  <td className="px-4 py-2.5 text-graphite-600">{tipo}</td>
                  <td className="px-4 py-2.5 text-graphite-500">{periodo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="5. Declaração de Bens e Receitas">
        <p>
          As declarações de bens e receitas de agentes públicos e candidatos são documentos de acesso público, disponibilizados pelo Tribunal Superior Eleitoral (TSE) e pelo Tribunal Regional Eleitoral do Ceará (TRE-CE):
        </p>
        <div className="mt-4 space-y-3">
          <PortalCard
            title="Divulgação de Candidaturas — TSE"
            description="Prestação de contas de campanhas eleitorais, bens declarados e financiamento."
            href="https://divulgacandcontas.tse.jus.br"
            label="Acessar TSE"
          />
          <PortalCard
            title="Tribunal Regional Eleitoral do Ceará"
            description="Informações sobre pleitos eleitorais, candidaturas e resultados no Estado do Ceará."
            href="https://www.tre-ce.jus.br"
            label="Acessar TRE-CE"
          />
        </div>
      </Section>

      <Section title="6. Acesso à Informação Pública (LAI)">
        <p>
          A Lei de Acesso à Informação (<strong className="text-graphite-900">Lei nº 12.527/2011</strong>) garante a qualquer cidadão o direito de solicitar informações de órgãos públicos. Demandas relacionadas à atuação parlamentar na ALECE podem ser direcionadas aos canais oficiais da Assembleia:
        </p>
        <div className="mt-4 space-y-3">
          <PortalCard
            title="Portal da Transparência — Governo do Ceará"
            description="Dados sobre gastos, contratos, servidores e execução orçamentária do Estado."
            href="https://www.transparencia.ce.gov.br"
            label="Acessar portal"
          />
          <PortalCard
            title="Fala.BR — Plataforma Integrada de Ouvidoria"
            description="Canal federal para solicitações de acesso à informação a órgãos públicos."
            href="https://falabr.cgu.gov.br"
            label="Acessar Fala.BR"
          />
        </div>
      </Section>

      <Section title="7. Contato para Informações Adicionais">
        <p>
          Para solicitações de informações, esclarecimentos sobre atuação parlamentar ou dados profissionais não disponíveis nesta página, entre em contato diretamente:
        </p>
        <ul className="list-none space-y-1 mt-2 pl-4 border-l-2 border-gold-200">
          <li><strong className="text-graphite-900">E-mail:</strong> gabinete@leonardoaraujo.com.br</li>
          <li><strong className="text-graphite-900">Telefone:</strong> (85) 3277-2800</li>
          <li><strong className="text-graphite-900">Horário:</strong> Segunda a sexta, das 8h às 18h</li>
        </ul>
        <p className="mt-3">
          Ou utilize o{' '}
          <a href="/#contato" className="text-navy-700 underline hover:text-gold-500 transition-colors">
            formulário de contato
          </a>
          {' '}disponível na página principal.
        </p>
      </Section>
    </InnerPageLayout>
  )
}
