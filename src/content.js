// ─────────────────────────────────────────────────────────────
//  ALL PORTFOLIO TEXT LIVES HERE.
//  Search for "TODO" to find names, images and details to fill in.
//  Body strings may contain simple HTML (<strong>, <em>, <a>).
// ─────────────────────────────────────────────────────────────

export const TEAM = {
  portfolioTitle: 'From Parking Lot to Living System',
  portfolioSubtitle:
    'Section B Management e-Portfolio · C4 3.0 F26 · TPA Green P Mobility Hub, 265 Willard Ave',
  section: 'Section B',
  course: 'C4 3.0 F26: Cross-Campus Capstone Classroom (C4), York University',
  managementTeamName: 'TODO: Management team name',
  management: [
    'TODO: Manager name 1',
    'TODO: Manager name 2',
    'TODO: Manager name 3',
  ],
  teams: [
    {
      code: 'B8',
      name: 'TODO: B8 project title',
      members: ['TODO: Member 1', 'TODO: Member 2', 'TODO: Member 3', 'TODO: Member 4', 'TODO: Member 5'],
    },
    {
      code: 'B10',
      name: 'TODO: B10 project title',
      members: ['TODO: Member 1', 'TODO: Member 2', 'TODO: Member 3', 'TODO: Member 4', 'TODO: Member 5'],
    },
    {
      code: 'B13',
      name: 'Electrify Tomorrow',
      members: ['TODO: Member 1', 'TODO: Member 2', 'TODO: Member 3', 'TODO: Member 4', 'TODO: Member 5'],
    },
    {
      code: 'B14',
      name: 'Sortify: Making Waste Sorting More Engaging',
      members: ['TODO: Member 1', 'TODO: Member 2', 'TODO: Member 3', 'TODO: Member 4', 'TODO: Member 5'],
    },
  ],
  partner: {
    organization: 'Toronto Parking Authority (TPA), Green P',
    site: 'Green P Mobility Hub, 265 Willard Ave, Toronto',
    contacts: ['TODO: Partner contact name, title', 'TODO: Partner contact name, title'],
  },
  advisors: ['GHD (engineering consultancy): feasibility input to B13'],
  teachingTeam: ['TODO: Course director', 'TODO: TA / facilitator'],
};

export const LINKS = {
  sortify: 'https://wastedisposalgame.vercel.app',
  greenP: 'https://parking.greenp.com',
  yorkU: 'https://www.yorku.ca',
  ghd: 'https://www.ghd.com',
  sdg7: 'https://sdgs.un.org/goals/goal7',
  sdg9: 'https://sdgs.un.org/goals/goal9',
  sdg11: 'https://sdgs.un.org/goals/goal11',
  sdg12: 'https://sdgs.un.org/goals/goal12',
  sdg13: 'https://sdgs.un.org/goals/goal13',
  wasteWizard: 'https://www.toronto.ca/services-payments/recycling-organics-garbage/waste-wizard/',
  transformTO:
    'https://www.toronto.ca/services-payments/water-environment/environmentally-friendly-city-initiatives/transformto/',
};

export const SDGS = [
  { n: 7, name: 'Affordable & Clean Energy', color: '#FCC30B', url: LINKS.sdg7, teams: 'B13' },
  { n: 9, name: 'Industry, Innovation & Infrastructure', color: '#FD6925', url: LINKS.sdg9, teams: 'B13' },
  { n: 11, name: 'Sustainable Cities & Communities', color: '#FD9D24', url: LINKS.sdg11, teams: 'B13 · B14' },
  { n: 12, name: 'Responsible Consumption & Production', color: '#BF8B2E', url: LINKS.sdg12, teams: 'B14' },
  { n: 13, name: 'Climate Action', color: '#3F7E44', url: LINKS.sdg13, teams: 'B13 · B14 (indirect)' },
];

// The 4 zones (the table of contents)
export const ZONES = [
  { id: 'intro', label: 'Introduction', blurb: 'The entrance: who we are and the challenge' },
  { id: 'section', label: 'Section-Level Analysis', blurb: 'The central plaza: how the projects connect' },
  { id: 'projects', label: 'Individual Project Analysis', blurb: 'One stop per Launchpad team: B8, B10, B13, B14' },
  { id: 'conclusion', label: 'Conclusion', blurb: 'The exit gate: integrative reflection' },
];

