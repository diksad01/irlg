import { useState } from 'react';
import { Menu, X, FileText, ArrowUpRight } from 'lucide-react';
import { CHAIRMAN_INFO, type AppendixId } from '../data/irlData';

interface NavbarProps {
  onOpenAppendix: (id: AppendixId) => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Chairman', href: '#chairman' },
  { label: 'About IRL', href: '#about' },
  { label: 'Agenda', href: '#agenda' },
  { label: '44 LGAs', href: '#kano-zones' },
  { label: 'Appendices', href: '#appendices' },
  { label: 'Governance', href: '#governance' },
];

export function Navbar({ onOpenAppendix }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40">
      {/* Top Institutional Utility Bar */}
      <div className="bg-[#0B1E3B] text-white border-b border-[#C59B43]/30">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8 text-[11px]">
          <p className="font-mono-code tracking-wider text-slate-200 truncate">
            INDEPENDENT RESEARCH &amp; LOBBY GROUP (IRLG) · EST. 2024 · KANO STATE, NIGERIA
          </p>
          <button
            type="button"
            onClick={() => onOpenAppendix('A')}
            className="hidden md:inline-flex items-center gap-1.5 font-medium text-[#DFC07A] hover:text-white transition cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>
              All Appendices in Courtesy of Chairman {CHAIRMAN_INFO.displayName}
            </span>
          </button>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <nav className="border-b border-slate-200/90 bg-white/95 backdrop-blur-md shadow-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-3 group">
            <div className="h-11 w-14 overflow-hidden rounded-lg border border-slate-200 bg-white p-0.5 shadow-xs">
              <img
                src={CHAIRMAN_INFO.logo}
                alt="Independent Research & Lobby Group Logo"
                className="h-full w-full object-contain scale-110 transition group-hover:scale-115"
              />
            </div>
            <div>
              <span className="block font-serif-display text-base sm:text-lg font-bold tracking-tight text-[#0B1E3B] leading-none">
                IRLG <span className="text-[#C59B43]">KANO</span>
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                Research &amp; Strategic Advisory
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-slate-700 hover:text-[#0B1E3B] relative py-1 transition after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#C59B43] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenAppendix('A')}
              className="rounded-lg border border-[#0B1E3B]/20 bg-[#F8F6F0] px-3.5 py-2 text-xs font-bold text-[#0B1E3B] hover:border-[#C59B43] hover:bg-[#C59B43]/15 transition cursor-pointer"
            >
              Read Appendices
            </button>
            <a
              href="#join"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1E3B] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#132B52] transition"
            >
              <span>Join Network</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#DFC07A]" />
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden rounded-lg border border-slate-200 p-2 text-[#0B1E3B] hover:bg-slate-100"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 shadow-lg">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#0B1E3B] hover:bg-[#F8F6F0]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAppendix('A');
                }}
                className="w-full rounded-lg border border-[#C59B43] bg-[#F8F6F0] px-4 py-2.5 text-sm font-bold text-[#0B1E3B]"
              >
                Open Official Appendices (A–D)
              </button>
              <a
                href="#join"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center rounded-lg bg-[#0B1E3B] px-4 py-2.5 text-sm font-bold text-white"
              >
                Join IRLG Coordination Network
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
