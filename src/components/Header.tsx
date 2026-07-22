import React, { useState, useEffect } from 'react';
import { Coffee, Flame, ShoppingBag, Menu, X, CheckCircle, Sparkles, MapPin, Phone } from 'lucide-react';
import { LOCATION_DATA } from '../data/landingData';

interface HeaderProps {
  onOpenOrderModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenOrderModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [disponibilidad, setDisponibilidad] = useState(82);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Simulate slight live updates to urgency ticker
  useEffect(() => {
    const interval = setInterval(() => {
      setDisponibilidad((prev) => (prev > 18 ? prev - 1 : 18));
    }, 45000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Top Scarcity & Location Alert Bar */}
      <div className="bg-[#D4E8D0] text-[#1A1C19] px-4 py-2 text-xs md:text-sm font-semibold flex flex-wrap items-center justify-between gap-2 tracking-wide shadow-inner max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 animate-bounce text-[#3E5C3B] shrink-0" />
          <span>
            ¡Insumos frescos del día limitados! Disponibilidad actual: <strong className="underline decoration-[#3E5C3B] font-extrabold">{disponibilidad}%</strong>
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
          <span className="hidden sm:flex items-center gap-1.5 bg-[#1A1C19] text-[#D4E8D0] px-3 py-1 rounded-full border border-[#8BA888]/40">
            <span>📍 {LOCATION_DATA.city}: {LOCATION_DATA.address}</span>
            <span className="text-[#8BA888] font-normal">({LOCATION_DATA.hours})</span>
          </span>
          <a
            href={`tel:${LOCATION_DATA.phone}`}
            className="flex items-center gap-1 text-[#1A1C19] hover:underline bg-[#8BA888]/40 px-2.5 py-0.5 rounded-md border border-[#3E5C3B]/30 font-black"
          >
            📞 {LOCATION_DATA.displayPhone}
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#1A1C19]/95 backdrop-blur-md py-3 border-b border-[#32362F] shadow-xl'
            : 'bg-[#1A1C19] py-4 border-b border-[#32362F]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-[#8BA888] flex items-center justify-center text-[#1A1C19] font-black text-xl shadow-md group-hover:scale-105 transition-transform">
              J
            </div>
            <div className="flex flex-col">
              <span className="text-[#FDFCF8] font-extrabold text-lg tracking-tight group-hover:text-[#8BA888] transition-colors">
                Jhoana Bravo
              </span>
              <span className="text-[#8BA888] text-xs font-semibold tracking-wider uppercase">
                Batidos & Tortillas
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#A9B1A6]">
            <a href="#problema" className="hover:text-[#8BA888] transition-colors">
              El Problema
            </a>
            <a href="#historia" className="hover:text-[#8BA888] transition-colors">
              Historia
            </a>
            <a href="#menu" className="hover:text-[#8BA888] transition-colors">
              Menú & Precios
            </a>
            <a href="#beneficios" className="hover:text-[#8BA888] transition-colors">
              Beneficios
            </a>
            <a href="#testimonios" className="hover:text-[#8BA888] transition-colors">
              Opiniones
            </a>
            <a href="#garantia" className="hover:text-[#8BA888] transition-colors">
              Garantía
            </a>
            <a href="#faq" className="hover:text-[#8BA888] transition-colors">
              Preguntas
            </a>
          </nav>

          {/* Header Action Button */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenOrderModal}
              className="bg-[#8BA888] hover:bg-[#7A9677] text-[#1A1C19] font-bold px-5 py-2.5 rounded-xl shadow-lg hover:shadow-[#8BA888]/20 flex items-center gap-2 transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-sm tracking-wide cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Pedir desde $1.00</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#A9B1A6] hover:text-[#FDFCF8] rounded-lg hover:bg-[#32362F]"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#242722] border-b border-[#32362F] px-4 pt-3 pb-6 space-y-3 font-medium text-[#FDFCF8]">
            <a
              href="#problema"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 border-b border-[#32362F] hover:text-[#8BA888]"
            >
              El Problema
            </a>
            <a
              href="#historia"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 border-b border-[#32362F] hover:text-[#8BA888]"
            >
              La Historia de Jhoana
            </a>
            <a
              href="#menu"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 border-b border-[#32362F] hover:text-[#8BA888]"
            >
              Menú e Precios ($1 - $3)
            </a>
            <a
              href="#beneficios"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 border-b border-[#32362F] hover:text-[#8BA888]"
            >
              Beneficios Clave
            </a>
            <a
              href="#testimonios"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 border-b border-[#32362F] hover:text-[#8BA888]"
            >
              Testimonios de Clientes
            </a>
            <a
              href="#garantia"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 border-b border-[#32362F] hover:text-[#8BA888]"
            >
              Garantía de Frescura
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 border-b border-[#32362F] hover:text-[#8BA888]"
            >
              Preguntas Frecuentes
            </a>
            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenOrderModal();
                }}
                className="w-full bg-[#8BA888] hover:bg-[#7A9677] text-[#1A1C19] font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Pedir mi Desayuno por WhatsApp</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
