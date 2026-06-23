import type { Metadata } from 'next'
import InnerPageLayout from '@/components/InnerPageLayout'

export const metadata: Metadata = {
  title: 'Termos de Uso — Leonardo Araújo',
  description:
    'Condições de uso do site oficial do Deputado e Advogado Leonardo Araújo de Souza. Leia antes de utilizar os serviços e conteúdos desta plataforma.'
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

export default function TermosDeUso() {
  return (
    <InnerPageLayout
      eyebrow="Institucional"
      title="Termos de Uso"
      subtitle="Ao acessar e utilizar este site, você concorda com as condições estabelecidas neste documento. Leia com atenção antes de prosseguir."
      updatedAt="Junho de 2026"
    >
      <Section title="1. Aceitação dos Termos">
        <p>
          O acesso e uso deste site — de titularidade de <strong className="text-graphite-900">Leonardo Araújo de Souza</strong>, Advogado (OAB-CE) e ex-Deputado Estadual pelo Estado do Ceará — implica na aceitação integral e irrestrita destes Termos de Uso.
        </p>
        <p>
          Caso não concorde com qualquer disposição deste documento, recomendamos que cesse imediatamente o uso do site.
        </p>
      </Section>

      <Section title="2. Finalidade do Site">
        <p>Este site tem caráter exclusivamente <strong className="text-graphite-900">informativo e institucional</strong>, destinado a:</p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li>Apresentar o perfil profissional, parlamentar e jurídico de Leonardo Araújo de Souza</li>
          <li>Informar sobre pautas, projetos de lei e atuação na Assembleia Legislativa do Ceará</li>
          <li>Facilitar o contato de cidadãos, clientes jurídicos e parceiros institucionais</li>
          <li>Divulgar serviços advocatícios nas áreas de Direito Eleitoral e Direito Municipal</li>
        </ul>
        <p className="mt-3">
          O conteúdo deste site <strong className="text-graphite-900">não constitui</strong> material de campanha eleitoral, oferta pública de serviços jurídicos indeterminados ou manifestação oficial de partido político.
        </p>
      </Section>

      <Section title="3. Uso Permitido">
        <p>É permitido ao usuário:</p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li>Navegar pelo conteúdo para fins de informação pessoal</li>
          <li>Utilizar o formulário de contato para demandas legítimas</li>
          <li>Compartilhar links públicos das páginas deste site</li>
          <li>Citar trechos informativos do site, desde que com atribuição à fonte</li>
        </ul>
      </Section>

      <Section title="4. Uso Proibido">
        <p>É expressamente vedado ao usuário:</p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li>Reproduzir, modificar ou distribuir conteúdo do site sem autorização expressa</li>
          <li>Utilizar o site para fins ilegais, difamatórios, discriminatórios ou fraudulentos</li>
          <li>Enviar mensagens de spam, conteúdo malicioso ou tentativas de phishing pelo formulário</li>
          <li>Realizar ataques de negação de serviço (DDoS) ou qualquer forma de abuso técnico</li>
          <li>Coletar dados de terceiros ou do titular por meios automatizados (scraping)</li>
          <li>Utilizar o nome, imagem ou logotipo de Leonardo Araújo sem autorização prévia por escrito</li>
        </ul>
      </Section>

      <Section title="5. Propriedade Intelectual">
        <p>
          Todo o conteúdo disponibilizado neste site — incluindo textos, imagens, layout, identidade visual, logotipos e código-fonte — é protegido pelas leis brasileiras de propriedade intelectual (<strong className="text-graphite-900">Lei nº 9.610/1998</strong>) e pertence exclusivamente a Leonardo Araújo de Souza ou a terceiros que concederam licença de uso.
        </p>
        <p>
          A reprodução total ou parcial para fins comerciais sem autorização é proibida e sujeita às sanções civis e penais cabíveis.
        </p>
      </Section>

      <Section title="6. Conteúdo Informativo — Não Configura Consultoria Jurídica">
        <p>
          As informações disponibilizadas neste site têm <strong className="text-graphite-900">caráter exclusivamente informativo e educativo</strong>. Nenhum conteúdo publicado deve ser interpretado como consultoria jurídica, parecer legal ou orientação específica para situações individuais.
        </p>
        <p>
          Para obter assessoria jurídica profissional, utilize o formulário de contato para agendar uma consulta com o escritório.
        </p>
      </Section>

      <Section title="7. Links para Sites Externos">
        <p>
          Este site pode conter links para portais de terceiros, como o portal da ALECE, órgãos governamentais e veículos de imprensa. Esses links são fornecidos apenas para conveniência do usuário. Leonardo Araújo de Souza <strong className="text-graphite-900">não se responsabiliza</strong> pelo conteúdo, disponibilidade ou práticas de privacidade de sites externos.
        </p>
      </Section>

      <Section title="8. Disponibilidade do Site">
        <p>
          Não garantimos disponibilidade ininterrupta do site. O serviço pode ser suspenso temporariamente para manutenção, atualizações ou por razões técnicas, sem aviso prévio. Não nos responsabilizamos por eventuais perdas decorrentes de indisponibilidade temporária.
        </p>
      </Section>

      <Section title="9. Limitação de Responsabilidade">
        <p>
          Na máxima extensão permitida pela legislação brasileira, Leonardo Araújo de Souza não será responsável por danos diretos, indiretos, incidentais ou consequenciais resultantes do uso ou impossibilidade de uso deste site, incluindo eventuais erros, omissões ou desatualizações no conteúdo publicado.
        </p>
      </Section>

      <Section title="10. Lei Aplicável e Foro">
        <p>
          Estes Termos de Uso são regidos pelas leis da <strong className="text-graphite-900">República Federativa do Brasil</strong>. Para dirimir quaisquer controvérsias decorrentes deste instrumento, fica eleito o foro da <strong className="text-graphite-900">Comarca de Fortaleza, Estado do Ceará</strong>, com renúncia expressa a qualquer outro, por mais privilegiado que seja.
        </p>
      </Section>

      <Section title="11. Alterações dos Termos">
        <p>
          Estes Termos de Uso podem ser modificados a qualquer momento, sem aviso prévio. A versão atualizada estará sempre disponível nesta página com a respectiva data de revisão. O uso continuado do site após qualquer modificação implica na aceitação dos novos termos.
        </p>
      </Section>

      <Section title="12. Contato">
        <p>
          Para esclarecimentos sobre estes Termos de Uso, entre em contato pelo e-mail
          {' '}<strong className="text-graphite-900">gabinete@leonardoaraujo.com.br</strong>{' '}
          ou pelo formulário disponível na <a href="/#contato" className="text-navy-700 underline hover:text-gold-500 transition-colors">página de contato</a>.
        </p>
      </Section>
    </InnerPageLayout>
  )
}
