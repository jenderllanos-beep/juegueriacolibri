import React from 'react';
import { ABOUT_CREATOR, imgEmprendedora } from '../data/landingData';
import { Heart, ShieldCheck, Sparkles, UserCheck, Star } from 'lucide-react';

export const AboutCreatorSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-[#1A1C19] text-[#FDFCF8] border-b border-[#32362F]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Creator Card Container */}
        <div className="bg-[#242722] border border-[#32362F] rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl space-y-8">
          
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Entrepreneur Image Column */}
            <div className="lg:col-span-5 relative group">
              <div className="relative rounded-3xl overflow-hidden border-2 border-[#8BA888]/40 shadow-2xl bg-[#1A1C19] aspect-4/3 sm:aspect-square lg:aspect-4/5">
                <img
                  src={imgEmprendedora}
                  alt="Jhoana Bravo - Emprendedora de Batidos & Tortillas en Shushufindi"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1C19] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 bg-[#1A1C19]/90 backdrop-blur-md p-3.5 rounded-2xl border border-[#8BA888]/30">
                  <p className="text-xs font-bold text-[#D4E8D0]">Jhoana Bravo</p>
                  <p className="text-[11px] text-[#A9B1A6]">Emprendedora & Fundadora en Shushufindi</p>
                </div>
              </div>
            </div>

            {/* Creator Description Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 bg-[#D4E8D0] text-[#1A1C19] text-xs font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider">
                  <Star className="w-3.5 h-3.5 fill-[#1A1C19]" />
                  <span>PROMOTORA Y CORAZÓN DEL PROYECTO</span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#FDFCF8]">
                  {ABOUT_CREATOR.title}
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#A9B1A6] font-normal leading-relaxed">
                {ABOUT_CREATOR.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="bg-[#1A1C19] p-5 rounded-2xl border border-[#8BA888]/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
                <div className="flex items-center gap-3">
                  <UserCheck className="w-7 h-7 text-[#8BA888] shrink-0" />
                  <div>
                    <h4 className="font-extrabold text-[#FDFCF8] text-sm sm:text-base">
                      Atención Directa y Personalizada
                    </h4>
                    <p className="text-xs text-[#A9B1A6]">
                      Sin intermediarios. Jhoana atiende cada pedido con esmero y calidez.
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#D4E8D0] bg-[#242722] px-3.5 py-2 rounded-xl border border-[#32362F] shrink-0">
                  Compromiso 100% Casero
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
