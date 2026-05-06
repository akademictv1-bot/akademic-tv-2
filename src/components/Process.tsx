import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Diagnosticar',
    description: 'Analisamos o seu negócio, concorrência e público para encontrar gargalos.'
  },
  {
    number: '02',
    title: 'Estratégia',
    description: 'Criamos um planeamento detalhado focado nos seus objectivos reais.'
  },
  {
    number: '03',
    title: 'Executar',
    description: 'A nossa equipa de elite entra em acção para produzir e implementar.'
  },
  {
    number: '04',
    title: 'Otimizar',
    description: 'Monitorizamos resultados e ajustamos para maximizar o seu ROI.'
  }
];

export default function Process() {
  return (
    <section id="processo" className="py-20 md:py-24 bg-zinc-50 text-zinc-950 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-200 to-transparent" />
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-[#f27d26] font-bold tracking-widest uppercase text-xs">Metodologia Akademic</span>
          <h2 className="text-4xl md:text-6xl font-bold mt-4 mb-6 text-display">Como Trabalhamos</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative p-6 md:p-8 bg-white border border-zinc-200 rounded-[2rem] group h-full flex flex-col hover:border-[#f27d26]/40 transition-colors"
            >
              <span className="text-6xl font-black text-zinc-100 absolute -top-4 -right-4 transition-all group-hover:text-[#f27d26]/10">
                {step.number}
              </span>
              <div className="mt-8">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <span className="w-8 h-1 bg-[#f27d26] rounded-full" />
                  {step.title}
                </h3>
                <p className="text-zinc-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
