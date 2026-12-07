import { Lock, ArrowRight, CheckCircle2, Shield } from 'lucide-react';
import { STRATEGIC_AGENDA, type AppendixId } from '../data/irlData';
import { CourtesyBadge } from './CourtesyBadge';

interface StrategicAgendaSectionProps {
  onOpenAppendix: (id: AppendixId) => void;
}

export function StrategicAgendaSection({
  onOpenAppendix,
}: StrategicAgendaSectionProps) {
  const publicItems = STRATEGIC_AGENDA.filter((item) => !item.isRestricted);
  const restrictedItem = STRATEGIC_AGENDA.find((item) => item.isRestricted);

  return (
    <section
      id="agenda"
      className="no-print bg-[#F8F6F0] py-16 sm:py-20 border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Band */}
        <div className="rounded-t-2xl bg-[#0B1E3B] px-6 py-8 sm:px-10 text-white">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <span className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFC07A]">
                Public Advocacy &amp; Strategic Priorities · Kano State
              </span>
              <h2 className="mt-2 font-serif-display text-2xl sm:text-4xl font-bold text-white">
                Strategic Agenda &amp; Civic Action Pillars
              </h2>
              <p className="mt-1.5 text-sm text-slate-300 max-w-3xl">
                Our public programme across Kano’s 44 Local Government Areas and 484 wards—driven
                by empirical research, community consultation, and strict electoral-law compliance.
              </p>
            </div>
            <CourtesyBadge variant="compact" />
          </div>
        </div>

        {/* Public Agenda Grid + Restricted Notice */}
        <div className="rounded-b-2xl border border-t-0 border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {publicItems.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8F6F0]/60 p-6 transition hover:border-[#C59B43] hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-[#0B1E3B] px-2.5 py-1 font-mono-code text-[10px] font-bold tracking-wider text-[#DFC07A]">
                      {item.code}
                    </span>
                    <span className="font-mono-code text-[10px] font-semibold uppercase tracking-wider text-[#0D6E6E]">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif-display text-xl font-bold text-[#0B1E3B] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.summary}
                  </p>
                </div>

                <ul className="mt-5 pt-4 border-t border-slate-200/80 space-y-2">
                  {item.deliverables.map((del) => (
                    <li
                      key={del}
                      className="flex items-start gap-2 text-xs font-semibold text-[#0B1E3B]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0D6E6E] mt-0.5" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}

            {/* Quick CTA Card to Public Charter Appendix A */}
            <article className="flex flex-col justify-between rounded-2xl border-2 border-[#C59B43]/60 bg-gradient-to-br from-[#0B1E3B] to-[#132B52] p-6 text-white shadow-md">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-[#C59B43] px-2.5 py-1 font-mono-code text-[10px] font-bold tracking-wider text-[#0B1E3B]">
                    CHARTER
                  </span>
                  <Shield className="h-5 w-5 text-[#DFC07A]" />
                </div>
                <h3 className="mt-4 font-serif-display text-xl font-bold text-white leading-snug">
                  Inspect IRLG’s Public Charter &amp; Mandate
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  Read Appendix A for the complete public institutional charter, research scope,
                  and advisory ethics issued in courtesy of the Chairman.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenAppendix('A')}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#C59B43] px-4 py-3 text-xs font-bold text-[#0B1E3B] transition hover:bg-[#DFC07A] cursor-pointer"
              >
                <span>Open Appendix A</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </article>
          </div>

          {/* Dignified Restricted Executive Advisory Boundary */}
          {restrictedItem && (
            <div className="rounded-2xl border border-[#8F1D36]/30 bg-[#F8F6F0] p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-[#8F1D36] p-3 text-white shrink-0">
                  <Lock className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-code text-[10px] font-bold uppercase tracking-widest text-[#8F1D36]">
                      {restrictedItem.code} · {restrictedItem.tag}
                    </span>
                  </div>
                  <h3 className="mt-1 font-serif-display text-lg font-bold text-[#0B1E3B]">
                    {restrictedItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 max-w-3xl">
                    {restrictedItem.summary}
                  </p>
                </div>
              </div>
              <a
                href="#join"
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl border border-[#0B1E3B] bg-white px-5 py-2.5 text-xs font-bold text-[#0B1E3B] transition hover:bg-[#0B1E3B] hover:text-white"
              >
                <span>Submit Authorised Inquiry</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
