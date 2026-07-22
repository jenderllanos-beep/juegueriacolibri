import React from 'react';
import { ShoppingBag, ArrowRight, Phone } from 'lucide-react';
import { LOCATION_DATA } from '../data/landingData';

interface FloatingMobileBarProps {
  onOpenOrderModal: () => void;
}

export const FloatingMobileBar: React.FC<FloatingMobileBarProps> = ({ onOpenOrderModal }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 p-2.5 bg-[#1A1C19]/95 border-t border-[#32362F] backdrop-blur-lg sm:hidden shadow-2xl">
      <div className="flex items-center justify-between gap-2">
        <a
          href={`tel:${LOCATION_DATA.phone}`}
          className="bg-[#242722] border border-[#32362F] text-[#D4E8D0] p-2.5 rounded-xl flex items-center justify-center shrink-0"
          title="Llamar al 090414262"
        >
          <Phone className="w-4 h-4 text-[#8BA888]" />
        </a>

        <button
          onClick={onOpenOrderModal}
          className="flex-1 bg-[#8BA888] hover:bg-[#7A9677] text-[#1A1C19] font-bold py-2.5 px-3 rounded-xl shadow-lg flex items-center justify-center gap-2 text-xs uppercase tracking-wider transition-all active:scale-98 cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>WhatsApp 090414262</span>
        </button>
      </div>
    </div>
  );
};
