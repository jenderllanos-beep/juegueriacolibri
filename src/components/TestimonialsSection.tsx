import React, { useState } from 'react';
import { TESTIMONIALS_DATA } from '../data/landingData';
import { Star, Quote, UserCheck, ThumbsUp } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('todos');

  const categories = [
    { id: 'todos', label: 'Todos' },
    { id: 'estudiante', label: 'Estudiantes' },
    { id: 'trabajador', label: 'Trabajadores' },
    { id: 'docente', label: 'Docentes' },
    { id: 'tecnico', label: 'Técnicos' }
  ];

  const filteredTestimonials =
    activeCategory === 'todos'
      ? TESTIMONIALS_DATA
      : TESTIMONIALS_DATA.filter((t) => t.category === activeCategory);

  return (
    <section id="testimonios" className="py-16 md:py-24 bg-[#FDFCF8] text-[#1A1C19] border-b border-[#D1D4C9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="inline-block bg-[#D4E8D0] text-[#1A1C19] font-extrabold px-4 py-1.5 rounded-full text-xs uppercase tracking-widest border border-[#8BA888]/30">
            TESTIMONIOS REALES
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1A1C19] tracking-tight">
            Lo que dicen quienes ya desayunan con Jhoana
          </h2>
          <p className="text-base sm:text-lg text-gray-600 font-medium">
            Estudiantes, docentes y trabajadores que cambiaron su mañana sin gastar de más.
          </p>
          <div className="w-20 h-1.5 bg-[#8BA888] mx-auto rounded-full" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#1A1C19] text-[#D4E8D0] shadow-md scale-105'
                  : 'bg-[#E8E9E1] text-[#1A1C19] hover:bg-[#D4E8D0] border border-[#D1D4C9]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTestimonials.map((t) => (
            <div
              key={t.id}
              className="bg-[#E8E9E1] rounded-3xl p-6 sm:p-8 border border-[#D1D4C9] shadow-sm flex flex-col justify-between space-y-6 hover:shadow-md transition-shadow relative overflow-hidden"
            >
              <Quote className="w-10 h-10 text-[#8BA888]/20 absolute top-4 right-4 pointer-events-none" />

              <div className="space-y-4 relative z-10">
                {/* Rating */}
                <div className="flex items-center gap-1 text-[#8BA888]">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#8BA888]" />
                  ))}
                  <span className="text-xs font-bold text-gray-500 ml-1">5.0 / 5.0</span>
                </div>

                {/* Quote */}
                <blockquote className="text-[#1A1C19] text-sm sm:text-base font-normal leading-relaxed italic">
                  "{t.quote}"
                </blockquote>
              </div>

              {/* Author details */}
              <div className="pt-4 border-t border-[#D1D4C9] flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-[#1A1C19] text-base">
                    {t.author}, {t.age} años
                  </h4>
                  <p className="text-xs font-bold text-[#3E5C3B]">
                    {t.role}
                  </p>
                </div>
                <div className="w-9 h-9 rounded-full bg-[#D4E8D0] text-[#1A1C19] flex items-center justify-center font-black text-xs border border-[#8BA888]/30">
                  ✓
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Verification Footer Banner */}
        <div className="bg-[#1A1C19] text-[#FDFCF8] p-6 rounded-2xl border border-[#32362F] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-xl">
          <div className="flex items-center gap-3">
            <ThumbsUp className="w-8 h-8 text-[#8BA888] shrink-0" />
            <div>
              <h4 className="font-extrabold text-[#FDFCF8] text-base sm:text-lg">
                +1,200 Desayunos Servidos con Éxito
              </h4>
              <p className="text-xs text-[#A9B1A6]">
                Comunidad real, opiniones transparentes, satisfacción 100% directa.
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-[#D4E8D0] bg-[#242722] px-4 py-2 rounded-xl border border-[#32362F]">
            Satisfacción Comprobada
          </span>
        </div>

      </div>
    </section>
  );
};
