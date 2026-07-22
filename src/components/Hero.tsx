import React from 'react';
import { HERO_DATA, LOCATION_DATA, imgFondoFrutas } from '../data/landingData';
import { ShieldCheck, HeartHandshake, Zap, ArrowRight, Star, Clock, CheckCircle2, MapPin, Phone } from 'lucide-react';

interface HeroProps {
  onOpenOrderModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenOrderModal }) => {
  return (
    <section className="relative bg-[#1A1C19] text-[#FDFCF8] pt-8 pb-16 md:pt-14 md:pb-24 overflow-hidden border-b border-[#32362F]">
      {/* Background Fruit Image with Dark Atmosphere Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={imgFondoFrutas}
          alt="Fondo de frutas frescas Shushufindi"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-25 filter contrast-125 saturate-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1C19]/80 via-[#1A1C19]/90 to-[#1A1C19]" />
      </div>

      {/* Background Decorative Lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-[#8BA888]/20 via-[#D4E8D0]/5 to-transparent blur-3xl pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headlines & High-Converting Copy */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Social Proof & Location Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 bg-[#242722] border border-[#32362F] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#D4E8D0] shadow-sm">
                <span className="flex text-[#8BA888]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#8BA888]" />
                  ))}
                </span>
                <span>#1 en Shushufindi</span>
              </div>
              <div className="inline-flex flex-wrap items-center gap-1.5 bg-[#8BA888]/15 border border-[#8BA888]/40 px-3.5 py-2 rounded-full text-xs font-extrabold text-[#D4E8D0]">
                <MapPin className="w-3.5 h-3.5 text-[#8BA888] shrink-0" />
                <span>{LOCATION_DATA.city}: {LOCATION_DATA.address}</span>
                <span className="text-[#8BA888] font-semibold flex items-center gap-1 pl-1 border-l border-[#8BA888]/30">
                  <Clock className="w-3 h-3" />
                  {LOCATION_DATA.hours}
                </span>
              </div>
            </div>

            {/* Shushufindi Phrase Callout */}
            <div className="inline-block bg-[#8BA888] text-[#1A1C19] px-4 py-2 rounded-xl text-base sm:text-lg font-black tracking-wide shadow-lg border border-[#D4E8D0]">
              🥤 {LOCATION_DATA.slogan}
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#FDFCF8] leading-[1.15]">
              {HERO_DATA.headlineMain}
              <span className="block mt-2 text-[#8BA888] font-extrabold italic">
                {HERO_DATA.headlineSub}
              </span>
            </h1>

            {/* Subheadline Description */}
            <p className="text-base sm:text-lg text-[#A9B1A6] leading-relaxed font-light max-w-2xl">
              {HERO_DATA.subheadlineText}
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onOpenOrderModal}
                className="bg-[#8BA888] hover:bg-[#7A9677] text-[#1A1C19] font-bold text-base sm:text-lg px-8 py-4 rounded-xl shadow-xl transition-all transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-3 group cursor-pointer"
              >
                <span>¡HACER MI PEDIDO POR WHATSAPP!</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#menu"
                className="bg-[#242722] hover:bg-[#32362F] text-[#FDFCF8] border border-[#32362F] font-semibold px-6 py-4 rounded-xl text-center transition-all hover:border-[#8BA888]/50 text-base"
              >
                Ver Menú e Precios ($1 - $3)
              </a>
            </div>

            {/* Micro-Trust Badges */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-[#A9B1A6] font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#8BA888] shrink-0" />
                <span>100% Fresco al Momento</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#8BA888] shrink-0" />
                <span>Listo en Pocos Minutos</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-[#8BA888] shrink-0" />
                <span>Garantía de Cambio / Devolución</span>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Product Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative bg-[#242722] border border-[#32362F] rounded-3xl p-6 shadow-2xl space-y-6">
              
              {/* Floating Badge */}
              <div className="absolute -top-4 -right-2 bg-[#D4E8D0] text-[#1A1C19] font-bold text-xs px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
                ¡Precios Accesibles!
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#32362F] pb-3">
                  <h3 className="font-extrabold text-[#FDFCF8] text-lg">Menú del Día Fresco</h3>
                  <span className="text-xs bg-[#1A1C19] text-[#8BA888] px-2.5 py-1 rounded-md border border-[#32362F] font-semibold flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> Preparación Instantánea
                  </span>
                </div>

                {/* Item 1: Tortilla */}
                <div className="flex items-center justify-between p-3.5 bg-[#1A1C19] rounded-2xl border border-[#32362F] hover:border-[#8BA888]/60 transition-colors">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-[#8BA888]/20 text-[#8BA888] flex items-center justify-center font-bold text-2xl border border-[#8BA888]/30">
                      ☕
                    </div>
                    <div>
                      <h4 className="font-bold text-[#FDFCF8] text-sm sm:text-base">Tortilla Casera + Café Hot</h4>
                      <p className="text-xs text-[#A9B1A6]">Masa casera cocinada al instante</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-extrabold text-[#8BA888]">$1.00</span>
                  </div>
                </div>

                {/* Item 2: Batido */}
                <div className="flex items-center justify-between p-3.5 bg-[#1A1C19] rounded-2xl border border-[#32362F] hover:border-[#8BA888]/60 transition-colors">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-[#8BA888]/20 text-[#8BA888] flex items-center justify-center font-bold text-2xl border border-[#8BA888]/30">
                      🥤
                    </div>
                    <div>
                      <h4 className="font-bold text-[#FDFCF8] text-sm sm:text-base">Batido Natural Cremosísimo</h4>
                      <p className="text-xs text-[#A9B1A6]">Frutas frescas seleccionadas sin procesar</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-extrabold text-[#8BA888]">$2.00</span>
                  </div>
                </div>

                {/* Item 3: Desayuno completo */}
                <div className="flex items-center justify-between p-3.5 bg-[#1A1C19] rounded-2xl border border-[#8BA888]/50">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-[#8BA888] text-[#1A1C19] flex items-center justify-center font-black text-xl shadow-md">
                      ✨
                    </div>
                    <div>
                      <h4 className="font-bold text-[#D4E8D0] text-sm sm:text-base">Combo Desayuno Completo</h4>
                      <p className="text-xs text-[#A9B1A6]">Batido + Tortilla + Café Caliente</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-extrabold text-[#FDFCF8]">$3.00</span>
                  </div>
                </div>
              </div>

              {/* Direct Card Action */}
              <button
                onClick={onOpenOrderModal}
                className="w-full py-3.5 bg-[#32362F] hover:bg-[#3E433A] text-[#D4E8D0] font-bold rounded-xl text-sm border border-[#8BA888]/30 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Armar Mi Pedido Personalizado</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center text-xs text-[#A9B1A6] italic">
                "Cuidamos tu salud y tu bolsillo en cada bocado." — Jhoana Bravo
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
