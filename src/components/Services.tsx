import { motion } from 'framer-motion';
import { Megaphone, Clapperboard, Palette, Code, Share2, TrendingUp } from 'lucide-react';

const services = [
  {
    title: 'Marketing Digital',
    icon: <Megaphone className="w-8 h-8 text-[#f27d26]" />,
    problem: 'Fraca visibilidade online e poucos leads.',
    solution: 'Estratégias de tráfego pago e SEO de alta conversão.',
    outcome: 'Aumento real nas vendas e autoridade de mercado.'
  },
  {
    title: 'Criação de Conteúdo',
    icon: <Clapperboard className="w-8 h-8 text-[#f27d26]" />,
    problem: 'Conteúdo genérico que não gera conexão.',
    solution: 'Produção de vídeo e fotografia profissional de alta qualidade.',
    outcome: 'Audiência engajada e marca mais humana.'
  },
  {
    title: 'Branding & Design',
    icon: <Palette className="w-8 h-8 text-[#f27d26]" />,
    problem: 'Imagem amadora que afasta clientes premium.',
    solution: 'Identidade visual moderna e posicionamento de elite.',
    outcome: 'Percepção de valor e diferenciação da concorrência.'
  },
  {
    title: 'Desenvolvimento Web',
    icon: <Code className="w-8 h-8 text-[#f27d26]" />,
    problem: 'Sites lentos que não convertem visitantes.',
    solution: 'Websites de alta performance otimizados para vendas.',
    outcome: 'Plataforma robusta que trabalha 24/7 para o seu negócio.'
  },
  {
    title: 'Social Media Growth',
    icon: <Share2 className="w-8 h-8 text-[#f27d26]" />,
    problem: 'Redes sociais paradas e sem crescimento.',
    solution: 'Gestão estratégica focada em retenção e alcance.',
    outcome: 'Comunidade activa e crescimento orgânico constante.'
  },
  {
    title: 'Estratégia de Negócios',
    icon: <TrendingUp className="w-8 h-8 text-[#f27d26]" />,
    problem: 'Falta de direcção e desperdício de investimento.',
    solution: 'Consultoria baseada em dados e inteligência de mercado.',
    outcome: 'ROI maximizado e expansão sustentável.'
  }
];

export default function Services() {
  return (
    <section id="servicos" className="py-24 bg-black relative">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <span className="text-[#f27d26] font-bold tracking-widest uppercase text-xs">O que fazemos</span>
          <h2 className="text-4xl md:text-6xl font-bold mt-4 mb-6 text-display">
            Serviços de Elite para <br /> Marcas Ambiciosas
          </h2>
          <p className="text-white/60 text-lg">
            Combinamos criatividade moçambicana com padrões internacionais para entregar resultados que transformam o seu balancete.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 glass rounded-3xl group hover:border-[#f27d26]/50 transition-all"
            >
              <div className="mb-6 p-4 bg-white/5 rounded-2xl w-fit group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-bold uppercase text-white/40 mb-1">Problema</p>
                  <p className="text-sm text-white/70 italic">"{service.problem}"</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-white/40 mb-1">Solução</p>
                  <p className="text-sm text-white/90">{service.solution}</p>
                </div>
                <div className="pt-4 border-t border-white/5">
                  <p className="text-xs font-bold uppercase text-[#f27d26] mb-1">Resultado</p>
                  <p className="text-sm font-bold text-white">{service.outcome}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
