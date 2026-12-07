import { useState, type FormEvent } from 'react';
import { CheckCircle2, Send, ShieldCheck } from 'lucide-react';
import {
  CHAIRMAN_INFO,
  ENGAGEMENT_TRACKS,
  KANO_SENATORIAL_ZONES,
} from '../data/irlData';

const ROLE_TYPES = [
  'Research & Policy Analyst',
  'LGA / Ward Community Liaison',
  'Civic Engagement & Mobilisation Volunteer',
  'Women Affairs Consultative Member',
  'Digital Media & Public Enlightenment Volunteer',
  'Electoral-Law Compliance Observer',
];

export function GetInvolvedSection() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [roleType, setRoleType] = useState(ROLE_TYPES[0]);
  const [zoneId, setZoneId] = useState<'central' | 'north' | 'south'>('central');
  const [lga, setLga] = useState(KANO_SENATORIAL_ZONES[0].lgas[0]);
  const [workingTrack, setWorkingTrack] = useState(ENGAGEMENT_TRACKS[0]);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const activeZone =
    KANO_SENATORIAL_ZONES.find((z) => z.id === zoneId) ??
    KANO_SENATORIAL_ZONES[0];

  const handleZoneChange = (newZone: 'central' | 'north' | 'south') => {
    setZoneId(newZone);
    const zoneObj = KANO_SENATORIAL_ZONES.find((z) => z.id === newZone);
    if (zoneObj && zoneObj.lgas.length > 0) {
      setLga(zoneObj.lgas[0]);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) {
      setErrorMsg('Please provide your full name and contact telephone number.');
      return;
    }
    setErrorMsg('');
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`IRLG-KN-${randomCode}`);
  };

  return (
    <section
      id="join"
      className="no-print bg-[#0B1E3B] bg-kano-pattern py-16 sm:py-20 text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 5 Columns: Invitation & Compliance Assurance */}
          <div className="lg:col-span-5 space-y-6">
            <span className="font-mono-code text-xs font-semibold uppercase tracking-[0.2em] text-[#DFC07A]">
              Voluntary Civic Participation
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-white leading-tight">
              Join the IRLG Research &amp; Civic Network
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              Register your interest to participate as a policy analyst, community liaison, or
              civic volunteer across Kano Central, Kano North, or Kano South, or to submit an
              authorised stakeholder inquiry.
            </p>

            <div className="rounded-2xl border border-[#C59B43]/40 bg-white/[0.06] p-5 space-y-3">
              <div className="flex items-center gap-2 text-[#DFC07A]">
                <ShieldCheck className="h-5 w-5" />
                <span className="font-mono-code text-xs font-bold uppercase tracking-wider">
                  Privacy &amp; Civic Ethics Assurance
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-200">
                Participation in IRLG’s public network is strictly voluntary and lawful. Personal
                information submitted here is handled responsibly and solely for legitimate civic
                research and stakeholder communication.
              </p>
            </div>

            <div className="flex items-center gap-3.5 rounded-xl border border-white/15 bg-white/5 p-4">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#C59B43]">
                <img
                  src={CHAIRMAN_INFO.photo}
                  alt={CHAIRMAN_INFO.displayName}
                  className="h-full w-full object-cover object-[56%_16%] scale-[1.04]"
                />
              </div>
              <div>
                <p className="font-mono-code text-[10px] uppercase tracking-wider text-[#DFC07A]">
                  Office of the Chairman
                </p>
                <p className="text-sm font-bold text-white">{CHAIRMAN_INFO.fullName}</p>
                <p className="text-xs text-slate-300">{CHAIRMAN_INFO.organization}</p>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Interactive Registration Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#C59B43]/40 bg-white p-6 sm:p-8 text-[#0B1E3B] shadow-2xl">
              {submittedRef ? (
                <div className="py-8 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#0D6E6E]/15 text-[#0D6E6E]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <span className="inline-block rounded-md bg-[#0B1E3B] px-3 py-1 font-mono-code text-xs font-bold text-[#DFC07A]">
                    Reference: {submittedRef}
                  </span>
                  <h3 className="font-serif-display text-2xl font-bold text-[#0B1E3B]">
                    Submission Recorded
                  </h3>
                  <p className="mx-auto max-w-md text-sm text-slate-600 leading-relaxed">
                    Thank you, <strong>{fullName}</strong>. Your interest for{' '}
                    <strong>{lga} LGA</strong> ({activeZone.shortName}) in the{' '}
                    <strong>{workingTrack}</strong> track has been logged for IRLG Secretariat
                    review.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setFullName('');
                      setEmail('');
                      setPhone('');
                      setNotes('');
                    }}
                    className="mt-2 rounded-xl border border-[#0B1E3B] px-5 py-2.5 text-xs font-bold text-[#0B1E3B] hover:bg-[#F8F6F0] cursor-pointer"
                  >
                    Submit Another Entry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-slate-100 pb-3">
                    <h3 className="font-serif-display text-xl font-bold text-[#0B1E3B]">
                      Stakeholder &amp; Volunteer Registration Form
                    </h3>
                    <p className="text-xs text-slate-500">
                      Select your Senatorial Zone, Local Government Area, and preferred Working
                      Track.
                    </p>
                  </div>

                  {errorMsg && (
                    <div className="rounded-lg border border-[#8F1D36]/40 bg-[#8F1D36]/10 px-4 py-2.5 text-xs font-semibold text-[#8F1D36]">
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#0B1E3B] mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Ibrahim Musa"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#C59B43] focus:outline-none focus:ring-2 focus:ring-[#C59B43]/25"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0B1E3B] mb-1">
                        Telephone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+234 800 000 0000"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#C59B43] focus:outline-none focus:ring-2 focus:ring-[#C59B43]/25"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#0B1E3B] mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#C59B43] focus:outline-none focus:ring-2 focus:ring-[#C59B43]/25"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0B1E3B] mb-1">
                        Role Category
                      </label>
                      <select
                        value={roleType}
                        onChange={(e) => setRoleType(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#C59B43] focus:outline-none"
                      >
                        {ROLE_TYPES.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#0B1E3B] mb-1">
                        Kano Senatorial Zone
                      </label>
                      <select
                        value={zoneId}
                        onChange={(e) =>
                          handleZoneChange(
                            e.target.value as 'central' | 'north' | 'south',
                          )
                        }
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#C59B43] focus:outline-none"
                      >
                        {KANO_SENATORIAL_ZONES.map((z) => (
                          <option key={z.id} value={z.id}>
                            {z.shortName} ({z.lgaCount} LGAs)
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0B1E3B] mb-1">
                        Local Government Area (LGA)
                      </label>
                      <select
                        value={lga}
                        onChange={(e) => setLga(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#C59B43] focus:outline-none"
                      >
                        {activeZone.lgas.map((l) => (
                          <option key={l} value={l}>
                            {l}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0B1E3B] mb-1">
                      Preferred Working Group / Engagement Track
                    </label>
                    <select
                      value={workingTrack}
                      onChange={(e) => setWorkingTrack(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#C59B43] focus:outline-none"
                    >
                      {ENGAGEMENT_TRACKS.map((track) => (
                        <option key={track} value={track}>
                          {track}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0B1E3B] mb-1">
                      Ward / Relevant Experience or Inquiry (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Specify your electoral ward and brief background in research, civic mobilisation, or policy advocacy..."
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#C59B43] focus:outline-none focus:ring-2 focus:ring-[#C59B43]/25"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1E3B] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#132B52] cursor-pointer"
                  >
                    <Send className="h-4 w-4 text-[#DFC07A]" />
                    <span>Submit Participation Interest</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
