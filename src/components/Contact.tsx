import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [status, setStatus] = useState<'IDLE' | 'SUBMITTING' | 'SUCCESS' | 'ERROR'>('IDLE');
  const [email, setEmail] = useState('');

  useEffect(() => {
    // Check if there's a stored email to prefill
    const prefillEmail = sessionStorage.getItem('prefillEmail');
    if (prefillEmail) {
      setEmail(prefillEmail);
      sessionStorage.removeItem('prefillEmail'); // Clear after use
    }

    // Listen for custom events (if user enters email and clicks while on same page)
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
    const formData = new FormData(form);
    
    try {
      const response = await fetch('https://formspree.io/f/mjglyoow', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setStatus('SUCCESS');
        form.reset();
        setEmail('');
      } else {
        setStatus('ERROR');
      }
    } catch (error) {
      setStatus('ERROR');
    }
  };

  return (
    <section id="contacto" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span className="text-[#f27d26] font-bold tracking-widest uppercase text-xs">Contacto</span>
            <h2 className="text-4xl md:text-6xl font-bold mt-4 mb-8 text-display">Vamos Conversar</h2>
            <p className="text-white/60 text-lg mb-12">
              Tem um projecto em mente ou simplesmente quer saber mais sobre como podemos ajudar? A nossa equipa está pronta para o ouvir.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center group-hover:bg-[#f27d26]/20 transition-colors">
                  <Mail className="w-6 h-6 text-[#f27d26]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white/40 uppercase">E-mail</p>
                  <p className="text-lg font-bold">akademictv1@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center group-hover:bg-[#f27d26]/20 transition-colors">
                  <Phone className="w-6 h-6 text-[#f27d26]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white/40 uppercase">Telefone / WhatsApp</p>
                  <p className="text-lg font-bold">+258 86 148 1573</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center group-hover:bg-[#f27d26]/20 transition-colors">
                  <MapPin className="w-6 h-6 text-[#f27d26]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white/40 uppercase">Localização</p>
                  <p className="text-lg font-bold">Chimoio, Moçambique</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 md:p-12 glass rounded-[3rem] relative overflow-hidden">
            {status === 'SUCCESS' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-12"
              >
                <div className="w-20 h-20 bg-[#f27d26]/20 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-[#f27d26]" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Mensagem Enviada!</h3>
                <p className="text-white/60 mb-8 max-w-sm">
                  Obrigado pelo seu contacto. A nossa equipa irá analisar o seu pedido e responder o mais breve possível.
                </p>
                <button 
                  onClick={() => setStatus('IDLE')}
                  className="px-8 py-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors text-sm font-bold uppercase tracking-widest"
                >
                  Enviar outra mensagem
                </button>
              </motion.div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-white/70 uppercase ml-2">Nome</label>
                    <input 
                      required
                      name="name"
                      type="text" 
                      placeholder="Seu nome"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-[#f27d26]/50 focus:outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-white/70 uppercase ml-2">E-mail</label>
                    <input 
                      required
                      name="email"
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="email@exemplo.com"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-[#f27d26]/50 focus:outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/70 uppercase ml-2">Objectivo</label>
                  <select name="objective" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-[#f27d26]/50 focus:outline-none transition-all appearance-none">
                    <option className="bg-zinc-900">Marketing Digital</option>
                    <option className="bg-zinc-900">Criação de Conteúdo</option>
                    <option className="bg-zinc-900">Web Design</option>
                    <option className="bg-zinc-900">Consultoria</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/70 uppercase ml-2">Mensagem</label>
                  <textarea 
                    required
                    name="message"
                    rows={4}
                    placeholder="Conte-nos sobre o seu projecto..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-[#f27d26]/50 focus:outline-none transition-all resize-none"
                  />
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
                  <p className="text-red-500 text-sm italic text-center mt-4">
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