// Hotspots, in reading / tour order.
// rubric = the assignment item number.
export const ITEMS = [
  // ───────────────────────── ZONE 1 · INTRO ─────────────────────────
  {
    id: 'title',
    zone: 'intro',
    rubric: '1',
    object: 'Welcome sign',
    title: 'Title & Landing',
    kicker: 'Welcome to the lot',
    special: 'title',
    sections: [],
  },
  {
    id: 'toc',
    zone: 'intro',
    rubric: '2',
    object: 'Directory sign',
    title: 'Table of Contents',
    kicker: 'Lot directory',
    special: 'toc',
    sections: [
      {
        body: [
          'This portfolio is laid out as a Green P lot. Drive (scroll and drag) around it, or use the menu at the top-left. Every glowing numbered marker is a part of the portfolio. Use <strong>Guided tour</strong> to visit them in order, or <strong>Text view</strong> to read everything as one document.',
        ],
      },
    ],
  },
  {
    id: 'intro',
    zone: 'intro',
    rubric: '3',
    object: 'Ticket booth',
    title: 'Introduction',
    kicker: 'Who we are',
    sections: [
      {
        h: 'Collaborators',
        body: [
          'This e-Portfolio is the legacy piece for <strong>Section B</strong> of the C4 Cross-Campus Capstone Classroom. It brings together the work of four Launchpad teams (<strong>B8, B10, B13 and B14</strong>) and the Management team that supported them. The teams worked with the <strong>Toronto Parking Authority (TPA / Green P)</strong> on the Green P mobility hub at <strong>265 Willard Ave</strong>. TODO: confirm the partner and site for B8 and B10.',
          'TODO: one sentence each on <strong>B8</strong> and <strong>B10</strong>. Team <strong>B13, Electrify Tomorrow</strong>, looked at EV charging: how a lot built for parked cars can become a hub for charging them. Team <strong>B14, Sortify</strong>, looked at waste: how to get the people passing through the hub to put the right item in the right bin.',
          'The Management team acted as a link between the two teams and the partner. We tracked progress, set up check-ins, connected the teams to partner feedback, and now synthesize the four projects into this portfolio. We are not the authors of the projects. Our job here is to show how they fit together.',
        ],
      },
      {
        h: 'Faculty & program context',
        body: [
          'C4 (Cross-Campus Capstone Classroom) at York University puts students from different faculties on real problems brought by community and industry partners. Each Launchpad team mixes disciplines such as business, science, engineering, environmental studies and urban studies. That mix shows clearly in this section. B13 wrote openly about how each discipline defined "feasible" differently.',
          'Teams worked through C4\'s stages: framing the problem, meeting the partner, coming up with ideas, prototyping, and a final report and showcase (final reports were submitted December 11). This portfolio uses those final reports as its main sources.',
        ],
      },
    ],
    links: [
      { label: 'York University', url: LINKS.yorkU },
      { label: 'Green P (TPA)', url: LINKS.greenP },
    ],
  },
  {
    id: 'challenge',
    zone: 'intro',
    rubric: '4',
    object: 'Billboard',
    title: 'Challenge Question & Themes',
    kicker: 'What we were asked',
    special: 'sdg',
    sections: [
      {
        h: 'The central challenge',
        body: [
          '<em>How might the Green P mobility hub at 265 Willard Ave become a more sustainable, more usable place for the people who pass through it, and not just a place to store cars?</em>',
          'TODO: Replace with the exact challenge question from the TPA brief if it is worded differently.',
        ],
      },
      {
        h: 'Key themes explored',
        bullets: [
          '<strong>Energy and electrification</strong>: making room for EV growth on a grid with limited capacity (B13).',
          '<strong>Materials and behaviour</strong>: confusion at the bin, and the extra work it creates for staff (B14).',
          '<strong>The hub as a system</strong>: Jane Station, Bike Share, EV chargers and parking all share one site.',
          '<strong>Partner fit</strong>: what TPA can actually own, run and pay for.',
          '<strong>Evidence</strong>: separating what users liked from what is shown to work.',
        ],
      },
      {
        h: 'Relevance & significance',
        body: [
          'Parking authorities are being asked to support electrification, cleaner streets and transit connections, all on lots built decades ago for one job. A mobility hub next to a subway station, bike share and EV chargers is where those pressures meet. Toronto\'s climate strategy (TransformTO) and its waste goals both rely on everyday behaviour at sites like this one.',
        ],
      },
      {
        h: 'Impact on the UN SDGs',
        body: [
          'B13 and B14 together touch five Sustainable Development Goals (TODO: add the SDGs for B8 and B10). Following B14\'s own approach, we separate direct effects from indirect ones. B14 called its link to SDG 13 indirect, and we agree.',
        ],
      },
    ],
    links: [
      { label: 'TransformTO: Toronto climate strategy', url: LINKS.transformTO },
      { label: 'UN SDGs: Goal 11', url: LINKS.sdg11 },
    ],
  },

  // ─────────────────────── ZONE 2 · SECTION ANALYSIS ───────────────────────
  {
    id: 'synthesis',
    zone: 'section',
    rubric: '5',
    object: 'Info kiosk',
    title: 'Cross-Project Synthesis',
    kicker: 'Reading the two projects together',
    special: 'compare',
    sections: [
      {
        h: 'Common threads',
        bullets: [
          'TODO: add threads that include B8 and B10 once their final reports are in. The points below are drawn from B13 and B14.',
          '<strong>Both teams changed direction after TPA feedback.</strong> B13 dropped curbside and residential charging and moved the accessibility goal into the hub. B14 narrowed three directions down to "correct disposal first".',
          '<strong>Both treat the lot as a system.</strong> B13 treats it as an energy system (solar → storage → load management → app). B14 treats it as a system of behaviour and materials (game → bin design → station placement → measurement).',
          '<strong>Both design for the moment of use</strong>: the 20-minute charger reservation and QR check-in, and the moment someone stands at a bin holding a coffee cup.',
          '<strong>Both use the Green P ecosystem as the delivery channel.</strong> B13 extends the Green P app, and B14 places stations around existing hub features.',
        ],
      },
      {
        h: 'Comparisons & contrasts',
        body: ['See the side-by-side table below.'],
      },
      {
        h: 'Interdisciplinary connections',
        body: [
          'B13\'s reflection names the conflict outright. Business cared about return on investment, science about grid data, environmental and urban studies about how space is used, and engineering about reliability. Outside input from GHD helped the team agree on how to judge feasibility. B14\'s mix shows in the work itself: game design and learning from education and UX, bin shapes from industrial design, and station placement from urban planning.',
        ],
      },
      {
        h: 'Shared challenges',
        bullets: [
          '<strong>No baseline data.</strong> Nobody measures contamination at the site (B14), and grid capacity sets hard limits that are hard to model from outside (B13).',
          '<strong>Partner constraints.</strong> Good ideas outside TPA\'s mandate had to be dropped or reshaped.',
          '<strong>Proving impact in one term.</strong> Neither team could run a real field trial, so both rely on proposed pilots.',
          '<strong>Converting a concept into operations.</strong> Staff workload, maintenance and capital budgets decide what actually gets built.',
        ],
      },
      {
        h: 'Integrative insights',
        body: [
          '<strong>The charging session is a captive moment.</strong> B13\'s app has drivers reserve a charger for about 20 minutes. B14 needs a few minutes of attention to teach sorting rules. A three-bin station at the chargers (already in B14\'s site plan), with a QR code linking to Sortify shown in the Green P app during charging, joins the two projects for almost no extra cost.',
          '<strong>One app, two behaviours.</strong> If the Green P app already handles reservations and QR check-in, it can also host the Sortify module and the QR contamination pilot. That gives TPA one channel to maintain and one data dashboard.',
          '<strong>Measure before you scale.</strong> B14 proposed before-and-after measurement and B13 accepted a long payback. Together they point to a single pilot framework: one pilot zone at Willard, with baseline data on energy draw and contamination, reviewed together.',
        ],
      },
    ],
    compare: {
      cols: ['', 'B8', 'B10', 'B13 · Electrify Tomorrow', 'B14 · Sortify'],
      rows: [
        ['Flow being managed', 'TODO', 'TODO', 'Energy (electrons)', 'Materials (waste)'],
        ['Core problem', 'TODO', 'TODO', 'Grid limits vs. rising EV demand', 'Bin confusion, unmeasured contamination, staff burden'],
        ['Pivot', 'TODO', 'TODO', 'Curbside/residential → inside the hub', 'Three directions → correct disposal first'],
        ['Main lever', 'TODO', 'TODO', 'Infrastructure + software', 'Education + physical design'],
        ['Cost profile', 'TODO', 'TODO', 'High capital, multi-year payback', 'Low cost, quick to pilot'],
        ['Evidence stance', 'TODO', 'TODO', 'Feasibility via GHD/industry input', 'Explicit about not overclaiming; QR pilot proposed'],
        ['Delivery channel', 'TODO', 'TODO', 'Green P app extension', 'Web game + on-site stations'],
        ['Standout strength', 'TODO', 'TODO', 'Interdisciplinary reflection', 'Honesty about evidence'],
      ],
    },
  },
  {
    id: 'outcomes',
    zone: 'section',
    rubric: '6',
    object: 'Traffic light',
    title: 'Section Outcomes & Insights',
    kicker: 'What the section achieved',
    special: 'css',
    sections: [
      {
        h: 'Overall achievements',
        bullets: [
          'Two complete, partner-tested concepts for the <strong>same site</strong>, which fit together rather than compete.',
          '<strong>B13:</strong> a four-part energy system (solar canopies, BESS, dynamic load management, app extension), shown in a poster, a trifold, a 3D rendering, a physical model and app mockups.',
          '<strong>B14:</strong> a working, public learning game (Sortify), three original bin designs, and a site plan with four stations across P1 and P2.',
          'Both teams turned partner feedback into a clear pivot instead of defending their first idea.',
        ],
      },
      {
        h: 'Effective strategies & processes',
        bullets: [
          '<strong>Partner meetings as decision points.</strong> TPA\'s October 26 feedback changed B14\'s priorities, and TPA\'s goals changed B13\'s scope.',
          '<strong>Outside experts.</strong> GHD\'s input gave B13 an industry standard for judging feasibility.',
          '<strong>Prototyping in several forms</strong> (physical model, rendering, working web app), so the partner could see and use ideas instead of only reading about them.',
          '<strong>Being honest about evidence.</strong> B14 kept "people enjoyed it" separate from "sorting improved".',
        ],
      },
      {
        h: 'Continue / Start / Stop',
        css: {
          continue: [
            'Going back to the partner early and often, and treating feedback as a reason to change direction',
            'Prototyping in forms the partner can see and touch',
            'Stating limits and indirect impacts plainly',
          ],
          start: [
            'Asking for site data (grid load, waste audits) in week one',
            'Holding joint check-ins between teams that share a site, since the projects overlap physically',
            'Defining success measures before building',
          ],
          stop: [
            'Taking on a broad scope before checking it fits the partner (e.g., curbside charging)',
            'Treating engagement or enjoyment as proof of impact',
            'Working in separate silos on the same physical site',
          ],
        },
      },
    ],
  },
  {
    id: 'journey',
    zone: 'section',
    rubric: '7',
    object: 'Road markings & milestone cones',
    title: 'Section Journey Reflections',
    kicker: 'How the term unfolded',
    special: 'timeline',
    timeline: [
      { when: 'Kick-off', what: 'Teams receive TPA challenge; broad, ambitious first ideas (curbside charging; three waste directions).' },
      { when: 'Research', what: 'Site research at 265 Willard: Jane Station, Bike Share, EV chargers, P1/P2 layout.' },
      { when: 'Oct 26', what: 'TPA meeting: bin confusion (cups, lids, mixed packaging) and litter workload surface for B14.' },
      { when: 'Pivot', what: 'B13 moves accessibility into the hub; B14 commits to "correct disposal first".' },
      { when: 'Build', what: 'Sortify game, bin concepts, solar/BESS system design, app mockups, physical model.' },
      { when: 'Dec 11', what: 'Final reports submitted; showcase to partner.' },
    ],
    sections: [
      {
        h: 'Initial conditions',
        body: [
          'Both teams began with wide, well-meant ideas and very little site data. Nobody measures waste contamination at Willard, and grid capacity was something to find out about, not something known. As a management team, we were coordinating two groups working on the same place with no formal link between them.',
        ],
      },
      {
        h: 'Turning points',
        body: [
          'In both teams, the turning point was a conversation with TPA. The October 26 meeting gave B14 concrete pain points (coffee cups, lids, mixed packaging, litter that costs staff time). B13 realized curbside and residential charging was outside TPA\'s goals. Both teams kept their values (accessibility, sustainability) and changed where they applied them.',
        ],
      },
      {
        h: 'Challenges & breakthroughs',
        bullets: [
          '<strong>Challenge:</strong> disciplines disagreeing about what "feasible" means (B13). <strong>Breakthrough:</strong> outside input from GHD gave them a common yardstick.',
          '<strong>Challenge:</strong> showing that a game changes real behaviour (B14). <strong>Breakthrough:</strong> designing a measurable QR pilot instead of overclaiming.',
          '<strong>Challenge:</strong> limited grid capacity. <strong>Breakthrough:</strong> treating battery storage and load sharing as the way around the limit.',
        ],
      },
      {
        h: 'Successes & setbacks',
        body: [
          'Successes: a live, public game; a rich set of physical and digital prototypes; pivots the partner supported. Setbacks: time lost on scope the partner could not adopt, and no chance to test anything in the field within the term. TODO: add any section-specific setbacks (scheduling, team changes, access to the site).',
        ],
      },
      {
        h: 'Key lessons learned',
        bullets: [
          'The partner\'s constraints shape the design. They are not obstacles to it.',
          'A pivot is a sign of progress, not failure.',
          'Being honest about evidence builds more trust than polish does.',
          'Teams working on the same site should be managed as one system.',
        ],
      },
    ],
  },
  {
    id: 'legacy',
    zone: 'section',
    rubric: '8',
    object: '"Future Directions" sign',
    title: 'Section Legacy & Future Directions',
    kicker: 'Where the road goes next',
    sections: [
      {
        h: 'Next steps',
        bullets: [
          '<strong>Run a joint pilot at Willard:</strong> one three-bin station beside the EV chargers, a QR code linking to Sortify, and a before-and-after contamination audit.',
          '<strong>Do a grid and load study</strong> with the local utility and an engineering firm (e.g., GHD) before buying canopy or BESS equipment.',
          '<strong>Build the app features in stages:</strong> charger reservation and QR check-in first, then a Sortify module during charging sessions.',
        ],
      },
      {
        h: 'Continuation potential',
        body: [
          'High for B14 (low cost, a game that already exists, a pilot ready to run). Medium-long term for B13 (needs capital, but fits the direction of EV policy). The joint pilot is the cheapest way to keep both going.',
        ],
      },
      {
        h: 'Ownership & responsibility',
        bullets: [
          '<strong>TPA / Green P:</strong> owns the site, the app and the operational decisions.',
          '<strong>Future C4 cohorts:</strong> can pick up the pilot design, data collection and the next version of the game.',
          '<strong>Engineering and utility partners:</strong> grid assessment and system sizing.',
          '<strong>City of Toronto waste services:</strong> sorting rules the game and signs must match.',
        ],
      },
      {
        h: 'Knowledge transfer',
        body: [
          'This portfolio, the two final reports, the Sortify code and the B13 renderings and model together make a handover package. TODO: link a shared folder (Drive/OneDrive) containing the reports, posters and source files for TPA and future cohorts.',
        ],
      },
      {
        h: 'Barriers & risks',
        bullets: [
          'Capital cost and long payback (B13).',
          'Grid upgrade timelines outside TPA\'s control.',
          'No baseline data, so success is hard to prove.',
          'Maintenance load: bins, signs and app content all need an owner.',
          'Losing momentum between student cohorts.',
        ],
      },
    ],
  },

  // ─────────────────────── B8 (placeholder) ───────────────────────
  {
    id: 'b8-rep',
    zone: 'projects',
    team: 'B8',
    rubric: '9',
    title: 'Representation of the Project',
    sections: [
      { h: 'Goals & intended outcomes', body: ['TODO: B8 goals and intended outcomes.'] },
      { h: 'Key achievements', body: ['TODO: B8 key achievements and deliverables.'] },
      { h: 'Strategies & processes', body: ['TODO: B8 strategies and processes.'] },
      { h: 'Critical evaluation', body: ['TODO: B8 strengths and limitations.'] },
      { h: 'Recommendations', body: ['TODO: B8 recommendations.'] },
    ],
  },
  {
    id: 'b8-journey',
    zone: 'projects',
    team: 'B8',
    rubric: '10',
    title: 'Project Development Journey',
    sections: [
      { h: 'Starting point', body: ['TODO: where B8 started.'] },
      { h: 'Major developments', body: ['TODO: B8 pivots and milestones.'] },
      { h: 'Challenges', body: ['TODO: B8 challenges.'] },
      { h: 'Lessons learned', body: ['TODO: B8 lessons learned.'] },
    ],
  },
  {
    id: 'b8-legacy',
    zone: 'projects',
    team: 'B8',
    rubric: '11',
    title: 'Project Legacy Plans',
    sections: [
      { h: 'Future direction', body: ['TODO: B8 future direction.'] },
      { h: 'Continuation feasibility', body: ['TODO: how feasible it is to continue B8.'] },
      { h: 'Responsible interest holders', body: ['TODO: who owns B8 next.'] },
      { h: 'Barriers', body: ['TODO: B8 barriers.'] },
    ],
  },

  // ─────────────────────── B10 (placeholder) ───────────────────────
  {
    id: 'b10-rep',
    zone: 'projects',
    team: 'B10',
    rubric: '9',
    title: 'Representation of the Project',
    sections: [
      { h: 'Goals & intended outcomes', body: ['TODO: B10 goals and intended outcomes.'] },
      { h: 'Key achievements', body: ['TODO: B10 key achievements and deliverables.'] },
      { h: 'Strategies & processes', body: ['TODO: B10 strategies and processes.'] },
      { h: 'Critical evaluation', body: ['TODO: B10 strengths and limitations.'] },
      { h: 'Recommendations', body: ['TODO: B10 recommendations.'] },
    ],
  },
  {
    id: 'b10-journey',
    zone: 'projects',
    team: 'B10',
    rubric: '10',
    title: 'Project Development Journey',
    sections: [
      { h: 'Starting point', body: ['TODO: where B10 started.'] },
      { h: 'Major developments', body: ['TODO: B10 pivots and milestones.'] },
      { h: 'Challenges', body: ['TODO: B10 challenges.'] },
      { h: 'Lessons learned', body: ['TODO: B10 lessons learned.'] },
    ],
  },
  {
    id: 'b10-legacy',
    zone: 'projects',
    team: 'B10',
    rubric: '11',
    title: 'Project Legacy Plans',
    sections: [
      { h: 'Future direction', body: ['TODO: B10 future direction.'] },
      { h: 'Continuation feasibility', body: ['TODO: how feasible it is to continue B10.'] },
      { h: 'Responsible interest holders', body: ['TODO: who owns B10 next.'] },
      { h: 'Barriers', body: ['TODO: B10 barriers.'] },
    ],
  },

  // ─────────────────────── ZONE 3a · B13 (P1) ───────────────────────
  {
    id: 'b13-rep',
    zone: 'projects',
    team: 'B13',
    rubric: '9',
    object: 'Solar canopy',
    title: 'Representation of the Project',
    kicker: 'Representation of the project',
    media: [{ src: 'media/b13-rendering.svg', caption: 'TODO: replace with B13 3D rendering / poster' }],
    sections: [
      {
        h: 'Goals & intended outcomes',
        body: [
          'Get TPA lots ready for growing EV use in Toronto without overloading a local grid that has limited capacity, and make charging accessible to people who cannot charge at home by offering it at the hub. The design goal is to <strong>reduce strain on the grid</strong>, not only to add more plugs.',
        ],
      },
      {
        h: 'Key achievements',
        bullets: [
          'A four-part system: <strong>solar canopies</strong> (shade for cars and micromobility users, plus extra power), a <strong>battery storage system (BESS)</strong> that charges from solar or from cheap off-peak grid power and covers peak demand, <strong>dynamic load management</strong> (several cars share one charger and power goes where it is needed, so fewer costly chargers are needed), and a <strong>Green P app extension</strong> (enter how long you will stay and your battery level, reserve for 20 minutes, check in with QR).',
          'Deliverables: poster, trifold, 3D rendering, physical model and app mockups.',
          'Feasibility input from GHD.',
        ],
      },
      {
        h: 'Strategies & processes',
        body: [
          'They treated the lot as an energy system, used outside expert input to judge feasibility, and showed the idea in several forms so different audiences could understand it.',
        ],
      },
      {
        h: 'Critical evaluation',
        body: [
          '<strong>Strengths:</strong> systems thinking, a realistic view of the grid, and a very specific interdisciplinary reflection. <strong>Limitations:</strong> high capital cost and a multi-year payback; grid data and sizing still need professional study; the app concept is not yet tested with real drivers.',
        ],
      },
      {
        h: 'Recommendations',
        bullets: [
          'Pilot load management and reservations first, since they are software-heavy and cheaper.',
          'Add solar canopies and BESS once the load data supports them.',
          'Test the app flow (time, battery level, reservation, QR) with real Willard users.',
        ],
      },
    ],
  },
  {
    id: 'b13-journey',
    zone: 'projects',
    team: 'B13',
    rubric: '10',
    object: 'EV charging bay',
    title: 'Project Development Journey',
    kicker: 'From the curb to the hub',
    sections: [
      { h: 'Starting point', body: ['Curbside and residential charging for people who cannot charge at home. It was an equity-driven idea, but it was outside TPA\'s mandate.'] },
      {
        h: 'Major developments',
        bullets: [
          'TPA conversation: curbside dropped and accessibility brought into the hub.',
          'The idea shifted from adding chargers to reducing grid strain.',
          'Solar + BESS + load management worked out as one connected system.',
          'Green P app extension designed (reservations, QR check-in).',
          'GHD input on how to judge feasibility.',
        ],
      },
      { h: 'Challenges', body: ['Disciplines disagreed on what "feasible" means (return on investment, grid data, use of space, reliability); the grid has limited capacity; the payback period is long.'] },
      { h: 'Lessons learned', body: ['If you keep your values but change where you apply them, a pivot does not have to mean giving up the mission. Outside expertise can settle disagreements between disciplines.'] },
    ],
  },
  {
    id: 'b13-legacy',
    zone: 'projects',
    team: 'B13',
    rubric: '11',
    object: 'Battery storage (BESS)',
    title: 'Project Legacy Plans',
    kicker: 'Powering what comes next',
    sections: [
      { h: 'Future direction', body: ['A phased rollout: app reservations and load management → solar canopies → BESS. This could become a model for other Green P mobility hubs.'] },
      { h: 'Continuation feasibility', body: ['Medium. The software pieces can be done soon. The hardware depends on capital budgets and grid studies, and the team openly accepts a multi-year payback.'] },
      { h: 'Responsible interest holders', bullets: ['TPA / Green P (owner and operator)', 'Local electricity utility (grid capacity)', 'Engineering consultants, e.g., GHD', 'EV drivers and micromobility users at Willard', 'Future C4 cohorts'] },
      { h: 'Barriers', bullets: ['Capital cost', 'Grid upgrade timelines', 'Permits for canopy structures', 'Technology changing over the payback period'] },
    ],
  },

  // ─────────────────────── ZONE 3b · B14 (P2) ───────────────────────
  {
    id: 'b14-rep',
    zone: 'projects',
    team: 'B14',
    rubric: '9',
    object: 'Three-bin station',
    title: 'Representation of the Project',
    kicker: 'Representation of the project',
    media: [{ src: 'media/b14-bins.svg', caption: 'TODO: replace with B14 bin concept renderings' }],
    sections: [
      {
        h: 'Goals & intended outcomes',
        body: [
          'Reduce contamination and litter at the Willard hub by helping people sort correctly <strong>at the moment they throw something away</strong>. TPA said coffee cups, lids and mixed packaging confuse people, and that litter creates extra work for staff. That makes this both an environmental problem and an operational one.',
        ],
      },
      {
        h: 'Key achievements',
        bullets: [
          '<strong>Sortify</strong>: a learning game in the style of Duolingo with three stages (Learn the Rules → Which Bin? → Bin Day, where you prepare an item before throwing it out), plus levels, a streak counter and a Q&A section.',
          '<strong>Three bin concepts</strong>: the Urban Geode (garbage), a tree-shaped bin (organics) and a water-bottle-shaped bin (recycling).',
          '<strong>Site plan</strong>: four three-bin stations across P1 and P2, placed near Jane Station, Bike Share and the EV chargers.',
        ],
      },
      { h: 'Strategies & processes', body: ['Education and physical design work together. The game teaches the rules, and the bins help people apply them at the moment of disposal. Stations go where people already walk.'] },
      {
        h: 'Critical evaluation',
        body: [
          '<strong>Strengths:</strong> it addresses a real operating pain point; the prototype works and is public; the team is honest about evidence ("users enjoyed it" is not proof that sorting improved) and rates its SDG 13 link as indirect. <strong>Limitations:</strong> no baseline contamination data yet; it is unclear how many passers-by will play a game; the bins have not yet been tested for durability and cost.',
        ],
      },
      {
        h: 'Recommendations',
        bullets: [
          'Run the QR pilot with a before-and-after contamination audit.',
          'Keep game rules in line with City of Toronto Waste Wizard categories.',
          'Prototype one station near the EV chargers first, where people wait the longest.',
        ],
      },
    ],
    links: [
      { label: '▶ Play Sortify', url: LINKS.sortify },
      { label: 'Toronto Waste Wizard', url: LINKS.wasteWizard },
    ],
  },
  {
    id: 'b14-journey',
    zone: 'projects',
    team: 'B14',
    rubric: '10',
    object: 'QR stand (play Sortify)',
    title: 'Project Development Journey',
    kicker: 'From three directions to one',
    special: 'sortify',
    sections: [
      { h: 'Starting point', body: ['Three directions: user-friendly waste stations, waste monitoring, and circular recovery.'] },
      {
        h: 'Major developments',
        bullets: [
          'Oct 26 TPA meeting: specific confusion points (cups, lids, mixed packaging) and the staff workload caused by litter.',
          'Realization that monitoring and recovery are worth little if customers cannot tell which bin to use, so <strong>correct disposal comes first</strong>.',
          'Sortify game built and deployed publicly.',
          'Bin concepts and four-station site plan designed.',
          'QR-code pilot proposed to measure real impact.',
        ],
      },
      { h: 'Challenges', body: ['No contamination data at the site; showing behaviour change without a field trial; making the game engaging enough that people will actually play it.'] },
      { h: 'Lessons learned', body: ['Sequence matters: get the basics right before adding sophistication. Saying what you have not proven builds credibility.'] },
    ],
    links: [{ label: '▶ Open Sortify in a new tab', url: LINKS.sortify }],
  },
  {
    id: 'b14-legacy',
    zone: 'projects',
    team: 'B14',
    rubric: '11',
    object: 'Station signpost',
    title: 'Project Legacy Plans',
    kicker: 'Keeping the sorting going',
    sections: [
      { h: 'Future direction', body: ['QR pilot → measured results → roll out the four stations → bring back monitoring and circular recovery once correct disposal is established.'] },
      { h: 'Continuation feasibility', body: ['High. The game is live, the stations are not expensive, and the pilot needs little more than QR signs and a contamination audit before and after.'] },
      { h: 'Responsible interest holders', bullets: ['TPA / Green P site operations and staff', 'City of Toronto waste services (sorting rules)', 'Hub users: transit riders, Bike Share users, drivers', 'Future C4 cohorts (game upkeep, data collection)'] },
      { h: 'Barriers', bullets: ['No baseline data', 'Someone needs to keep the game and rules up to date', 'Cost of producing the bins and their durability outdoors', 'Getting passers-by to engage'] },
    ],
  },

  // ─────────────────────── ZONE 4 · CONCLUSION ───────────────────────
  {
    id: 'conclusion',
    zone: 'conclusion',
    rubric: '12',
    object: 'Exit gate',
    title: 'Integrative Reflection',
    kicker: 'Leaving the lot',
    sections: [
      {
        h: 'Major takeaways',
        body: [
          'Seen together, B13 and B14 make the same argument from two directions. <strong>A parking lot is a living system</strong>, with energy coming in, materials going out, and people in between making small decisions at chargers and bins. The best designs in this section act at those moments, and they started to work once the teams fitted them to what the partner can own.',
        ],
      },
      {
        h: 'Lessons for managers',
        bullets: [
          'Manage teams that share a site as one portfolio. Their overlap is where the value is.',
          'Arrange partner contact early and often. Every major pivot in this section came from a partner conversation.',
          'Ask for evidence, and reward honesty about what is not yet proven.',
          'Use outside expertise to settle disagreements between disciplines.',
          'Plan the handover from the start, because student projects end with the term.',
        ],
      },
      {
        h: 'Impact of projects & partnerships',
        body: [
          'TPA receives two concepts that fit together, a working public game, a phased energy roadmap, and a joint pilot design. The students gained practice in pivoting, in working across disciplines, and in turning a partner\'s constraints into design requirements.',
        ],
      },
      {
        h: 'Broader implications',
        body: [
          'Many cities are rethinking parking. This section suggests lots will become small infrastructure hubs that produce, store and share energy, manage material flows and shape behaviour. Cross-disciplinary student work, done honestly and tied to a real operator, is a cheap way to try out that future.',
        ],
      },
    ],
  },
];

