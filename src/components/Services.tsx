import { motion } from 'framer-motion';
import { Megaphone, Clapperboard, Palette, Code, Share2, TrendingUp } from 'lucide-react';

const services = [
  {
    title: 'Marketing Digital',
    icon: <Megaphone className="w-6 h-6 text-[#f27d26]" />,
    image: '/images/services/digital-marketing.jpg',
    problem: 'Fraca visibilidade online e poucos leads.',
    solution: 'Estratégias de tráfego pago e SEO de alta conversão.',
    outcome: 'Aumento real nas vendas e autoridade de mercado.'
  },
  {
    title: 'Criação de Conteúdo',
    icon: <Clapperboard className="w-6 h-6 text-[#f27d26]" />,
    image: '/images/services/content-creation.jpg',
    problem: 'Conteúdo genérico que não gera conexão.',
    solution: 'Produção de vídeo e fotografia profissional de alta qualidade.',
    outcome: 'Audiência engajada e marca mais humana.'
  },
  {
    title: 'Branding & Design',
    icon: <Palette className="w-6 h-6 text-[#f27d26]" />,
    image: '/images/services/branding-design.jpg',
    problem: 'Imagem amadora que afasta clientes premium.',
    solution: 'Identidade visual moderna e posicionamento de elite.',
    outcome: 'Percepção de valor e diferenciação da concorrência.'
  },
  {
    title: 'Desenvolvimento Web',
    icon: <Code className="w-6 h-6 text-[#f27d26]" />,
    image: '/images/services/web-development.jpg',
    problem: 'Sites lentos que não convertem visitantes.',
    solution: 'Websites de alta performance otimizados para vendas.',
    outcome: 'Plataforma robusta que trabalha 24/7 para o seu negócio.'
  },
  {
    title: 'Social Media Growth',
    icon: <Share2 className="w-6 h-6 text-[#f27d26]" />,
    image: '/images/services/social-media.jpg',
    problem: 'Redes sociais paradas e sem crescimento.',
    solution: 'Gestão estratégica focada em retenção e alcance.',
    outcome: 'Comunidade activa e crescimento orgânico constante.'
  },
  {
    title: 'Estratégia de Negócios',
    icon: <TrendingUp className="w-6 h-6 text-[#f27d26]" />,
    image: '/images/services/business-strategy.jpg',
    problem: 'Falta de direcção e desperdício de investimento.',
    solution: 'Consultoria baseada em dados e inteligência de mercado.',
    outcome: 'ROI maximizado e expansão sustentável.'
  }
];

export default function Services() {
  return (
    <section id="servicos" className="py-20 md:py-24 bg-zinc-50 text-zinc-950 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-12 md:mb-16">
          <span className="text-[#f27d26] font-bold tracking-widest uppercase text-xs">O que fazemos</span>
          <h2 className="text-4xl md:text-6xl font-bold mt-4 mb-6 text-display">
            Serviços de Elite para <br /> Marcas Ambiciosas
          </h2>
          <p className="text-zinc-600 text-base md:text-lg leading-relaxed">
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
              className="bg-white border border-zinc-200 rounded-3xl group hover:border-[#f27d26]/50 hover:shadow-xl hover:shadow-zinc-200/70 transition-all overflow-hidden flex flex-col"
            >
              {/* Photography Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-zinc-950/10 to-transparent" />
                {/* Icon badge */}
                <div className="absolute top-4 left-4 p-2.5 bg-white/90 backdrop-blur-sm rounded-xl shadow-md">
                  {service.icon}
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 md:p-8 flex flex-col flex-1">
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>

                <div className="space-y-4 flex-1">
                  <div>
                    <p className="text-xs font-bold uppercase text-zinc-400 mb-1">Problema</p>
                    <p className="text-sm text-zinc-600 italic">"{service.problem}"</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase text-zinc-400 mb-1">Solução</p>
                    <p className="text-sm text-zinc-800">{service.solution}</p>
                  </div>
                  <div className="pt-4 border-t border-zinc-100">
                    <p className="text-xs font-bold uppercase text-[#f27d26] mb-1">Resultado</p>
                    <p className="text-sm font-bold text-zinc-950">{service.outcome}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
