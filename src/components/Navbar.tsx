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
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <Logo className="w-12 h-12 transition-transform group-hover:scale-110" />
          <span className="font-bold text-xl tracking-tighter uppercase">Akademic <span className="text-[#f27d26]">TV</span></span>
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
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-20 left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/10 md:hidden flex flex-col p-6 gap-6"
        >
          {navLinks.map((link) => (
            <NavLink 
              key={link.name} 
              to={link.to}
              onClick={() => {
                setIsOpen(false);
              }}
              className={({ isActive }) =>
                `text-2xl font-bold transition-colors ${isActive ? 'text-[#f27d26]' : 'hover:text-[#f27d26]'}`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <div className="flex gap-6 mt-4">
            <a href="https://www.instagram.com/akademictv1/" target="_blank" rel="noreferrer" className="hover:text-white transition-all">
              <Instagram className="w-6 h-6 text-white/50 hover:text-white" />
            </a>
            <Facebook className="w-6 h-6 text-white/50" />
            <a href="https://www.youtube.com/@AkademicTv" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
              <Youtube className="w-6 h-6 text-white/50 hover:text-white" />
            </a>
            <a href="https://www.linkedin.com/posts/akademic-tv_akademic-tv-linkedin-activity-7456990865270403072-ywuO?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEpj7X0Bpbdm6z7dIJIo3d3gJvsxjdQ-F3w" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
              <Linkedin className="w-6 h-6 text-white/50 hover:text-white" />
            </a>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
