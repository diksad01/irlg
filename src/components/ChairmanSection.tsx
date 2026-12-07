import { FileText, Quote } from 'lucide-react';
import { CHAIRMAN_INFO, type AppendixId } from '../data/irlData';

interface ChairmanSectionProps {
  onOpenAppendix: (id: AppendixId) => void;
}

export function ChairmanSection({ onOpenAppendix }: ChairmanSectionProps) {
  return (
    <section id="chairman" className="no-print bg-[#F8F6F0] py-16 sm:py-20 border-b border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Portrait & Official Nameplate */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm rounded-2xl border border-[#C59B43]/50 bg-white p-4 shadow-xl">
              {/* Decorative Gold Corner Accents */}
              <div className="absolute -top-2 -left-2 h-6 w-6 border-t-2 border-l-2 border-[#C59B43] rounded-tl-md" />
              <div className="absolute -bottom-2 -right-2 h-6 w-6 border-b-2 border-r-2 border-[#C59B43] rounded-br-md" />

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#0B1E3B]">
                <img
                  src={CHAIRMAN_INFO.photo}
                  alt={CHAIRMAN_INFO.displayName}
                  className="h-full w-full object-cover object-[56%_16%] scale-[1.04]"
                />
                <div className="absolute top-3 right-3 rounded-lg bg-white/95 p-1.5 shadow-md">
                  <img
                    src={CHAIRMAN_INFO.logo}
                    alt="IRL Est. 2024"
                    className="h-9 w-12 object-contain mix-blend-multiply"
                  />
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-[#0B1E3B] px-5 py-4 text-center text-white">
                <p className="font-mono-code text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DFC07A]">
                  {CHAIRMAN_INFO.title}
                </p>
                <h3 className="mt-1 font-serif-display text-lg font-bold tracking-wide text-white">
                  {CHAIRMAN_INFO.fullName}
                </h3>
                <p className="mt-0.5 text-xs text-slate-300">
                  {CHAIRMAN_INFO.organization} · Est. {CHAIRMAN_INFO.established}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Chairman's Salaam Address */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.2em] text-[#8F1D36]">
                From the Chairman’s Desk
              </span>
              <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-bold text-[#0B1E3B]">
                {CHAIRMAN_INFO.subtitle}
              </h2>
            </div>

            <div className="relative rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-4">
              <Quote className="h-8 w-8 text-[#C59B43]/40" />
              <p className="font-serif-display text-2xl font-bold italic text-[#0B1E3B]">
                {CHAIRMAN_INFO.greeting}
              </p>
              {CHAIRMAN_INFO.messageParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base leading-relaxed text-slate-700"
                >
                  {paragraph}
                </p>
              ))}

              {/* Courtesy Attestation Box */}
              <div className="mt-4 rounded-xl border-l-4 border-[#C59B43] bg-[#F8F6F0] px-5 py-4">
                <p className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-[#0B1E3B]">
                  Official Courtesy Attestation
                </p>
                <p className="mt-1 text-sm font-medium text-slate-700">
                  {CHAIRMAN_INFO.attestationNote}
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100">
                <div>
                  <p className="font-serif-display text-base font-bold text-[#0B1E3B]">
                    {CHAIRMAN_INFO.fullName}
                  </p>
                  <p className="text-xs font-semibold text-[#0D6E6E]">
                    {CHAIRMAN_INFO.title}, {CHAIRMAN_INFO.organization}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenAppendix('A')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0B1E3B] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#132B52] cursor-pointer"
                >
                  <FileText className="h-4 w-4 text-[#DFC07A]" />
                  <span>Inspect Appendices Courtesy of Chairman</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
