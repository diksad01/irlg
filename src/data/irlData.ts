export type AppendixId = 'A' | 'B' | 'C' | 'D';

export interface ChairmanInfo {
  fullName: string;
  displayName: string;
  title: string;
  organization: string;
  acronym: string;
  institutionalUnit: string;
  courtesyLabel: string;
  photo: string;
  logo: string;
  established: string;
  greeting: string;
  subtitle: string;
  messageParagraphs: string[];
  attestationNote: string;
}

export interface HeroMetric {
  value: string;
  label: string;
  detail: string;
}

export interface CorePillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  accentColor: 'navy' | 'teal' | 'gold' | 'crimson';
}

export interface StrategicAgendaItem {
  id: string;
  code: string;
  title: string;
  tag: string;
  summary: string;
  deliverables: string[];
  isRestricted?: boolean;
}

export interface GovernanceStandard {
  code: string;
  title: string;
  content: string;
  highlights: string[];
}

export interface EngagementStep {
  step: number;
  code: string;
  title: string;
  description: string;
}

export interface SenatorialZone {
  id: 'central' | 'north' | 'south';
  name: string;
  shortName: string;
  focusTag: string;
  lgaCount: number;
  badgeColor: string;
  borderColor: string;
  description: string;
  lgas: string[];
}

export interface AppendixMeta {
  id: AppendixId;
  code: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  summary: string;
  classification: string;
  courtesyAttribution: string;
}

export interface StrategicBriefing {
  id: string;
  tag: string;
  dateLabel: string;
  readTime: string;
  title: string;
  excerpt: string;
  authorLine: string;
  paragraphs: string[];
  keyTakeaways: string[];
}

export const CHAIRMAN_INFO: ChairmanInfo = {
  fullName: 'MOHD LAWAL I.M. GIWA GETSO',
  displayName: 'Mohd Lawal I.M. Giwa Getso',
  title: 'The Chairman',
  organization: 'Independent Research & Lobby Group (IRLG)',
  acronym: 'IRLG',
  institutionalUnit:
    'Research, Intelligence, Political Analysis and Strategic Advisory Unit',
  courtesyLabel:
    'Courtesy of Mohd Lawal I.M. Giwa Getso — The Chairman, Independent Research & Lobby Group (IRLG)',
  photo: './images/chairman-giwa-getso.jpg',
  logo: './images/irl-logo.jpg',
  established: '2024',
  greeting: 'Salaam.',
  subtitle: 'Chairman’s Welcome & Public Mandate Address',
  messageParagraphs: [
    'On behalf of the Independent Research & Lobby Group (IRLG), I welcome community leaders, policy researchers, stakeholders, and citizens of Kano State to our official public research, policy advocacy, and civic mobilisation portal.',
    'Established in 2024, IRLG operates through its dedicated Research, Intelligence, Political Analysis and Strategic Advisory Unit to replace ad-hoc guesswork with verifiable data, institutional discipline, and lawful civic participation across all 44 Local Government Areas and 484 electoral wards of Kano State.',
    'In keeping with our commitment to transparent public engagement while safeguarding privileged executive advisory documents, all public Official Appendices (Appendices A–D) published on this portal are formally issued in courtesy of my office as Chairman of the Independent Research & Lobby Group.',
  ],
  attestationNote:
    'All public Official Appendices (Appendices A–D), civic reference directories, and engagement protocols on this portal are issued courtesy of Mohd Lawal I.M. Giwa Getso, The Chairman, Independent Research & Lobby Group (IRLG). Privileged internal advisory frameworks remain confidential and restricted to authorised principals.',
};

export const HERO_METRICS: HeroMetric[] = [
  {
    value: '44',
    label: 'Local Government Areas',
    detail: 'Complete Kano State Footprint',
  },
  {
    value: '484',
    label: 'INEC Electoral Wards',
    detail: 'Grassroots Research Coverage',
  },
  {
    value: '3',
    label: 'Senatorial Zones',
    detail: 'Central, North & South',
  },
  {
    value: '2024',
    label: 'Year Established',
    detail: 'Independent Advisory Institution',
  },
];

