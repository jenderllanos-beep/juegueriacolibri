import React from 'react';
import { BONUSES_DATA } from '../data/landingData';
import { Gift, Sparkles, BellRing, ArrowRight } from 'lucide-react';

interface BonusesSectionProps {
  onOpenOrderModal: () => void;
}

export const BonusesSection: React.FC<BonusesSectionProps> = ({ onOpenOrderModal }) => {
  return (
    <section className="py-16 bg-[#E8E9E1] text-[#1A1C19] border-b border-[#D1D4C9] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10">
        
        {/* Banner Title */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-[#D4E8D0] text-[#1A1C19] font-extrabold px-4 py-1.5 rounded-full text-xs uppercase tracking-widest shadow-sm border border-[#8BA888]/30">
            <Gift className="w-4 h-4 text-[#3E5C3B]" />
            <span>CLUB DE CLIENTES FRECUENTES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1A1C19]">
            Próximamente: Beneficios Exclusivos para Clientes
          </h2>
          <p className="text-base sm:text-lg font-normal text-gray-700 leading-relaxed">
            En este momento no hay costos artificiales ni trucos. Pero Jhoana ya prepara sorpresas para sus clientes habituales:
          </p>
        </div>

        {/* 3 Bonus Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {BONUSES_DATA.map((bonus, idx) => (
            <div
              key={idx}
              className="bg-[#1A1C19] text-[#FDFCF8] p-6 rounded-2xl space-y-3 shadow-xl border border-[#32362F] hover:border-[#8BA888] transition-colors"
            >
              <div className="w-10 h-10 bg-[#8BA888] text-[#1A1C19] rounded-xl flex items-center justify-center font-black text-lg">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-[#D4E8D0] text-lg">
                {bonus.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#A9B1A6] font-normal leading-relaxed">
                {bonus.description}
              </p>
            </div>
          ))}
        </div>

        {/* Call To Action */}
        <div className="text-center pt-2">
          <button
            onClick={onOpenOrderModal}
            className="inline-flex items-center gap-2 bg-[#1A1C19] hover:bg-[#242722] text-[#D4E8D0] font-bold px-8 py-4 rounded-xl shadow-xl text-base border border-[#32362F] transition-transform hover:scale-102 cursor-pointer"
          >
            <BellRing className="w-5 h-5 text-[#8BA888]" />
            <span>Hazte cliente hoy y sé el primero en acceder</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
};
