import { motion } from 'framer-motion';
import { Play, Calendar } from 'lucide-react';

const videos = [
  {
    title: 'AKADEMIC TV - Liderança e Inovação Digital em Moçambique',
    thumbnail: 'https://img.youtube.com/vi/RWzouqj0c78/maxresdefault.jpg',
    date: 'Maio, 2024',
    url: 'https://youtu.be/RWzouqj0c78'
  },
  {
    title: 'Excelência em Cada Detalhe: Nosso Compromisso com a Sua Marca',
    thumbnail: 'https://img.youtube.com/vi/QB8yrzVEad4/maxresdefault.jpg',
    date: 'Abril, 2024',
    url: 'https://youtu.be/QB8yrzVEad4'
  },
  {
    title: 'Transformando Visões em Realidade Digital',
    thumbnail: 'https://img.youtube.com/vi/whUDV-PKYBc/maxresdefault.jpg',
    date: 'Março, 2024',
    url: 'https://youtu.be/whUDV-PKYBc'
  }
];

export default function VideoInsights() {
  return (
    <section id="videos" className="py-20 md:py-24 bg-zinc-950 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-[#f27d26]/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-[#f27d26] font-bold tracking-widest uppercase text-xs">Conteúdo & Insights</span>
            <h2 className="text-4xl md:text-6xl font-bold mt-4 text-display">O Nosso Canal</h2>
            <p className="text-white/40 mt-4 max-w-lg leading-relaxed">
              Explore os nossos projectos mais recentes e entenda como elevamos o padrão do marketing digital.
            </p>
          </div>
          <a 
            href="https://www.youtube.com/@AkademicTv" 
            target="_blank" 
            rel="noreferrer" 
            className="group flex items-center gap-2 text-white/70 hover:text-[#f27d26] font-bold transition-all border-b border-white/10 pb-1 hover:border-[#f27d26]"
          >
            Ver tudo no YouTube 
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {videos.map((video, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
              onClick={() => window.open(video.url, '_blank')}
            >
              <div className="relative aspect-video rounded-[2rem] overflow-hidden mb-8 border border-white/5 ring-1 ring-white/10 group-hover:ring-[#f27d26]/30 transition-all">
                <img 
                  src={video.thumbnail} 
                  alt={video.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-16 h-16 bg-[#f27d26] rounded-full flex items-center justify-center shadow-2xl"
                  >
                    <Play className="w-8 h-8 fill-white text-white ml-1" />
                  </motion.div>
                </div>
                
                {/* Floating Badge */}
                <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/80">Play Spotlight</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 text-white/40 text-[10px] font-black uppercase tracking-widest">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#f27d26]" />
                    {video.date}
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-[#f27d26]/10 text-[#f27d26]">Portfolio Video</span>
                </div>
                
                <h3 className="text-xl md:text-2xl font-bold leading-tight group-hover:text-[#f27d26] transition-colors line-clamp-2 italic">
                  "{video.title}"
                </h3>
                
                <div className="pt-2 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 text-[#f27d26] font-bold text-xs">
                  <span>ASSISTIR AGORA</span>
                  <div className="h-[1px] w-8 bg-[#f27d26]" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
