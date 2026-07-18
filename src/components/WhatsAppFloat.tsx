import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const PHONE = '861481573';
const MESSAGE = 'Olá! Gostaria de saber mais sobre os serviços da Akademic TV.';

export default function WhatsAppFloat() {
  return (
    <motion.a
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, type: 'spring' }}
      href={`https://wa.me/${PHONE}?text=${encodeURIComponent(MESSAGE)}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all"
      aria-label="Fale connosco no WhatsApp"
    >
      <MessageCircle className="w-7 h-7 text-white fill-white" />
    </motion.a>
  );
}