export const CORE_PILLARS: CorePillar[] = [
  {
    id: 'research-intelligence',
    number: '01',
    title: 'Political Research & Intelligence',
    subtitle: 'Evidence-Based Field Analysis',
    description:
      'Preparation of verified research briefs, constituency assessments, and documentary records to inform policy positions and strategic decision-making.',
    accentColor: 'navy',
  },
  {
    id: 'strategic-lobbying',
    number: '02',
    title: 'Strategic Policy & Stakeholder Advisory',
    subtitle: 'Institutional Consensus Building',
    description:
      'Structured high-level consultation and issue-based advocacy bridging grassroots priorities across Kano State with federal and state development agendas.',
    accentColor: 'teal',
  },
  {
    id: 'institutional-governance',
    number: '03',
    title: 'Institutional Governance & Accountability',
    subtitle: 'Documented Civic Standards',
    description:
      'Promoting transparent public administration, ethical standards, verifiable record-keeping, and disciplined stakeholder engagement across civic initiatives.',
    accentColor: 'gold',
  },
  {
    id: 'lawful-mobilisation',
    number: '04',
    title: 'Lawful Grassroots Mobilisation',
    subtitle: 'Voluntary Civic Participation',
    description:
      'Coordinating peaceful, transparent, and inclusive public outreach across all 44 LGAs and 484 wards in strict compliance with Nigerian laws and electoral regulations.',
    accentColor: 'crimson',
  },
];

export const STRATEGIC_AGENDA: StrategicAgendaItem[] = [
  {
    id: 'agenda-policy-research',
    code: 'AGENDA 01',
    tag: 'Policy Intelligence',
    title: 'Evidence-Based Governance & Policy Research',
    summary:
      'Producing objective socioeconomic studies, constituency needs assessments, and verified policy briefs tailored to Kano State priorities.',
    deliverables: [
      'Data verification & documentary integrity checks',
      'Constituency impact & development tracking',
      'Sectoral policy memorandums for public institutions',
    ],
  },
  {
    id: 'agenda-44-lga-listening',
    code: 'AGENDA 02',
    tag: 'Field Outreach',
    title: 'Grassroots & Constituency Consultation (44 LGAs)',
    summary:
      'Facilitating structured community town halls and ward-level listening sessions across Kano Central, Kano North, and Kano South.',
    deliverables: [
      'Community priority logs across 44 LGAs',
      'Direct feedback relays from 484 wards',
      'Periodic civic sentiment reporting',
    ],
  },
  {
    id: 'agenda-women-inclusion',
    code: 'AGENDA 03',
    tag: 'Inclusive Participation',
    title: 'Women Participation & Inclusive Dialogue',
    summary:
      'Ensuring women’s associations, professionals, and community leaders have structured channels to articulate priorities and participate meaningfully.',
    deliverables: [
      'Consultative forums for women stakeholders',
      'Equitable representation in civic dialogues',
      'Escalation of community welfare priorities',
    ],
  },
  {
    id: 'agenda-youth-civic',
    code: 'AGENDA 04',
    tag: 'Civic Enlightenment',
    title: 'Youth Empowerment & Civic Enlightenment',
    summary:
      'Engaging young citizens, students, and digital communities through constructive policy education, leadership mentorship, and factual public communication.',
    deliverables: [
      'Responsible digital media & public information',
      'Youth policy literacy & civic workshops',
      'Issue-based constructive engagement',
    ],
  },
  {
    id: 'agenda-electoral-law',
    code: 'AGENDA 05',
    tag: 'Legal & Civic Ethics',
    title: 'Electoral-Law Awareness & Peaceful Participation',
    summary:
      'Promoting peaceful, voluntary civic participation that respects Nigerian laws, INEC regulations, and citizens’ freedom of political choice.',
    deliverables: [
      'Compliance awareness & civic education',
      'Zero-coercion voluntary engagement pledge',
      'Responsible handling of civic records & data',
    ],
  },
  {
    id: 'agenda-restricted-advisory',
    code: 'RESTRICTED',
    tag: 'Confidential Briefing',
    title: 'Confidential Executive Advisory (By Authorisation Only)',
    summary:
      'Internal institutional architectures, leadership briefs, and privileged campaign frameworks are non-public working documents restricted exclusively to authorised principals.',
    deliverables: [
      'Not published on public web channels',
      'Cleared through the Office of the Chairman',
      'Available strictly upon formal authorisation',
    ],
    isRestricted: true,
  },
];

