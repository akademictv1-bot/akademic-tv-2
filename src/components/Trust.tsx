import { motion } from 'framer-motion';

const keywords = [
  "Tráfego Pago",
  "SEO Pro",
  "Marketing Orgânico",
  "Google Ads",
  "Meta Ads",
  "Criação de Conteúdo",
  "Web Development",
  "Social Media",
  "Estratégia Digital",
  "Branding de Elite",
  "Influencer Marketing",
  "Data Analytics"
];

export default function Trust() {
  return (
    <section className="py-12 border-y border-black/5 bg-white overflow-hidden">
      <div className="flex flex-col gap-8">
        <div className="text-center">
          <p className="text-black/30 text-[10px] font-bold uppercase tracking-[0.3em]">
            Especialistas em Performance & Crescimento
          </p>
        </div>
        
        <div className="relative flex overflow-x-hidden">
          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ 
              duration: 20, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="flex whitespace-nowrap gap-12 items-center"
          >
            {[...keywords, ...keywords].map((keyword, i) => (
              <div 
                key={i}
                className="flex items-center gap-6"
              >
                <span className="text-4xl md:text-6xl font-black italic tracking-tighter text-black/10 hover:text-black transition-all cursor-default text-display">
                  {keyword}
                </span>
                <div className="w-3 h-3 bg-[#f27d26] rounded-full opacity-50" />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
