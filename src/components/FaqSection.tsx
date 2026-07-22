import React, { useState } from 'react';
import { FAQS_DATA } from '../data/landingData';
import { ChevronDown, HelpCircle, Search } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const filteredFaqs = FAQS_DATA.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="faq" className="py-16 md:py-24 bg-[#FDFCF8] text-[#1A1C19] border-b border-[#D1D4C9]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="inline-block bg-[#D4E8D0] text-[#1A1C19] font-extrabold px-4 py-1.5 rounded-full text-xs uppercase tracking-widest border border-[#8BA888]/30">
            RESPUESTAS DIRECTAS
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1A1C19] tracking-tight">
            Preguntas Frecuentes
          </h2>
          <p className="text-base text-gray-600 font-medium">
            Todo lo que necesitas saber antes de hacer tu primer pedido con Jhoana.
          </p>
          <div className="w-20 h-1.5 bg-[#8BA888] mx-auto rounded-full" />
        </div>

        {/* Search Input */}
        <div className="relative max-w-lg mx-auto">
          <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar pregunta (ej. frutas, llevar, garantía)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#E8E9E1] border border-[#D1D4C9] rounded-2xl pl-12 pr-4 py-3 text-sm text-[#1A1C19] font-medium shadow-sm focus:outline-none focus:border-[#8BA888]"
          />
        </div>

        {/* Accordions List */}
        <div className="space-y-4">
          {filteredFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-[#E8E9E1] rounded-2xl border border-[#D1D4C9] shadow-sm overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-extrabold text-[#1A1C19] text-base sm:text-lg hover:bg-[#D4E8D0]/50 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-[#3E5C3B] shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#3E5C3B] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#3E5C3B]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-3 text-sm sm:text-base text-gray-700 font-normal leading-relaxed border-t border-[#D1D4C9] bg-[#FDFCF8]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
