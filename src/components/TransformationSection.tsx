import React from 'react';
import { TRANSFORMATION_DATA } from '../data/landingData';
import { XCircle, CheckCircle2, ArrowRight } from 'lucide-react';

interface TransformationSectionProps {
  onOpenOrderModal: () => void;
}

export const TransformationSection: React.FC<TransformationSectionProps> = ({ onOpenOrderModal }) => {
  return (
    <section className="py-16 md:py-24 bg-[#1A1C19] text-[#FDFCF8] border-b border-[#32362F]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="inline-block bg-[#D4E8D0] text-[#1A1C19] font-extrabold px-4 py-1.5 rounded-full text-xs uppercase tracking-widest border border-[#8BA888]/30">
            EL CAMBIO EN TU DÍA A DÍA
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#FDFCF8] tracking-tight">
            La Transformación de tu Rutina de Desayuno
          </h2>
          <div className="w-20 h-1.5 bg-[#8BA888] mx-auto rounded-full" />
        </div>

        {/* Dual Comparison Cards */}
        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          
          {/* ANTES */}
          <div className="bg-[#242722] border border-[#32362F] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex items-center gap-3 border-b border-[#32362F] pb-4">
              <div className="w-10 h-10 rounded-xl bg-[#1A1C19] text-[#A9B1A6] flex items-center justify-center font-bold text-xl border border-[#32362F]">
                ✗
              </div>
              <div>
                <h3 className="font-extrabold text-[#A9B1A6] text-lg sm:text-xl">
                  {TRANSFORMATION_DATA.before.title}
                </h3>
                <span className="text-xs text-[#A9B1A6]/70">El ciclo agotador de siempre</span>
              </div>
            </div>

            <ul className="space-y-4">
              {TRANSFORMATION_DATA.before.points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 text-[#A9B1A6] text-sm sm:text-base font-medium">
                  <XCircle className="w-5 h-5 text-[#A9B1A6] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* DESPUÉS */}
          <div className="bg-[#242722] border border-[#8BA888]/60 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#D4E8D0] text-[#1A1C19] font-extrabold text-xs px-4 py-1 rounded-bl-2xl uppercase tracking-wider">
              ¡Recomendado!
            </div>

            <div className="flex items-center gap-3 border-b border-[#32362F] pb-4">
              <div className="w-10 h-10 rounded-xl bg-[#8BA888] text-[#1A1C19] flex items-center justify-center font-bold text-xl shadow-md">
                ✓
              </div>
              <div>
                <h3 className="font-extrabold text-[#D4E8D0] text-lg sm:text-xl">
                  {TRANSFORMATION_DATA.after.title}
                </h3>
                <span className="text-xs text-[#8BA888] font-semibold">Salud, ahorro y bienestar real</span>
              </div>
            </div>

            <ul className="space-y-4">
              {TRANSFORMATION_DATA.after.points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 text-[#FDFCF8] text-sm sm:text-base font-medium">
                  <CheckCircle2 className="w-5 h-5 text-[#8BA888] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-[#32362F]">
              <button
                onClick={onOpenOrderModal}
                className="w-full bg-[#8BA888] hover:bg-[#7A9677] text-[#1A1C19] font-bold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-102 cursor-pointer"
              >
                <span>Saber lo que se siente: Pedir Hoy</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