export const GOVERNANCE_STANDARDS: GovernanceStandard[] = [
  {
    code: 'C',
    title: 'Institutional Controls & Accountability',
    content:
      'IRLG maintains written terms of reference, approved research and outreach work plans, meeting records, a verified stakeholder directory, transparent resource controls, and a central log of official public communications.',
    highlights: [
      'Written terms of reference & approved civic work plans',
      'Verified central records & official communications log',
      'Clear functional accountability across public engagements',
    ],
  },
  {
    code: 'D',
    title: 'Legal, Ethical & Civic Standards',
    content:
      "All activities comply strictly with applicable Nigerian laws and INEC electoral regulations. Public engagement remains peaceful, voluntary, transparent, and respectful of citizens' freedom to make independent political choices. Personal data is handled responsibly and solely for legitimate administrative purposes.",
    highlights: [
      'Strict compliance with Nigerian laws & INEC regulations',
      'Peaceful, voluntary, and transparent public outreach',
      'Responsible stewardship of personal data & records',
    ],
  },
];

export const ENGAGEMENT_PROCESS: EngagementStep[] = [
  {
    step: 1,
    code: 'PHASE 01',
    title: 'Field Listening',
    description:
      'Gather verified community feedback and policy concerns across Kano’s 44 LGAs and 484 wards.',
  },
  {
    step: 2,
    code: 'PHASE 02',
    title: 'Research & Verification',
    description:
      'Cross-check data, review legal/regulatory compliance, and prepare evidence-based briefs.',
  },
  {
    step: 3,
    code: 'PHASE 03',
    title: 'Stakeholder Consultation',
    description:
      'Convene inclusive consultations with elders, women’s groups, youth networks, and professionals.',
  },
  {
    step: 4,
    code: 'PHASE 04',
    title: 'Policy Advocacy',
    description:
      'Present validated memorandums and public reports in courtesy of the Chairman’s office.',
  },
];

export const KANO_SENATORIAL_ZONES: SenatorialZone[] = [
  {
    id: 'central',
    name: 'Kano Central Senatorial Zone',
    shortName: 'Kano Central',
    focusTag: 'Metropolitan & Commercial Hub',
    lgaCount: 15,
    badgeColor: 'bg-[#0B1E3B] text-white',
    borderColor: 'border-[#0B1E3B]',
    description:
      'Encompasses the metropolitan core and surrounding suburban and agricultural Local Government Areas across 15 LGAs.',
    lgas: [
      'Dala',
      'Dawakin Kudu',
      'Fagge',
      'Garun Mallam',
      'Gezawa',
      'Gwale',
      'Kano Municipal',
      'Kumbotso',
      'Kura',
      'Madobi',
      'Minjibir',
      'Nasarawa',
      'Tarauni',
      'Ungogo',
      'Warawa',
    ],
  },
  {
    id: 'north',
    name: 'Kano North Senatorial Zone',
    shortName: 'Kano North',
    focusTag: 'Northern Heritage & Agricultural Corridor',
    lgaCount: 13,
    badgeColor: 'bg-[#0D6E6E] text-white',
    borderColor: 'border-[#0D6E6E]',
    description:
      'Covers the northern and northwestern corridors of Kano State across 13 Local Government Areas.',
    lgas: [
      'Bagwai',
      'Bichi',
      'Dambatta',
      'Dawakin Tofa',
      'Gabasawa',
      'Gwarzo',
      'Kabo',
      'Kunchi',
      'Makoda',
      'Rimin Gado',
      'Shanono',
      'Tofa',
      'Tsanyawa',
    ],
  },
  {
    id: 'south',
    name: 'Kano South Senatorial Zone',
    shortName: 'Kano South',
    focusTag: 'Southern Heartland & Rural Economy',
    lgaCount: 16,
    badgeColor: 'bg-[#8F1D36] text-white',
    borderColor: 'border-[#8F1D36]',
    description:
      'Spans the southern and southeastern districts of Kano State across 16 Local Government Areas.',
    lgas: [
      'Ajingi',
      'Albasu',
      'Bebeji',
      'Bunkure',
      'Doguwa',
      'Garko',
      'Gaya',
      'Karaye',
      'Kibiya',
      'Kiru',
      'Rano',
      'Rogo',
      'Sumaila',
      'Takai',
      'Tudun Wada',
      'Wudil',
    ],
  },
];

export const ALL_KANO_LGAS: string[] = KANO_SENATORIAL_ZONES.flatMap(
  (zone) => zone.lgas,
);

