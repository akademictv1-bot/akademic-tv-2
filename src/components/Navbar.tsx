import { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Menu, X, Instagram, Facebook, Youtube, Linkedin } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();
  const location = useLocation();
  const isHome = location.pathname === '/';
  const backgroundColor = useTransform(scrollY, [0, 100], ['rgba(0,0,0,0)', 'rgba(0,0,0,0.8)']);
  const backdropBlur = useTransform(scrollY, [0, 100], ['blur(0px)', 'blur(12px)']);

  const navLinks = [
    { name: 'Início', to: '/' },
    { name: 'Serviços', to: '/servicos' },
    { name: 'Sobre', to: '/sobre' },
    { name: 'Processo', to: '/processo' },
    { name: 'Vídeos', to: '/videos' },
    { name: 'Contacto', to: '/contacto' },
  ];

  return (
    <motion.nav 
      style={{
        backgroundColor: isHome ? backgroundColor : 'rgba(0,0,0,0.88)',
        backdropBlur: isHome ? backdropBlur : 'blur(12px)',
      }}
      className="fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-white/5"
    >
      <div className="container mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 md:gap-3 group shrink-0 min-w-0">
          <Logo className="w-10 h-10 md:w-12 md:h-12 transition-transform group-hover:scale-110 shrink-0" />
          <span className="font-bold text-base md:text-xl tracking-tighter uppercase truncate">Akademic <span className="text-[#f27d26]">TV</span></span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink 
              key={link.name} 
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${isActive ? 'text-[#f27d26]' : 'text-white/70 hover:text-white'}`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <Link
            to="/contacto"
            className="px-6 py-2 bg-white text-black text-sm font-bold rounded-full hover:bg-[#f27d26] hover:text-white transition-all"
          >
            Falar Connosco
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/10 md:hidden flex flex-col p-6 gap-6 z-50 max-h-[calc(100vh-4rem)] overflow-y-auto"
        >
          {navLinks.map((link) => (
            <NavLink 
              key={link.name} 
              to={link.to}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `text-xl md:text-2xl font-bold transition-colors ${isActive ? 'text-[#f27d26]' : 'text-white/80 hover:text-white'}`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <Link
            to="/contacto"
            onClick={() => setIsOpen(false)}
            className="w-full py-4 bg-[#f27d26] text-white font-black rounded-2xl text-center text-sm uppercase tracking-widest"
          >
            Falar Connosco
          </Link>
          <div className="flex gap-6 pt-2">
            <a href="https://www.instagram.com/akademictv1/" target="_blank" rel="noreferrer" className="hover:text-white transition-all">
              <Instagram className="w-6 h-6 text-white/50 hover:text-white" />
            </a>
            <a href="https://facebook.com/akademictv" target="_blank" rel="noreferrer" className="hover:text-white transition-all">
              <Facebook className="w-6 h-6 text-white/50 hover:text-white" />
            </a>
            <a href="https://www.youtube.com/@AkademicTv" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
              <Youtube className="w-6 h-6 text-white/50 hover:text-white" />
            </a>
            <a href="https://www.linkedin.com/company/akademic-tv" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
              <Linkedin className="w-6 h-6 text-white/50 hover:text-white" />
            </a>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
