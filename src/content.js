// ─────────────────────────────────────────────────────────────
//  ALL PORTFOLIO TEXT LIVES HERE.
//  Search for "TODO" to find names, images and details to fill in.
//  Body strings may contain simple HTML (<strong>, <em>, <a>).
// ─────────────────────────────────────────────────────────────

export const TEAM = {
  portfolioTitle: 'Re-imagining Parking',
  portfolioSubtitle:
    'Section B Management e-Portfolio · C4 3.0 F26 · TPA Green P Mobility Hub, 265 Willard Ave',
  section: 'Section B',
  course: 'C4 3.0 F26: Cross-Campus Capstone Classroom (C4), York University',
  // Each Launchpad team with its Management-team manager.
  // members: { name, faculty }. An empty list shows "Team details coming soon".
  teams: [
    {
      code: 'B8',
      name: 'Redesigning the Lot: Safe, Secure, Accessible',
      manager: 'Mehrsa Shams',
      members: [], // TODO: B8 members
    },
    {
      code: 'B10',
      name: 'Beyond Parking: From Liminal Space to Third Place',
      manager: 'Ammar Mohamed',
      members: [
        { name: 'Nina Dang', faculty: 'Lassonde School of Engineering' },
        { name: 'Leighann Catipon', faculty: 'Faculty of Liberal Arts & Professional Studies' },
        { name: 'Jasmeet Gill', faculty: 'Faculty of Liberal Arts & Professional Studies' },
        { name: 'Mahtab Rezaee', faculty: 'Faculty of Science' },
        { name: 'Ryan Vurinaris', faculty: 'Faculty of Environmental & Urban Change' },
        { name: 'Parastou Ghasemifard', faculty: 'Faculty of Science' },
        { name: 'Louis Wai Hei Leung', faculty: 'Lassonde School of Engineering' },
        { name: 'Giovanni Smith-Alvarez', faculty: 'Lassonde School of Engineering' },
      ],
    },
    {
      code: 'B13',
      name: 'Electrify Tomorrow',
      manager: 'May Sharifi',
      members: [
        { name: 'Ephratah', faculty: 'Lassonde School of Engineering' },
        { name: 'Jessica', faculty: 'Faculty of Liberal Arts & Professional Studies' },
        { name: 'Fabian', faculty: 'Faculty of Environmental & Urban Change' },
        { name: 'Craig', faculty: 'Faculty of Environmental & Urban Change' },
        { name: 'Mohammed', faculty: 'Lassonde School of Engineering' },
        { name: 'Amir', faculty: 'School of the Arts, Media, Performance & Design' },
        { name: 'Varvara', faculty: 'Faculty of Science' },
        { name: 'Khoi', faculty: 'Lassonde School of Engineering' },
        { name: 'Catalin', faculty: 'Schulich School of Business' },
      ],
    },
    {
      code: 'B14',
      name: 'Sortify: Making Waste Sorting More Engaging',
      manager: 'May Sharifi',
      members: [
        { name: 'Muhammad Afaq', faculty: 'Faculty of Liberal Arts & Professional Studies · Economics' },
        { name: 'Kamyar Ahmadi', faculty: 'Faculty of Health · Biology' },
        { name: 'Mariam Ahmed', faculty: 'Faculty of Health · Psychology' },
        { name: 'Giuseppe Azzarito', faculty: 'Lassonde School of Engineering · Mechanical Engineering' },
        { name: 'Adam Cherti', faculty: 'Faculty of Science · Physics' },
        { name: 'Danielle Glover', faculty: 'Faculty of Liberal Arts & Professional Studies · Children, Childhood & Youth' },
        { name: 'Masarrat Khan', faculty: 'Faculty of Environmental & Urban Change · Cities, Regions, Planning' },
        { name: 'Luke Memmo', faculty: 'Lassonde School of Engineering · Civil Engineering' },
        { name: 'Hyeonbeen Yoon (Ida)', faculty: 'Lassonde School of Engineering · Computer Science' },
      ],
    },
  ],
  partner: {
    organization: 'Toronto Parking Authority (TPA), Green P · GHD',
    site: 'Green P Mobility Hub, 265 Willard Ave, Toronto',
  },
  advisors: ['GHD (engineering consultancy): partner to B8, B10 and B13, including feasibility input'],
};

