'use client'

import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Plus, Minus, HelpCircle, ArrowRight } from 'lucide-react'

/* ─────────────────────────────────────────
   Types & data
───────────────────────────────────────── */
interface FAQItem {
  id: string
  question: string
  answer: string
  category: 'gabinete' | 'juridico' | 'mandato'
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'gabinete',
    question: 'Como posso entrar em contato com o gabinete?',
    answer:
      'O gabinete atende por telefone, e-mail e presencialmente em Fortaleza. Para demandas urgentes de cidadãos e lideranças comunitárias, utilize o formulário de contato desta página — um assessor retornará em até 48 horas úteis. Municípios do interior podem solicitar atendimento remoto via videoconferência.'
  },
  {
    id: 'faq-2',
    category: 'juridico',
    question: 'Quais são as áreas de atuação jurídica do Dr. Leonardo Araújo?',
    answer:
      'O Dr. Leonardo é especialista em Direito Eleitoral e Direito Municipal. Sua atuação abrange: registro e impugnação de candidaturas, recursos no TRE-CE e TSE, compliance eleitoral, prestação de contas de campanhas, consultoria para gestores públicos, licitações e contratos administrativos, pareceres jurídicos e recuperação de créditos tributários municipais.'
  },
  {
    id: 'faq-3',
    category: 'gabinete',
    question: 'O gabinete atende cidadãos de qualquer município do Ceará?',
    answer:
      'Sim. O mandato tem abrangência estadual e o gabinete recebe demandas de toda a população cearense. Para municípios mais distantes, o atendimento pode ser feito remotamente. Lideranças comunitárias e associações de municípios têm prioridade de agenda para encaminhamentos coletivos junto à Assembleia Legislativa.'
  },
  {
    id: 'faq-4',
    category: 'mandato',
    question: 'Como acompanho os projetos de lei e as votações?',
    answer:
      'Toda a atividade parlamentar é pública e pode ser acompanhada no portal da ALECE (al.ce.gov.br). O gabinete também mantém atualização regular nas redes sociais — Instagram e Facebook @deputadoleonardoaraujo — com resumos das sessões, projetos em tramitação e posicionamentos de voto.'
  },
  {
    id: 'faq-5',
    category: 'juridico',
    question: 'Qual é o diferencial de uma consultoria em Direito Eleitoral com o Dr. Leonardo?',
    answer:
      'A combinação entre especialização acadêmica (Escola Superior da Magistratura e Mestrando em Adm. Pública pela Universidade de Lisboa) e experiência prática como deputado eleito cria um perfil único: Leonardo conhece o processo eleitoral tanto pela lei quanto pela vivência real de campanhas, coligações e relações partidárias. Isso resulta em estratégias jurídicas mais realistas e eficazes.'
  },
  {
    id: 'faq-6',
    category: 'juridico',
    question: 'Como faço para agendar uma consulta jurídica?',
    answer:
      'Utilize o formulário de contato nesta página, selecionando o assunto "Consulta Jurídica". Informe brevemente o objeto da demanda — eleitoral ou municipal — e o escritório retornará para agendar uma reunião inicial, que pode ser presencial em Fortaleza ou por videoconferência. Primeiro atendimento de triagem sem custo.'
  },
  {
    id: 'faq-7',
    category: 'mandato',
    question: 'Qual foi o papel de Leonardo Araújo na Comissão da Juventude?',
    answer:
      'Leonardo Araújo presidiu a Comissão da Juventude da ALECE durante o mandato 2019–2022, período em que a comissão aprovou pautas de empregabilidade juvenil, acesso à educação no interior e inclusão de jovens migrantes e refugiados. A Lei que institui a Semana Estadual dos Migrantes e Refugiados no Ceará é um dos marcos desse trabalho.'
  },
  {
    id: 'faq-8',
    category: 'mandato',
    question: 'O Leonardo Araújo atua como candidato ou apenas como advogado atualmente?',
    answer:
      'Leonardo Araújo acumula as duas funções: continua atuando como advogado especializado em Direito Eleitoral e Municipal, e mantém atividade política ativa. Em 2024, deixou o cargo de Assessor Especial de Assuntos Federais do Governo do Ceará para disputar a Prefeitura de Palmácia. Sua trajetória une advocacia e mandato como pilares inseparáveis de uma carreira pública comprometida.'
  }
]

const CATEGORY_LABELS: Record<FAQItem['category'], string> = {
  gabinete: 'Gabinete',
  juridico: 'Jurídico',
  mandato: 'Mandato'
}

const CATEGORY_COLORS: Record<FAQItem['category'], string> = {
  gabinete: 'text-gold-500 bg-gold-400/10 border-gold-400/20',
  juridico: 'text-navy-300 bg-navy-700/60 border-white/10',
  mandato: 'text-graphite-400 bg-graphite-700/40 border-white/10'
}

