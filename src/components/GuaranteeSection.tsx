import React from 'react';
import { GUARANTEE_DATA } from '../data/landingData';
import { ShieldCheck, Check, ArrowRight, ThumbsUp } from 'lucide-react';

interface GuaranteeSectionProps {
  onOpenOrderModal: () => void;
}

export const GuaranteeSection: React.FC<GuaranteeSectionProps> = ({ onOpenOrderModal }) => {
  return (
    <section id="garantia" className="py-16 md:py-24 bg-[#1A1C19] text-[#FDFCF8] border-b border-[#32362F] relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Main Guarantee Box */}
        <div className="bg-[#242722] border-2 border-[#8BA888] rounded-3xl p-8 sm:p-12 shadow-2xl relative space-y-8">
          
          {/* Header Shield */}
          <div className="flex flex-col sm:flex-row items-center gap-6 border-b border-[#32362F] pb-8 text-center sm:text-left">
            <div className="w-20 h-20 bg-[#8BA888] text-[#1A1C19] rounded-2xl flex items-center justify-center shrink-0 shadow-xl border-2 border-[#D4E8D0]">
              <ShieldCheck className="w-12 h-12" />
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D4E8D0] bg-[#1A1C19] px-3 py-1 rounded-full border border-[#8BA888]/30">
                100% SIN RIESGO
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#FDFCF8]">
                {GUARANTEE_DATA.title}
              </h2>
            </div>
          </div>

          {/* Guarantee Main Body */}
          <div className="space-y-6 text-base sm:text-lg text-[#FDFCF8] leading-relaxed font-normal">
            <p className="text-[#D4E8D0] font-semibold">
              {GUARANTEE_DATA.subtitle}
            </p>

            <div className="bg-[#1A1C19] border-l-4 border-[#8BA888] p-6 rounded-r-2xl text-[#FDFCF8] text-base sm:text-lg font-semibold">
              {GUARANTEE_DATA.text}
            </div>

            {/* 3 Promises */}
            <div className="grid sm:grid-cols-3 gap-4 pt-2">
              {GUARANTEE_DATA.points.map((pt, idx) => (
                <div key={idx} className="flex items-center gap-2.5 bg-[#1A1C19] p-3.5 rounded-xl border border-[#32362F] text-[#D4E8D0] text-sm font-bold">
                  <Check className="w-5 h-5 text-[#8BA888] shrink-0" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>

            <p className="text-sm text-[#A9B1A6] italic pt-2">
              "{GUARANTEE_DATA.quote}"
            </p>
          </div>

          {/* Guarantee Action */}
          <div className="pt-4 border-t border-[#32362F] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-[#A9B1A6] font-semibold">
              <ThumbsUp className="w-4 h-4 text-[#8BA888]" />
              <span>Garantía de Satisfacción Total desde el día 1</span>
            </div>

            <button
              onClick={onOpenOrderModal}
              className="w-full sm:w-auto bg-[#8BA888] hover:bg-[#7A9677] text-[#1A1C19] font-bold px-8 py-3.5 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-transform hover:scale-102 cursor-pointer"
            >
              <span>Probar Sin Ningún Riesgo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
