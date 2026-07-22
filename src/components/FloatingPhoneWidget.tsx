import React from 'react';
import { Phone, MapPin, Clock, MessageSquare, Sparkles } from 'lucide-react';
import { LOCATION_DATA } from '../data/landingData';

interface FloatingPhoneWidgetProps {
  onOpenOrderModal: () => void;
}

// Custom WhatsApp SVG Icon
const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
  </svg>
);

export const FloatingPhoneWidget: React.FC<FloatingPhoneWidgetProps> = ({ onOpenOrderModal }) => {
  return (
    <>
      {/* Floating Widget for Desktop & Tablet (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-50 hidden sm:flex flex-col items-end gap-3 group">
        
        {/* Hover Location Tooltip */}
        <div className="bg-[#242722] text-[#FDFCF8] border border-[#25D366]/40 p-3.5 rounded-2xl shadow-2xl space-y-1 text-right text-xs transition-all duration-300 transform group-hover:scale-105 border-r-4 border-r-[#25D366]">
          <div className="flex items-center justify-end gap-1.5 text-[#D4E8D0] font-extrabold">
            <MapPin className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
            <span>{LOCATION_DATA.city}: {LOCATION_DATA.address}</span>
          </div>
          <p className="text-[#8BA888] font-semibold text-[11px] flex items-center justify-end gap-1">
            <Clock className="w-3 h-3" /> {LOCATION_DATA.hours}
          </p>
        </div>

        {/* Floating WhatsApp Pill & Bubble */}
        <div className="flex items-center gap-2">
          {/* Quick Call Button */}
          <a
            href={`tel:${LOCATION_DATA.phone}`}
            className="flex items-center gap-2 bg-[#242722] hover:bg-[#32362F] text-[#FDFCF8] font-black px-3.5 py-3 rounded-2xl border border-[#8BA888]/40 shadow-xl transition-transform hover:scale-105 text-xs"
            title="Llamar directamente al 0980414262"
          >
            <Phone className="w-4 h-4 text-[#8BA888]" />
            <span>{LOCATION_DATA.displayPhone}</span>
          </a>

          {/* Floating WhatsApp Main Button with Pulsing Ring */}
          <div className="relative">
            {/* Glowing Pulse Ring Effect */}
            <div className="absolute -inset-1 bg-[#25D366] rounded-full blur-md opacity-75 animate-pulse" />
            
            <button
              onClick={onOpenOrderModal}
              className="relative flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-black px-5 py-3.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-108 active:scale-95 cursor-pointer border-2 border-white/30"
            >
              <WhatsAppIcon className="w-6 h-6 fill-white animate-bounce" />
              <div className="text-left leading-tight">
                <span className="block text-[10px] uppercase font-extrabold text-white/90">PEDIR AL WHATSAPP</span>
                <span className="block text-sm font-black">{LOCATION_DATA.displayPhone}</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Floating Bar for Mobile (Bottom Bar) */}
      <div className="fixed bottom-0 left-0 right-0 z-50 p-2.5 bg-[#1A1C19]/95 border-t border-[#32362F] backdrop-blur-lg sm:hidden shadow-2xl">
        <div className="flex items-center justify-between gap-2">
          {/* Phone Call */}
          <a
            href={`tel:${LOCATION_DATA.phone}`}
            className="bg-[#242722] text-[#D4E8D0] border border-[#8BA888]/40 px-3 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 shrink-0"
            title="Llamar al 0980414262"
          >
            <Phone className="w-4 h-4 text-[#8BA888]" />
            <span>{LOCATION_DATA.displayPhone}</span>
          </a>

          {/* Floating WhatsApp Button */}
          <button
            onClick={onOpenOrderModal}
            className="flex-1 bg-[#25D366] active:bg-[#20ba59] text-white font-black py-3 px-3 rounded-xl shadow-lg flex items-center justify-center gap-2 text-xs uppercase tracking-wider transition-all active:scale-98 cursor-pointer border border-white/20"
          >
            <WhatsAppIcon className="w-5 h-5 fill-white" />
            <span>WhatsApp {LOCATION_DATA.displayPhone}</span>
          </button>
        </div>
      </div>
    </>
  );
};
