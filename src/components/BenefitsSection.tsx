import React from 'react';
import { BENEFITS_DATA } from '../data/landingData';
import { Zap, DollarSign, ShieldCheck, Clock, Heart, Sliders, Users, Gift } from 'lucide-react';

export const BenefitsSection: React.FC = () => {
  // Map icons to the 8 benefits
  const icons = [
    <Zap className="w-6 h-6 text-[#8BA888]" />,
    <DollarSign className="w-6 h-6 text-[#8BA888]" />,
    <ShieldCheck className="w-6 h-6 text-[#8BA888]" />,
    <Clock className="w-6 h-6 text-[#8BA888]" />,
    <Heart className="w-6 h-6 text-[#8BA888]" />,
    <Sliders className="w-6 h-6 text-[#8BA888]" />,
    <Users className="w-6 h-6 text-[#8BA888]" />,
    <Gift className="w-6 h-6 text-[#8BA888]" />
  ];

  return (
    <section id="beneficios" className="py-16 md:py-24 bg-[#1A1C19] text-[#FDFCF8] border-b border-[#32362F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="inline-block bg-[#D4E8D0] text-[#1A1C19] font-extrabold px-4 py-1.5 rounded-full text-xs uppercase tracking-widest border border-[#8BA888]/30">
            ¿POR QUÉ ELEGIRNOS?
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#FDFCF8] tracking-tight">
            8 Razones Clave para Probar Hoy Mismo
          </h2>
          <p className="text-base sm:text-lg text-[#A9B1A6] font-light leading-relaxed">
            Diseñado pensando en tu nutrición, tu bolsillo y tu tiempo diario.
          </p>
          <div className="w-20 h-1.5 bg-[#8BA888] mx-auto rounded-full" />
        </div>

        {/* 8 Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BENEFITS_DATA.map((benefit, index) => (
            <div
              key={index}
              className="bg-[#242722] border border-[#32362F] hover:border-[#8BA888]/60 rounded-2xl p-6 space-y-4 transition-all duration-300 hover:-translate-y-1 shadow-lg group"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-[#1A1C19] border border-[#32362F] flex items-center justify-center group-hover:scale-110 transition-transform">
                  {icons[index]}
                </div>
                <span className="font-extrabold text-2xl text-[#32362F] group-hover:text-[#8BA888] transition-colors">
                  {benefit.number}
                </span>
              </div>

              <h3 className="font-extrabold text-[#FDFCF8] text-base sm:text-lg leading-snug group-hover:text-[#D4E8D0] transition-colors">
                {benefit.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#A9B1A6] leading-relaxed font-normal">
                {benefit.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
