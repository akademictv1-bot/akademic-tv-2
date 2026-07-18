import React, { useState } from 'react';
import { Instagram, Facebook, Youtube, Linkedin, ArrowUp, Mail, Phone, MapPin } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      sessionStorage.setItem('prefillEmail', newsletterEmail);
      window.dispatchEvent(new CustomEvent('prefillEmailUpdate', { detail: newsletterEmail }));
      navigate('/contacto');
    }
  };

  return (
    <footer className="bg-black py-20 border-t border-white/5 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <Logo className="w-16 h-16" />
              <span className="font-bold text-3xl tracking-tighter uppercase">Akademic <span className="text-[#f27d26]">TV</span></span>
            </div>
            <p className="text-white/40 text-lg max-w-md leading-relaxed mb-8">
              A agência digital de referência em Chimoio. Transformamos negócios em marcas de autoridade através do poder do digital.
            </p>
            <div className="flex gap-6">
              <a href="https://www.instagram.com/akademictv1/" target="_blank" rel="noreferrer" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#f27d26] hover:text-white transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://facebook.com/akademictv" target="_blank" rel="noreferrer" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#f27d26] hover:text-white transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.youtube.com/@AkademicTv" target="_blank" rel="noreferrer" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#f27d26] hover:text-white transition-all">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/posts/akademic-tv_akademic-tv-linkedin-activity-7456990865270403072-ywuO?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEpj7X0Bpbdm6z7dIJIo3d3gJvsxjdQ-F3w" target="_blank" rel="noreferrer" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#f27d26] hover:text-white transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-8">Links Rápidos</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-white/50 hover:text-white transition-colors">Início</Link></li>
              <li><Link to="/servicos" className="text-white/50 hover:text-white transition-colors">Serviços</Link></li>
              <li><Link to="/sobre" className="text-white/50 hover:text-white transition-colors">Sobre</Link></li>
              <li><Link to="/processo" className="text-white/50 hover:text-white transition-colors">Nosso Processo</Link></li>
              <li><Link to="/contacto" className="text-white/50 hover:text-white transition-colors">Contacto</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-8">Contactos</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li>
                <a href="mailto:akademictv1@gmail.com" className="flex items-center gap-3 hover:text-[#f27d26] transition-colors group">
                  <div className="w-9 h-9 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-[#f27d26]/20 transition-colors">
                    <Mail className="w-4 h-4 text-[#f27d26]" />
                  </div>
                  <span className="break-all">akademictv1@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="tel:+258861481573" className="flex items-center gap-3 hover:text-[#f27d26] transition-colors group">
                  <div className="w-9 h-9 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-[#f27d26]/20 transition-colors">
                    <Phone className="w-4 h-4 text-[#f27d26]" />
                  </div>
                  <span>+258 86 148 1573</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-9 h-9 bg-white/5 rounded-xl flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-[#f27d26]" />
                </div>
                <span>Chimoio, Manica<br/>Moçambique</span>
              </li>
              <li className="pt-4 border-t border-white/10">
                <span className="text-white/40 text-xs uppercase tracking-widest">Especialidades:</span>
                <p className="text-white/50 text-xs mt-2 leading-relaxed">Marketing Digital • Design • Desenvolvimento Web • Automação • SEO</p>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-8">Newsletter</h4>
            <p className="text-white/40 text-sm mb-6">Subscreva para receber dicas de marketing e insights do mercado moçambicano.</p>
            <form onSubmit={handleNewsletterSubmit} className="relative">
              <input 
                type="email" 
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Seu e-mail" 
                className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-6 pr-14 focus:outline-none focus:border-[#f27d26]/50"
                required
              />
              <button 
                type="submit"
                className="absolute right-2 top-2 w-10 h-10 bg-[#f27d26] rounded-full flex items-center justify-center hover:scale-110 transition-all active:scale-95"
              >
                <ArrowUp className="w-5 h-5 rotate-90" />
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/5 gap-6">
          <p className="text-white/20 text-sm">
            © 2026 Akademic TV. Todos os direitos reservados. Agência Digital de Marketing e Design sediada em Chimoio, Manica, Moçambique.
          </p>
          <div className="flex gap-8 text-xs font-bold uppercase tracking-tighter text-white/20">
            <Link to="/privacidade" className="hover:text-white/50">Privacidade</Link>
            <Link to="/termos" className="hover:text-white/50">Termos de Uso</Link>
          </div>
          <button 
            onClick={scrollToTop}
            className="p-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all group"
          >
            <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