export const ENGAGEMENT_TRACKS: string[] = [
  'Research & Political Analysis',
  'Policy Advocacy & Public Affairs',
  'Grassroots & Community Consultation',
  'Women & Youth Civic Inclusion',
  'Digital Communications & Public Enlightenment',
  'Legal & Electoral-Law Compliance Monitoring',
];

export const APPENDICES: AppendixMeta[] = [
  {
    id: 'A',
    code: 'APPENDIX A',
    title: 'IRLG Institutional Charter, Mandate & Strategic Advisory Scope',
    shortTitle: 'Institutional Charter & Scope',
    subtitle: 'Public Mission, Research Pillars & Confidentiality Boundary',
    summary:
      'Defines the founding mandate of the Independent Research & Lobby Group (Est. 2024), its public advisory pillars, and the strict confidentiality governing internal executive working documents.',
    classification: 'Public Charter Document',
    courtesyAttribution:
      'Issued in Courtesy of MOHD LAWAL I.M. GIWA GETSO — The Chairman, Independent Research & Lobby Group (IRLG)',
  },
  {
    id: 'B',
    code: 'APPENDIX B',
    title: 'Kano State 3 Senatorial Zones, 44 LGAs & 484 Wards Civic Reference Directory',
    shortTitle: '44 LGAs Civic Directory',
    subtitle: 'Complete Statewide Geographical & Senatorial Delineation',
    summary:
      'Verified public INEC geographical reference schedule mapping all 44 Kano Local Government Areas across Kano Central (15), Kano North (13), and Kano South (16) for civic research and outreach.',
    classification: 'Public Territorial Reference',
    courtesyAttribution:
      'Issued in Courtesy of MOHD LAWAL I.M. GIWA GETSO — The Chairman, Independent Research & Lobby Group (IRLG)',
  },
  {
    id: 'C',
    code: 'APPENDIX C',
    title: 'Electoral-Law Compliance, Civic Ethics & Peaceful Engagement Standards',
    shortTitle: 'Compliance & Civic Ethics',
    subtitle: 'Legal Discipline, Voluntary Participation & Data Protection',
    summary:
      'Establishes IRLG’s binding institutional commitments to Nigerian electoral law, peaceful voluntary public engagement, respect for independent voter choice, and responsible data handling.',
    classification: 'Public Governance Code',
    courtesyAttribution:
      'Issued in Courtesy of MOHD LAWAL I.M. GIWA GETSO — The Chairman, Independent Research & Lobby Group (IRLG)',
  },
  {
    id: 'D',
    code: 'APPENDIX D',
    title: 'Public Research, Memorandum Submission & Stakeholder Consultation Protocol',
    shortTitle: 'Stakeholder Consultation Protocol',
    subtitle: 'How Citizens, Women Groups & Communities Engage IRLG',
    summary:
      'Step-by-step protocol enabling community leaders, civil society groups, women and youth associations, and policy analysts across Kano State to submit field memorandums and research inputs.',
    classification: 'Public Participation Guide',
    courtesyAttribution:
      'Issued in Courtesy of MOHD LAWAL I.M. GIWA GETSO — The Chairman, Independent Research & Lobby Group (IRLG)',
  },
];

