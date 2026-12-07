import { useEffect } from 'react';
import { CheckCircle2, Lock, Printer, X } from 'lucide-react';
import {
  APPENDICES,
  CHAIRMAN_INFO,
  CORE_PILLARS,
  ENGAGEMENT_PROCESS,
  ENGAGEMENT_TRACKS,
  GOVERNANCE_STANDARDS,
  KANO_SENATORIAL_ZONES,
  type AppendixId,
} from '../data/irlData';
import { CourtesyBadge } from './CourtesyBadge';

interface AppendixModalProps {
  activeAppendix: AppendixId | null;
  onSelectAppendix: (id: AppendixId) => void;
  onClose: () => void;
}

export function AppendixModal({
  activeAppendix,
  onSelectAppendix,
  onClose,
}: AppendixModalProps) {
  useEffect(() => {
    if (!activeAppendix) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeAppendix, onClose]);

  if (!activeAppendix) return null;

  const currentMeta = APPENDICES.find((a) => a.id === activeAppendix) ?? APPENDICES[0];

  return (
    <div
      className="print-appendix-backdrop fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#0B1E3B]/80 p-3 sm:p-6 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`${currentMeta.code} Reader`}
    >
      <div className="print-appendix-sheet relative my-4 w-full max-w-5xl rounded-2xl border border-[#C59B43]/50 bg-white shadow-2xl overflow-hidden">
        {/* Sticky Top Toolbar (hidden on print) */}
        <div className="no-print sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#0B1E3B] px-5 py-3.5 text-white">
          <div className="flex flex-wrap items-center gap-1.5">
            {APPENDICES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectAppendix(item.id)}
                className={`rounded-lg px-3 py-1.5 font-mono-code text-xs font-bold transition cursor-pointer ${
                  activeAppendix === item.id
                    ? 'bg-[#C59B43] text-[#0B1E3B]'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
                }`}
              >
                {item.code}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C59B43] px-3.5 py-1.5 text-xs font-bold text-[#0B1E3B] hover:bg-[#DFC07A] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-white/10 p-1.5 text-white hover:bg-white/20 cursor-pointer"
              aria-label="Close appendix modal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="p-6 sm:p-10 space-y-8 text-[#0B1E3B]">
          {/* Formal Institutional Letterhead */}
          <div className="border-b-2 border-[#0B1E3B] pb-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={CHAIRMAN_INFO.logo}
                  alt="Independent Research & Lobby Group Crest"
                  className="h-16 w-20 object-contain mix-blend-multiply"
                />
                <div>
                  <p className="font-mono-code text-[11px] font-bold uppercase tracking-[0.2em] text-[#0D6E6E]">
                    {CHAIRMAN_INFO.organization} · Est. {CHAIRMAN_INFO.established}
                  </p>
                  <p className="text-xs font-semibold text-slate-600">
                    {CHAIRMAN_INFO.institutionalUnit}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Classification: {currentMeta.classification}
                  </p>
                </div>
              </div>
              <div className="text-left sm:text-right">
                <span className="inline-block rounded-md bg-[#0B1E3B] px-3 py-1 font-mono-code text-xs font-bold text-[#DFC07A]">
                  {currentMeta.code}
                </span>
                <p className="mt-1 font-mono-code text-[11px] text-slate-500">
                  Ref: IRLG/KANO/PUB-{currentMeta.id}/2026
                </p>
              </div>
            </div>

            {/* Mandatory Courtesy Letterhead Plate */}
            <CourtesyBadge variant="letterhead" />

            <div>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#0B1E3B]">
                {currentMeta.title}
              </h2>
              <p className="mt-1 text-sm font-medium text-slate-600">
                {currentMeta.subtitle}
              </p>
            </div>
          </div>

          {/* Appendix A: Public Charter & Confidentiality Boundary */}
          {activeAppendix === 'A' && (
            <div className="space-y-6">
              <div className="rounded-xl border border-slate-200 bg-[#F8F6F0] p-5 text-sm text-slate-700 leading-relaxed">
                Established in {CHAIRMAN_INFO.established}, the{' '}
                <strong>{CHAIRMAN_INFO.organization}</strong> is an independent civic research,
                political analysis, and policy advocacy institution anchored by its{' '}
                <strong>{CHAIRMAN_INFO.institutionalUnit}</strong>. All public deliverables are
                issued to advance informed civic participation across Kano State.
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {CORE_PILLARS.map((pillar) => (
                  <div
                    key={pillar.id}
                    className="rounded-xl border border-slate-200 bg-white p-4 print-break-inside-avoid"
                  >
                    <p className="font-mono-code text-[10px] font-bold uppercase text-[#0D6E6E]">
                      Pillar {pillar.number} · {pillar.subtitle}
                    </p>
                    <h3 className="mt-1 font-serif-display text-lg font-bold text-[#0B1E3B]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-[#8F1D36]/35 bg-[#F8F6F0] p-5 flex items-start gap-3 print-break-inside-avoid">
                <Lock className="h-5 w-5 shrink-0 text-[#8F1D36] mt-0.5" />
                <div>
                  <h4 className="font-serif-display text-base font-bold text-[#0B1E3B]">
                    Information Classification &amp; Confidentiality Boundary
                  </h4>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-700">
                    Internal organisational blueprints, privileged strategic memorandums, and
                    non-public advisory schedules prepared for authorised leadership principals are
                    strictly confidential and excluded from public circulation.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Appendix B: Kano State 3 Senatorial Zones & 44 LGAs Civic Directory */}
          {activeAppendix === 'B' && (
            <div className="space-y-6">
              <p className="text-sm text-slate-600">
                Public INEC territorial directory covering Kano State’s 3 Senatorial Zones, 44 Local
                Government Areas, and 484 electoral wards for civic research and community
                consultation.
              </p>

              {KANO_SENATORIAL_ZONES.map((zone) => (
                <div
                  key={zone.id}
                  className="rounded-xl border border-slate-200 overflow-hidden print-break-inside-avoid"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0B1E3B] px-4 py-3 text-white">
                    <div>
                      <h3 className="font-serif-display text-base font-bold">{zone.name}</h3>
                      <p className="text-xs text-[#DFC07A]">{zone.focusTag}</p>
                    </div>
                    <span className="rounded bg-white/15 px-2.5 py-1 font-mono-code text-xs font-bold">
                      {zone.lgaCount} LGAs
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-100 text-slate-600 border-b border-slate-200">
                          <th className="px-4 py-2 font-mono-code w-16">No.</th>
                          <th className="px-4 py-2 font-mono-code">Local Government Area (LGA)</th>
                          <th className="px-4 py-2 font-mono-code">Senatorial District</th>
                          <th className="px-4 py-2 font-mono-code">Civic Scope</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {zone.lgas.map((lga, i) => (
                          <tr key={lga} className="even:bg-[#F8F6F0]/40">
                            <td className="px-4 py-2 font-mono-code text-slate-500">
                              {String(i + 1).padStart(2, '0')}
                            </td>
                            <td className="px-4 py-2 font-bold text-[#0B1E3B]">{lga}</td>
                            <td className="px-4 py-2 text-slate-600">{zone.shortName}</td>
                            <td className="px-4 py-2 font-mono-code text-[11px] text-[#0D6E6E]">
                              Public Consultation &amp; Research
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Appendix C: Compliance, Ethics & Civic Standards */}
          {activeAppendix === 'C' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {GOVERNANCE_STANDARDS.map((sec) => (
                  <div
                    key={sec.code}
                    className="rounded-xl border border-slate-200 bg-[#F8F6F0]/60 p-5 print-break-inside-avoid space-y-3"
                  >
                    <p className="font-mono-code text-xs font-bold uppercase tracking-wider text-[#8F1D36]">
                      Standard {sec.code}
                    </p>
                    <h3 className="font-serif-display text-lg font-bold text-[#0B1E3B]">
                      {sec.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-700">{sec.content}</p>
                    <ul className="space-y-1.5 pt-2 border-t border-slate-200/80">
                      {sec.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2 text-xs font-semibold text-[#0B1E3B]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0D6E6E] mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Appendix D: Stakeholder Consultation & Memorandum Submission Protocol */}
          {activeAppendix === 'D' && (
            <div className="space-y-6">
              <p className="text-sm text-slate-600 leading-relaxed">
                Community associations, researchers, women’s collectives, and citizens across Kano
                State may submit verified policy briefs and local development memorandums through
                the four-phase public consultation cycle below.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 print-break-inside-avoid">
                {ENGAGEMENT_PROCESS.map((step) => (
                  <div
                    key={step.step}
                    className="rounded-xl border border-[#C59B43]/40 bg-[#F8F6F0] p-4"
                  >
                    <span className="font-mono-code text-[10px] font-bold text-[#0D6E6E]">
                      {step.code}
                    </span>
                    <p className="mt-1 font-bold text-sm text-[#0B1E3B]">{step.title}</p>
                    <p className="mt-1 text-xs text-slate-600">{step.description}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-slate-200 p-5 print-break-inside-avoid">
                <h3 className="font-serif-display text-lg font-bold text-[#0B1E3B] mb-3">
                  Public Working Tracks Open for Participation
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ENGAGEMENT_TRACKS.map((track) => (
                    <div
                      key={track}
                      className="flex items-center gap-2 rounded-lg bg-[#F8F6F0] px-3.5 py-2.5 text-xs font-semibold text-[#0B1E3B]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D6E6E]" />
                      <span>{track}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Mandatory Official Courtesy Footer Plate on Every Appendix */}
          <div className="mt-8 border-t-2 border-[#0B1E3B] pt-6 print-break-inside-avoid">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl bg-[#0B1E3B] p-5 text-white">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#C59B43]">
                  <img
                    src={CHAIRMAN_INFO.photo}
                    alt={CHAIRMAN_INFO.displayName}
                    className="h-full w-full object-cover object-[56%_16%] scale-[1.04]"
                  />
                </div>
                <div>
                  <p className="font-mono-code text-[10px] font-bold uppercase tracking-[0.2em] text-[#DFC07A]">
                    Document Provenance &amp; Courtesy Endorsement
                  </p>
                  <p className="mt-0.5 font-serif-display text-base font-bold">
                    Issued Courtesy of {CHAIRMAN_INFO.fullName}
                  </p>
                  <p className="text-xs text-slate-300">
                    {CHAIRMAN_INFO.title}, {CHAIRMAN_INFO.organization} (Est.{' '}
                    {CHAIRMAN_INFO.established})
                  </p>
                </div>
              </div>
              <div className="text-left sm:text-right text-[11px] text-slate-300">
                <p className="font-semibold text-white">
                  {CHAIRMAN_INFO.institutionalUnit}
                </p>
                <p>Kano State Public Reference Edition</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
