import React, {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {BrandLogoMark} from './ArchitecturalVisuals';

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenPortal: () => void;
  onResetToHome: () => void;
}

const NAV_ITEMS = [
  {id: 'about', label: 'About Us'},
  {id: 'portfolio', label: 'Portfolio'},
  {id: 'atelier', label: 'Atelier'},
  {id: 'contacts', label: 'Contacts'},
];

export const Navbar: React.FC<NavbarProps> = ({
  onNavigateSection,
  onOpenPortal,
  onResetToHome,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(id);
  };

  return (
    <header className="relative z-40 w-full">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Title + Architectural Mark */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onResetToHome();
          }}
          className="flex flex-col items-start gap-1 text-white hover:opacity-85 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
        >
          <BrandLogoMark className="w-7 h-3.5 text-white" />
          <span className="font-serif text-[14px] tracking-[0.06em] leading-none text-white">
            ATELIER MAISONNE
          </span>
        </button>

        {/* Zone 2 & 3 Desktop: 4 concise single-line nav links + 1 crisp white action button */}
        <div className="hidden md:flex items-center gap-6 lg:gap-11">
          <nav aria-label="Primary" className="flex items-center gap-5 lg:gap-10">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className="relative py-1 text-[13px] font-normal tracking-wide text-[#e0e1e4] hover:text-white transition-colors whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-white after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={onOpenPortal}
            className="px-6 lg:px-7 py-2.5 bg-white text-[#1c1d1f] text-[13px] font-medium tracking-wide rounded-[2px] hover:bg-[#e5e6e8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Login
          </button>
        </div>

        {/* Mobile Menu Trigger (44x44 minimum touch target) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 text-white border border-white/15 bg-[#1c1d1f]/80 rounded-[2px] hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-20 inset-x-0 bg-[#1a1b1d]/95 backdrop-blur-md border-y border-white/15 px-5 py-6 z-50">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className="w-full text-left py-3 px-2 text-base font-normal text-[#e5e6e8] hover:text-white border-b border-white/10 transition-colors"
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenPortal();
                }}
                className="flex-1 py-3 px-4 bg-white text-[#1c1d1f] text-sm font-medium rounded-[2px] text-center"
              >
                Client Login
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('contacts')}
                className="flex-1 py-3 px-4 border border-white/30 text-white text-sm font-normal rounded-[2px] text-center"
              >
                Book Consultation
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
