import { useMemo, useState } from 'react';
import { MapPin, Search, Compass, FileSpreadsheet } from 'lucide-react';
import { KANO_SENATORIAL_ZONES, type AppendixId } from '../data/irlData';

interface KanoZonesSectionProps {
  onOpenAppendix: (id: AppendixId) => void;
}

type ZoneFilter = 'all' | 'central' | 'north' | 'south';

export function KanoZonesSection({ onOpenAppendix }: KanoZonesSectionProps) {
  const [selectedZone, setSelectedZone] = useState<ZoneFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredZones = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return KANO_SENATORIAL_ZONES.filter(
      (zone) => selectedZone === 'all' || zone.id === selectedZone,
    )
      .map((zone) => ({
        ...zone,
        matchedLgas: zone.lgas.filter((lga) =>
          lga.toLowerCase().includes(query),
        ),
      }))
      .filter((zone) => zone.matchedLgas.length > 0 || query === '');
  }, [selectedZone, searchQuery]);

  const totalDisplayed = filteredZones.reduce(
    (sum, z) => sum + z.matchedLgas.length,
    0,
  );

  return (
    <section id="kano-zones" className="no-print bg-white py-16 sm:py-20 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.2em] text-[#0D6E6E]">
              Statewide Territorial Coverage · 3 Zones · 44 LGAs · 484 Wards
            </span>
            <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-bold text-[#0B1E3B]">
              Kano State Senatorial Zones &amp; 44-LGA Civic Explorer
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Explore all 44 Local Government Areas across Kano Central (15), Kano North (13), and
              Kano South (16) covered by IRLG’s public research and community consultation network.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenAppendix('B')}
            className="inline-flex items-center gap-2 self-start lg:self-end rounded-xl bg-[#0B1E3B] px-5 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#132B52] cursor-pointer"
          >
            <FileSpreadsheet className="h-4 w-4 text-[#DFC07A]" />
            <span>Open Appendix B: Full 44-LGA Directory</span>
          </button>
        </div>

        {/* Filter Controls */}
        <div className="mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-[#F8F6F0] p-4">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all' as const, label: 'All 44 LGAs' },
              { id: 'central' as const, label: 'Kano Central (15)' },
              { id: 'north' as const, label: 'Kano North (13)' },
              { id: 'south' as const, label: 'Kano South (16)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedZone(tab.id)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
                  selectedZone === tab.id
                    ? 'bg-[#0B1E3B] text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-[#C59B43]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative min-w-[260px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search any Kano LGA (e.g. Gwarzo, Tarauni, Wudil)..."
              aria-label="Search Kano State Local Government Area"
              className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-4 text-sm text-[#0B1E3B] placeholder:text-slate-400 focus:border-[#C59B43] focus:outline-none focus:ring-2 focus:ring-[#C59B43]/25"
            />
          </div>
        </div>

        <p className="mb-6 text-xs font-semibold text-slate-500">
          Showing <span className="text-[#0B1E3B] font-bold">{totalDisplayed}</span> of 44 Kano
          State Local Government Areas
        </p>

        {/* Zone Cards */}
        {filteredZones.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
            <p className="text-sm font-semibold text-slate-600">
              No Local Government Area matched "{searchQuery}". Try clearing your filter.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredZones.map((zone) => (
              <div
                key={zone.id}
                className={`rounded-2xl border border-slate-200 border-l-4 ${zone.borderColor} bg-white p-6 shadow-xs`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-100">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-serif-display text-2xl font-bold text-[#0B1E3B]">
                        {zone.name}
                      </h3>
                      <span
                        className={`rounded-full px-3 py-0.5 font-mono-code text-[11px] font-bold ${zone.badgeColor}`}
                      >
                        {zone.lgaCount} LGAs
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-slate-600">{zone.description}</p>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-[#C59B43]/40 bg-[#F8F6F0] px-4 py-2.5 shrink-0">
                    <Compass className="h-5 w-5 text-[#0D6E6E]" />
                    <div>
                      <p className="font-mono-code text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        Senatorial Profile
                      </p>
                      <p className="text-sm font-bold text-[#0B1E3B]">{zone.focusTag}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {zone.matchedLgas.map((lga, idx) => (
                    <div
                      key={lga}
                      className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-[#F8F6F0]/60 px-3.5 py-2.5 transition hover:border-[#C59B43] hover:bg-white"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C59B43]" />
                        <span className="truncate text-xs sm:text-sm font-bold text-[#0B1E3B]">
                          {lga}
                        </span>
                      </div>
                      <span className="font-mono-code text-[10px] text-slate-400">
                        #{String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
