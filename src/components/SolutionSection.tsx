import React, { useState } from 'react';
import { PRODUCTS_DATA, FRUIT_OPTIONS } from '../data/landingData';
import { ShoppingCart, Check, Star, Plus, Minus, ArrowRight, Sparkles, Coffee, CupSoda, Sandwich } from 'lucide-react';

interface SolutionSectionProps {
  onOpenOrderModal: () => void;
}

export const SolutionSection: React.FC<SolutionSectionProps> = ({ onOpenOrderModal }) => {
  const [selectedFruit, setSelectedFruit] = useState(FRUIT_OPTIONS[0]);

  return (
    <section id="menu" className="py-16 md:py-24 bg-[#FDFCF8] text-[#1A1C19] border-b border-[#D1D4C9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="inline-block bg-[#D4E8D0] text-[#1A1C19] font-extrabold px-4 py-1.5 rounded-full text-xs uppercase tracking-widest border border-[#8BA888]/30">
            LA SOLUCIÓN SIMPLE Y ECONÓMICA
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1A1C19] tracking-tight">
            Presentamos: Batidos Naturales y Tortillas Caseras de Jhoana
          </h2>
          <p className="text-base sm:text-lg text-gray-600 font-medium leading-relaxed">
            La solución más simple, más rica y más económica para tu desayuno o merienda del día.
          </p>
          <div className="w-20 h-1.5 bg-[#8BA888] mx-auto rounded-full" />
        </div>

        {/* Product Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PRODUCTS_DATA.map((product) => {
            const isPopular = product.popular;
            return (
              <div
                key={product.id}
                className={`rounded-3xl p-6 flex flex-col justify-between transition-all transform hover:-translate-y-1 duration-300 relative ${
                  isPopular
                    ? 'bg-[#1A1C19] text-[#FDFCF8] shadow-2xl ring-2 ring-[#8BA888] border border-[#32362F]'
                    : 'bg-[#E8E9E1] border border-[#D1D4C9] text-[#1A1C19] shadow-md hover:shadow-lg'
                }`}
              >
                {/* Product Tag */}
                {product.tag && (
                  <div
                    className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider shadow-md whitespace-nowrap ${
                      isPopular
                        ? 'bg-[#D4E8D0] text-[#1A1C19]'
                        : 'bg-[#1A1C19] text-[#D4E8D0]'
                    }`}
                  >
                    {product.tag}
                  </div>
                )}

                <div className="space-y-6 pt-2">
                  {/* Icon & Title */}
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black shadow-md ${
                        isPopular
                          ? 'bg-[#8BA888] text-[#1A1C19]'
                          : 'bg-[#8BA888] text-[#1A1C19]'
                      }`}
                    >
                      {product.id === 'batido-natural' && <CupSoda className="w-8 h-8" />}
                      {product.id === 'tortilla-cafe' && <Coffee className="w-8 h-8" />}
                      {product.id === 'tostada-queso-mortadela' && <Sandwich className="w-8 h-8" />}
                      {product.id === 'desayuno-completo' && <Sparkles className="w-8 h-8" />}
                    </div>

                    <div className="text-right">
                      <span className="text-xs uppercase tracking-wider font-bold block opacity-60">
                        Precio Justo
                      </span>
                      <span
                        className="text-3xl font-extrabold text-[#8BA888]"
                      >
                        ${product.price.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3
                      className={`text-xl sm:text-2xl font-extrabold ${
                        isPopular ? 'text-[#FDFCF8]' : 'text-[#1A1C19]'
                      }`}
                    >
                      {product.name}
                    </h3>
                    <p
                      className={`mt-2 text-sm font-normal leading-relaxed ${
                        isPopular ? 'text-[#A9B1A6]' : 'text-gray-600'
                      }`}
                    >
                      {product.description}
                    </p>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-2.5 border-t border-gray-300/40 pt-4">
                    <span
                      className={`text-xs font-bold uppercase tracking-wider block ${
                        isPopular ? 'text-[#D4E8D0]' : 'text-gray-500'
                      }`}
                    >
                      Lo que incluye:
                    </span>
                    {product.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-medium">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isPopular ? 'text-[#8BA888]' : 'text-[#3E5C3B]'
                          }`}
                        />
                        <span className={isPopular ? 'text-[#FDFCF8]' : 'text-[#1A1C19]'}>
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA */}
                <div className="pt-6 mt-6 border-t border-gray-300/30">
                  <button
                    onClick={onOpenOrderModal}
                    className="w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md bg-[#8BA888] hover:bg-[#7A9677] text-[#1A1C19] cursor-pointer"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Pedir {product.name}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Fruit Selector Spotlight */}
        <div className="bg-[#1A1C19] text-[#FDFCF8] rounded-3xl p-6 sm:p-10 shadow-2xl border border-[#32362F] space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#32362F] pb-6">
            <div className="space-y-1">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#8BA888]">
                🍉 Sabores Naturales Disponibles
              </span>
              <h3 className="text-2xl font-extrabold text-[#FDFCF8]">
                Frutas Frescas Seleccionadas del Día
              </h3>
              <p className="text-sm text-[#A9B1A6] font-light">
                Sin saborizantes químicos, preparados al momento en licuadora con hielo y fruta real.
              </p>
            </div>

            <button
              onClick={onOpenOrderModal}
              className="bg-[#8BA888] hover:bg-[#7A9677] text-[#1A1C19] font-bold px-6 py-3 rounded-xl text-sm flex items-center gap-2 shrink-0 shadow-lg cursor-pointer"
            >
              <span>Personalizar Mi Batido</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {FRUIT_OPTIONS.map((fruit, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedFruit(fruit)}
                className={`p-3 rounded-xl text-xs sm:text-sm font-bold border text-left transition-all flex items-center gap-2 cursor-pointer ${
                  selectedFruit === fruit
                    ? 'bg-[#8BA888] text-[#1A1C19] border-[#8BA888] shadow-md font-extrabold'
                    : 'bg-[#242722] text-[#A9B1A6] border-[#32362F] hover:border-[#8BA888]'
                }`}
              >
                <span className={`w-2 h-2 rounded-full shrink-0 ${selectedFruit === fruit ? 'bg-[#1A1C19]' : 'bg-[#8BA888]'}`} />
                <span>{fruit}</span>
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