export const LINKS = {
  sortify: 'https://wastedisposalgame.vercel.app',
  greenP: 'https://parking.greenp.com',
  yorkU: 'https://www.yorku.ca',
  ghd: 'https://www.ghd.com',
  sdg3: 'https://sdgs.un.org/goals/goal3',
  sdg7: 'https://sdgs.un.org/goals/goal7',
  sdg8: 'https://sdgs.un.org/goals/goal8',
  sdg9: 'https://sdgs.un.org/goals/goal9',
  sdg11: 'https://sdgs.un.org/goals/goal11',
  sdg12: 'https://sdgs.un.org/goals/goal12',
  sdg13: 'https://sdgs.un.org/goals/goal13',
  wasteWizard: 'https://www.toronto.ca/services-payments/recycling-organics-garbage/waste-wizard/',
  transformTO:
    'https://www.toronto.ca/services-payments/water-environment/environmentally-friendly-city-initiatives/transformto/',
};

export const SDGS = [
  { n: 3, name: 'Good Health & Well-being', color: '#4C9F38', url: LINKS.sdg3, teams: 'B8' },
  { n: 7, name: 'Affordable & Clean Energy', color: '#FCC30B', url: LINKS.sdg7, teams: 'B8 (solar) · B13' },
  { n: 8, name: 'Decent Work & Economic Growth', color: '#A21942', url: LINKS.sdg8, teams: 'B10' },
  { n: 9, name: 'Industry, Innovation & Infrastructure', color: '#FD6925', url: LINKS.sdg9, teams: 'B8 · B13' },
  { n: 11, name: 'Sustainable Cities & Communities', color: '#FD9D24', url: LINKS.sdg11, teams: 'All four teams' },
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
          'This e-Portfolio is the legacy piece for <strong>Section B</strong> of the C4 Cross-Campus Capstone Classroom. It brings together the work of four Launchpad teams (<strong>B8, B10, B13 and B14</strong>) and the Management team that supported them. The teams worked with the <strong>Toronto Parking Authority (TPA / Green P)</strong>, with input from the engineering firm <strong>GHD</strong>, on the Green P mobility hub at <strong>265 Willard Ave</strong>. B8 also studied TPA\'s lot at 265 Armadale.',
          'Team <strong>B8, Redesigning the Lot</strong>, looked at safety and accessibility: how everyone can arrive, find their way, move through the lot and leave safely and confidently. Team <strong>B10, Beyond Parking</strong>, looked at people: how a lot where drivers park and leave could become a "third place" where they stay, using rotating pop-ups paid for by partners. Team <strong>B13, Electrify Tomorrow</strong>, looked at EV charging: how a lot built for parked cars can become a hub for charging them. Team <strong>B14, Sortify</strong>, looked at waste: how to get the people passing through the hub to put the right item in the right bin.',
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
          '<em>How might TPA re-imagine the Green P mobility hub at 265 Willard Ave so it delivers a seamless mobility experience, with choice, ease and speed, for everyone who moves through it?</em>',
          'Each Launchpad team answered a part of this question: B8 through safety and accessibility, B10 through what people do at the hub, B13 through energy, and B14 through waste.',
        ],
      },
      {
        h: 'Our partner: mission, vision & priorities',
        body: [
          '<strong>Mission:</strong> "To re-imagine how Toronto moves by creating a seamless mobility experience that delivers on choice, ease, and speed through Toronto."',
          '<strong>Vision:</strong> "To be recognized as one of the world\'s best providers of sustainable parking, bike share and last mile mobility experiences."',
          'TPA\'s five <strong>operational imperatives</strong>, and how the section\'s projects connect to them:',
        ],
        bullets: [
          '<strong>Build a Great Place to Work:</strong> B14 tackles litter that creates extra work for site staff.',
          '<strong>Drive Sustainable Growth:</strong> B10 looks for revenue beyond parking fees; B13 prepares lots for EV growth without overloading the grid.',
          '<strong>Strengthen the Core, Execute with Excellence:</strong> B13\'s load management gets more out of fewer chargers; B14 gets the basics of correct disposal right first.',
          '<strong>Connect with our Customers:</strong> B10 gives drivers somewhere to be while they wait; B13 extends the Green P app; B14 teaches sorting through a game.',
          '<strong>Innovate with our City Stakeholders/Partners:</strong> B10\'s partner tiers, B13\'s work with utilities and engineers, and B14\'s alignment with City waste rules.',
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
          'Together the four teams touch seven Sustainable Development Goals. SDG 11 (sustainable cities) is the one every team shares. Following B14\'s own approach, we separate direct effects from indirect ones. B14 called its link to SDG 13 indirect, and we agree.',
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
    kicker: 'Reading the projects together',
    special: 'compare',
    sections: [
      {
        h: 'Common threads',
        bullets: [
          '<strong>Every team changed direction after TPA feedback.</strong> B8 switched from tall streetlights to low ring lights after TPA pointed out that streetlights shine into nearby homes, which is the clearest documented case in the section of feedback changing a design. B10 dropped its all-in-one Green P Connect app because TPA said the idea was too broad and its own digital work was already under way. B13 dropped curbside and residential charging and moved the accessibility goal into the hub. B14 narrowed three directions down to "correct disposal first".',
          '<strong>Each team treats the lot as a system.</strong> B8 treats it as a system of perception and movement (lighting → visibility → wayfinding → help nearby). B10 treats it as a social and economic system (partners → pop-ups → time spent on site → revenue). B13 treats it as an energy system (solar → storage → load management → app). B14 treats it as a system of behaviour and materials (game → bin design → station placement → measurement).',
          '<strong>Each designs for the moment of use</strong>: walking alone to a car after dark (B8), the hour or more an EV driver waits at a charger (B10), the 20-minute charger reservation and QR check-in (B13), and the moment someone stands at a bin holding a coffee cup (B14).',
          '<strong>Shared site observations.</strong> B8 and B10 independently noticed the same problems at Willard: no clear path to Bike Share, weak wayfinding, and a lot that feels unsafe after dark. Both also considered parcel lockers and a coffee kiosk early on and dropped them: B8 because basic safety had to come first, B10 because of cost and approvals.',
          '<strong>Each works through the Green P ecosystem, with one tension to flag.</strong> B13 extends the Green P app and B14 places stations around existing hub features. B10 was told TPA\'s digital work is already under way, which TPA should weigh against B13\'s proposed app extension.',
        ],
      },
      {
        h: 'Comparisons & contrasts',
        body: ['See the side-by-side table below.'],
      },
      {
        h: 'Interdisciplinary connections',
        body: [
          'B13\'s reflection names the conflict outright. Business cared about return on investment, science about grid data, environmental and urban studies about how space is used, and engineering about reliability. Outside input from GHD helped the team agree on how to judge feasibility. B8\'s ethics work is the strongest in the section. It uses Crime Prevention Through Environmental Design (CPTED), separates actual safety from perceived safety, notes that more CCTV can make racialized users feel less welcome, and admits that thinking about a group is not the same as involving them. B14\'s mix shows in the work itself: game design and learning from education and UX, bin shapes from industrial design, and station placement from urban planning.',
        ],
      },
      {
        h: 'Shared challenges',
        bullets: [
          '<strong>No baseline data.</strong> Nobody measures contamination at the site (B14), grid capacity sets hard limits that are hard to model from outside (B13), and nobody has measured how safe users feel at night (B8).',
          '<strong>Partner constraints.</strong> Good ideas outside TPA\'s mandate had to be dropped or reshaped.',
          '<strong>Proving impact in one term.</strong> B8, B13 and B14 rely on proposed pilots or testing plans. B10 ran a real pilot, but on campus with students rather than at Willard with EV drivers, and no money changed hands.',
          '<strong>Converting a concept into operations.</strong> Staff workload, maintenance and capital budgets decide what actually gets built.',
        ],
      },
      {
        h: 'Integrative insights',
        body: [
          '<strong>The charging session is a captive moment.</strong> B13\'s app has drivers reserve a charger for about 20 minutes. B14 needs a few minutes of attention to teach sorting rules. A three-bin station at the chargers (already in B14\'s site plan), with a QR code linking to Sortify shown in the Green P app during charging, joins the two projects for almost no extra cost.',
          '<strong>One app, two behaviours.</strong> If the Green P app already handles reservations and QR check-in, it can also host the Sortify module and the QR contamination pilot. That gives TPA one channel to maintain and one data dashboard.',
          '<strong>Two answers to the EV wait.</strong> B8 moves the chargers next to the community buildings so owners can run errands and still watch their car. B10 puts pop-ups beside the chargers so waiting drivers have something to do. They are compatible: chargers near the buildings, with a pop-up and good lighting between them.',
          '<strong>Solar shows up twice.</strong> B8 uses it for lighting and the safety hub; B13 uses it for charging and battery storage. One solar canopy could feed both.',
          '<strong>The EV charging wait links three teams.</strong> B10 found drivers wait up to an hour on fast chargers and several hours on Level 2, with nowhere to go. A B10 pop-up on 2–4 spots next to B13\'s chargers, with one of B14\'s sorting stations beside it, turns that wait into a single "charging plaza" pilot. Drivers get somewhere to be, vendors get customers, and the bins catch the cups the pop-up creates.',
          '<strong>Measure before you scale.</strong> B14 proposed before-and-after measurement and B13 accepted a long payback. Together they point to a single pilot framework: one pilot zone at Willard, with baseline data on energy draw and contamination, reviewed together.',
        ],
      },
    ],
    compare: {
      cols: ['', 'B8', 'B10', 'B13 · Electrify Tomorrow', 'B14 · Sortify'],
      rows: [
        ['Flow being managed', 'Sense of safety and access', 'People & time on site', 'Energy (electrons)', 'Materials (waste)'],
        ['Core problem', 'Secluded, poorly lit lot; confusing layout and signs', 'Lot is car storage only; reliance on parking fees; idle EV wait time', 'Grid limits vs. rising EV demand', 'Bin confusion, unmeasured contamination, staff burden'],
        ['Pivot', 'Tall streetlights → low ring lights + solar (TPA, Demo Day)', 'App + amenities → partner-funded pop-ups', 'Curbside/residential → inside the hub', 'Three directions → correct disposal first'],
        ['Main lever', 'Lighting, nature, visibility, wayfinding', 'Partnerships + programming', 'Infrastructure + software', 'Education + physical design'],
        ['Cost profile', 'Moderate, in stages (safety hub ≈ $21.8k before tax)', 'Very low, partner-funded (~$243 pilot)', 'High capital, multi-year payback', 'Low cost, quick to pilot'],
        ['Evidence stance', '20+ sources and a CPTED ethics table; no test results yet', 'Real pilot with survey data; says plainly revenue is unproven', 'Feasibility via GHD/industry input', 'Explicit about not overclaiming; QR pilot proposed'],
        ['Delivery channel', 'Physical redesign of the lot', 'Physical pop-ups on site', 'Green P app extension', 'Web game + on-site stations'],
        ['Standout strength', 'Ethics and visible response to feedback', 'Tested within the term with real users', 'Interdisciplinary reflection', 'Honesty about evidence'],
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
          'Four complete, partner-tested concepts for the <strong>same site</strong>, which fit together rather than compete.',
          '<strong>B8:</strong> a staged safety and accessibility redesign: a costed safety hub, ring lights and reflective markings, AODA-based accessible parking, and relocated Bike Share and EV chargers.',
          '<strong>B10:</strong> a real pop-up pilot (Dec 2, about $243, sponsored by Celsius) with 92.7% of attendees satisfied, 9 of 16 businesses ready to join a program, and a full partner and fee model for TPA.',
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
      { when: 'Research', what: 'Site visits at 265 Willard (and 265 Armadale for B8): Jane Station, Bike Share, EV chargers, lighting and layout.' },
      { when: 'Oct 26', what: 'TPA meeting: bin confusion (cups, lids, mixed packaging) and litter workload surface for B14.' },
      { when: 'Pivot', what: 'B8 swaps streetlights for low ring lights; B13 moves accessibility into the hub; B14 commits to "correct disposal first".' },
      { when: 'Build', what: 'Sortify game, bin concepts, solar/BESS system design, app mockups, physical model.' },
      { when: 'Demo Day', what: 'Feedback adds solar power to B8\'s lighting.' },
      { when: 'Dec 2', what: 'B10 runs its pop-up pilot at York\'s Atkinson lot, the only live field test in the section.' },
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
          'Successes: a live, public game; a real pop-up pilot; a costed safety hub design; a rich set of physical and digital prototypes; pivots the partner supported. Setbacks: time lost on scope the partner could not adopt, and only one field test (B10\'s, and off-site) within the term. TODO: add any section-specific setbacks (scheduling, team changes, access to the site).',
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
          '<strong>Run a joint "charging plaza" pilot at Willard:</strong> B10\'s 4-week pop-up trial on 2–4 spots beside the EV chargers, one of B14\'s three-bin stations with a QR code linking to Sortify, and before-and-after measures of dwell time, vendor sales and contamination.',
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
          'This portfolio, the four final reports, the Sortify code, the B13 renderings and model, B10\'s pop-up guide and tools, and B8\'s costed safety hub design together make a handover package. TODO: link a shared folder (Drive/OneDrive) containing the reports, posters and source files for TPA and future cohorts.',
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

  // ─────────────────────── B8 · Redesigning the Lot ───────────────────────
  {
    id: 'b8-rep',
    zone: 'projects',
    team: 'B8',
    rubric: '9',
    title: 'Representation of the Project',
    special: 'stats',
    stats: [
      { value: '5', label: 'site issues found at Willard and Armadale' },
      { value: '4 × 3 m', label: 'solar-lit safety hub with an emergency call system' },
      { value: '$21.8k', label: 'safety hub cost before tax ($21,821.25)' },
      { value: '4 + 6', label: 'accessible spots needed at Willard and Armadale (AODA)' },
      { value: '20+', label: 'annotated research sources' },
    ],
    statsNote: 'Partners: TPA and GHD. Lens: safety, security and accessibility.',
    sections: [
      {
        h: 'Goals & intended outcomes',
        body: [
          '<em>"How might a mobility hub allow everyone to arrive, understand the space, move through it and leave safely and confidently?"</em>',
          'Site visits to 265 Willard and 265 Armadale found five issues: sparse lighting (the few lamps tucked into corners), a confusing layout (including a Bike Share station outside the lot and blocked by a wall), misleading signage (a walkway sign with no painted crosswalk), a lot so long you can\'t see the services at the far end, and a generally uninviting look. The team turned these into two problem statements:',
        ],
        bullets: [
          '<strong>Safety and security:</strong> women and people of colour feel unsafe alone at night because the lot is secluded, poorly lit and has no way to get help.',
          '<strong>Accessibility:</strong> older adults and people with disabilities struggle because the layout is confusing and signs are unclear or missing.',
        ],
      },
      {
        h: 'Key achievements',
        bullets: [
          '<strong>Safety hub:</strong> a 4 × 3 m aluminum shelter near the entrance with seating, solar LED lighting and an emergency call system, costed at $21,821.25 before tax.',
          '<strong>Lighting:</strong> ring lights around trees and reflective MMA paint on pavement markings, on timers and partly solar-powered.',
          '<strong>Accessible parking set by AODA rules:</strong> 4 spots for Willard and 6 for Armadale, placed in pairs that share access aisles, along the edges nearest the TTC station and businesses.',
          '<strong>Better connections:</strong> Bike Share moved to the edge closest to Jane Station, and EV chargers moved next to the community buildings so owners can watch their car from inside.',
          '<strong>Wayfinding:</strong> painted walkways, clearer signage, braille and an emergency button.',
          'A design that can be built <strong>in stages</strong>, so TPA can spread out the cost.',
        ],
      },
      {
        h: 'Strategies & processes',
        body: [
          'The core idea is that how a place makes people feel matters, not only whether it is statistically safe. So the redesign uses lighting, nature, visibility and clear wayfinding to make the lot feel welcoming, without major construction. The team grounded this in Crime Prevention Through Environmental Design (CPTED) and in 20+ annotated sources, with a focused second round of research on equity in bike sharing.',
        ],
      },
      {
        h: 'Critical evaluation',
        body: [
          '<strong>Strengths:</strong> the best ethics section in the section. It sets out CPTED in a table, separates actual safety from perceived safety, warns that more CCTV can make racialized users feel less welcome, and admits that thinking about these groups is not the same as involving them in the design. Partner feedback visibly changed the design, and the research is thorough.',
          '<strong>Limitations:</strong>',
        ],
        bullets: [
          'The "Project Itself" section is one paragraph about the safety hub; the lighting, layout and parking design are only explained in the Justification section.',
          'Some facts don\'t line up across sections. The address sometimes appears as "256 Willard", and the project statement lists SDGs 3, 7, 11 and 16 while the SDG section covers 3, 7, 9 and 11.',
          'The SDG 7 case rests on the project being "affordable", but SDG 7 is about clean energy. The solar lighting is the stronger link.',
          '<strong>Possible compliance gap:</strong> by the team\'s own math Armadale needs 6 accessible spots, but splitting 10 spots across both lots leaves it with 5. The team treats the two lots as one, which TPA may not accept.',
          'A user-testing plan is described, but no results are reported, and one source is a Reddit post.',
          'The process and interdisciplinary reflections read as generic (for example, "mobility points across campus"), and the team\'s disciplines are never named.',
        ],
      },
      {
        h: 'Recommendations',
        bullets: [
          'Give Armadale its full 6 accessible spots, unless TPA confirms that pooling across lots meets AODA.',
          'Build the safety hub and ring lighting first, then test with the groups named in the problem statements: women, people of colour, older adults and people with disabilities.',
          'Measure perceived safety at night before and after, alongside lighting levels.',
          'Make one corrected version of the report (address, SDG list) before it is handed to TPA.',
        ],
      },
    ],
  },
  {
    id: 'b8-journey',
    zone: 'projects',
    team: 'B8',
    rubric: '10',
    title: 'Project Development Journey',
    sections: [
      {
        h: 'Starting point',
        body: [
          'Site visits to 265 Willard and 265 Armadale through a safety, security and accessibility lens. Early ideas included parcel lockers and a coffee kiosk.',
        ],
      },
      {
        h: 'Major developments',
        bullets: [
          'The five site issues were narrowed into two problem statements (safety and security, accessibility).',
          'Parcel lockers and the coffee kiosk were dropped, because basic safety had to come first.',
          'TPA pointed out that tall streetlights shine into nearby homes. The team added <strong>"impact on community rhythm"</strong> as a design constraint and switched to low ring lights.',
          'Demo Day feedback added solar power to the lighting.',
          'AODA calculations set the accessible parking, and the safety hub was costed.',
        ],
      },
      {
        h: 'Challenges',
        bullets: [
          'Designing for groups the team could not directly involve in the design.',
          'Balancing brighter lighting against neighbours\' homes.',
          'Splitting accessible parking across two lots while meeting AODA rules.',
          'Keeping facts consistent across a long report.',
        ],
      },
      {
        h: 'Lessons learned',
        bullets: [
          'Partner constraints such as "don\'t light up the neighbours" can lead to a better design.',
          'Feeling safe and being safe are different goals, and both matter.',
          'Thinking about users is not the same as involving them.',
        ],
      },
    ],
  },
  {
    id: 'b8-legacy',
    zone: 'projects',
    team: 'B8',
    rubric: '11',
    title: 'Project Legacy Plans',
    sections: [
      {
        h: 'Future direction',
        body: [
          'A staged rollout: the safety hub and ring lighting near the entrance first, then reflective markings and wayfinding, then the accessible parking layout and moving Bike Share and the EV chargers. The same approach could be used at Armadale and other Green P lots.',
        ],
      },
      {
        h: 'Continuation feasibility',
        body: [
          '<strong>Medium–high.</strong> Most measures need no major construction and can be phased, and the safety hub has a real cost estimate. Moving the EV chargers and Bike Share depends on electrical work and on Bike Share operations.',
        ],
      },
      {
        h: 'Responsible interest holders',
        bullets: [
          'TPA / Green P: owner, operator and budget holder',
          'GHD: engineering and lighting design',
          'Bike Share operations: moving the station',
          'Neighbours of the lot: light spill and community rhythm',
          'Women, people of colour, older adults and people with disabilities: to be involved in testing',
          'Future C4 cohorts: user testing and safety measurement',
        ],
      },
      {
        h: 'Barriers',
        bullets: [
          'Cost (a $21.8k safety hub, plus lighting and paint)',
          'Following AODA rules lot by lot',
          'Electrical work to move EV chargers',
          'Keeping emergency call systems maintained and monitored',
          'No user-testing results yet',
        ],
      },
    ],
  },

  // ─────────────────────── B10 · Beyond Parking ───────────────────────
  {
    id: 'b10-rep',
    zone: 'projects',
    team: 'B10',
    rubric: '9',
    title: 'Representation of the Project',
    special: 'stats',
    stats: [
      { value: '92.7%', label: 'of attendees satisfied' },
      { value: '94.5%', label: 'felt safe' },
      { value: '87.3%', label: 'said the lot felt more welcoming than usual' },
      { value: '69.1%', label: 'found the pop-up by walking past' },
      { value: '9 / 16', label: 'businesses would join a permanent program' },
      { value: '~$243', label: 'pilot cost, sponsored by Celsius' },
    ],
    statsNote: 'Dec 2 pilot at York\'s Atkinson parking lot. Survey: 65 responses before the event, 55 after.',
    sections: [
      {
        h: 'Goals & intended outcomes',
        body: [
          'Turn 265 Willard from car storage into a <strong>"third place"</strong>: sociologist Ray Oldenburg\'s term for an informal gathering space outside home and work. Today people park, charge or grab a Bike Share and leave.',
        ],
        bullets: [
          '<strong>New revenue:</strong> parking fees bring in about 89% of TPA\'s budgeted revenue for 2026, so other income would reduce that dependence.',
          '<strong>Time spent on site:</strong> EV drivers wait under an hour on the fast charger and several hours on Level 2, with nowhere to sit or buy a drink.',
          '<strong>The plan:</strong> rotating pop-ups paid for by partners, set up on a few underused parking spots, with no construction needed.',
        ],
      },
      {
        h: 'Key achievements',
        bullets: [
          'Ran a <strong>live pop-up pilot</strong> on December 2 at York\'s Atkinson parking lot, sponsored by Celsius energy drinks, for about $243. The results are in the tiles above.',
          'Contacted <strong>16 businesses</strong>; <strong>9</strong> said they would join a permanent program.',
          'Built a complete handover for TPA: partner tiers, a proposed fee model, a Willard plan, a 12-month roadmap, an 8-step pop-up guide, and reusable tools.',
        ],
      },
      {
        h: 'Strategies & processes',
        bullets: [
          '<strong>Test a real version within the term</strong> instead of only proposing one.',
          '<strong>Let partners pay:</strong> sponsors and vendors cover the cost, so TPA needs no capital spending.',
          '<strong>Be seen on site:</strong> 69.1% of attendees found the pop-up just by walking past, far more than through Instagram.',
          '<strong>Learn from partner outreach:</strong> brands with campus ambassador programs moved fastest.',
        ],
      },
      {
        h: 'Critical evaluation',
        body: [
          '<strong>Strengths:</strong> the only team in the section with live field data, a low-cost model TPA could start quickly, and honesty about its limits. <strong>Limitations</strong> (which the report states plainly several times): no money changed hands, nothing was sold and no partner paid a fee, so the revenue model is untested. The pilot was on campus with students, not at Willard with EV drivers, and the survey results are self-reported.',
        ],
      },
      {
        h: 'Recommendations',
        bullets: [
          'Run the proposed 4-week trial at Willard on 2–4 spots near the EV chargers.',
          'Charge a real fee during the trial, so the revenue model is actually tested.',
          'Measure what TPA cares about: time EV drivers spend on site, vendor sales and fees collected.',
          'Start with brands that have ambassador programs, and line up local cafés well in advance.',
        ],
      },
    ],
  },
  {
    id: 'b10-journey',
    zone: 'projects',
    team: 'B10',
    rubric: '10',
    title: 'Project Development Journey',
    sections: [
      {
        h: 'Starting point',
        body: [
          'Two broad ideas: <strong>Green P Connect</strong>, an app combining all of TPA\'s mobility services, and <strong>Green P+</strong>, which added amenities and business partners to the lots.',
        ],
      },
      {
        h: 'Major developments',
        bullets: [
          'TPA said both ideas were too broad, and that its own digital work was already under way, so the team <strong>dropped the app</strong>.',
          'The team compared <strong>community art and lighting</strong> with <strong>pop-ups</strong>, and chose pop-ups because they could earn revenue and could be tested within the term.',
          'Reached out to 16 businesses and secured Celsius as the pilot sponsor.',
          'Ran the <strong>December 2 pilot</strong>, with surveys before and after.',
          'Turned the results into partner tiers, a fee model and a plan for Willard.',
        ],
      },
      {
        h: 'Challenges',
        bullets: [
          'Small cafés can\'t commit on short notice.',
          'Chains need head-office approval.',
          'The only site available to test on was on campus, not Willard.',
          'No transactions took place, so revenue could not be shown.',
        ],
      },
      {
        h: 'Lessons learned',
        bullets: [
          'Being visible on site matters more than social media.',
          'Partners with ambassador programs can say yes quickly; local businesses need more time.',
          'A small real test teaches more than a big plan, but only if you are clear about what it did not prove.',
        ],
      },
    ],
  },
  {
    id: 'b10-legacy',
    zone: 'projects',
    team: 'B10',
    rubric: '11',
    title: 'Project Legacy Plans',
    sections: [
      {
        h: 'Future direction',
        body: [
          'A <strong>12-month roadmap in three phases</strong>, starting with a 4-week trial at Willard on 2–4 spots near the EV chargers with nearby cafés such as Zaza and Coffee Tree. An <strong>8-step guide</strong> shows how to run each pop-up.',
        ],
      },
      {
        h: 'What TPA receives',
        bullets: [
          '<strong>Three partner tiers:</strong> sampling sponsors, local vendor stalls, and nearby businesses offering discounts to Green P customers.',
          '<strong>Proposed fees:</strong> a $100/day stall fee, 10% of vendor sales, or $250 per sponsored event.',
          '<strong>Reusable tools:</strong> survey templates, an outreach tracker and a food safety guide.',
        ],
      },
      {
        h: 'Continuation feasibility',
        body: [
          '<strong>High for the trial:</strong> it needs no construction, costs little, and 9 businesses have already said they are interested. <strong>Still unproven:</strong> whether partners will actually pay the proposed fees, and whether EV drivers at Willard behave like students on campus.',
        ],
      },
      {
        h: 'Responsible interest holders',
        bullets: [
          'TPA / Green P: site, permissions, fee collection',
          'Sponsors and vendors (e.g., Zaza, Coffee Tree, brands with ambassador programs)',
          'EV drivers, transit riders and Bike Share users at Willard',
          'City of Toronto: food safety and permit rules',
          'Future C4 cohorts: running and measuring trials',
        ],
      },
      {
        h: 'Barriers',
        bullets: [
          'The revenue model has not been tested',
          'Partner lead times and head-office approval',
          'Permits and food safety requirements',
          'Giving up paid parking spots for pop-ups',
          'Weather and seasons, since outdoor pop-ups in Toronto are harder in winter (our analysis)',
        ],
      },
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
          'Seen together, B8, B10, B13 and B14 make the same argument from four directions. <strong>A mobility hub is much more than a parking lot</strong>. It has energy coming in, materials going out, and people who could stay instead of leaving, making small decisions at chargers, bins, pop-ups and on the walk back to the car after dark. The best designs in this section act at those moments, and they started to work once the teams fitted them to what the partner can own.',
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
    title: 'B8 · Redesigning the Lot',
    kicker: 'Section 3 · Individual Project Analysis',
    object: 'Safety hub, ring-lit trees, accessible parking, wayfinding',
    items: ['b8-rep', 'b8-journey', 'b8-legacy'],
  },
  {
    id: 'b10',
    zone: 'projects',
    team: 'B10',
    title: 'B10 · Beyond Parking',
    kicker: 'Section 3 · Individual Project Analysis',
    object: 'Pop-up market: tents, vendor stall, seating',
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
