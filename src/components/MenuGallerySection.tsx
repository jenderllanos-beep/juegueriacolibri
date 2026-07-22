import React from 'react';
import { MENU_ITEMS, LOCATION_DATA } from '../data/landingData';
import { ShoppingBag, Sparkles, Heart, CheckCircle2, Phone, MapPin } from 'lucide-react';

interface MenuGallerySectionProps {
  onOpenOrderModal: () => void;
}

export const MenuGallerySection: React.FC<MenuGallerySectionProps> = ({ onOpenOrderModal }) => {
  return (
    <section id="menu" className="py-16 md:py-24 bg-[#1A1C19] text-[#FDFCF8] border-b border-[#32362F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-[#D4E8D0] text-[#1A1C19] font-extrabold px-4 py-1.5 rounded-full text-xs uppercase tracking-widest border border-[#8BA888]/30">
            <Sparkles className="w-4 h-4 text-[#3E5C3B]" />
            <span>NUESTRO MENÚ DESTACADO</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#FDFCF8] tracking-tight">
            Batidos Naturales & Tortillas Recién Hechas
          </h2>
          <p className="text-base sm:text-lg text-[#A9B1A6] font-light">
            Sabor auténtico de fruta 100% natural sin colorantes artificiales. Preparados al instante en{' '}
            <strong className="text-[#D4E8D0] font-semibold">{LOCATION_DATA.city} ({LOCATION_DATA.address})</strong>.
          </p>
          <div className="w-20 h-1.5 bg-[#8BA888] mx-auto rounded-full" />
        </div>

        {/* Visual Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {MENU_ITEMS.map((item) => (
            <div
              key={item.id}
              className="bg-[#242722] border border-[#32362F] hover:border-[#8BA888]/60 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all group flex flex-col justify-between"
            >
              {/* Image Container */}
              <div className="relative h-56 w-full overflow-hidden bg-[#1A1C19]">
                <img
                  src={item.image}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#242722] via-transparent to-black/30" />
                
                {/* Tag Badge */}
                <div className="absolute top-4 left-4 bg-[#1A1C19]/90 backdrop-blur-md text-[#D4E8D0] text-xs font-bold px-3 py-1 rounded-full border border-[#8BA888]/40 shadow-md">
                  {item.tag}
                </div>

                {/* Price Tag Badge */}
                <div className="absolute bottom-3 right-4 bg-[#8BA888] text-[#1A1C19] font-black text-xl px-4 py-1.5 rounded-2xl shadow-lg border border-[#D4E8D0]">
                  ${item.price.toFixed(2)}
                </div>
              </div>

              {/* Content Details */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="text-xl font-extrabold text-[#FDFCF8] group-hover:text-[#D4E8D0] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-sm text-[#A9B1A6] font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#32362F] flex items-center justify-between">
                  <span className="text-xs text-[#8BA888] font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Preparado al momento
                  </span>
                  <button
                    onClick={onOpenOrderModal}
                    className="bg-[#8BA888] hover:bg-[#7A9677] text-[#1A1C19] font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-transform hover:scale-105 cursor-pointer shadow-md"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Pedir por WhatsApp</span>
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Special Combo Highlight Box */}
          <div className="bg-[#242722] border-2 border-[#8BA888] rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden bg-gradient-to-br from-[#242722] via-[#242722] to-[#1A1C19]">
            <div className="space-y-4">
              <span className="inline-block bg-[#D4E8D0] text-[#1A1C19] text-xs font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider">
                👑 El Combo Rey Completo
              </span>
              <h3 className="text-2xl font-black text-[#FDFCF8]">
                Batido Natural + Tortilla Casera + Café
              </h3>
              <p className="text-sm text-[#A9B1A6] leading-relaxed">
                Elige cualquiera de tus sabores favoritos (Mora, Fresa, Melón o Guanábana) acompañado de nuestra clásica tortilla caliente con café pasado.
              </p>
              <div className="p-4 bg-[#1A1C19] rounded-2xl border border-[#32362F] space-y-1">
                <div className="text-xs text-[#A9B1A6] uppercase font-bold">Precio Especial Combo</div>
                <div className="text-4xl font-black text-[#D4E8D0]">$3.00</div>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={onOpenOrderModal}
                className="w-full bg-[#8BA888] hover:bg-[#7A9677] text-[#1A1C19] font-bold py-3.5 rounded-xl shadow-xl flex items-center justify-center gap-2 cursor-pointer transition-transform hover:scale-102"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Pedir Combo Completo ($3.00)</span>
              </button>
            </div>
          </div>

        </div>

        {/* Location Banner Callout */}
        <div className="bg-[#242722] border border-[#8BA888]/40 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4 text-left">
            <div className="w-14 h-14 rounded-2xl bg-[#8BA888] text-[#1A1C19] flex items-center justify-center font-black shrink-0 shadow-lg">
              <MapPin className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D4E8D0]">
                UBICACIÓN EXACTA EN SHUSHUFINDI
              </span>
              <h4 className="text-lg sm:text-xl font-extrabold text-[#FDFCF8]">
                {LOCATION_DATA.address}
              </h4>
              <p className="text-xs text-[#A9B1A6]">
                Te esperamos en nuestro local o pide con anticipación al teléfono{' '}
                <a href={`tel:${LOCATION_DATA.phone}`} className="text-[#8BA888] font-bold underline">
                  {LOCATION_DATA.displayPhone}
                </a>
              </p>
            </div>
          </div>

          <a
            href={`tel:${LOCATION_DATA.phone}`}
            className="w-full sm:w-auto bg-[#1A1C19] hover:bg-[#32362F] text-[#FDFCF8] border border-[#8BA888]/50 px-6 py-3.5 rounded-2xl text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 shrink-0 transition-colors"
          >
            <Phone className="w-4 h-4 text-[#8BA888]" />
            <span>Llamar al {LOCATION_DATA.displayPhone}</span>
          </a>
        </div>

      </div>
    </section>
  );
};
