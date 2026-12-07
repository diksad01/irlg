import { CHAIRMAN_INFO } from '../data/irlData';

interface CourtesyBadgeProps {
  variant?: 'banner' | 'compact' | 'letterhead';
  onActionClick?: () => void;
  actionLabel?: string;
}

export function CourtesyBadge({
  variant = 'compact',
  onActionClick,
  actionLabel,
}: CourtesyBadgeProps) {
  if (variant === 'letterhead') {
    return (
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl border border-[#C59B43]/40 bg-[#F8F6F0] px-4 py-3.5">
        <div className="flex items-center gap-3.5">
          <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#C59B43] bg-[#0B1E3B] shadow-sm">
            <img
              src={CHAIRMAN_INFO.photo}
              alt={CHAIRMAN_INFO.displayName}
              className="h-full w-full object-cover object-[56%_16%] scale-[1.04]"
            />
          </div>
          <div>
            <p className="font-mono-code text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8F1D36]">
              Official Appendix Courtesy Attribution
            </p>
            <p className="font-serif-display text-base font-bold text-[#0B1E3B]">
              In Courtesy of {CHAIRMAN_INFO.fullName}
            </p>
            <p className="text-xs font-medium text-slate-600">
              {CHAIRMAN_INFO.title}, {CHAIRMAN_INFO.organization}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 self-end sm:self-center rounded-lg border border-[#0B1E3B]/15 bg-white px-3 py-1.5">
          <img
            src={CHAIRMAN_INFO.logo}
            alt="IRL Crest"
            className="h-8 w-8 object-contain mix-blend-multiply"
          />
          <div className="text-left">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#0B1E3B]">
              IRL · Est. {CHAIRMAN_INFO.established}
            </p>
            <p className="text-[10px] text-slate-500">Verified Public Issuance</p>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'banner') {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-[#C59B43]/50 bg-gradient-to-r from-[#0B1E3B] via-[#132B52] to-[#0B1E3B] p-6 sm:p-8 text-white shadow-xl">
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#C59B43]/15 blur-2xl" />
        <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-[#C59B43] bg-[#0B1E3B] shadow-lg">
              <img
                src={CHAIRMAN_INFO.photo}
                alt={CHAIRMAN_INFO.displayName}
                className="h-full w-full object-cover object-[56%_16%] scale-[1.04]"
              />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B43]/50 bg-[#C59B43]/15 px-3 py-1 font-mono-code text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DFC07A]">
                All Appendices in Courtesy Of
              </span>
              <h3 className="mt-2 font-serif-display text-xl sm:text-2xl font-bold tracking-wide text-white">
                {CHAIRMAN_INFO.fullName}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-[#DFC07A]">
                {CHAIRMAN_INFO.title} · {CHAIRMAN_INFO.organization}
              </p>
              <p className="mt-2 max-w-2xl text-xs sm:text-sm leading-relaxed text-slate-300">
                Every public Appendix, Civic Reference Directory, Ethics Code, and Consultation
                Protocol published below is formally issued courtesy of the Office of the Chairman.
              </p>
            </div>
          </div>
          {onActionClick && actionLabel && (
            <button
              type="button"
              onClick={onActionClick}
              className="shrink-0 rounded-xl bg-[#C59B43] px-5 py-3 text-sm font-bold text-[#0B1E3B] shadow-md transition hover:bg-[#DFC07A] focus:outline-none focus:ring-2 focus:ring-[#DFC07A] cursor-pointer"
            >
              {actionLabel}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-3 rounded-xl border border-[#C59B43]/40 bg-white px-3.5 py-2 shadow-sm">
      <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#C59B43]">
        <img
          src={CHAIRMAN_INFO.photo}
          alt={CHAIRMAN_INFO.displayName}
          className="h-full w-full object-cover object-[56%_16%] scale-[1.04]"
        />
      </div>
      <div className="text-left">
        <p className="font-mono-code text-[10px] font-semibold uppercase tracking-wider text-[#8F1D36]">
          Courtesy of {CHAIRMAN_INFO.displayName}
        </p>
        <p className="text-[11px] font-medium text-slate-600">
          {CHAIRMAN_INFO.title}, {CHAIRMAN_INFO.acronym}
        </p>
      </div>
    </div>
  );
}
