import React from 'react';
import { PROBLEM_DATA } from '../data/landingData';
import { AlertCircle, DollarSign, Frown, Sparkles, UtensilsCrossed } from 'lucide-react';

export const ProblemSection: React.FC = () => {
  return (
    <section id="problema" className="py-16 md:py-24 bg-[#FDFCF8] text-[#1A1C19] border-b border-[#D1D4C9]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="inline-block bg-[#D4E8D0] text-[#1A1C19] font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-widest border border-[#8BA888]/30">
            EL DILEMA DE CADA MAÑANA
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1A1C19] tracking-tight">
            {PROBLEM_DATA.title}
          </h2>
          <div className="w-20 h-1.5 bg-[#8BA888] mx-auto rounded-full" />
        </div>

        {/* Narrative Paragraphs */}
        <div className="bg-[#E8E9E1] rounded-3xl p-6 sm:p-10 shadow-sm border border-[#D1D4C9] space-y-6 text-base sm:text-lg text-[#1A1C19] leading-relaxed font-normal">
          {PROBLEM_DATA.paragraphs.map((paragraph, index) => (
            <p key={index} className="leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        {/* 3 Frustrating Realities Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[#E8E9E1] border border-[#D1D4C9] p-6 rounded-2xl space-y-3 shadow-sm">
            <div className="w-12 h-12 bg-[#D1D4C9] text-[#1A1C19] rounded-xl flex items-center justify-center font-bold text-2xl">
              <Frown className="w-6 h-6 text-[#1A1C19]" />
            </div>
            <h3 className="font-extrabold text-[#1A1C19] text-lg">
              Estómago Vacío en Clases / Trabajo
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Llegar con rugidos de hambre porque las prisas de la mañana no te dejaron preparar nada sano en casa.
            </p>
          </div>

          <div className="bg-[#E8E9E1] border border-[#D1D4C9] p-6 rounded-2xl space-y-3 shadow-sm">
            <div className="w-12 h-12 bg-[#D1D4C9] text-[#1A1C19] rounded-xl flex items-center justify-center font-bold text-2xl">
              <DollarSign className="w-6 h-6 text-[#1A1C19]" />
            </div>
            <h3 className="font-extrabold text-[#1A1C19] text-lg">
              Comida Chatarra Costosa
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Gastar $5 o $8 en opciones ultraprocesadas que te dejan con pesadez, cero energía real y la billetera vacía.
            </p>
          </div>

          <div className="bg-[#E8E9E1] border border-[#D1D4C9] p-6 rounded-2xl space-y-3 shadow-sm">
            <div className="w-12 h-12 bg-[#D1D4C9] text-[#1A1C19] rounded-xl flex items-center justify-center font-bold text-2xl">
              <AlertCircle className="w-6 h-6 text-[#1A1C19]" />
            </div>
            <h3 className="font-extrabold text-[#1A1C19] text-lg">
              Culpa y Falta de Salud
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Saber que tu cuerpo merece alimentarse bien, pero sentir que no existe ninguna alternativa rápida y económica.
            </p>
          </div>
        </div>

        {/* Reflection Questions Box */}
        <div className="bg-[#1A1C19] text-[#FDFCF8] p-8 sm:p-10 rounded-3xl space-y-6 shadow-2xl border border-[#32362F] relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-[#8BA888]/10 rounded-full blur-2xl" />
          <h3 className="text-xl sm:text-2xl font-extrabold text-[#8BA888]">
            ¿Te reconoces en alguno de estos escenarios?
          </h3>
          <ul className="space-y-4">
            {PROBLEM_DATA.questions.map((question, idx) => (
              <li key={idx} className="flex items-start gap-3 text-[#FDFCF8] font-normal text-base sm:text-lg">
                <span className="w-6 h-6 bg-[#8BA888] text-[#1A1C19] rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  ✓
                </span>
                <span>{question}</span>
              </li>
            ))}
          </ul>
          <div className="pt-4 border-t border-[#32362F]">
            <p className="text-[#D4E8D0] font-semibold text-base sm:text-lg leading-relaxed">
              {PROBLEM_DATA.conclusion}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
