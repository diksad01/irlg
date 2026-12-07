import { BookOpen, Lock, Printer } from 'lucide-react';
import {
  APPENDICES,
  CHAIRMAN_INFO,
  type AppendixId,
} from '../data/irlData';
import { CourtesyBadge } from './CourtesyBadge';

interface AppendicesSectionProps {
  onOpenAppendix: (id: AppendixId) => void;
}

export function AppendicesSection({ onOpenAppendix }: AppendicesSectionProps) {
  return (
    <section
      id="appendices"
      className="no-print bg-[#F8F6F0] py-16 sm:py-20 border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.2em] text-[#8F1D36]">
              Official Public Appendices Hub
            </span>
            <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-bold text-[#0B1E3B]">
              Public Charters, Civic Directories &amp; Engagement Appendices
            </h2>
            <p className="mt-2 text-base text-slate-600">
              All public appendices below are formally published in courtesy of Chairman{' '}
              <strong className="text-[#0B1E3B]">{CHAIRMAN_INFO.fullName}</strong>. Privileged
              internal advisory frameworks remain confidential and are not publicly hosted.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start lg:self-end rounded-xl border border-[#0B1E3B]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#0B1E3B] shadow-xs">
            <Lock className="h-4 w-4 text-[#8F1D36]" />
            <span>Internal Executive Frameworks: Confidential</span>
          </div>
        </div>

        {/* Dedicated Chairman Courtesy Banner */}
        <div className="mb-10">
          <CourtesyBadge
            variant="banner"
            actionLabel="Open Full Appendix Reader"
            onActionClick={() => onOpenAppendix('A')}
          />
        </div>

        {/* 4 Public Official Appendix Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {APPENDICES.map((appendix) => (
            <article
              key={appendix.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs transition hover:border-[#C59B43] hover:shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-lg bg-[#0B1E3B] px-3 py-1 font-mono-code text-xs font-bold tracking-wider text-[#DFC07A]">
                    {appendix.code}
                  </span>
                  <span className="font-mono-code text-[11px] font-semibold text-slate-500">
                    {appendix.classification}
                  </span>
                </div>

                <h3 className="mt-4 font-serif-display text-xl sm:text-2xl font-bold text-[#0B1E3B] leading-snug">
                  {appendix.title}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#0D6E6E]">
                  {appendix.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {appendix.summary}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 space-y-4">
                {/* Mandatory Courtesy Line with Chairman Portrait */}
                <div className="flex items-center gap-3 rounded-xl bg-[#F8F6F0] px-3.5 py-2.5 border border-[#C59B43]/30">
                  <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#C59B43]">
                    <img
                      src={CHAIRMAN_INFO.photo}
                      alt={CHAIRMAN_INFO.displayName}
                      className="h-full w-full object-cover object-[56%_16%] scale-[1.04]"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[#8F1D36]">
                      In Courtesy Of
                    </p>
                    <p className="truncate text-xs font-bold text-[#0B1E3B]">
                      {CHAIRMAN_INFO.fullName} · {CHAIRMAN_INFO.title}, IRLG
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenAppendix(appendix.id)}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1E3B] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#132B52] cursor-pointer"
                  >
                    <BookOpen className="h-4 w-4 text-[#DFC07A]" />
                    <span>Read Full {appendix.code}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenAppendix(appendix.id)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-[#0B1E3B] transition hover:border-[#C59B43] cursor-pointer"
                  >
                    <Printer className="h-4 w-4 text-slate-600" />
                    <span>Print / PDF</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
