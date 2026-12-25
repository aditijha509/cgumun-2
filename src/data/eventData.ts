/**
 * CENTRALIZED EVENT CONFIGURATION
 * -----------------------------------------------------------------------------
 * Updated with official UNHRC and AIPPM committee details.
 * Logistical fields not yet confirmed (dates, venue, fees, deadlines) remain
 * clearly marked as editable placeholders.
 */

export type EventSlug = 'overview' | 'committees' | 'unhrc' | 'aippm' | 'ip' | 'contact';

export interface EventDetailField {
  id: string;
  label: string;
  value: string;
  note: string;
  isPlaceholder: boolean;
}

export interface MunCommittee {
  id: string;
  index: string;
  name: string;
  shortCode: string;
  agenda: string;
  description: string;
  keyIssues: string[];
  image: string;
  imageAlt: string;
  figureCaption: string;
  chairingBoard: string;
  councilFormat: string;
  seatAllocation: string;
  backgroundGuideStatus: string;
  isPlaceholder: boolean;
}

export interface AippmTopic {
  id: string;
  index: string;
  title: string;
  context: string;
  scope: string;
  sessionFormat: string;
  dossierStatus: string;
  briefingSummary: string;
  isPlaceholder: boolean;
}

export interface AippmRole {
  id: string;
  index: string;
  title: string;
  allocationLabel: string;
  description: string;
  responsibilities: string;
  isPlaceholder: boolean;
}

export const SITE_META = {
  parentEventName: 'CGUMUN',
  parentEventShort: 'CGUMUN',
  parentEventDescriptor: 'Annual Collegiate Diplomatic & Parliamentary Conference',
  editionLabel: '2027 Edition',
  contactEmail: '[secretariat@college-event.edu — Placeholder]',
  instagramHandle: '[@college.mun — Placeholder]',
};

export const REGISTRATION_FORMS = {
  UNHRC: 'https://forms.gle/HKL9d6uZ1cy4dvT96',
  AIPPM: 'https://forms.gle/eD4EyDCzo2s3gxfm6',
  IP: 'https://forms.gle/SRDS3NuYBU9Z1qQ18',
};

export const MUN_OVERVIEW_DATA = {
  slug: 'overview' as EventSlug,
  eyebrow: 'ANNUAL DIPLOMATIC & PARLIAMENTARY CONFERENCE',
  title: 'MODEL UNITED NATIONS',
  heroImage: '/src/assets/images/mun_assembly_hero_1797614560001.jpg',
  heroImageAlt: 'Monochrome architectural photograph of an international United Nations diplomatic assembly hall',
  intro:
    'Model United Nations is a collegiate simulation of diplomacy and public policy where delegates step into the roles of international envoys and political leaders—debating critical issues, negotiating alliances, and drafting solutions.',
  heroMeta: {
    date: '15 & 16 Jan 2027',
    venue: 'MBA Gallery',
  },
  committees: [
    {
      slug: 'unhrc' as EventSlug,
      index: '01',
      code: 'UNHRC',
      fullName: 'United Nations Human Rights Council',
      summary: 'Global human rights, gender equality, free speech & refugee rights.',
    },
    {
      slug: 'aippm' as EventSlug,
      index: '02',
      code: 'AIPPM',
      fullName: 'All India Political Parties Meet',
      summary: 'Indian politics, national policies & legislative solutions.',
    },
    {
      slug: 'ip' as EventSlug,
      index: '03',
      code: 'IP',
      fullName: 'International Press',
      summary: 'Journalism, writing, photography, interviewing & ethical reporting.',
    },
  ],
  pillarImage: '/src/assets/images/mun_committee_council_1797614560534.jpg',
  pillarImageAlt:
    'Monochrome architectural photograph of a circular diplomatic council chamber illuminated from above',
  highlights: [
    {
      index: '01',
      label: 'DURATION · 15 & 16 JAN 2027',
      title: 'Two Full Days',
      description:
        'From opening briefings and formal roll call to moderated caucuses, resolution voting, and the closing valedictory at MBA Gallery.',
    },
    {
      index: '02',
      label: 'CONFERENCE FORMAT',
      title: 'Three Distinct Forums',
      description:
        'Global human rights diplomacy, Indian parliamentary debate, and an independent conference press corps running side by side under one roof.',
    },
    {
      index: '03',
      label: 'SKILLS & EXPERIENCE',
      title: 'Debate, Research & Craft',
      description:
        'Build practical fluency in public speaking, coalition building, policy drafting, critical questioning, and ethical journalism.',
    },
    {
      index: '04',
      label: 'WHO CAN JOIN',
      title: 'Open to All Delegates',
      description:
        'Designed for both first-time participants and seasoned debaters across collegiate disciplines—no prior MUN experience required.',
    },
  ],
  schedule: [
    {
      phase: '01',
      window: 'Morning Session',
      title: 'Delegate Check-In & Opening Briefing',
      detail: 'Credential verification, committee room allocation, and Secretariat address at MBA Gallery.',
    },
    {
      phase: '02',
      window: 'Forenoon',
      title: 'Committee Sessions I & Policy Statements',
      detail: 'Formal roll call, agenda setting, opening speeches, and initial press dispatches.',
    },
    {
      phase: '03',
      window: 'Afternoon',
      title: 'Moderated Caucuses & Question Hour',
      detail: 'Structured negotiations, cross-party questioning, live interviews, and working paper drafting.',
    },
    {
      phase: '04',
      window: 'Evening',
      title: 'Resolutions, Press Review & Valedictory',
      detail: 'Final voting, conference press chronicle release, and closing ceremony at MBA Gallery.',
    },
  ],
};

