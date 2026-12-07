import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ChairmanSection } from './components/ChairmanSection';
import { AboutMandateSection } from './components/AboutMandateSection';
import { StrategicAgendaSection } from './components/StrategicAgendaSection';
import { KanoZonesSection } from './components/KanoZonesSection';
import { AppendicesSection } from './components/AppendicesSection';
import { GovernanceRoadmapSection } from './components/GovernanceRoadmapSection';
import { BriefingsSection } from './components/BriefingsSection';
import { GetInvolvedSection } from './components/GetInvolvedSection';
import { Footer } from './components/Footer';
import { AppendixModal } from './components/AppendixModal';
import type { AppendixId } from './data/irlData';

export function App() {
  const [activeAppendix, setActiveAppendix] = useState<AppendixId | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F0] text-[#0B1E3B]">
      <Navbar onOpenAppendix={setActiveAppendix} />

      <main className="flex-1">
        <HeroSection onOpenAppendix={setActiveAppendix} />
        <ChairmanSection onOpenAppendix={setActiveAppendix} />
        <AboutMandateSection />
        <StrategicAgendaSection onOpenAppendix={setActiveAppendix} />
        <KanoZonesSection onOpenAppendix={setActiveAppendix} />
        <AppendicesSection onOpenAppendix={setActiveAppendix} />
        <GovernanceRoadmapSection onOpenAppendix={setActiveAppendix} />
        <BriefingsSection />
        <GetInvolvedSection />
      </main>

      <Footer onOpenAppendix={setActiveAppendix} />

      <AppendixModal
        activeAppendix={activeAppendix}
        onSelectAppendix={setActiveAppendix}
        onClose={() => setActiveAppendix(null)}
      />
    </div>
  );
}

export default App;
