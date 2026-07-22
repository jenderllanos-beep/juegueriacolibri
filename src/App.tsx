import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { StorySection } from './components/StorySection';
import { SolutionSection } from './components/SolutionSection';
import { BatidosMenuSection } from './components/BatidosMenuSection';
import { BenefitsSection } from './components/BenefitsSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { TransformationSection } from './components/TransformationSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BonusesSection } from './components/BonusesSection';
import { GuaranteeSection } from './components/GuaranteeSection';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { AboutCreatorSection } from './components/AboutCreatorSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { OrderModal } from './components/OrderModal';
import { FloatingPhoneWidget } from './components/FloatingPhoneWidget';
import { imgFondoFrutas } from './data/landingData';

export default function App() {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  const handleOpenOrderModal = () => {
    setIsOrderModalOpen(true);
  };

  const handleCloseOrderModal = () => {
    setIsOrderModalOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-[#1A1C19] text-[#FDFCF8] font-['Montserrat',sans-serif] selection:bg-[#8BA888] selection:text-[#1A1C19] pb-16 sm:pb-0 overflow-x-hidden">
      {/* Global Fixed Fruit Background Backdrop */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src={imgFondoFrutas}
          alt="Fondo de frutas frescas Shushufindi"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-25 filter contrast-125 saturate-150 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1C19]/70 via-[#1A1C19]/80 to-[#1A1C19]/85 mix-blend-multiply" />
      </div>

      <div className="relative z-10">
        {/* Sticky Header with Ticker */}
        <Header onOpenOrderModal={handleOpenOrderModal} />

        <main>
          {/* Block 1: Above the fold (Dark) */}
          <Hero onOpenOrderModal={handleOpenOrderModal} />

          {/* Block 2: The Problem (Warm Creme Light) */}
          <ProblemSection />

          {/* Block 3: Story & Emotional Connection (Deep Emerald) */}
          <StorySection />

          {/* Block 4: Solution & Products + Fruit Selector (Pure White) */}
          <SolutionSection onOpenOrderModal={handleOpenOrderModal} />

          {/* Block 4.5: Batidos Menu & Flavors Showcase with Images (Dark) */}
          <BatidosMenuSection onOpenOrderModal={handleOpenOrderModal} />

          {/* Block 5: 8 Key Benefits (Dark Charcoal) */}
          <BenefitsSection />

          {/* Block 6: How It Works (Light Soft Stone) */}
          <HowItWorksSection />

          {/* Block 7: Transformation Before vs After (Dark Dual Comparison) */}
          <TransformationSection onOpenOrderModal={handleOpenOrderModal} />

          {/* Block 8: Real Testimonials (Light Creme Grid) */}
          <TestimonialsSection />

          {/* Block 9: Upcoming Bonuses (Golden Banner) */}
          <BonusesSection onOpenOrderModal={handleOpenOrderModal} />

          {/* Block 10: Risk-Free Guarantee (Dark Shield) */}
          <GuaranteeSection onOpenOrderModal={handleOpenOrderModal} />

          {/* Block 11: Pricing & Instant WhatsApp Calculator (Dark) */}
          <PricingSection onOpenOrderModal={handleOpenOrderModal} />

          {/* Block 12: Frequently Asked Questions (Light Accordion) */}
          <FaqSection />

          {/* Block 13: About Creator - Jhoana Bravo (Dark) */}
          <AboutCreatorSection />

          {/* Block 14: Final Call To Action (Dark Closing Pitch) */}
          <FinalCtaSection onOpenOrderModal={handleOpenOrderModal} />
        </main>

        {/* Footer */}
        <footer className="bg-[#1A1C19]/90 backdrop-blur-md text-[#A9B1A6] py-8 border-t border-[#32362F] text-center text-xs space-y-2 relative z-10">
          <div className="max-w-7xl mx-auto px-4">
            <p className="font-bold text-[#FDFCF8] text-sm">
              Batidos Naturales, Tortillas Caseras & Tostadas de Jhoana Bravo
            </p>
            <p className="text-[#A9B1A6]">
              © {new Date().getFullYear()} — Todos los derechos reservados. Comida honesta, fresca y casera desde $1.00.
            </p>
            <p className="text-[#A9B1A6]/80 text-xs pt-1 font-medium">
              Shushufindi — Vía Atahualpa, salida al cementerio. | <strong>Atención: Lunes a Viernes de 7:00 am a 10:00 pm</strong> | WhatsApp / Teléfono: <strong className="text-[#D4E8D0]">0980414262</strong>
            </p>
          </div>
        </footer>
      </div>

      {/* Interactive Order Modal */}
      <OrderModal isOpen={isOrderModalOpen} onClose={handleCloseOrderModal} />

      {/* Floating WhatsApp Phone Widget (0980414262) */}
      <FloatingPhoneWidget onOpenOrderModal={handleOpenOrderModal} />
    </div>
  );
}

