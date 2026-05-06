import { motion } from 'framer-motion';
import { Target, Zap, BarChart3, Users, Shield, Lightbulb, TrendingUp, Eye } from 'lucide-react';

const differentiators = [
  {
    title: 'Estratégia Antes da Execução',
    description: 'Não damos tiros no escuro. Cada pixel e cada palavra são planeados para atingir um objectivo de negócio real.',
    icon: <Target className="w-8 h-8" />
  },
  {
    title: 'Foco em Resultados Reais',
    description: 'Ignoramos as "métricas de vaidade". O nosso sucesso é medido pelo seu ROI, conversões e crescimento de facturação.',
    icon: <BarChart3 className="w-8 h-8" />
  },
  {
    title: 'Criatividade + Tecnologia',
    description: 'Unimos o design mais impactante com as ferramentas tecnológicas mais avançadas do mercado global.',
    icon: <Zap className="w-8 h-8" />
  },
  {
    title: 'Abordagem Personalizada',
    description: 'O seu negócio é único. Criamos soluções sob medida, fugindo de fórmulas genéricas que não funcionam.',
    icon: <Users className="w-8 h-8" />
  }
];

const values = [
  { name: 'Inovação', icon: <Lightbulb className="w-5 h-5" /> },
  { name: 'Excelência', icon: <Shield className="w-5 h-5" /> },
  { name: 'Transparência', icon: <Eye className="w-5 h-5" /> },
  { name: 'Foco no Cliente', icon: <TrendingUp className="w-5 h-5" /> },
];

export default function WhyChoose() {
  return (
    <section id="porque-nos" className="py-20 md:py-24 bg-white text-zinc-950 overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-[#f27d26]/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-6">
        {/* Intro / Problem Section */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#f27d26] font-bold tracking-widest uppercase text-xs">Porquê Escolher-nos</span>
            <h2 className="text-4xl md:text-6xl font-bold mt-4 mb-8 text-display">
              A Sua Presença Digital <br /> Merece Mais do que o "Básico"
            </h2>
            <p className="text-zinc-600 text-lg md:text-xl leading-relaxed">
              Muitas empresas hoje lutam para serem vistas e, quando são, não conseguem converter. 
              Na <strong>Akademic TV</strong>, resolvemos este problema sendo o seu parceiro estratégico, 
              não apenas um prestador de serviços.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Who We Are & Mission/Vision */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div>
              <h3 className="text-2xl font-bold mb-6 text-[#f27d26]">Quem Somos</h3>
                <p className="text-zinc-600 leading-relaxed text-lg">
                Somos uma agência digital focada em crescimento, situada no coração de Chimoio. 
                Nascemos da necessidade de elevar o padrão do marketing digital em Moçambique, 
                trazendo uma visão global com execução local de excelência. Somos arquitectos de crescimento digital.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 border border-zinc-200 bg-zinc-50 rounded-2xl">
                <h4 className="text-zinc-950 font-bold mb-3 uppercase tracking-wider text-sm italic">Nossa Missão</h4>
                <p className="text-zinc-600 text-sm">Empoderar marcas para que se destaquem e prosperem num mundo digital cada vez mais competitivo.</p>
              </div>
              <div className="p-6 border border-zinc-200 bg-zinc-50 rounded-2xl">
                <h4 className="text-zinc-950 font-bold mb-3 uppercase tracking-wider text-sm italic">Nossa Visão</h4>
                <p className="text-zinc-600 text-sm">Ser a agência líder em resultados e inovação digital, reconhecida pelo impacto real que geramos.</p>
              </div>
            </div>

            <div className="pt-8">
              <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-6">Nossos Pilares de Valor</h4>
              <div className="grid grid-cols-2 gap-4">
                {values.map((v, i) => (
                  <div key={i} className="flex items-center gap-3 text-zinc-700">
                    <div className="p-2 bg-[#f27d26]/10 rounded-lg text-[#f27d26]">
                      {v.icon}
                    </div>
                    <span className="font-medium">{v.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Differentiators Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {differentiators.map((diff, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 md:p-8 border border-zinc-200 bg-zinc-50 rounded-[2rem] hover:bg-white hover:shadow-xl hover:shadow-zinc-200/70 transition-all hover:border-[#f27d26]/30 group"
              >
                <div className="text-[#f27d26] mb-6 group-hover:scale-110 transition-transform origin-left">
                  {diff.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-[#f27d26] transition-colors">{diff.title}</h3>
                <p className="text-zinc-600 text-sm leading-relaxed">{diff.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Final Persuasive Closing */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 text-center"
        >
          <div className="inline-block p-1 rounded-full bg-gradient-to-r from-[#f27d26]/20 via-[#f27d26] to-[#f27d26]/20 mb-8">
             <div className="px-8 py-4 bg-white rounded-full">
                <p className="text-2xl md:text-4xl font-black italic tracking-tighter text-zinc-950">
                  "NÃO APENAS CRIAMOS MARCAS. CONSTRUÍMOS <span className="text-[#f27d26]">CRESCIMENTO</span>."
                </p>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
