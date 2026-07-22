import React from 'react';
import { HOW_IT_WORKS_DATA } from '../data/landingData';
import { CheckCircle, ArrowRight, Clock, ShieldAlert } from 'lucide-react';

export const HowItWorksSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-[#FDFCF8] text-[#1A1C19] border-b border-[#D1D4C9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="inline-block bg-[#D4E8D0] text-[#1A1C19] font-extrabold px-4 py-1.5 rounded-full text-xs uppercase tracking-widest border border-[#8BA888]/30">
            PROCESO RÁPIDO Y DIRECTO
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1A1C19] tracking-tight">
            Cómo Funciona — Sin Complicaciones
          </h2>
          <p className="text-base sm:text-lg text-gray-600 font-medium">
            En menos de 3 minutos tienes tu desayuno recién hecho en las manos.
          </p>
          <div className="w-20 h-1.5 bg-[#8BA888] mx-auto rounded-full" />
        </div>

        {/* 4 Steps Timeline Grid */}
        <div className="grid md:grid-cols-4 gap-6 relative">
          {HOW_IT_WORKS_DATA.map((item, index) => (
            <div
              key={index}
              className="bg-[#E8E9E1] rounded-3xl p-6 border border-[#D1D4C9] shadow-sm flex flex-col justify-between space-y-4 relative z-10 hover:shadow-md transition-shadow"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#8BA888] text-[#1A1C19] font-black text-lg flex items-center justify-center shadow-md">
                  {index + 1}
                </div>
                <span className="text-xs font-bold uppercase text-[#3E5C3B] tracking-wider">
                  {item.step}
                </span>
                <h3 className="text-lg font-extrabold text-[#1A1C19] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 font-normal leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-2 border-t border-[#D1D4C9] text-xs font-bold text-[#3E5C3B] flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5 text-[#3E5C3B]" />
                <span>Garantizado</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
