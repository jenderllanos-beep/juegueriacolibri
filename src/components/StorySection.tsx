import React from 'react';
import { STORY_DATA, imgEmprendedora } from '../data/landingData';
import { Heart, Sparkles, Quote, ShieldCheck } from 'lucide-react';

export const StorySection: React.FC = () => {
  return (
    <section id="historia" className="py-16 md:py-24 bg-[#1A1C19] text-[#FDFCF8] border-b border-[#32362F] relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#8BA888]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Tag & Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-[#D4E8D0] text-[#1A1C19] font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-widest border border-[#8BA888]/30">
            <Heart className="w-3.5 h-3.5 text-[#3E5C3B] fill-[#3E5C3B]" />
            <span>HISTORIA Y PASIÓN CASERA</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#FDFCF8] tracking-tight">
            {STORY_DATA.title}
          </h2>
          <div className="w-20 h-1.5 bg-[#8BA888] mx-auto rounded-full" />
        </div>

        {/* Story Card Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          
          {/* Story Narrative Text */}
          <div className="lg:col-span-7 bg-[#242722] border border-[#32362F] rounded-3xl p-6 sm:p-10 shadow-2xl space-y-5 text-base sm:text-lg text-[#FDFCF8] font-normal leading-relaxed">
            <p className="text-[#8BA888] font-bold text-lg sm:text-xl italic border-l-4 border-[#8BA888] pl-4 py-1">
              "¿Por qué no compartir esto con las personas que, como yo, necesitan una opción real?"
            </p>

            <p>{STORY_DATA.paragraphs[0]}</p>
            <p>{STORY_DATA.paragraphs[1]}</p>
            <p className="text-[#FDFCF8] font-semibold">{STORY_DATA.paragraphs[3]}</p>
            <p className="pt-2 text-[#D4E8D0] font-bold text-lg">
              {STORY_DATA.paragraphs[4]}
            </p>
            <p className="text-sm text-[#A9B1A6] italic">
              {STORY_DATA.paragraphs[5]}
            </p>
          </div>

          {/* Jhoana's Photo & Values Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#242722] border border-[#32362F] p-6 sm:p-8 rounded-3xl space-y-6 shadow-xl">
              <div className="relative rounded-2xl overflow-hidden h-52 w-full border border-[#8BA888]/30 shadow-lg">
                <img
                  src={imgEmprendedora}
                  alt="Jhoana Bravo - Emprendedora"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#242722] via-transparent to-transparent opacity-90" />
                <div className="absolute bottom-3 left-4">
                  <h3 className="text-xl font-extrabold text-[#FDFCF8]">Jhoana Bravo</h3>
                  <p className="text-[#8BA888] font-bold text-xs">Emprendedora de Batidos & Tortillas</p>
                </div>
              </div>

              <blockquote className="text-xs sm:text-sm text-[#A9B1A6] italic leading-relaxed border-t border-[#32362F] pt-4">
                "Detrás de cada vaso y cada tortilla no hay un proceso industrial frío. Hay la misma dedicación y cuidado con el que cocino en casa para mi propia familia."
              </blockquote>

              <div className="space-y-2 text-xs font-semibold text-[#D4E8D0]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#8BA888]" />
                  <span>100% Ingredientes Seleccionados a Mano</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#8BA888]" />
                  <span>Sin Conservantes ni Químicos Industriales</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#8BA888]" />
                  <span>Receta Casera Tradicional Auténtica</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
