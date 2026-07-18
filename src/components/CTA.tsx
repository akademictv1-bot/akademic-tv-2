import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, TrendingUp, Zap, Target } from 'lucide-react';
import { Link } from 'react-router-dom';

const benefits = [
  { icon: <Target className="w-5 h-5" />, text: "Resultados Focados" },
  { icon: <Zap className="w-5 h-5" />, text: "Velocidade de Execução" },
  { icon: <TrendingUp className="w-5 h-5" />, text: "Crescimento Exponencial" },
];

export default function CTA() {
  return (
    <section className="py-24 bg-black overflow-hidden px-4 md:px-10">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="container mx-auto relative rounded-[2rem] md:rounded-[4rem] overflow-hidden min-h-[600px] flex flex-col items-center justify-center text-center p-8 md:p-20"
      >
        {/* Background Layer with Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1557682250-33bd709cbe85?q=80&w=2029&auto=format&fit=crop&fm=webp" 
            alt="Profissional de marketing digital trabalhando em estratégia de crescimento empresarial"
            loading="lazy"
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
        </div>

        {/* Content Layer */}
        <div className="relative z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f27d26]/10 border border-[#f27d26]/30 text-[#f27d26] text-xs font-bold uppercase tracking-widest mb-8"
          >
            <CheckCircle2 className="w-4 h-4" />
            Oportunidade de Crescimento
          </motion.div>

          <h2 className="text-4xl md:text-6xl lg:text-8xl font-black text-display text-white mb-8 leading-[0.9] tracking-tighter uppercase">
            Transforme sua <span className="text-[#f27d26]">visão</span> em realidade
          </h2>
          
          <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-medium">
            Domine o mercado com estratégias de elite. A sua concorrência não terá hipótese quando unirmos o seu produto à nossa inteligência.
          </p>

          {/* Benefit "Fila" (Row) */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-16">
            {benefits.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + (i * 0.1) }}
                className="flex items-center gap-3 glass px-6 py-3 rounded-2xl border-white/5"
              >
                <div className="text-[#f27d26]">{benefit.icon}</div>
                <span className="text-white font-bold text-sm md:text-base uppercase tracking-tight">{benefit.text}</span>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center w-full max-w-sm mx-auto">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/contacto" className="w-full px-12 py-5 bg-[#f27d26] text-white font-black rounded-3xl flex items-center justify-center gap-3 shadow-[0_20px_50px_rgba(242,125,38,0.3)] hover:shadow-[0_20px_50px_rgba(242,125,38,0.5)] transition-all">
                Pedir Orçamento
                <ArrowUpRight className="w-6 h-6" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#f27d26]/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#f27d26]/10 rounded-full blur-[120px] pointer-events-none" />
      </motion.div>
    </section>
  );
}
