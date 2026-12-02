import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { Camisa13Logo } from './Camisa13Logo';

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const reserveHref = buildWhatsAppUrl(SITE_CONFIG.whatsappMessages.headerReserve);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        isScrolled || isMobileMenuOpen
          ? 'bg-[#101214]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#101214]/90 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 lg:h-20 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#inicio"
          aria-label="Camisa 13 - Ir para o início"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1769FF] rounded-sm shrink-0"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <Camisa13Logo />
        </a>

        {/* Zone 2: Primary Desktop Navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-medium text-white/80 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#1769FF] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1769FF]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={reserveHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#1769FF] px-5 py-2.5 font-display text-base font-bold uppercase tracking-wide text-white transition-colors duration-150 hover:bg-[#2E7BFF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            RESERVAR QUADRA
          </a>

          <button
            type="button"
            aria-label={isMobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-md border border-white/15 bg-[#171A1E] text-white transition-colors hover:border-[#1769FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769FF]"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-b border-white/15 bg-[#101214] shadow-2xl shadow-black/80 px-4 pt-3 pb-6"
        >
          <nav aria-label="Navegação mobile" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-3 text-base font-medium text-white/90 hover:bg-[#24282D] hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 pt-4 border-t border-white/10">
            <a
              href={reserveHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#1769FF] px-5 py-3 font-display text-lg font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#2E7BFF]"
            >
              RESERVAR QUADRA
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
