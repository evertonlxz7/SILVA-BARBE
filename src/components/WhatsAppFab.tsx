import { MessageCircle } from 'lucide-react';
import { CONFIG } from '@/lib/config';

export default function WhatsAppFab() {
  return (
    <a
      href={`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(`Olá, ${CONFIG.nome}! Gostaria de mais informações.`)}`}
      target="_blank"
      rel="noopener"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] shadow-lg shadow-black/40 transition-transform hover:scale-110"
    >
      <MessageCircle className="h-7 w-7 text-white" />
    </a>
  );
}
