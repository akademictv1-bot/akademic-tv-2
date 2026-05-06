import { motion } from 'framer-motion';
import { BadgeCheck, Building2, LineChart, Sparkles } from 'lucide-react';

const proofs = [
  {
    name: 'Casa Solução',
    area: 'Presença digital e comunicação de marca',
    detail: 'Conteúdo mais organizado para apresentar serviços com clareza.'
  },
  {
    name: 'Home Decor',
    area: 'Imagem visual e divulgação online',
    detail: 'Comunicação pensada para destacar produtos, ambientes e confiança.'
  },
  {
    name: 'Negócios Locais',
    area: 'Marketing, vídeo e redes sociais',
    detail: 'Apoio a marcas que querem ser vistas com mais profissionalismo.'
  }
];

const highlights = [
  { value: 'Conteúdo', label: 'para redes sociais', icon: <Sparkles className="w-5 h-5" /> },
  { value: 'Estratégia', label: 'antes da publicação', icon: <LineChart className="w-5 h-5" /> },
  { value: 'Marcas', label: 'com presença mais forte', icon: <Building2 className="w-5 h-5" /> }
];

export default function SocialProof() {
  return (
    <section className="py-16 md:py-20 bg-white text-zinc-950 border-y border-zinc-100">
      <div className="container mx-auto px-5 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#f27d26] font-bold tracking-widest uppercase text-xs">Provas de Confiança</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-5 text-display">
              Marcas que já confiam no nosso trabalho
            </h2>
            <p className="text-zinc-600 leading-relaxed">
              Trabalhamos com negócios que precisam de uma presença digital mais clara, profissional e preparada para atrair clientes.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8">
              {highlights.map((item) => (
                <div key={item.value} className="bg-zinc-50 border border-zinc-200 rounded-2xl p-4">
                  <div className="text-[#f27d26] mb-3">{item.icon}</div>
                  <p className="font-black text-zinc-950 leading-tight">{item.value}</p>
                  <p className="text-xs text-zinc-500 mt-1">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {proofs.map((proof, index) => (
              <motion.div
                key={proof.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="bg-zinc-950 text-white rounded-3xl p-6 shadow-xl shadow-zinc-200"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#f27d26]/10 text-[#f27d26] flex items-center justify-center mb-6">
                  <BadgeCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black mb-2">{proof.name}</h3>
                <p className="text-sm font-bold text-[#f27d26] mb-4">{proof.area}</p>
                <p className="text-sm text-white/60 leading-relaxed">{proof.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
