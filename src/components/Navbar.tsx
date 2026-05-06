import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Menu, X, Instagram, Facebook, Youtube, Linkedin } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Logo from './Logo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();
  const navigate = useNavigate();
  const location = useLocation();
  const backgroundColor = useTransform(scrollY, [0, 100], ['rgba(0,0,0,0)', 'rgba(0,0,0,0.8)']);
  const backdropBlur = useTransform(scrollY, [0, 100], ['blur(0px)', 'blur(12px)']);

  const navLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Porquê Nós', href: '#porque-nos' },
    { name: 'Processo', href: '#processo' },
    { name: 'Contacto', href: '#contacto' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (location.pathname !== '/') {
      e.preventDefault();
      navigate('/');
      setTimeout(() => {
        const element = document.querySelector(href);
        element?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <motion.nav 
      style={{ backgroundColor, backdropBlur }}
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
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-sm font-medium text-white/70 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button
            onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-6 py-2 bg-white text-black text-sm font-bold rounded-full hover:bg-[#f27d26] hover:text-white transition-all"
          >
            Falar Connosco
          </button>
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
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => {
                handleNavClick(e, link.href);
                setIsOpen(false);
              }}
              className="text-2xl font-bold hover:text-[#f27d26]"
            >
              {link.name}
            </a>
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
