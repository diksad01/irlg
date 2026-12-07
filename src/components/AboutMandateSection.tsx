import { Compass, Landmark, ShieldCheck, BarChart2 } from 'lucide-react';
import { CHAIRMAN_INFO, CORE_PILLARS } from '../data/irlData';

const PILLAR_ICONS = {
  'research-intelligence': BarChart2,
  'strategic-lobbying': Landmark,
  'institutional-governance': Compass,
  'lawful-mobilisation': ShieldCheck,
};

const ACCENT_CLASSES = {
  navy: 'border-t-[#0B1E3B] text-[#0B1E3B]',
  teal: 'border-t-[#0D6E6E] text-[#0D6E6E]',
  gold: 'border-t-[#C59B43] text-[#9A7422]',
  crimson: 'border-t-[#8F1D36] text-[#8F1D36]',
};

export function AboutMandateSection() {
  return (
    <section id="about" className="no-print bg-white py-16 sm:py-20 border-b border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.2em] text-[#0D6E6E]">
              Institutional Mandate · Est. {CHAIRMAN_INFO.established}
            </span>
            <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-bold text-[#0B1E3B]">
              About the Independent Research &amp; Lobby Group (IRLG)
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Operating through its{' '}
              <strong className="text-[#0B1E3B]">{CHAIRMAN_INFO.institutionalUnit}</strong>, IRLG
              provides rigorous political analysis, civic advocacy, and structured research support
              across Kano State.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F8F6F0] px-4 py-3 shrink-0">
            <img
              src={CHAIRMAN_INFO.logo}
              alt="IRL Logo"
              className="h-12 w-16 object-contain mix-blend-multiply"
            />
            <div>
              <p className="text-xs font-bold text-[#0B1E3B]">IRL · Est. {CHAIRMAN_INFO.established}</p>
              <p className="text-[11px] text-slate-600">Independent Advisory &amp; Intelligence</p>
            </div>
          </div>
        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id as keyof typeof PILLAR_ICONS] ?? Compass;
            const accent = ACCENT_CLASSES[pillar.accentColor];

            return (
              <div
                key={pillar.id}
                className={`group rounded-2xl border border-slate-200 border-t-4 ${accent.split(' ')[0]} bg-white p-6 shadow-xs transition duration-200 hover:-translate-y-1 hover:shadow-lg`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="rounded-xl bg-[#F8F6F0] p-3">
                    <Icon className={`h-6 w-6 ${accent.split(' ')[1]}`} />
                  </div>
                  <span className="font-mono-code text-xs font-bold text-slate-400">
                    {pillar.number}
                  </span>
                </div>
                <p className="font-mono-code text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {pillar.subtitle}
                </p>
                <h3 className="mt-1 font-serif-display text-xl font-bold text-[#0B1E3B]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
