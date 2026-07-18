import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'Quanto tempo demora para ver resultados com SEO?',
    answer: 'Os primeiros resultados de SEO começam a aparecer entre 3-6 meses, dependendo da competitividade do seu nicho. Na Akademic TV, focamos em estratégias sustentáveis que geram resultados duradouros.'
  },
  {
    question: 'Qual é o investimento mínimo para começar?',
    answer: 'Temos pacotes adaptados para diferentes tamanhos de negócio em Moçambique. Agende uma consulta gratuita e criaremos uma proposta personalizada para o seu orçamento.'
  },
  {
    question: 'Trabalham apenas com empresas de Chimoio?',
    answer: 'Não! Embora estejamos sediados em Chimoio, atendemos clientes em todo Moçambique e internacionalmente através de ferramentas digitais e reuniões online.'
  },
  {
    question: 'Como sei se preciso de SEO ou Tráfego Pago?',
    answer: 'SEO é ideal para resultados a médio/longo prazo e autoridade orgânica. Tráfego Pago gera resultados imediatos. Na Akademic TV, analisamos o seu negócio e recomendamos a melhor estratégia ou uma combinação das duas.'
  },
  {
    question: 'Oferecem garantia de resultados?',
    answer: 'Trabalhamos com metas contratuais e relatórios mensais transparentes. Embora não possamos garantir posições específicas no Google (ninguém pode), garantimos trabalho profissional e estratégias baseadas em dados.'
  }
];

function FAQItem({ question, answer, isOpen, onToggle }: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border border-zinc-200 rounded-2xl overflow-hidden transition-all hover:border-[#f27d26]/40">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left bg-white hover:bg-zinc-50 transition-colors"
        aria-expanded={isOpen}
      >
        <span className="text-base md:text-lg font-bold text-zinc-950 leading-snug pr-4">
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0 w-8 h-8 bg-zinc-100 rounded-full flex items-center justify-center"
        >
          <ChevronDown className="w-4 h-4 text-zinc-600" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-5 md:px-6 pb-5 md:pb-6">
              <div className="w-10 h-0.5 bg-[#f27d26] rounded-full mb-4" />
              <p className="text-zinc-600 leading-relaxed text-base">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 md:py-24 bg-white text-zinc-950">
      <div className="container mx-auto px-5 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="text-[#f27d26] font-bold tracking-widest uppercase text-xs">FAQ</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-display">
            Perguntas Frequentes
          </h2>
          <p className="text-zinc-600 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Tire as suas dúvidas sobre os nossos serviços e processo de trabalho.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <FAQItem
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onToggle={() => handleToggle(index)}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-zinc-500 text-sm">
            Ainda tem dúvidas?{' '}
            <a
              href="/contacto"
              className="text-[#f27d26] font-bold hover:underline"
            >
              Fale connosco
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
