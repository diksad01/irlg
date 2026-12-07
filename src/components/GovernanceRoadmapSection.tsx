import { CheckCircle2, ClipboardCheck, Scale, ShieldAlert } from 'lucide-react';
import {
  ENGAGEMENT_PROCESS,
  GOVERNANCE_STANDARDS,
  type AppendixId,
} from '../data/irlData';

interface GovernanceRoadmapSectionProps {
  onOpenAppendix: (id: AppendixId) => void;
}

export function GovernanceRoadmapSection({
  onOpenAppendix,
}: GovernanceRoadmapSectionProps) {
  const adminControls = GOVERNANCE_STANDARDS.find((s) => s.code === 'C');
  const legalStandards = GOVERNANCE_STANDARDS.find((s) => s.code === 'D');

  return (
    <section
      id="governance"
      className="no-print bg-white py-16 sm:py-20 border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.2em] text-[#0D6E6E]">
              Institutional Ethics &amp; Engagement Workflow
            </span>
            <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-bold text-[#0B1E3B]">
              Research Process &amp; Electoral-Law Compliance Standards
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Every field consultation, policy brief, and community outreach programme operates
              under documented institutional controls and applicable Nigerian laws.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenAppendix('C')}
            className="inline-flex items-center gap-2 self-start lg:self-end rounded-xl border border-[#0B1E3B]/25 bg-[#F8F6F0] px-4 py-2.5 text-xs font-bold text-[#0B1E3B] transition hover:border-[#C59B43] cursor-pointer"
          >
            <ClipboardCheck className="h-4 w-4 text-[#0D6E6E]" />
            <span>Open Appendix C: Ethics &amp; Compliance Code</span>
          </button>
        </div>

        {/* 4-Phase Research & Engagement Process */}
        <div className="mb-12 rounded-2xl bg-[#0B1E3B] p-6 sm:p-8 text-white shadow-xl">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFC07A]">
                Public Methodology
              </p>
              <h3 className="mt-1 font-serif-display text-2xl font-bold">
                From Field Listening to Evidence-Based Advocacy
              </h3>
            </div>
            <span className="rounded-full border border-[#C59B43]/50 bg-[#C59B43]/15 px-3 py-1 font-mono-code text-[11px] font-semibold text-[#DFC07A]">
              4-Phase Public Workflow
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ENGAGEMENT_PROCESS.map((item) => (
              <div
                key={item.step}
                className="relative rounded-xl border border-white/15 bg-white/[0.06] p-5"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="rounded-md bg-[#C59B43] px-2.5 py-0.5 font-mono-code text-[11px] font-bold text-[#0B1E3B]">
                    {item.code}
                  </span>
                  <span className="font-serif-display text-2xl font-bold text-white/25">
                    0{item.step}
                  </span>
                </div>
                <h4 className="font-serif-display text-lg font-bold text-white">
                  {item.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Institutional Controls & Legal Standards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {adminControls && (
            <div className="rounded-2xl border border-slate-200 bg-[#F8F6F0]/70 p-6 sm:p-7">
              <div className="flex items-center gap-3 mb-4">
                <div className="rounded-xl bg-[#0B1E3B] p-2.5 text-[#DFC07A]">
                  <ShieldAlert className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[#0D6E6E]">
                    Standard {adminControls.code}
                  </span>
                  <h3 className="font-serif-display text-xl font-bold text-[#0B1E3B]">
                    {adminControls.title}
                  </h3>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-700">
                {adminControls.content}
              </p>
              <ul className="mt-4 space-y-2">
                {adminControls.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2 text-xs font-semibold text-[#0B1E3B]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D6E6E] mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {legalStandards && (
            <div className="rounded-2xl border border-slate-200 bg-[#F8F6F0]/70 p-6 sm:p-7">
              <div className="flex items-center gap-3 mb-4">
                <div className="rounded-xl bg-[#8F1D36] p-2.5 text-white">
                  <Scale className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[#8F1D36]">
                    Standard {legalStandards.code}
                  </span>
                  <h3 className="font-serif-display text-xl font-bold text-[#0B1E3B]">
                    {legalStandards.title}
                  </h3>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-700">
                {legalStandards.content}
              </p>
              <ul className="mt-4 space-y-2">
                {legalStandards.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2 text-xs font-semibold text-[#0B1E3B]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8F1D36] mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
