import {
  APPENDICES,
  CHAIRMAN_INFO,
  type AppendixId,
} from '../data/irlData';

interface FooterProps {
  onOpenAppendix: (id: AppendixId) => void;
}

export function Footer({ onOpenAppendix }: FooterProps) {
  return (
    <footer className="no-print bg-[#071428] text-slate-300 border-t border-[#C59B43]/40">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-16 overflow-hidden rounded-lg bg-white p-1">
                <img
                  src={CHAIRMAN_INFO.logo}
                  alt="IRL Crest"
                  className="h-full w-full object-contain scale-110"
                />
              </div>
              <div>
                <p className="font-serif-display text-lg font-bold text-white">
                  Independent Research &amp; Lobby Group
                </p>
                <p className="font-mono-code text-[11px] uppercase tracking-wider text-[#DFC07A]">
                  IRL · Est. {CHAIRMAN_INFO.established} · Kano State
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              {CHAIRMAN_INFO.institutionalUnit}. Dedicated to evidence-based political analysis,
              policy advocacy, and lawful civic engagement across Kano’s 44 Local Government Areas
              and 484 wards.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-mono-code text-xs font-bold uppercase tracking-wider text-[#DFC07A]">
              Portal Sections
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#home" className="hover:text-white transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#chairman" className="hover:text-white transition">
                  Chairman’s Address
                </a>
              </li>
              <li>
                <a href="#agenda" className="hover:text-white transition">
                  Strategic Agenda
                </a>
              </li>
              <li>
                <a href="#kano-zones" className="hover:text-white transition">
                  44 Kano LGAs Explorer
                </a>
              </li>
              <li>
                <a href="#governance" className="hover:text-white transition">
                  Ethics &amp; Compliance
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Appendix Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-mono-code text-xs font-bold uppercase tracking-wider text-[#DFC07A]">
              Official Public Appendices
            </h4>
            <ul className="space-y-2 text-xs">
              {APPENDICES.map((app) => (
                <li key={app.id}>
                  <button
                    type="button"
                    onClick={() => onOpenAppendix(app.id)}
                    className="text-left hover:text-[#DFC07A] transition cursor-pointer"
                  >
                    <span className="font-mono-code font-bold text-white">{app.code}:</span>{' '}
                    {app.shortTitle}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Dedicated Chairman Courtesy Plate */}
          <div className="lg:col-span-3">
            <div className="rounded-xl border border-[#C59B43]/40 bg-white/[0.04] p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#C59B43]">
                  <img
                    src={CHAIRMAN_INFO.photo}
                    alt={CHAIRMAN_INFO.displayName}
                    className="h-full w-full object-cover object-[56%_16%] scale-[1.04]"
                  />
                </div>
                <div>
                  <p className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[#DFC07A]">
                    Appendices Courtesy Of
                  </p>
                  <p className="font-serif-display text-sm font-bold text-white">
                    {CHAIRMAN_INFO.fullName}
                  </p>
                </div>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-300">
                {CHAIRMAN_INFO.title}, {CHAIRMAN_INFO.organization}. Privileged internal advisory
                documents remain confidential.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
          <p>
            © {new Date().getFullYear()} Independent Research &amp; Lobby Group (IRLG). All
            activities operate in compliance with Nigerian electoral law.
          </p>
          <p className="font-mono-code text-[#DFC07A]">
            All Appendices Courtesy of Mohd Lawal I.M. Giwa Getso
          </p>
        </div>
      </div>
    </footer>
  );
}