export const STRATEGIC_BRIEFINGS: StrategicBriefing[] = [
  {
    id: 'briefing-44-lgas',
    tag: 'Civic Research',
    dateLabel: 'IRLG Public Brief · 01',
    readTime: '3 min read',
    title:
      'Mapping Development & Civic Priorities Across Kano’s 44 LGAs and 484 Electoral Wards',
    excerpt:
      'Why structured, ward-by-ward field listening across Kano Central, Kano North, and Kano South is essential for credible public policy advocacy.',
    authorLine:
      'Prepared by IRLG Research, Intelligence, Political Analysis & Strategic Advisory Unit',
    paragraphs: [
      'Kano State comprises 44 Local Government Areas and 484 INEC Registration Areas (wards)—the highest LGA count of any state in the Federal Republic of Nigeria. Effective public advocacy at this scale requires disciplined research rather than assumptions.',
      'Through its Research, Intelligence, Political Analysis and Strategic Advisory Unit, the Independent Research & Lobby Group (IRLG) organises public consultation data across three Senatorial Zones: Kano Central (15 LGAs), Kano North (13 LGAs), and Kano South (16 LGAs).',
      'By documenting ward-level community needs—spanning agriculture, water infrastructure, education, commerce, and local governance—IRLG equips civic leaders and decision-makers with verifiable evidence.',
    ],
    keyTakeaways: [
      '15 Kano Central LGAs, 13 Kano North LGAs, and 16 Kano South LGAs covered systematically.',
      'Field listening translates local community priorities into structured policy briefs.',
      'Public reference schedules are available in Appendix B, courtesy of Chairman Mohd Lawal I.M. Giwa Getso.',
    ],
  },
  {
    id: 'briefing-institutional-trust',
    tag: 'Institutional Ethics',
    dateLabel: 'IRLG Public Brief · 02',
    readTime: '4 min read',
    title:
      'Evidence Before Rhetoric: Raising the Standard of Political Research & Strategic Lobbying',
    excerpt:
      'How independent documentary verification, ethical advocacy, and clear confidentiality boundaries strengthen democratic governance.',
    authorLine:
      'Courtesy of Mohd Lawal I.M. Giwa Getso — The Chairman, Independent Research & Lobby Group',
    paragraphs: [
      'Founded in 2024, the Independent Research & Lobby Group (IRLG) was established to bring think-tank discipline to political analysis and strategic public advocacy in Nigeria.',
      'Our work separates public civic education—which belongs openly to every citizen—from privileged executive and strategic advisory memorandums prepared confidentially for authorised principals.',
      'Every public appendix issued by IRLG carries clear provenance under the courtesy of Chairman Mohd Lawal I.M. Giwa Getso to guarantee institutional transparency and accountability.',
    ],
    keyTakeaways: [
      'Public research and civic standards are shared openly for stakeholder scrutiny.',
      'Privileged internal advisory frameworks remain strictly confidential.',
      'All public appendices are formally issued in courtesy of the Office of the Chairman.',
    ],
  },
  {
    id: 'briefing-women-civic',
    tag: 'Compliance & Inclusion',
    dateLabel: 'IRLG Public Brief · 03',
    readTime: '3 min read',
    title:
      'Women Inclusion, Youth Consultation & Peaceful Participation Under Nigerian Electoral Law',
    excerpt:
      'Embedding inclusive dialogue and strict compliance with Nigerian laws and INEC regulations into every community outreach programme.',
    authorLine:
      'Prepared by IRLG Research, Intelligence, Political Analysis & Strategic Advisory Unit',
    paragraphs: [
      'Durable political consensus in Kano State depends on respectful, meaningful engagement with women’s organisations, youth networks, and community elders.',
      'IRLG’s civic engagement framework places strict adherence to applicable Nigerian laws and INEC electoral regulations at the centre of all outreach activities.',
      'Public engagement must remain peaceful, voluntary, transparent, and respectful of citizens’ constitutional freedom to make independent political choices, while personal data is safeguarded strictly for legitimate administrative use.',
    ],
    keyTakeaways: [
      'Dedicated channels for women and youth policy consultations.',
      'Zero tolerance for coercion: outreach remains peaceful, lawful, and voluntary.',
      'Strict adherence to personal data protection and record integrity.',
    ],
  },
  {
    id: 'briefing-stakeholder-memorandums',
    tag: 'Public Participation',
    dateLabel: 'IRLG Public Brief · 04',
    readTime: '3 min read',
    title:
      'How Community Groups & Policy Analysts Can Submit Constituency Memorandums to IRLG',
    excerpt:
      'Opening structured pathways for citizens across all 44 LGAs to contribute verifiable facts, research inputs, and local priorities.',
    authorLine:
      'Prepared by IRLG Research, Intelligence, Political Analysis & Strategic Advisory Unit',
    paragraphs: [
      'Credible policy lobbying starts with listening to those directly affected by public decisions. IRLG invites civic associations, professional bodies, and community representatives across Kano State to share documented local priorities.',
      'Submissions are logged by zone and Local Government Area, reviewed for factual accuracy, and incorporated into periodic thematic briefs.',
      'Full guidelines for participating in IRLG consultations are detailed in Appendix D.',
    ],
    keyTakeaways: [
      'Open stakeholder registration across all 44 Kano Local Government Areas.',
      'Structured verification ensures submissions are grounded in facts.',
      'Consult Appendix D for the full Stakeholder Consultation Protocol.',
    ],
  },
];