export const ITEM_BY_ID = Object.fromEntries(ITEMS.map((i) => [i.id, i]));

// The clickable stops in the lot: one per section, and one per team inside
// Individual Project Analysis. Each panel shows its rubric items in order.
export const PANELS = [
  {
    id: 'intro',
    zone: 'intro',
    title: 'Introduction',
    kicker: 'Section 1 · The entrance',
    object: 'Entrance: welcome sign, directory, ticket booth, billboard',
    items: ['title', 'toc', 'intro', 'challenge'],
  },
  {
    id: 'section',
    zone: 'section',
    title: 'Section-Level Analysis',
    kicker: 'Section 2 · The central plaza',
    object: 'Central plaza: kiosk, traffic light, journey walk, future sign',
    items: ['synthesis', 'outcomes', 'journey', 'legacy'],
  },
  {
    id: 'b8',
    zone: 'projects',
    team: 'B8',
    title: 'B8 · TODO: Project title',
    kicker: 'Section 3 · Individual Project Analysis',
    object: 'B8 project pad (placeholder)',
    items: ['b8-rep', 'b8-journey', 'b8-legacy'],
  },
  {
    id: 'b10',
    zone: 'projects',
    team: 'B10',
    title: 'B10 · TODO: Project title',
    kicker: 'Section 3 · Individual Project Analysis',
    object: 'B10 project pad (placeholder)',
    items: ['b10-rep', 'b10-journey', 'b10-legacy'],
  },
  {
    id: 'b13',
    zone: 'projects',
    team: 'B13',
    title: 'B13 · Electrify Tomorrow',
    kicker: 'Section 3 · Individual Project Analysis',
    object: 'P1: solar canopy, charging bay, battery storage',
    items: ['b13-rep', 'b13-journey', 'b13-legacy'],
  },
  {
    id: 'b14',
    zone: 'projects',
    team: 'B14',
    title: 'B14 · Sortify',
    kicker: 'Section 3 · Individual Project Analysis',
    object: 'P2: three-bin station, QR stand, signpost',
    items: ['b14-rep', 'b14-journey', 'b14-legacy'],
  },
  {
    id: 'conclusion',
    zone: 'conclusion',
    title: 'Conclusion',
    kicker: 'Section 4 · The exit gate',
    object: 'Exit gate',
    items: ['conclusion'],
  },
];

export const PANEL_BY_ID = Object.fromEntries(PANELS.map((p) => [p.id, p]));