export const MUN_DATA = {
  slug: 'unhrc' as EventSlug,
  committeeCode: 'UNHRC',
  committeeLabel: 'COMMITTEE 01',
  title: 'UNITED NATIONS HUMAN RIGHTS COUNCIL',
  tagline: 'THE ART OF DIPLOMACY.',
  heroImage: '/src/assets/images/mun_committee_rights_1797614559701.jpg',
  heroImageAlt: 'Monochrome architectural photograph of an international human rights palace colonnade',
  heroFigureCaption: 'Plate 01 — United Nations Human Rights Council Colonnade',
  intro:
    'Represent nations in the UNHRC to debate gender equality, child labour, human trafficking, discrimination, free speech, and refugee rights—and propose global human rights solutions.',
  heroMeta: {
    date: '15 & 16 Jan 2027',
    venue: 'MBA Gallery',
  },
  about: {
    sectionLabel: '01 / THE INSTITUTION',
    heading: 'Where Sovereign Perspectives Meet Consensus.',
    leadParagraph:
      'Model United Nations transforms the formal procedures of the United Nations into a rigorous arena of geopolitical inquiry. Delegates are assigned member states and tasked with representing national mandates—never personal opinions—while navigating shifting alliances and international law.',
    secondaryParagraph:
      'Through the United Nations Human Rights Council (UNHRC), participants debate urgent global human rights priorities, engage in structured caucuses, and craft actionable resolutions aimed at protecting fundamental freedoms worldwide.',
    principles: [
      { label: 'Official Committee', value: 'UNHRC (United Nations Human Rights Council)' },
      { label: 'Rules of Procedure', value: '[UNA-USA / Standard Parliamentary — Placeholder]' },
      { label: 'Representation', value: 'Country Delegations · International Mandate' },
    ],
  },
  committees: [
    {
      id: 'unhrc',
      index: '01',
      name: 'UNHRC — United Nations Human Rights Council',
      shortCode: 'UNHRC · OFFICIAL COMMITTEE',
      agenda:
        'Protecting & Promoting Global Human Rights: Gender Equality, Child Labour, Human Trafficking, Discrimination, Freedom of Speech, and Refugee Rights',
      description:
        'UNHRC is an international committee that focuses on protecting and promoting human rights across the world. In this committee, delegates represent different countries, present their country’s views, participate in structured debates, and suggest actionable solutions to global human rights issues.',
      keyIssues: [
        'Gender Equality',
        'Child Labour',
        'Human Trafficking',
        'Discrimination',
        'Freedom of Speech',
        'Rights of Refugees',
      ],
      image: '/src/assets/images/mun_committee_rights_1797614559701.jpg',
      imageAlt: 'Monochrome architectural photograph of an international human rights palace colonnade',
      figureCaption: 'Fig. 1.1 — United Nations Human Rights Council Mandate',
      chairingBoard: '[Executive Board — To Be Announced]',
      councilFormat: 'Country Delegation · Global Human Rights Deliberation',
      seatAllocation: '[Country Matrix — Pending Release]',
      backgroundGuideStatus: '[Official Background Guide — Pending Release]',
      isPlaceholder: false,
    },
  ] as MunCommittee[],
  whyParticipate: [
    {
      index: '01',
      title: 'Diplomacy',
      description:
        'Master the cadence of formal representation—balancing sovereign restraint, strategic diplomacy, and principled coalition building under pressure.',
    },
    {
      index: '02',
      title: 'Negotiation',
      description:
        'Navigate competing national interests during unmoderated caucuses to reconcile divergent clauses into a consensus draft resolution.',
    },
    {
      index: '03',
      title: 'Research',
      description:
        'Synthesize international human rights treaties, historical precedents, and country policy into authoritative position papers.',
    },
    {
      index: '04',
      title: 'Public Speaking',
      description:
        'Command the floor with clarity and rhetorical precision across formal speeches, points of order, and moderated debate exchanges.',
    },
    {
      index: '05',
      title: 'Leadership',
      description:
        'Steer committee blocs from initial working papers to final voting—mentoring allies and shaping the architectural direction of debate.',
    },
  ],
  eventInfo: [
    {
      id: 'mun-date',
      label: 'Date',
      value: '15 & 16 Jan 2027',
      note: 'Full session schedule to be published by the Secretariat.',
      isPlaceholder: false,
    },
    {
      id: 'mun-venue',
      label: 'Venue',
      value: 'MBA Gallery',
      note: 'Assigned conference and committee hall.',
      isPlaceholder: false,
    },
    {
      id: 'mun-eligibility',
      label: 'Eligibility',
      value: '[Undergraduate / High School Criteria — Placeholder]',
      note: 'Open to institutional and independent delegates per official charter.',
      isPlaceholder: true,
    },
    {
      id: 'mun-fee',
      label: 'Delegate Fee',
      value: '[Registration Fee Amount — Placeholder]',
      note: 'Early-bird, institutional, and standard tiers to be announced.',
      isPlaceholder: true,
    },
    {
      id: 'mun-deadline',
      label: 'Registration Deadline',
      value: '[Submission Cutoff Date — Placeholder]',
      note: 'Country allotments for UNHRC are released in sequential rounds.',
      isPlaceholder: true,
    },
  ] as EventDetailField[],
  closing: {
    kicker: 'UNHRC DELEGATE REGISTRATIONS',
    headline: 'TAKE YOUR SEAT AT THE TABLE.',
    subtext:
      'Register to represent a member nation in the United Nations Human Rights Council (UNHRC) and contribute to global human rights solutions.',
  },
};

