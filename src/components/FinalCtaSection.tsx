import React from 'react';
import { ArrowRight, ShoppingBag, Send, ShieldCheck, Heart, Sparkles } from 'lucide-react';

interface FinalCtaSectionProps {
  onOpenOrderModal: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onOpenOrderModal }) => {
  return (
    <section className="py-20 md:py-28 bg-[#1A1C19] text-[#FDFCF8] relative overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-96 bg-[#8BA888]/10 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-10">
        
        {/* Pitch Headline */}
        <div className="space-y-4">
          <span className="inline-block bg-[#D4E8D0] text-[#1A1C19] font-extrabold px-4 py-1.5 rounded-full text-xs uppercase tracking-widest shadow-md">
            ¡TU DESAYUNO DE MAÑANA YA TIENE NOMBRE!
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#FDFCF8] tracking-tight leading-tight">
            Ya lo sabes todo. Cero excusas para seguir comiendo mal o gastando de más.
          </h2>
          <p className="text-lg sm:text-xl text-[#A9B1A6] font-light">
            Hay una opción fresca, casera, rica y económica esperándote ahora mismo.
          </p>
        </div>

        {/* Price Triple Cards */}
        <div className="grid sm:grid-cols-3 gap-4 max-w-2xl mx-auto text-left">
          <div className="bg-[#242722] p-5 rounded-2xl border border-[#32362F] text-center space-y-1">
            <span className="text-2xl font-extrabold text-[#D4E8D0]">$1.00</span>
            <p className="text-xs text-[#A9B1A6] font-bold">Tortilla Casera + Café Hot</p>
          </div>
          <div className="bg-[#242722] p-5 rounded-2xl border border-[#32362F] text-center space-y-1">
            <span className="text-2xl font-extrabold text-[#D4E8D0]">$2.00</span>
            <p className="text-xs text-[#A9B1A6] font-bold">Batido Natural Cremosísimo</p>
          </div>
          <div className="bg-[#242722] p-5 rounded-2xl border-2 border-[#8BA888] text-center space-y-1">
            <span className="text-2xl font-extrabold text-[#D4E8D0]">$3.00</span>
            <p className="text-xs text-[#8BA888] font-bold">Desayuno Completo Rey</p>
          </div>
        </div>

        {/* Guarantee Banner */}
        <div className="bg-[#242722] border border-[#8BA888]/30 p-6 rounded-2xl max-w-xl mx-auto text-sm text-[#A9B1A6] font-normal space-y-2 shadow-xl">
          <div className="flex items-center justify-center gap-2 text-[#D4E8D0] font-extrabold text-base">
            <ShieldCheck className="w-5 h-5 text-[#8BA888]" />
            <span>Garantía de Frescura & Calidad Total</span>
          </div>
          <p>
            Cambio inmediato del producto o devolución completa de tu dinero si presenta cualquier inconveniente. Sin preguntas incómodas.
          </p>
        </div>

        {/* Large Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenOrderModal}
            className="w-full sm:w-auto bg-[#8BA888] hover:bg-[#7A9677] text-[#1A1C19] font-bold text-lg px-10 py-5 rounded-xl shadow-2xl transition-transform hover:scale-102 flex items-center justify-center gap-3 cursor-pointer"
          >
            <Send className="w-6 h-6" />
            <span>PEDIR MI DESAYUNO POR WHATSAPP</span>
          </button>
        </div>

        {/* Personal Signoff */}
        <div className="pt-8 border-t border-[#32362F] space-y-2">
          <p className="text-2xl font-extrabold text-[#D4E8D0] italic">
            "¡Te espero!"
          </p>
          <p className="text-sm font-bold text-[#A9B1A6] uppercase tracking-widest">
            — Jhoana Bravo
          </p>
        </div>

      </div>
    </section>
  );
};
