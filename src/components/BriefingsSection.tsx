import { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, X } from 'lucide-react';
import {
  CHAIRMAN_INFO,
  STRATEGIC_BRIEFINGS,
  type StrategicBriefing,
} from '../data/irlData';

export function BriefingsSection() {
  const [selectedBriefing, setSelectedBriefing] = useState<StrategicBriefing | null>(
    null,
  );

  return (
    <section
      id="briefings"
      className="no-print bg-[#F8F6F0] py-16 sm:py-20 border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.2em] text-[#8F1D36]">
            Media Centre &amp; Policy Intelligence
          </span>
          <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-bold text-[#0B1E3B]">
            Research &amp; Strategic Briefings
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Analytical briefs prepared by IRLG’s Research, Intelligence, Political Analysis and
            Strategic Advisory Unit on Kano State electoral architecture and governance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {STRATEGIC_BRIEFINGS.map((brief) => (
            <article
              key={brief.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-[#C59B43] hover:shadow-md"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-[#0D6E6E]/10 px-2.5 py-1 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[#0D6E6E]">
                    {brief.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                    <Clock className="h-3.5 w-3.5" />
                    {brief.readTime}
                  </span>
                </div>

                <h3 className="mt-4 font-serif-display text-xl font-bold text-[#0B1E3B] leading-snug">
                  {brief.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {brief.excerpt}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="font-mono-code text-[11px] font-semibold text-slate-500">
                  {brief.dateLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedBriefing(brief)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1E3B] hover:text-[#8F1D36] transition cursor-pointer"
                >
                  <span>Read Full Brief</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Briefing Reader Modal */}
      {selectedBriefing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1E3B]/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#C59B43]/50 bg-white p-6 sm:p-8 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <span className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[#0D6E6E]">
                  {selectedBriefing.tag} · {selectedBriefing.dateLabel}
                </span>
                <h3 className="mt-1 font-serif-display text-2xl font-bold text-[#0B1E3B] leading-snug">
                  {selectedBriefing.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBriefing(null)}
                className="rounded-lg bg-slate-100 p-2 text-slate-700 hover:bg-slate-200 cursor-pointer"
                aria-label="Close briefing"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-slate-700">
              {selectedBriefing.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-[#C59B43]/40 bg-[#F8F6F0] p-4 space-y-2.5">
              <p className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[#8F1D36]">
                Key Strategic Takeaways
              </p>
              {selectedBriefing.keyTakeaways.map((tk) => (
                <div key={tk} className="flex items-start gap-2 text-xs sm:text-sm text-[#0B1E3B]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D6E6E] mt-0.5" />
                  <span>{tk}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3 text-xs text-slate-500">
              <span>Courtesy of {CHAIRMAN_INFO.displayName} · Chairman, IRLG</span>
              <button
                type="button"
                onClick={() => setSelectedBriefing(null)}
                className="rounded-lg bg-[#0B1E3B] px-4 py-2 font-bold text-white hover:bg-[#132B52] cursor-pointer"
              >
                Close Brief
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
