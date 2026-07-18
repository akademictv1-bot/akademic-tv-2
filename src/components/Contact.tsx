import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

const WEBHOOK_URL = 'https://hook.us2.make.com/dbiqxwr7hrwhrhi9ap6i8zwd3l64woun';

export default function Contact() {
  const [status, setStatus] = useState<'IDLE' | 'SUBMITTING' | 'SUCCESS' | 'ERROR'>('IDLE');
  const [email, setEmail] = useState('');

  useEffect(() => {
    const prefillEmail = sessionStorage.getItem('prefillEmail');
    if (prefillEmail) {
      setEmail(prefillEmail);
      sessionStorage.removeItem('prefillEmail');
    }

    const handlePrefillUpdate = (e: any) => {
      setEmail(e.detail);
    };

    window.addEventListener('prefillEmailUpdate', handlePrefillUpdate);
    return () => window.removeEventListener('prefillEmailUpdate', handlePrefillUpdate);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('SUBMITTING');

    const form = e.currentTarget;
    const data = {
      nome: (form.elements.namedItem('nome') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      telefone: (form.elements.namedItem('telefone') as HTMLInputElement).value,
      service: (form.elements.namedItem('service') as HTMLSelectElement).value,
    };

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        body: JSON.stringify(data),
        headers: { 'Content-Type': 'application/json' },
      });

      if (response.ok) {
        setStatus('SUCCESS');
        form.reset();
        setEmail('');
      } else {
        setStatus('ERROR');
      }
    } catch {
      setStatus('ERROR');
    }
  };

  return (
    <section id="contacto" className="py-20 md:py-24 bg-zinc-100 text-zinc-950">
      <div className="container mx-auto px-5 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <span className="text-[#f27d26] font-bold tracking-widest uppercase text-xs">Contacto</span>
            <h2 className="text-4xl md:text-6xl font-bold mt-4 mb-6 md:mb-8 text-display">Vamos Conversar</h2>
            <p className="text-zinc-600 text-base md:text-lg mb-10 md:mb-12 leading-relaxed">
              Tem um projecto em mente ou simplesmente quer saber mais sobre como podemos ajudar? A nossa equipa está pronta para o ouvir.
            </p>

            <div className="space-y-6 md:space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 md:w-14 md:h-14 shrink-0 bg-white border border-zinc-200 rounded-2xl flex items-center justify-center group-hover:bg-[#f27d26]/10 transition-colors">
                  <Mail className="w-6 h-6 text-[#f27d26]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-zinc-400 uppercase">E-mail</p>
                  <p className="text-base md:text-lg font-bold break-all">akademictv1@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 md:w-14 md:h-14 shrink-0 bg-white border border-zinc-200 rounded-2xl flex items-center justify-center group-hover:bg-[#f27d26]/10 transition-colors">
                  <Phone className="w-6 h-6 text-[#f27d26]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-zinc-400 uppercase">Telefone / WhatsApp</p>
                  <p className="text-base md:text-lg font-bold">+258 86 148 1573</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 md:w-14 md:h-14 shrink-0 bg-white border border-zinc-200 rounded-2xl flex items-center justify-center group-hover:bg-[#f27d26]/10 transition-colors">
                  <MapPin className="w-6 h-6 text-[#f27d26]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-zinc-400 uppercase">Localização</p>
                  <p className="text-base md:text-lg font-bold">Chimoio, Moçambique</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 md:p-12 bg-white text-zinc-950 border border-zinc-200 shadow-2xl shadow-zinc-300/50 rounded-[2rem] md:rounded-[3rem] relative overflow-hidden">
            {status === 'SUCCESS' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-12"
              >
                <div className="w-20 h-20 bg-[#f27d26]/20 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-[#f27d26]" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Obrigado!</h3>
                <p className="text-zinc-600 mb-8 max-w-sm">
                  Entraremos em contacto em breve.
                </p>
                <button 
                  onClick={() => setStatus('IDLE')}
                  className="px-8 py-3 bg-zinc-950 text-white rounded-full hover:bg-[#f27d26] transition-colors text-sm font-bold uppercase tracking-widest"
                >
                  Enviar outra mensagem
                </button>
              </motion.div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-700 uppercase ml-2">Nome</label>
                    <input
                      required
                      name="nome"
                      type="text"
                      placeholder="Seu nome"
                      className="w-full bg-zinc-50 border border-zinc-200 text-zinc-950 placeholder:text-zinc-400 rounded-2xl px-5 md:px-6 py-4 focus:border-[#f27d26]/60 focus:bg-white focus:outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-700 uppercase ml-2">E-mail</label>
                    <input
                      required
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="email@exemplo.com"
                      className="w-full bg-zinc-50 border border-zinc-200 text-zinc-950 placeholder:text-zinc-400 rounded-2xl px-5 md:px-6 py-4 focus:border-[#f27d26]/60 focus:bg-white focus:outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-700 uppercase ml-2">Telefone</label>
                  <input
                    required
                    name="telefone"
                    type="tel"
                    placeholder="+258 00 000 0000"
                    className="w-full bg-zinc-50 border border-zinc-200 text-zinc-950 placeholder:text-zinc-400 rounded-2xl px-5 md:px-6 py-4 focus:border-[#f27d26]/60 focus:bg-white focus:outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-700 uppercase ml-2">Serviço</label>
                  <select
                    required
                    name="service"
                    className="w-full bg-zinc-50 border border-zinc-200 text-zinc-950 rounded-2xl px-5 md:px-6 py-4 focus:border-[#f27d26]/60 focus:bg-white focus:outline-none transition-all appearance-none"
                  >
                    <option value="">Seleccione um serviço</option>
                    <option value="1. SEO e Tráfego Pago">SEO e Tráfego Pago</option>
                    <option value="2. Desenvolvimento de Sistemas">Desenvolvimento de Sistemas</option>
                    <option value="3. Consultoria de Marketing">Consultoria de Marketing</option>
                  </select>
                </div>
                
                <motion.button
                  disabled={status === 'SUBMITTING'}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-5 bg-[#f27d26] text-white font-black rounded-2xl flex items-center justify-center gap-3 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  {status === 'SUBMITTING' ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Enviar Mensagem
                      <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </motion.button>
                
                {status === 'ERROR' && (
                  <p className="text-red-600 text-sm italic text-center mt-4">
                    Ocorreu um erro ao enviar. Por favor, tente novamente ou use o WhatsApp.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