/* ─────────────────────────────────────────
   Single accordion item
───────────────────────────────────────── */
function AccordionItem({
  item,
  index,
  isOpen,
  onToggle,
  inView
}: {
  item: FAQItem
  index: number
  isOpen: boolean
  onToggle: () => void
  inView: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.55,
        delay: index * 0.07,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={[
        'rounded-xl border overflow-hidden transition-all duration-300',
        isOpen
          ? 'border-gold-400/50 bg-navy-800/90 shadow-gold'
          : 'border-white/[0.07] bg-navy-800/40 hover:border-white/[0.14] hover:bg-navy-800/60'
      ].join(' ')}
    >
      {/* Question row / trigger */}
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-start gap-4 px-6 py-5 text-left group"
      >
        {/* Index number */}
        <span className={[
          'flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center',
          'text-[11px] font-bold mt-0.5 transition-colors duration-300',
          isOpen
            ? 'bg-gold-400 text-navy-900'
            : 'bg-navy-700 text-navy-400 group-hover:bg-navy-600 group-hover:text-navy-300'
        ].join(' ')}>
          {String(index + 1).padStart(2, '0')}
        </span>

        {/* Question text */}
        <span className={[
          'flex-1 text-base font-semibold leading-snug transition-colors duration-300',
          isOpen ? 'text-white' : 'text-navy-200 group-hover:text-white'
        ].join(' ')}>
          {item.question}
        </span>

        {/* Toggle icon */}
        <motion.span
          animate={{ rotate: isOpen ? 0 : 0 }}
          className="flex-shrink-0 mt-0.5"
        >
          {isOpen
            ? <Minus size={18} className="text-gold-400" strokeWidth={2.5} />
            : <Plus size={18} className="text-navy-500 group-hover:text-navy-300 transition-colors" strokeWidth={2.5} />
          }
        </motion.span>
      </button>

      {/* Answer — animated */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pl-[4.25rem]">
              {/* Gold divider */}
              <div className="h-px bg-gold-400/20 mb-4" />

              <p className="text-navy-300 text-sm leading-relaxed">
                {item.answer}
              </p>

              {/* Category chip */}
              <span className={`inline-block mt-4 text-[10px] font-semibold tracking-widest
                               uppercase px-2.5 py-1 rounded-full border
                               ${CATEGORY_COLORS[item.category]}`}>
                {CATEGORY_LABELS[item.category]}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* ─────────────────────────────────────────
   Section header
───────────────────────────────────────── */
function SectionHeader({ inView }: { inView: boolean }) {
  return (
    <div className="max-w-2xl mb-14">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3 mb-4"
      >
        <span className="gold-line" />
        <span className="text-gold-500 text-xs font-semibold tracking-[0.18em] uppercase">
          Perguntas Frequentes
        </span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-4xl md:text-5xl text-white leading-tight mb-5"
      >
        Respostas claras para{' '}
        <span className="text-gold-400">quem quer entender.</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.22 }}
        className="text-navy-300 text-lg leading-relaxed"
      >
        Dúvidas sobre o gabinete, a advocacia ou o mandato?
        Aqui estão as perguntas que mais chegam — respondidas diretamente.
      </motion.p>
    </div>
  )
}

/* ─────────────────────────────────────────
   Main export
───────────────────────────────────────── */
export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>('faq-1')
  const ref     = useRef<HTMLElement>(null)
  const inView  = useInView(ref, { once: true, margin: '-60px 0px' })

  const toggle = (id: string) =>
    setOpenId(prev => (prev === id ? null : id))

  // Split into two columns for desktop
  const half = Math.ceil(FAQ_ITEMS.length / 2)
  const colA = FAQ_ITEMS.slice(0, half)
  const colB = FAQ_ITEMS.slice(half)

  return (
    <section
      id="faq"
      ref={ref}
      className="section-pad bg-navy-950 relative overflow-hidden"
    >
      {/* Decorative bg */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px
                        bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />
        <div className="absolute -bottom-20 right-0 w-96 h-96
                        bg-gold-400/[0.03] rounded-full blur-3xl translate-x-1/3" />
        <div className="absolute top-1/3 -left-20 w-80 h-80
                        bg-navy-700/50 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + icon aside layout on large screens */}
        <div className="lg:grid lg:grid-cols-[1fr_auto] lg:gap-20 lg:items-start">
          <SectionHeader inView={inView} />

          {/* Decorative HelpCircle — large screens only */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="hidden lg:flex items-center justify-center
                       w-24 h-24 rounded-2xl bg-navy-800 border border-white/[0.08]
                       mt-16 ml-auto"
          >
            <HelpCircle size={40} className="text-gold-400/60" strokeWidth={1.25} />
          </motion.div>
        </div>

        {/* Accordion — two columns on lg */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Column A */}
          <div className="flex flex-col gap-4">
            {colA.map((item, i) => (
              <AccordionItem
                key={item.id}
                item={item}
                index={i}
                isOpen={openId === item.id}
                onToggle={() => toggle(item.id)}
                inView={inView}
              />
            ))}
          </div>

          {/* Column B */}
          <div className="flex flex-col gap-4">
            {colB.map((item, i) => (
              <AccordionItem
                key={item.id}
                item={item}
                index={half + i}
                isOpen={openId === item.id}
                onToggle={() => toggle(item.id)}
                inView={inView}
              />
            ))}
          </div>
        </div>

        {/* CTA bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.55 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-between
                     gap-6 p-7 rounded-2xl bg-navy-800/60 border border-white/[0.07]"
        >
          <div>
            <p className="text-white font-semibold text-base leading-snug">
              Sua dúvida não está aqui?
            </p>
            <p className="text-navy-400 text-sm mt-1">
              Fale diretamente com o gabinete — respondemos em até 48 horas úteis.
            </p>
          </div>

          <motion.a
            href="#contato"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3
                       bg-gold-400 text-navy-900 rounded-xl font-bold text-sm
                       hover:bg-gold-300 transition-colors shadow-gold"
          >
            Enviar mensagem
            <ArrowRight size={16} strokeWidth={2.5} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
