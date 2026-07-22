import React, { useState } from 'react';
import { PRODUCTS_DATA, FRUIT_OPTIONS } from '../data/landingData';
import { ShoppingBag, ArrowRight, Flame, Check, Sparkles, Send, RefreshCw } from 'lucide-react';

interface PricingSectionProps {
  onOpenOrderModal: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onOpenOrderModal }) => {
  const [batidosCount, setBatidosCount] = useState(1);
  const [tortillasCount, setTortillasCount] = useState(1);
  const [selectedFruit, setSelectedFruit] = useState(FRUIT_OPTIONS[0]);

  const total = batidosCount * 2.0 + tortillasCount * 1.0;

  const handleWhatsAppDirect = () => {
    let msg = `Hola Jhoana, quiero hacer un pedido para hoy:\n`;
    if (batidosCount > 0) msg += `- ${batidosCount} Batido(s) Natural(es) de ${selectedFruit} ($${(batidosCount * 2).toFixed(2)})\n`;
    if (tortillasCount > 0) msg += `- ${tortillasCount} Tortilla(s) Casera(s) con Café ($${(tortillasCount * 1).toFixed(2)})\n`;
    msg += `Total a pagar: $${total.toFixed(2)}\n\n¿Tienen disponibilidad en este momento?`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/?text=${encoded}`, '_blank');
  };

  return (
    <section id="precios" className="py-16 md:py-24 bg-[#1A1C19] text-[#FDFCF8] border-b border-[#32362F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="inline-block bg-[#D4E8D0] text-[#1A1C19] font-extrabold px-4 py-1.5 rounded-full text-xs uppercase tracking-widest border border-[#8BA888]/30">
            TRANSPARENCIA TOTAL DE PRECIOS
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#FDFCF8] tracking-tight">
            Inversión Clara — Sin Sorpresas Ni Letra Pequeña
          </h2>
          <p className="text-base sm:text-lg text-[#A9B1A6] font-light">
            Comida real y fresca al alcance de cualquier estudiante o trabajador.
          </p>
          <div className="w-20 h-1.5 bg-[#8BA888] mx-auto rounded-full" />
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Card 1: Tortilla */}
          <div className="bg-[#242722] border border-[#32362F] rounded-3xl p-8 space-y-6 flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase text-[#D4E8D0] bg-[#1A1C19] px-3 py-1 rounded-full border border-[#32362F]">
                Opción de $1.00
              </span>
              <h3 className="text-2xl font-extrabold text-[#FDFCF8]">Tortilla Casera con Café</h3>
              <div className="text-4xl font-extrabold text-[#D4E8D0]">$1.00</div>
              <p className="text-xs sm:text-sm text-[#A9B1A6] leading-relaxed font-normal">
                Un dólar. Una tortilla casera recién hecha y un café caliente. Si existe mejor relación calidad-precio en tu zona para un desayuno real, tendríamos que verlo para creerlo.
              </p>
            </div>
            <button
              onClick={onOpenOrderModal}
              className="w-full py-3.5 bg-[#1A1C19] hover:bg-[#32362F] text-[#FDFCF8] font-bold rounded-xl text-sm border border-[#32362F] transition-colors cursor-pointer"
            >
              Pedir por $1.00
            </button>
          </div>

          {/* Card 2: Batido */}
          <div className="bg-[#242722] border border-[#32362F] rounded-3xl p-8 space-y-6 flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase text-[#D4E8D0] bg-[#1A1C19] px-3 py-1 rounded-full border border-[#32362F]">
                Opción de $2.00
              </span>
              <h3 className="text-2xl font-extrabold text-[#FDFCF8]">Batido Natural Fresco</h3>
              <div className="text-4xl font-extrabold text-[#D4E8D0]">$2.00</div>
              <p className="text-xs sm:text-sm text-[#A9B1A6] leading-relaxed font-normal">
                Preparado al momento, con fruta fresca, cremoso y nutritivo. Para ponerlo en perspectiva: $2.00 es lo que cuesta en muchos lugares apenas un refresco azucarado que no aporta nada.
              </p>
            </div>
            <button
              onClick={onOpenOrderModal}
              className="w-full py-3.5 bg-[#1A1C19] hover:bg-[#32362F] text-[#FDFCF8] font-bold rounded-xl text-sm border border-[#32362F] transition-colors cursor-pointer"
            >
              Pedir por $2.00
            </button>
          </div>

          {/* Card 3: Desayuno completo */}
          <div className="bg-[#242722] border-2 border-[#8BA888] rounded-3xl p-8 space-y-6 flex flex-col justify-between shadow-2xl relative">
            <div className="absolute -top-3.5 right-6 bg-[#D4E8D0] text-[#1A1C19] font-extrabold text-xs px-3 py-1 rounded-full uppercase">
              ¡Combo Rey!
            </div>
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase text-[#D4E8D0] bg-[#1A1C19] px-3 py-1 rounded-full border border-[#8BA888]/30">
                Desayuno Completo
              </span>
              <h3 className="text-2xl font-extrabold text-[#FDFCF8]">Batido + Tortilla con Café</h3>
              <div className="text-4xl font-extrabold text-[#D4E8D0]">$3.00</div>
              <p className="text-xs sm:text-sm text-[#A9B1A6] leading-relaxed font-normal">
                Tres dólares por un desayuno fresco, nutritivo, casero y delicioso. Eso es todo. No hay costos ocultos, no hay suscripciones, pagas lo que ves y recibes nutrición real.
              </p>
            </div>
            <button
              onClick={onOpenOrderModal}
              className="w-full py-3.5 bg-[#8BA888] hover:bg-[#7A9677] text-[#1A1C19] font-bold rounded-xl text-sm shadow-lg transition-transform hover:scale-102 cursor-pointer"
            >
              Pedir Combo Completo ($3.00)
            </button>
          </div>

        </div>

        {/* Interactive Instant Order Calculator */}
        <div className="bg-[#242722] border border-[#32362F] rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#32362F] pb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#8BA888]">
                ⚡ Calculadora Instantánea
              </span>
              <h3 className="text-2xl font-extrabold text-[#FDFCF8]">
                Arma tu Pedido y Envía Directo por WhatsApp
              </h3>
            </div>
            <div className="flex items-center gap-2 bg-[#1A1C19] text-[#A9B1A6] px-3 py-1.5 rounded-lg border border-[#32362F] text-xs font-bold">
              <Flame className="w-4 h-4 text-[#8BA888] animate-pulse" />
              <span>Insumos limitados del día</span>
            </div>
          </div>

          <div className="grid md:grid-cols-12 gap-8 items-center">
            
            {/* Pickers */}
            <div className="md:col-span-7 space-y-6">
              {/* Batidos picker */}
              <div className="flex items-center justify-between p-4 bg-[#1A1C19] rounded-2xl border border-[#32362F]">
                <div>
                  <h4 className="font-bold text-[#FDFCF8] text-base">Batido Natural ($2.00)</h4>
                  <p className="text-xs text-[#A9B1A6]">Elige fruta de temporada</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setBatidosCount(Math.max(0, batidosCount - 1))}
                    className="w-9 h-9 rounded-xl bg-[#242722] text-[#FDFCF8] font-black text-lg hover:bg-[#32362F] flex items-center justify-center cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-black text-lg text-[#D4E8D0]">
                    {batidosCount}
                  </span>
                  <button
                    onClick={() => setBatidosCount(batidosCount + 1)}
                    className="w-9 h-9 rounded-xl bg-[#242722] text-[#FDFCF8] font-black text-lg hover:bg-[#32362F] flex items-center justify-center cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Sabor selector if batidos > 0 */}
              {batidosCount > 0 && (
                <div className="space-y-2 pl-2">
                  <label className="text-xs font-bold text-[#D4E8D0] uppercase tracking-wider block">
                    Sabor preferido del batido:
                  </label>
                  <select
                    value={selectedFruit}
                    onChange={(e) => setSelectedFruit(e.target.value)}
                    className="w-full bg-[#1A1C19] border border-[#32362F] rounded-xl px-4 py-2.5 text-[#FDFCF8] text-sm font-semibold focus:outline-none focus:border-[#8BA888]"
                  >
                    {FRUIT_OPTIONS.map((f, i) => (
                      <option key={i} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Tortillas picker */}
              <div className="flex items-center justify-between p-4 bg-[#1A1C19] rounded-2xl border border-[#32362F]">
                <div>
                  <h4 className="font-bold text-[#FDFCF8] text-base">Tortilla Casera + Café ($1.00)</h4>
                  <p className="text-xs text-[#A9B1A6]">Masa caliente al instante</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setTortillasCount(Math.max(0, tortillasCount - 1))}
                    className="w-9 h-9 rounded-xl bg-[#242722] text-[#FDFCF8] font-black text-lg hover:bg-[#32362F] flex items-center justify-center cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-black text-lg text-[#D4E8D0]">
                    {tortillasCount}
                  </span>
                  <button
                    onClick={() => setTortillasCount(tortillasCount + 1)}
                    className="w-9 h-9 rounded-xl bg-[#242722] text-[#FDFCF8] font-black text-lg hover:bg-[#32362F] flex items-center justify-center cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Order Summary & WhatsApp Button */}
            <div className="md:col-span-5 bg-[#1A1C19] p-6 rounded-2xl border border-[#8BA888]/40 space-y-6 text-center">
              <div className="space-y-1">
                <span className="text-xs uppercase font-extrabold text-[#A9B1A6]">Total a Pagar</span>
                <div className="text-4xl sm:text-5xl font-black text-[#D4E8D0]">${total.toFixed(2)}</div>
                <p className="text-xs text-[#8BA888] font-semibold">Garantía de Frescura Incluida</p>
              </div>

              <button
                onClick={handleWhatsAppDirect}
                disabled={total === 0}
                className={`w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-2 shadow-xl transition-all ${
                  total > 0
                    ? 'bg-[#8BA888] hover:bg-[#7A9677] text-[#1A1C19] cursor-pointer hover:scale-102'
                    : 'bg-[#242722] text-[#A9B1A6] cursor-not-allowed border border-[#32362F]'
                }`}
              >
                <Send className="w-5 h-5" />
                <span>Pedir por WhatsApp Ahora</span>
              </button>

              <p className="text-xs text-[#A9B1A6]">
                Recibe respuesta rápida de Jhoana con confirmación e indicaciones de entrega.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