export const AIPPM_DATA = {
  slug: 'aippm' as EventSlug,
  committeeCode: 'AIPPM',
  committeeLabel: 'COMMITTEE 02',
  title: 'ALL INDIA POLITICAL PARTIES MEET',
  tagline: 'WHERE IDEAS MEET IDEOLOGIES.',
  heroImage: '/src/assets/images/aippm_sansad_exterior_panorama_1797615013969.jpg',
  heroImageAlt: 'Iconic wide-angle monochrome photograph of Sansad Bhavan, the circular Indian Parliament House in New Delhi under dramatic clouds',
  heroFigureCaption: 'Archive Plate A — Sansad Bhavan, New Delhi',
  closingBackdropImage: '/src/assets/images/aippm_lok_sabha_backdrop_1797615013126.jpg',
  closingBackdropAlt: 'Monumental monochrome wide-angle view inside the Indian Parliamentary Lok Sabha assembly chamber',
  editionStamp: 'NATIONAL-LEVEL PARLIAMENTARY COMMITTEE · INDIAN POLITICS & POLICY',
  intro:
    'Represent Indian political parties and leaders to debate unemployment, education, electoral reforms, women’s reservation, and constitutional issues—questioning policies and proposing solutions for India’s development.',
  heroMeta: {
    date: '15 & 16 Jan 2027',
    venue: 'MBA Gallery',
  },
  about: {
    sectionLabel: '01 / THE COMMITTEE',
    heading: 'Parliamentary Discourse Beyond Party Lines.',
    columns: [
      'AIPPM (All India Political Parties Meet) is a national-level committee that focuses on Indian politics, government policies, and the most consequential issues affecting the country today.',
      'Delegates represent different Indian political parties or prominent political leaders—engaging directly with pressing national subjects including unemployment, education, electoral reforms, women’s reservation, and constitutional issues.',
      'The committee provides a dynamic parliamentary platform to express political opinions, question existing government policies, participate in spirited cross-party debates, and suggest concrete solutions for the development of India.',
    ],
    pullQuote:
      'Express political opinions, question national policies, and forge constructive parliamentary solutions for the development of India.',
    chamberImage: '/src/assets/images/aippm_chamber_editorial_1797614563787.jpg',
    chamberImageAlt: 'Monochrome photojournalistic view inside an Indian parliamentary legislative chamber with curved benches',
    chamberCaption: 'Plate B — Legislative Floor & Parliamentary Benches',
    houseContrast: [
      {
        label: 'Representation',
        detail: 'Delegates represent Indian political parties and prominent national or regional leaders.',
      },
      {
        label: 'Discourse Style',
        detail: 'Express political viewpoints, question government policies, and engage in parliamentary debate.',
      },
      {
        label: 'Core Objective',
        detail: 'Formulate and propose practical legislative solutions for the development of India.',
      },
    ],
    procedures: [
      {
        step: '01',
        title: 'Party Policy Statements',
        summary: 'Leaders articulate party ideology, public mandate, and stance on national development priorities.',
      },
      {
        step: '02',
        title: 'Policy Questioning',
        summary: 'Direct parliamentary scrutiny questioning government policies across treasury and opposition benches.',
      },
      {
        step: '03',
        title: 'Parliamentary Debate',
        summary: 'Cross-party deliberation on unemployment, education, electoral reform, reservation, and constitutional law.',
      },
      {
        step: '04',
        title: 'Development Solutions',
        summary: 'Drafting collaborative recommendations and policy solutions aimed at India’s national progress.',
      },
    ],
  },
  topics: [
    {
      id: 'topic-01',
      index: '01',
      title: 'Unemployment & Workforce Policy',
      context:
        'Examining national employment generation, youth skill readiness, informal-sector protections, and economic policy measures needed to expand sustainable livelihoods across India.',
      scope: 'Economic Policy · Employment & Development',
      sessionFormat: 'Parliamentary Debate & Policy Questioning',
      dossierStatus: 'Official Focus Area · [Background Paper Pending]',
      briefingSummary:
        'Delegates will question current labour and employment frameworks, present party-line economic critiques, and propose scalable employment solutions for India’s growing workforce.',
      isPlaceholder: false,
    },
    {
      id: 'topic-02',
      index: '02',
      title: 'Education Reform & Access',
      context:
        'Debating public education investment, institutional equity, higher-education access, curriculum modernization, and policy implementation across rural and urban India.',
      scope: 'Social Infrastructure · National Education',
      sessionFormat: 'Cross-Bench Debate & Legislative Proposals',
      dossierStatus: 'Official Focus Area · [Background Paper Pending]',
      briefingSummary:
        'Representatives assess national education policies, federal-state coordination, and concrete reforms to strengthen foundational literacy, research, and employability.',
      isPlaceholder: false,
    },
    {
      id: 'topic-03',
      index: '03',
      title: 'Electoral Reforms',
      context:
        'Scrutinizing campaign finance transparency, electoral integrity, voter access, simultaneous polling proposals, and institutional safeguards strengthening Indian democracy.',
      scope: 'Democratic Governance · Election Process',
      sessionFormat: 'Moderated Parliamentary Deliberation',
      dossierStatus: 'Official Focus Area · [Background Paper Pending]',
      briefingSummary:
        'Political leaders debate electoral accountability, proportional fairness, and statutory reforms required to uphold free and transparent democratic participation.',
      isPlaceholder: false,
    },
    {
      id: 'topic-04',
      index: '04',
      title: 'Women’s Reservation',
      context:
        'Evaluating legislative representation for women in Parliament and state assemblies, timeline implementation hurdles, and broader gender inclusion within Indian political leadership.',
      scope: 'Parliamentary Representation · Gender Equity',
      sessionFormat: 'Party Line Statements & Floor Debate',
      dossierStatus: 'Official Focus Area · [Background Paper Pending]',
      briefingSummary:
        'Delegates debate implementation mechanisms, reservation architecture, and institutional support needed to accelerate equitable women’s representation in governance.',
      isPlaceholder: false,
    },
    {
      id: 'topic-05',
      index: '05',
      title: 'Constitutional Issues',
      context:
        'Deliberating federal balance between Centre and States, fundamental rights safeguards, judicial-executive dynamics, and constitutional principles guiding national governance.',
      scope: 'Constitutional Law · Federalism & Rights',
      sessionFormat: 'Constitutional Debate & Consensus Building',
      dossierStatus: 'Official Focus Area · [Background Paper Pending]',
      briefingSummary:
        'Representatives defend constitutional interpretation, scrutinize legislative overreach, and propose frameworks preserving institutional integrity and federal harmony.',
      isPlaceholder: false,
    },
  ] as AippmTopic[],
  roles: [
    {
      id: 'role-01',
      index: 'I',
      title: 'Treasury & Cabinet Portfolios',
      allocationLabel: '[Party & Leader Matrix — Pending]',
      description:
        'Represent governing coalition parties and senior cabinet leaders tasked with defending government policies, responding to floor scrutiny, and advancing national development bills.',
      responsibilities: 'Policy defense · Question Hour responses · Legislative solutions',
      isPlaceholder: true,
    },
    {
      id: 'role-02',
      index: 'II',
      title: 'Opposition Frontbenches',
      allocationLabel: '[Party & Leader Matrix — Pending]',
      description:
        'Question government policies on unemployment, education, electoral integrity, and constitutional safeguards while presenting strong ideological alternatives.',
      responsibilities: 'Policy questioning · Counter-proposals · Floor debate',
      isPlaceholder: true,
    },
    {
      id: 'role-03',
      index: 'III',
      title: 'Regional & Independent Leaders',
      allocationLabel: '[Party & Leader Matrix — Pending]',
      description:
        'Represent regional political parties and independent voices championing state-specific mandates, federal equity, and decisive cross-party coalition stances.',
      responsibilities: 'Federal advocacy · Cross-party dialogue · Consensus building',
      isPlaceholder: true,
    },
    {
      id: 'role-04',
      index: 'IV',
      title: 'Presidium & Parliamentary Press',
      allocationLabel: '[Board & Press Slots — Placeholder]',
      description:
        'Guide House procedure and parliamentary order while accredited correspondents question political leaders and chronicle key policy exchanges.',
      responsibilities: 'Procedural moderation · Policy reporting · House record',
      isPlaceholder: true,
    },
  ] as AippmRole[],
  eventInfo: [
    {
      id: 'aippm-date',
      label: 'Date',
      value: '15 & 16 Jan 2027',
      note: 'Full session timetable to be released by the Organizing Committee.',
      isPlaceholder: false,
    },
    {
      id: 'aippm-venue',
      label: 'Venue',
      value: 'MBA Gallery',
      note: 'Central seating floor and press gallery.',
      isPlaceholder: false,
    },
    {
      id: 'aippm-eligibility',
      label: 'Eligibility',
      value: '[College & Senior Secondary Eligibility — Placeholder]',
      note: 'Open to individual delegates; prior parliamentary experience optional.',
      isPlaceholder: true,
    },
    {
      id: 'aippm-fee',
      label: 'Delegate Fee',
      value: '[Registration Fee Amount — Placeholder]',
      note: 'Includes delegate kit, dossier access, and official certification.',
      isPlaceholder: true,
    },
    {
      id: 'aippm-deadline',
      label: 'Registration Deadline',
      value: '[Application Deadline — Placeholder]',
      note: 'Indian political party and leader portfolios are allotted upon confirmation.',
      isPlaceholder: true,
    },
  ] as EventDetailField[],
  closing: {
    kicker: 'AIPPM HOUSE REGISTRATIONS',
    headline: 'YOUR IDEAS. YOUR IDEOLOGY. YOUR VOICE.',
    subtext:
      'Step onto the parliamentary floor to represent an Indian political party or leader, question national policies, and help shape solutions for India’s development.',
  },
};

