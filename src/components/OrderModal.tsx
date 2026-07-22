import React, { useState } from 'react';
import { FRUIT_OPTIONS, LOCATION_DATA } from '../data/landingData';
import { X, Send, ShoppingBag, CheckCircle, Clock, MapPin, Phone } from 'lucide-react';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OrderModal: React.FC<OrderModalProps> = ({ isOpen, onClose }) => {
  const [batidos, setBatidos] = useState(1);
  const [tortillas, setTortillas] = useState(1);
  const [tostadas, setTostadas] = useState(0);
  const [saborBatido, setSaborBatido] = useState(FRUIT_OPTIONS[0]);
  const [pickupTime, setPickupTime] = useState('Lo antes posible');
  const [customerName, setCustomerName] = useState('');
  const [note, setNote] = useState('');

  if (!isOpen) return null;

  const total = batidos * 2.0 + tortillas * 1.0 + tostadas * 1.0;

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    let msg = `Hola Jhoana, quiero realizar un pedido desde Shushufindi:\n\n`;
    if (customerName) msg += `👤 *Cliente:* ${customerName}\n`;
    if (batidos > 0) msg += `🥤 *Batido(s) Natural(es):* ${batidos}x ($${(batidos * 2).toFixed(2)}) — Sabor: ${saborBatido}\n`;
    if (tortillas > 0) msg += `☕ *Tortilla(s) Casera(s) c/Café:* ${tortillas}x ($${(tortillas * 1).toFixed(2)})\n`;
    if (tostadas > 0) msg += `🥪 *Tostada(s) Queso c/Mortadela:* ${tostadas}x ($${(tostadas * 1).toFixed(2)})\n`;
    msg += `⏰ *Hora preferida:* ${pickupTime}\n`;
    if (note) msg += `📝 *Nota:* ${note}\n`;
    msg += `📍 *Ubicación:* ${LOCATION_DATA.address}\n`;
    msg += `\n💵 *TOTAL ESTIMADO:* $${total.toFixed(2)}\n\n¿Me confirma disponibilidad por favor?`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/${LOCATION_DATA.whatsappNumber}?text=${encoded}`, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1C19]/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-[#242722] border border-[#8BA888]/40 text-[#FDFCF8] rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl relative my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#A9B1A6] hover:text-[#FDFCF8] p-2 rounded-xl bg-[#1A1C19] border border-[#32362F] cursor-pointer"
          aria-label="Cerrar modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-1.5 pr-8">
          <div className="flex flex-wrap items-center gap-2 text-[#D4E8D0] font-bold text-xs uppercase tracking-wider">
            <span className="flex items-center gap-1 bg-[#1A1C19] px-2.5 py-1 rounded-md border border-[#32362F]">
              <ShoppingBag className="w-3.5 h-3.5 text-[#8BA888]" />
              <span>PEDIDO DIRECTO A JHOANA</span>
            </span>
            <span className="flex items-center gap-1 text-[#8BA888] bg-[#1A1C19] px-2.5 py-1 rounded-md border border-[#32362F]">
              <Phone className="w-3 h-3" />
              <span>{LOCATION_DATA.displayPhone}</span>
            </span>
          </div>
          <h3 className="text-2xl font-extrabold text-[#FDFCF8]">Arma Tu Desayuno Fresco</h3>
          <p className="text-xs text-[#A9B1A6] flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-[#8BA888] shrink-0" />
            <span>{LOCATION_DATA.fullAddress}</span>
          </p>
        </div>

        <form onSubmit={handleSendWhatsApp} className="space-y-5">
          {/* Nombre */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#A9B1A6] uppercase tracking-wider">
              Tu Nombre (Opcional):
            </label>
            <input
              type="text"
              placeholder="Ej. Carlos / Mariela"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full bg-[#1A1C19] border border-[#32362F] rounded-xl px-4 py-2.5 text-sm text-[#FDFCF8] focus:outline-none focus:border-[#8BA888]"
            />
          </div>

          {/* Batido Counter */}
          <div className="p-4 bg-[#1A1C19] rounded-2xl border border-[#32362F] space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-[#FDFCF8] text-sm">Batido Natural ($2.00)</h4>
                <p className="text-xs text-[#A9B1A6]">Cremoso y nutritivo</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setBatidos(Math.max(0, batidos - 1))}
                  className="w-8 h-8 rounded-lg bg-[#242722] text-[#FDFCF8] font-black text-base hover:bg-[#32362F] cursor-pointer"
                >
                  -
                </button>
                <span className="w-6 text-center font-black text-[#D4E8D0] text-base">
                  {batidos}
                </span>
                <button
                  type="button"
                  onClick={() => setBatidos(batidos + 1)}
                  className="w-8 h-8 rounded-lg bg-[#242722] text-[#FDFCF8] font-black text-base hover:bg-[#32362F] cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {batidos > 0 && (
              <div className="space-y-1.5 pt-2 border-t border-[#32362F]">
                <label className="text-xs font-bold text-[#D4E8D0]">Fruta para el batido:</label>
                <select
                  value={saborBatido}
                  onChange={(e) => setSaborBatido(e.target.value)}
                  className="w-full bg-[#242722] border border-[#32362F] rounded-lg px-3 py-2 text-xs text-[#FDFCF8] font-medium"
                >
                  {FRUIT_OPTIONS.map((f, i) => (
                    <option key={i} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Tortilla Counter */}
          <div className="p-4 bg-[#1A1C19] rounded-2xl border border-[#32362F] flex items-center justify-between">
            <div>
              <h4 className="font-bold text-[#FDFCF8] text-sm">Tortilla Casera + Café ($1.00)</h4>
              <p className="text-xs text-[#A9B1A6]">Cocinada al instante</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setTortillas(Math.max(0, tortillas - 1))}
                className="w-8 h-8 rounded-lg bg-[#242722] text-[#FDFCF8] font-black text-base hover:bg-[#32362F] cursor-pointer"
              >
                -
              </button>
              <span className="w-6 text-center font-black text-[#D4E8D0] text-base">
                {tortillas}
              </span>
              <button
                type="button"
                onClick={() => setTortillas(tortillas + 1)}
                className="w-8 h-8 rounded-lg bg-[#242722] text-[#FDFCF8] font-black text-base hover:bg-[#32362F] cursor-pointer"
              >
                +
              </button>
            </div>
          </div>

          {/* Tostada Queso con Mortadela Counter */}
          <div className="p-4 bg-[#1A1C19] rounded-2xl border border-[#32362F] flex items-center justify-between">
            <div>
              <h4 className="font-bold text-[#FDFCF8] text-sm">Tostada Queso c/ Mortadela ($1.00)</h4>
              <p className="text-xs text-[#A9B1A6]">Crujiente a la plancha</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setTostadas(Math.max(0, tostadas - 1))}
                className="w-8 h-8 rounded-lg bg-[#242722] text-[#FDFCF8] font-black text-base hover:bg-[#32362F] cursor-pointer"
              >
                -
              </button>
              <span className="w-6 text-center font-black text-[#D4E8D0] text-base">
                {tostadas}
              </span>
              <button
                type="button"
                onClick={() => setTostadas(tostadas + 1)}
                className="w-8 h-8 rounded-lg bg-[#242722] text-[#FDFCF8] font-black text-base hover:bg-[#32362F] cursor-pointer"
              >
                +
              </button>
            </div>
          </div>

          {/* Hora de retiro */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#A9B1A6] uppercase tracking-wider">
              ¿A qué hora lo necesitas?
            </label>
            <select
              value={pickupTime}
              onChange={(e) => setPickupTime(e.target.value)}
              className="w-full bg-[#1A1C19] border border-[#32362F] rounded-xl px-4 py-2.5 text-sm text-[#FDFCF8] focus:outline-none focus:border-[#8BA888] font-medium"
            >
              <option value="Lo antes posible">Lo antes posible (en minutos)</option>
              <option value="En 15 minutos">En 15 minutos</option>
              <option value="En 30 minutos">En 30 minutos</option>
              <option value="Para llevar a la mañana">Para llevar a clases / trabajo</option>
            </select>
          </div>

          {/* Notas */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#A9B1A6] uppercase tracking-wider">
              Nota o Detalle (Opcional):
            </label>
            <input
              type="text"
              placeholder="Ej. Poco azúcar, café bien caliente..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full bg-[#1A1C19] border border-[#32362F] rounded-xl px-4 py-2 text-xs text-[#FDFCF8] focus:outline-none focus:border-[#8BA888]"
            />
          </div>

          {/* Total & Submit */}
          <div className="pt-2 space-y-3">
            <div className="flex items-center justify-between p-3.5 bg-[#1A1C19] rounded-xl border border-[#8BA888]/40">
              <span className="text-xs font-bold uppercase text-[#A9B1A6]">Total a Pagar:</span>
              <span className="text-2xl font-black text-[#D4E8D0]">${total.toFixed(2)}</span>
            </div>

            <button
              type="submit"
              disabled={total === 0}
              className={`w-full py-4 rounded-xl font-black text-base flex items-center justify-center gap-2 shadow-xl transition-all ${
                total > 0
                  ? 'bg-[#25D366] hover:bg-[#20ba59] text-white cursor-pointer shadow-[#25D366]/20'
                  : 'bg-[#1A1C19] text-[#A9B1A6] cursor-not-allowed border border-[#32362F]'
              }`}
            >
              <Send className="w-5 h-5" />
              <span>Enviar Pedido por WhatsApp ({LOCATION_DATA.displayPhone})</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
