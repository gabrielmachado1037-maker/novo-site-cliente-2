import type { Metadata } from 'next'
import InnerPageLayout from '@/components/InnerPageLayout'

export const metadata: Metadata = {
  title: 'Política de Privacidade — Leonardo Araújo',
  description:
    'Saiba como o site do Deputado e Advogado Leonardo Araújo coleta, utiliza e protege seus dados pessoais, em conformidade com a LGPD.'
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

export default function PoliticaPrivacidade() {
  return (
    <InnerPageLayout
      eyebrow="Institucional"
      title="Política de Privacidade"
      subtitle="Como coletamos, usamos e protegemos suas informações pessoais, em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018)."
      updatedAt="Junho de 2026"
    >
      <Section title="1. Controlador dos Dados">
        <p>
          O responsável pelo tratamento dos dados pessoais coletados neste site é:
        </p>
        <ul className="list-none space-y-1 mt-2 pl-4 border-l-2 border-gold-200">
          <li><strong className="text-graphite-900">Nome:</strong> Leonardo Araújo de Souza</li>
          <li><strong className="text-graphite-900">Qualificação:</strong> Advogado (OAB-CE) e ex-Deputado Estadual — Ceará</li>
          <li><strong className="text-graphite-900">E-mail:</strong> gabinete@leonardoaraujo.com.br</li>
          <li><strong className="text-graphite-900">Endereço:</strong> Assembleia Legislativa do Ceará — Fortaleza, CE</li>
        </ul>
      </Section>

      <Section title="2. Dados Coletados">
        <p>
          Este site coleta exclusivamente os dados fornecidos voluntariamente pelo usuário por meio do formulário de contato, que incluem:
        </p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li>Nome completo</li>
          <li>Endereço de e-mail</li>
          <li>Número de telefone (opcional)</li>
          <li>Assunto e conteúdo da mensagem enviada</li>
        </ul>
        <p className="mt-3">
          Não coletamos dados de navegação, não utilizamos ferramentas de rastreamento de terceiros para fins publicitários e não armazenamos cookies de identificação pessoal.
        </p>
      </Section>

      <Section title="3. Finalidade do Tratamento">
        <p>Os dados coletados são utilizados exclusivamente para:</p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li>Responder às solicitações, demandas e consultas enviadas pelo formulário de contato</li>
          <li>Encaminhar demandas de cidadãos aos órgãos competentes, quando aplicável</li>
          <li>Agendar atendimentos jurídicos ou institucionais solicitados</li>
        </ul>
        <p className="mt-3">
          Os dados <strong className="text-graphite-900">não serão utilizados</strong> para envio de publicidade não solicitada, listas de disparo político-eleitoral ou qualquer finalidade diversa da comunicação direta com o remetente.
        </p>
      </Section>

      <Section title="4. Compartilhamento de Dados">
        <p>
          Seus dados pessoais <strong className="text-graphite-900">não são vendidos, cedidos ou compartilhados com terceiros</strong>, salvo nas seguintes hipóteses previstas pela LGPD:
        </p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li>Cumprimento de obrigação legal ou regulatória</li>
          <li>Exercício regular de direito em processo judicial, administrativo ou arbitral</li>
          <li>Proteção da vida ou da incolumidade física do titular ou de terceiros</li>
        </ul>
      </Section>

      <Section title="5. Retenção e Exclusão dos Dados">
        <p>
          Os dados coletados por meio do formulário de contato são armazenados pelo tempo necessário para atender à solicitação, respeitando o prazo máximo de <strong className="text-graphite-900">24 (vinte e quatro) meses</strong>, após os quais serão excluídos de forma segura.
        </p>
        <p>
          O titular pode, a qualquer momento, solicitar a exclusão antecipada de seus dados pelo e-mail <strong className="text-graphite-900">gabinete@leonardoaraujo.com.br</strong>.
        </p>
      </Section>

      <Section title="6. Direitos do Titular (LGPD — Art. 18)">
        <p>Nos termos da Lei Geral de Proteção de Dados, você tem direito a:</p>
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li><strong className="text-graphite-900">Confirmação</strong> da existência de tratamento dos seus dados</li>
          <li><strong className="text-graphite-900">Acesso</strong> aos dados que possuímos sobre você</li>
          <li><strong className="text-graphite-900">Correção</strong> de dados incompletos, inexatos ou desatualizados</li>
          <li><strong className="text-graphite-900">Anonimização, bloqueio ou eliminação</strong> de dados desnecessários</li>
          <li><strong className="text-graphite-900">Portabilidade</strong> dos dados a outro fornecedor de serviço</li>
          <li><strong className="text-graphite-900">Revogação do consentimento</strong> a qualquer momento</li>
          <li><strong className="text-graphite-900">Oposição</strong> ao tratamento caso discorde de alguma finalidade</li>
        </ul>
        <p className="mt-3">
          Para exercer qualquer desses direitos, entre em contato pelo e-mail <strong className="text-graphite-900">gabinete@leonardoaraujo.com.br</strong>. Responderemos em até <strong className="text-graphite-900">15 dias úteis</strong>.
        </p>
      </Section>

      <Section title="7. Segurança">
        <p>
          Adotamos medidas técnicas e organizacionais adequadas para proteger seus dados contra acesso não autorizado, perda, alteração ou divulgação indevida. O site utiliza protocolo <strong className="text-graphite-900">HTTPS</strong> com certificado SSL em todas as comunicações.
        </p>
      </Section>

      <Section title="8. Cookies">
        <p>
          Este site utiliza apenas cookies essenciais ao funcionamento técnico da plataforma (sessão e preferências de navegação). Não utilizamos cookies de rastreamento publicitário ou de perfil comportamental. Você pode desabilitar cookies nas configurações do seu navegador sem prejuízo ao acesso ao conteúdo do site.
        </p>
      </Section>

      <Section title="9. Alterações nesta Política">
        <p>
          Esta Política de Privacidade pode ser atualizada periodicamente para refletir mudanças legais, tecnológicas ou operacionais. A data de última atualização estará sempre indicada no topo desta página. Recomendamos a consulta periódica.
        </p>
      </Section>

      <Section title="10. Contato e Encarregado de Dados (DPO)">
        <p>
          Para dúvidas, solicitações ou reclamações relacionadas ao tratamento de dados pessoais, entre em contato:
        </p>
        <ul className="list-none space-y-1 mt-2 pl-4 border-l-2 border-gold-200">
          <li><strong className="text-graphite-900">E-mail:</strong> gabinete@leonardoaraujo.com.br</li>
          <li><strong className="text-graphite-900">Horário de atendimento:</strong> Segunda a sexta, das 8h às 18h</li>
        </ul>
        <p className="mt-3 text-xs text-graphite-500">
          Caso não obtenha resposta satisfatória, você pode registrar reclamação perante a Autoridade Nacional de Proteção de Dados (ANPD) em <strong>gov.br/anpd</strong>.
        </p>
      </Section>
    </InnerPageLayout>
  )
}