export const IP_DATA = {
  slug: 'ip' as EventSlug,
  committeeCode: 'IP',
  committeeLabel: 'COMMITTEE 03',
  title: 'INTERNATIONAL PRESS',
  heroImage: '/src/assets/images/ip_press_briefing_hero_1798003249832.jpg',
  heroImageAlt:
    'Monochrome editorial photograph of an international press briefing hall with journalists, cameras, and microphones facing a diplomatic podium',
  intro:
    'Cover and report the MUN conference proceedings—showcasing journalism, writing, photography, and interviewing skills while promoting responsible and ethical reporting.',
  heroMeta: {
    date: '15 & 16 Jan 2027',
    venue: 'MBA Gallery',
  },
  tracks: ['Journalists', 'Photographers', 'Interviewers'],
  trackDetails: [
    {
      index: '01',
      title: 'Journalists',
      scope: 'Reporting & Editorial Writing',
      description:
        'Observe formal sessions in UNHRC and AIPPM, synthesize policy arguments, and file accurate written dispatches and analytical articles.',
      deliverables: 'Committee reports · Opinion columns · Conference newsletter',
    },
    {
      index: '02',
      title: 'Photographers',
      scope: 'Documentary Photojournalism',
      description:
        'Capture decisive diplomatic exchanges, parliamentary debates, and behind-the-scenes caucus moments through disciplined visual storytelling.',
      deliverables: 'Floor coverage · Editorial portraits · Visual archive',
    },
    {
      index: '03',
      title: 'Interviewers',
      scope: 'Press Briefings & Questioning',
      description:
        'Conduct one-on-one interviews with delegates and political leaders, pressuring inconsistencies and spotlighting key committee developments.',
      deliverables: 'Press conferences · Delegate Q&As · Policy spotlights',
    },
  ],
  pillars: [
    'Journalism & Reporting',
    'Editorial Writing',
    'Conference Photography',
    'Delegate Interviewing',
    'Responsible & Ethical Reporting',
  ],
};

export const CONTACT_DATA = {
  eyebrow: 'CGUMUN · CONTACT US',
  title: 'HAVE A DOUBT?',
  intro:
    'Share your email and explain your doubt below—our Secretariat will get back to you.',
};
