import React from 'react';
import { MENU_ITEMS, LOCATION_DATA, imgFondoFrutas } from '../data/landingData';
import { ShoppingBag, Sparkles, MapPin, Phone, Coffee, Clock } from 'lucide-react';

interface BatidosMenuSectionProps {
  onOpenOrderModal: () => void;
}

export const BatidosMenuSection: React.FC<BatidosMenuSectionProps> = ({ onOpenOrderModal }) => {
  return (
    <section id="menu-batidos" className="relative py-16 md:py-24 bg-[#1A1C19] text-[#FDFCF8] border-b border-[#32362F] overflow-hidden">
      {/* Background Fruit Backdrop */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={imgFondoFrutas}
          alt="Frutas frescas Shushufindi"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-20 filter contrast-125 brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1C19]/90 via-[#1A1C19]/80 to-[#1A1C19]/95" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-[#D4E8D0] text-[#1A1C19] font-extrabold px-4 py-1.5 rounded-full text-xs uppercase tracking-widest border border-[#8BA888]/30">
            <Sparkles className="w-4 h-4 text-[#3E5C3B]" />
            <span>NUESTROS SABORES Y ESPECIALIDADES</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#FDFCF8] tracking-tight">
            Batidos Naturales, Tortillas & Tostadas Recién Hechas
          </h2>

          <div className="bg-[#8BA888] text-[#1A1C19] text-lg sm:text-2xl font-black py-2.5 px-6 rounded-2xl inline-block shadow-xl border border-[#D4E8D0]">
            "{LOCATION_DATA.slogan}"
          </div>

          <p className="text-base sm:text-lg text-[#A9B1A6] font-light leading-relaxed">
            Preparados al momento con frutas frescas seleccionadas, además de nuestras famosas <strong className="text-[#D4E8D0]">tostadas de queso con mortadela ($1.00)</strong> y tortillas doraditas en <span className="text-[#D4E8D0] font-semibold">{LOCATION_DATA.fullAddress}</span>.
          </p>

          <div className="w-20 h-1.5 bg-[#8BA888] mx-auto rounded-full" />
        </div>

        {/* Location Banner */}
        <div className="bg-[#242722] border border-[#32362F] rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#8BA888] text-[#1A1C19] flex items-center justify-center shrink-0 font-extrabold">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <h4 className="font-extrabold text-[#FDFCF8] text-sm sm:text-base flex items-center gap-2">
                <span>Shushufindi: {LOCATION_DATA.address}</span>
              </h4>
              <p className="text-xs sm:text-sm text-[#8BA888] font-bold flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#8BA888] shrink-0" />
                <span>{LOCATION_DATA.hours}</span>
              </p>
            </div>
          </div>

          <a
            href={`tel:${LOCATION_DATA.phone}`}
            className="flex items-center gap-2 bg-[#1A1C19] border border-[#8BA888]/50 text-[#D4E8D0] px-4 py-2.5 rounded-xl font-black text-xs sm:text-sm hover:bg-[#32362F] transition-colors shrink-0"
          >
            <Phone className="w-4 h-4 text-[#8BA888]" />
            <span>WhatsApp / Tel: {LOCATION_DATA.displayPhone}</span>
          </a>
        </div>

        {/* Menu Cards Grid (Mora, Fresa, Melon, Guanabana, Tortilla) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {MENU_ITEMS.map((item) => (
            <div
              key={item.id}
              className="bg-[#242722] border border-[#32362F] hover:border-[#8BA888]/60 rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="space-y-4">
                {/* Product Image */}
                <div className="relative h-56 sm:h-64 overflow-hidden bg-[#1A1C19]">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-[#1A1C19]/90 text-[#D4E8D0] font-extrabold text-xs px-3 py-1 rounded-full border border-[#8BA888]/30 backdrop-blur-md">
                    {item.tag}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-[#8BA888] text-[#1A1C19] font-black text-lg px-3.5 py-1 rounded-xl shadow-lg">
                    ${item.price.toFixed(2)}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-extrabold text-[#FDFCF8]">
                      {item.name}
                    </h3>
                    {item.category === 'tortilla' ? (
                      <Coffee className="w-5 h-5 text-[#8BA888]" />
                    ) : (
                      <Sparkles className="w-5 h-5 text-[#8BA888]" />
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-[#A9B1A6] font-normal leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <button
                  onClick={onOpenOrderModal}
                  className="w-full bg-[#8BA888] hover:bg-[#7A9677] text-[#1A1C19] font-bold py-3 px-4 rounded-xl text-sm flex items-center justify-center gap-2 transition-transform hover:scale-102 cursor-pointer shadow-md"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Pedir {item.name}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
