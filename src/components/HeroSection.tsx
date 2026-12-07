import { ArrowRight, FileCheck2, ShieldCheck, Users } from 'lucide-react';
import {
  CHAIRMAN_INFO,
  HERO_METRICS,
  type AppendixId,
} from '../data/irlData';

interface HeroSectionProps {
  onOpenAppendix: (id: AppendixId) => void;
}

export function HeroSection({ onOpenAppendix }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="no-print relative overflow-hidden bg-[#0B1E3B] bg-kano-pattern text-white"
    >
      {/* Subtle Top Accent Bar */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0D6E6E] via-[#C59B43] to-[#8F1D36]" />

      <div className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Statesman Campaign Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#C59B43]/40 bg-[#132B52]/90 px-4 py-1.5">
              <ShieldCheck className="h-4 w-4 text-[#DFC07A]" />
              <span className="font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DFC07A]">
                Research · Intelligence · Political Analysis · Strategic Advisory
              </span>
            </div>

            <h1 className="font-serif-display text-3xl sm:text-5xl lg:text-[3.25rem] font-bold leading-[1.12] tracking-tight text-white">
              Evidence-Driven Strategy &amp; Civic Mobilisation for{' '}
              <span className="text-[#DFC07A]">Kano State.</span>
            </h1>

            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-200">
              Official public research, strategic advocacy, and grassroots consultation portal of
              the{' '}
              <strong className="text-white">Independent Research &amp; Lobby Group (IRLG)</strong>
              —advancing verifiable policy intelligence, peaceful participation, and inclusive
              dialogue across all 44 Local Government Areas and 484 electoral wards.
            </p>

            {/* Institutional Unit & Courtesy Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 backdrop-blur-xs">
                <p className="font-mono-code text-[10px] uppercase tracking-widest text-[#DFC07A]">
                  Institutional Unit
                </p>
                <p className="mt-1 text-xs sm:text-sm font-bold text-white leading-snug">
                  {CHAIRMAN_INFO.institutionalUnit}
                </p>
              </div>
              <div className="rounded-xl border border-[#C59B43]/35 bg-[#C59B43]/10 px-4 py-3 backdrop-blur-xs">
                <p className="font-mono-code text-[10px] uppercase tracking-widest text-[#DFC07A]">
                  All Appendices Courtesy Of
                </p>
                <p className="mt-1 text-sm font-bold text-white">
                  {CHAIRMAN_INFO.fullName}
                </p>
              </div>
            </div>

            {/* Primary Campaign CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#agenda"
                className="inline-flex items-center gap-2 rounded-xl bg-[#C59B43] px-6 py-3.5 text-sm font-bold text-[#0B1E3B] shadow-lg transition hover:bg-[#DFC07A]"
              >
                <span>Explore Strategic Agenda</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => onOpenAppendix('A')}
                className="inline-flex items-center gap-2 rounded-xl border border-[#DFC07A]/60 bg-white/5 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/15 cursor-pointer"
              >
                <FileCheck2 className="h-4 w-4 text-[#DFC07A]" />
                <span>View Official Appendices (A–D)</span>
              </button>
              <a
                href="#join"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-white/50 hover:text-white"
              >
                <Users className="h-4 w-4 text-[#DFC07A]" />
                <span>Join Movement</span>
              </a>
            </div>
          </div>

          {/* Right Column: Executive Showcase Card (Chairman + Official IRL Crest) */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md rounded-2xl border border-[#C59B43]/50 bg-[#132B52]/90 p-5 sm:p-6 shadow-2xl">
              {/* Top Bar with IRL Crest */}
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/15">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-16 overflow-hidden rounded-lg bg-white p-1 shadow-sm ring-1 ring-[#C59B43]/40">
                    <img
                      src={CHAIRMAN_INFO.logo}
                      alt="Official IRL Crest"
                      className="h-full w-full object-contain scale-110"
                    />
                  </div>
                  <div>
                    <p className="font-mono-code text-[10px] font-semibold uppercase tracking-[0.18em] text-[#DFC07A]">
                      Est. {CHAIRMAN_INFO.established}
                    </p>
                    <p className="text-xs font-bold text-white leading-snug">
                      Independent Research &amp; Lobby Group
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-[#0D6E6E] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                  Kano State
                </span>
              </div>

              {/* Chairman Portrait Frame */}
              <div className="mt-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-5">
                <div className="relative h-52 w-44 shrink-0 overflow-hidden rounded-xl border-2 border-[#C59B43] bg-[#0B1E3B] shadow-xl">
                  <img
                    src={CHAIRMAN_INFO.photo}
                    alt={CHAIRMAN_INFO.displayName}
                    className="h-full w-full object-cover object-[56%_16%] scale-[1.04]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#0B1E3B]/80 to-transparent" />
                </div>

                <div className="text-center sm:text-left lg:text-center xl:text-left space-y-2">
                  <span className="inline-block rounded-md bg-[#C59B43]/20 px-2.5 py-0.5 font-mono-code text-[10px] font-semibold uppercase tracking-widest text-[#DFC07A]">
                    The Chairman · IRLG
                  </span>
                  <h2 className="font-serif-display text-xl font-bold leading-snug text-white">
                    {CHAIRMAN_INFO.fullName}
                  </h2>
                  <p className="text-xs leading-relaxed text-slate-300">
                    Leading IRLG’s Research, Intelligence, Political Analysis and Strategic
                    Advisory Unit. All public Appendices on this portal are issued in courtesy of
                    the Chairman.
                  </p>
                  <div className="pt-1">
                    <a
                      href="#chairman"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#DFC07A] hover:text-white transition"
                    >
                      <span>Read Chairman’s Address</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Statewide Metrics Strip */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-white/15 bg-white/[0.06] px-5 py-4 backdrop-blur-xs transition hover:border-[#C59B43]/60"
            >
              <p className="font-serif-display text-3xl sm:text-4xl font-bold text-[#DFC07A]">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-bold text-white">{metric.label}</p>
              <p className="mt-0.5 text-xs text-slate-300">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
