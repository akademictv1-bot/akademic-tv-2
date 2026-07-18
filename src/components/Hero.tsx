import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

const backgrounds = [
  {
    type: 'image',
    url: 'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop&fm=webp',
    title: 'Marketing Digital',
    dynamicText: 'universo digital.'
  },
  {
    type: 'image',
    url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop&fm=webp',
    title: 'Web Analytics',
    dynamicText: 'mercado global.'
  },
  {
    type: 'image',
    url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop&fm=webp',
    title: 'Desenvolvimento',
    dynamicText: 'topo do Google.'
  },
  {
    type: 'image',
    url: 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1964&auto=format&fit=crop&fm=webp',
    title: 'Design Criativo',
    dynamicText: 'sucesso total.'
  }
];

function Typewriter({ text, delay = 0, keyProp, showCursor = true, speed = 0.04 }: { text: string; delay?: number; keyProp?: any; showCursor?: boolean; speed?: number }) {
  return (
    <motion.span
      key={keyProp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false }}
      className="inline-block"
    >
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1 }
          }}
          transition={{
            duration: 0.05,
            delay: delay + (i * speed)
          }}
        >
          {char}
        </motion.span>
      ))}
      {showCursor && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 0.8, repeat: Infinity }}
          className="inline-block ml-1 w-[2px] md:w-[4px] h-[0.7em] md:h-[0.8em] bg-[#f27d26] align-middle"
        />
      )}
    </motion.span>
  );
}

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % backgrounds.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="inicio" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Semantic Image Elements for SEO */}
      {backgrounds.map((bg, i) => (
        <img 
          key={`bg-${i}`}
          src={bg.url} 
          alt={`${bg.title} - Serviços de marketing digital e design da Akademic TV`}
          className="hidden"
          loading="lazy"
          decoding="async"
        />
      ))}
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 bg-black">
        <AnimatePresence>
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center scale-105"
              style={{ backgroundImage: `url(${backgrounds[index].url})` }}
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center pt-16 md:pt-0">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 rounded-full glass text-xs font-semibold tracking-widest uppercase text-white/70">
            Agência Digital de Chimoio, Moçambique
          </span>
          
          {/* Semantic H1 for SEO */}
          <h1 className="sr-only">
            Akademic TV - Soluções Digitais Inteligentes para Marketing, Design e Automação
          </h1>
          
          {/* Visual H1 with Animations */}
          <div className="text-4xl md:text-6xl lg:text-7xl font-bold text-display mb-8 text-gradient">
            <Typewriter 
              text="Ajudamos negócios" 
              keyProp="fixed-1"
              showCursor={false}
              speed={0.02}
            />
            <br />
            <Typewriter 
              text="a crescer no" 
              keyProp="fixed-2"
              delay={0.4}
              showCursor={false}
              speed={0.02}
            />
            <br />
            <span className="text-[#f27d26] inline-block min-h-[1.2em]">
              <Typewriter 
                keyProp={index} 
                text={backgrounds[index].dynamicText} 
                delay={0.8}
              />
            </span>
          </div>
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-12">
            Transformamos marcas através de estratégia, design de elite e tecnologia de ponta. O seu crescimento é a nossa única métrica de sucesso.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/contacto" className="px-8 py-4 bg-white text-black font-bold rounded-full flex items-center gap-2 group transition-all">
                Iniciar Crescimento
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/videos" className="px-8 py-4 glass text-white font-bold rounded-full flex items-center gap-2 group">
                <Play className="w-5 h-5 fill-white" />
                Ver Reel
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {backgrounds.map((_, i) => (
          <div 
            key={i}
            className={`h-1 transition-all duration-500 rounded-full ${i === index ? 'w-12 bg-[#f27d26]' : 'w-4 bg-white/20'}`}
          />
        ))}
      </div>
    </section>
  );
}
