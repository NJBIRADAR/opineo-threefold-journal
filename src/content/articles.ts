import { images } from "@/lib/media";

import type { Article } from "./types";

/**
 * Launch editorial set. Content avoids invented statistics, polling or credentials:
 * claims are framed as fact, analysis, assessment or forecast, with primary sources listed.
 */
export const ARTICLES: Article[] = [
  /* ───────────────────────── Institutional Analysis ───────────────────────── */
  {
    slug: "how-fair-is-indias-recruitment-system-for-youth",
    pillar: "institutional",
    topic: "Recruitment",
    kind: "Analysis",
    featured: true,
    series: "Governance Review",
    title: "How Fair Is India’s Recruitment System for Youth?",
    deck: "Public recruitment is one of the most consequential interfaces between the state and young citizens. We examine where fairness is built in — and where it is tested.",
    date: "2026-11-18",
    image: images.examHall,
    imageAlt: "Rows of candidates writing a competitive recruitment examination in a large hall",
    sections: [
      {
        id: "introduction",
        heading: "Introduction",
        body: [
          "For millions of young Indians, a government job remains a defining aspiration: a promise of security, dignity and public service. The recruitment system that stands between that aspiration and an appointment letter is therefore not a technical matter. It is one of the most visible tests of whether public institutions treat citizens fairly.",
          "This review looks at fairness across three dimensions — integrity of the examination, predictability of the process, and the ability of candidates to contest decisions — and asks what a credible reform agenda would prioritise.",
        ],
      },
      {
        id: "why-it-matters",
        heading: "Why It Matters",
        body: [
          "Recruitment shapes the quality of the state itself. The officials selected today will deliver services, enforce laws and manage public money for decades. A process that is perceived as unfair also carries a cost beyond any single examination: it erodes trust in institutions among the very generation whose confidence the state most needs.",
          "Candidates frequently invest years of preparation. When an examination is cancelled, delayed or litigated, the loss is borne disproportionately by those with the fewest resources to wait.",
        ],
        quote: "A recruitment system is fair only when it is predictable, secure and contestable.",
      },
      {
        id: "institutional-framework",
        heading: "Institutional Framework",
        body: [
          "The Constitution provides for Public Service Commissions for the Union and the States in Part XIV (Articles 315 to 323), giving them a protected status intended to insulate recruitment from executive discretion. Alongside these commissions, a wide range of bodies — staff selection commissions, recruitment boards and departmental selection committees — conduct examinations for different services and posts.",
          "In 2024, Parliament enacted the Public Examinations (Prevention of Unfair Means) Act, which sets out offences and penalties for malpractice in specified central public examinations. Several states have also adopted their own legislation. The legal framework has therefore moved towards deterrence; the open question is whether administrative capacity has kept pace.",
        ],
      },
      {
        id: "where-fairness-is-tested",
        heading: "Where Fairness Is Tested",
        body: [
          "Examination integrity is the most visible pressure point. Reports of question-paper leaks and impersonation in different states have led to cancellations and re-tests, imposing delays on honest candidates. Security of the paper chain — setting, printing, transport and distribution — and of computer-based testing centres is as important as penal deterrence.",
          "Predictability is a quieter but equally serious concern. Where recruitment calendars are irregular, or results and appointments are delayed by litigation over notifications, answer keys or reservation rosters, the system rewards endurance rather than merit.",
          "Contestability — the ability to see and challenge answer keys, evaluation and selection decisions through a clear grievance process — is what allows mistakes to be corrected without resorting to courts.",
        ],
      },
      {
        id: "recommendations",
        heading: "Options for Reform",
        body: [
          "Options worth considering include published, binding annual recruitment calendars; end-to-end audit trails for the examination chain; independent post-examination audits; provisional answer keys with a time-bound objection window; and public dashboards that track each recruitment from notification to appointment.",
          "These are options, not a single prescription. Their value depends on implementation capacity and on the specific failure points of each recruiting body, which differ considerably.",
        ],
      },
    ],
    assessment:
      "India’s recruitment architecture rests on a sound constitutional foundation, and recent law has strengthened deterrence against malpractice. Fairness for young candidates now depends less on new rules than on administrative reliability: secure examination chains, predictable calendars and transparent grievance processes. Reform should be measured by how quickly and cleanly a recruitment moves from notification to appointment.",
    sources: [
      "Constitution of India, Part XIV, Articles 315–323 (Public Service Commissions).",
      "The Public Examinations (Prevention of Unfair Means) Act, 2024.",
      "Annual reports of the Union Public Service Commission and the Staff Selection Commission.",
      "Notifications and annual reports of State Public Service Commissions.",
    ],
  },
  {
    slug: "revisiting-the-collegium-system",
    pillar: "institutional",
    topic: "Judiciary",
    kind: "Analysis",
    series: "Governance Review",
    title: "Revisiting the Collegium System: Reform or Replacement?",
    deck: "Examining the evolution, challenges and possible pathways for judicial appointments in India.",
    date: "2026-11-06",
    image: images.supremeCourt,
    imageAlt: "The domed Supreme Court of India building in New Delhi",
    sections: [
      {
        id: "introduction",
        heading: "Introduction",
        body: [
          "Few institutional questions in India combine constitutional principle and practical governance as sharply as the appointment of judges to the higher judiciary. The collegium system — under which senior judges play the decisive role in appointments and transfers — has been central to that debate for three decades.",
        ],
      },
      {
        id: "how-the-system-evolved",
        heading: "How the System Evolved",
        body: [
          "The constitutional text on appointments (Articles 124, 217 and 222) speaks of appointment by the President after consultation with judges. Through a series of Supreme Court judgments, notably in 1993 and in the 1998 advisory opinion, that consultation was interpreted to give primacy to a collegium of senior judges.",
          "In 2014, Parliament enacted the Constitution (Ninety-ninth Amendment) Act to create a National Judicial Appointments Commission. In 2015, the Supreme Court struck down the amendment, holding that it compromised judicial independence, while acknowledging that the collegium’s working could be improved.",
        ],
      },
      {
        id: "key-issues",
        heading: "Key Issues and Challenges",
        body: [
          "Debate since then has centred on transparency of criteria and deliberations, the time taken to process recommendations, diversity on the bench, and the respective roles of the judiciary and the executive in finalising the Memorandum of Procedure.",
          "Supporters argue that judicial primacy is the strongest safeguard of independence. Critics argue that a system without published criteria or reasons struggles to command public confidence.",
        ],
        quote: "An independent judiciary is the hallmark of a constitutional democracy.",
      },
      {
        id: "reform-options",
        heading: "Reform Options",
        body: [
          "Reform pathways range from incremental — published eligibility criteria, timelines for each stage, a permanent secretariat and recorded reasons — to structural proposals for a new appointments body designed to satisfy the 2015 judgment’s concerns. Each carries trade-offs between independence, accountability and efficiency.",
        ],
      },
    ],
    assessment:
      "The evidence points towards reform within the collegium framework as the most feasible near-term route: transparency of criteria and timelines can be improved without reopening the constitutional settlement of 2015. Any structural replacement would need to demonstrate, rather than assert, that it protects judicial independence.",
    sources: [
      "Constitution of India, Articles 124, 217 and 222.",
      "Supreme Court Advocates-on-Record Association v. Union of India (1993) and (2015).",
      "In re Special Reference No. 1 of 1998.",
      "The Constitution (Ninety-ninth Amendment) Act, 2014.",
    ],
  },
  {
    slug: "one-nation-one-election-federal-implications",
    pillar: "institutional",
    topic: "Constitution",
    kind: "Explainer",
    series: "Governance Review",
    title: "One Nation, One Election: Constitutional and Federal Implications",
    deck: "Understanding the institutional questions behind simultaneous elections to the Lok Sabha and State Assemblies.",
    date: "2026-10-22",
    image: images.parliament,
    imageAlt: "The circular colonnaded Parliament House building in New Delhi",
    sections: [
      {
        id: "the-proposal",
        heading: "The Proposal",
        body: [
          "Simultaneous elections would synchronise the electoral cycles of the Lok Sabha and the State Legislative Assemblies. A High-Level Committee chaired by former President Ram Nath Kovind submitted its recommendations in 2024, and constitutional amendment bills introduced in Parliament that year were referred to a Joint Parliamentary Committee for examination.",
        ],
      },
      {
        id: "constitutional-questions",
        heading: "Constitutional Questions",
        body: [
          "Articles 83 and 172 fix the duration of the Lok Sabha and State Assemblies at five years unless dissolved sooner. Synchronisation therefore raises questions about curtailing or extending terms, about what happens when a House is dissolved mid-term, and about how such provisions interact with the federal structure.",
        ],
      },
      {
        id: "federal-implications",
        heading: "Federal Implications",
        body: [
          "Supporters point to reduced administrative burden, fewer interruptions from the Model Code of Conduct and lower costs. Critics raise concerns about the autonomy of state electoral cycles and the possibility that national issues could dominate state contests. Both claims deserve empirical testing rather than assumption.",
        ],
      },
    ],
    assessment:
      "The case for simultaneous elections rests on administrative efficiency; the case against rests on federal autonomy. A durable design would need clear rules for mid-term dissolutions and broad political consensus, given that it alters the rhythm of India’s federal democracy.",
    sources: [
      "Constitution of India, Articles 83, 85, 172 and 174.",
      "Report of the High-Level Committee on Simultaneous Elections (2024).",
      "Election Commission of India, publications on the Model Code of Conduct.",
    ],
  },
  {
    slug: "centre-state-fiscal-relations",
    pillar: "institutional",
    topic: "Centre–State Relations",
    kind: "Analysis",
    series: "Governance Review",
    title: "Centre–State Fiscal Relations: Where Cooperative Federalism Is Tested",
    deck: "Finance Commissions, the GST Council and the everyday negotiation of India’s fiscal federalism.",
    date: "2026-09-30",
    image: images.vidhanaSoudha,
    imageAlt: "The Vidhana Soudha, seat of the Karnataka state legislature, in Bengaluru",
    sections: [
      {
        id: "the-architecture",
        heading: "The Architecture",
        body: [
          "India’s fiscal federalism rests on a constitutional division of taxing powers and expenditure responsibilities. The Finance Commission (Article 280) recommends how the divisible pool of central taxes is shared, while the GST Council (Article 279A) brings the Union and States together on indirect taxation.",
          "The Sixteenth Finance Commission was constituted to make recommendations for the five-year period beginning 2026–27, making the current period an important moment for the Centre–State fiscal relationship.",
        ],
      },
      {
        id: "pressure-points",
        heading: "Pressure Points",
        body: [
          "Recurring debates concern the criteria used for devolution, the share of cesses and surcharges outside the divisible pool, the design of centrally sponsored schemes, and the fiscal space available to states with large social-sector obligations.",
        ],
      },
      {
        id: "options",
        heading: "Options",
        body: [
          "Options include more predictable transfer formulas, clearer sunset clauses for cesses, greater flexibility within centrally sponsored schemes, and stronger institutional forums for continuous Centre–State dialogue beyond periodic commissions.",
        ],
      },
    ],
    assessment:
      "Cooperative federalism is tested less by constitutional design than by the predictability of transfers. Institutions that make fiscal relationships rule-based and transparent reduce conflict and improve planning for both levels of government.",
    sources: [
      "Constitution of India, Articles 270, 275, 279A and 280.",
      "Terms of Reference of the Sixteenth Finance Commission, Government of India.",
      "Minutes and press releases of the GST Council.",
    ],
  },
  {
    slug: "industrial-corridors-progress-gaps-next-phase",
    pillar: "institutional",
    topic: "Economy & Institutions",
    kind: "Analysis",
    series: "Governance Review",
    title: "India’s Industrial Corridors: Progress, Gaps and the Next Phase",
    deck: "Assessing the institutions behind infrastructure, investment and regional development.",
    date: "2026-09-16",
    image: images.industrialCorridor,
    imageAlt: "A freight train and highway running beside an industrial complex",
    sections: [
      {
        id: "the-idea",
        heading: "The Idea",
        body: [
          "Industrial corridors aim to cluster manufacturing along major transport arteries with planned land, utilities and logistics. They are delivered through special-purpose institutions that bring together the Union, state governments and implementing agencies.",
        ],
      },
      {
        id: "institutional-design",
        heading: "Institutional Design",
        body: [
          "Their success depends on coordination: land assembly by states, trunk infrastructure by central agencies, and investment decisions by firms. Where any link is slow, planned capacity can remain underused.",
        ],
      },
      {
        id: "what-to-watch",
        heading: "What to Watch",
        body: [
          "Useful indicators include plot allotment and occupancy, the timeliness of utility connections, logistics connectivity and the quality of single-window clearances. Public reporting on these measures would allow independent assessment of performance.",
        ],
      },
    ],
    assessment:
      "Industrial corridors are as much an institutional project as an infrastructure one. Transparent, regularly published performance data would be the clearest signal of their maturity.",
    sources: [
      "National Industrial Corridor Development and Implementation Trust — official publications.",
      "Ministry of Commerce and Industry, Department for Promotion of Industry and Internal Trade.",
    ],
  },

  /* ───────────────────────── Political Forecasting ───────────────────────── */
  {
    slug: "can-dk-shivakumar-sustain-congress-dominance-in-karnataka",
    pillar: "political",
    topic: "State Politics",
    kind: "Forecast",
    featured: true,
    series: "Political Lens",
    title: "Can D.K. Shivakumar Sustain Congress Dominance in Karnataka?",
    deck: "A scenario-based look at organisation, leadership and the opposition landscape on the road to the next Assembly election.",
    date: "2026-11-20",
    image: images.vidhanaSoudha,
    imageAlt: "The Vidhana Soudha in Bengaluru, seat of the Karnataka legislature",
    sections: [
      {
        id: "the-forecast-question",
        heading: "The Forecast Question",
        body: [
          "Can the Congress in Karnataka, with D.K. Shivakumar as one of its central organisational figures, sustain the dominant position it won in the 2023 Assembly election through to the next state election? This piece sets out the baseline, the drivers that matter and three plausible scenarios. It is a forecast, not a prediction of certainty.",
        ],
      },
      {
        id: "current-situation",
        heading: "Current Political Situation",
        body: [
          "Shivakumar led the state Congress organisation into the 2023 election, in which the party won a clear majority, and became Deputy Chief Minister in the government formed thereafter. His political profile combines organisational management, resource mobilisation and a strong base in the Old Mysuru region.",
          "The party’s governing record is closely tied to its flagship guarantee schemes, whose delivery and fiscal sustainability remain central to public evaluation of the government.",
        ],
      },
      {
        id: "context-and-baseline",
        heading: "Context and Historical Baseline",
        body: [
          "Karnataka has a long record of competitive, often alternating, state elections, and governing parties have frequently struggled to secure consecutive mandates. That baseline argues for caution in assuming continuity.",
          "The opposition landscape has also shifted: the BJP and the JD(S) contested the 2024 Lok Sabha election as allies, changing the arithmetic in several regions where the two parties had previously competed with each other.",
        ],
      },
      {
        id: "stakeholders",
        heading: "Key Stakeholders and Incentives",
        body: [
          "Within the Congress, the balance between the state leadership and the central leadership shapes candidate selection and campaign direction. Among the opposition, the durability of the BJP–JD(S) understanding at the state level is the key variable. Local leaders, whose loyalties can shift ahead of an election, form a third set of actors.",
        ],
        quote: "Organisational unity is the single most important variable we will be watching.",
      },
      {
        id: "drivers",
        heading: "Drivers and Indicators to Watch",
        body: [
          "We see four principal drivers: organisational unity within the Congress; the perceived delivery of welfare guarantees; the coherence of the opposition alliance; and the local economic mood, including in urban Bengaluru. Each can be tracked through observable indicators rather than assumed.",
        ],
      },
    ],
    outlook: {
      horizon: "Through to the next Karnataka Assembly election, due by 2028.",
      confidence: "Low to moderate",
      baseline:
        "Karnataka’s history of competitive state elections; the Congress majority of 2023; a reconfigured opposition after the 2024 BJP–JD(S) alliance.",
      scenarios: [
        {
          name: "Consolidation",
          description:
            "Leadership questions are managed, welfare delivery is perceived as credible and the Congress retains broad dominance.",
          likelihood: "Plausible",
        },
        {
          name: "Contested equilibrium",
          description:
            "The Congress remains competitive but faces a closer contest as the opposition alliance holds and anti-incumbency builds in some regions.",
          likelihood: "More likely",
        },
        {
          name: "Erosion",
          description:
            "Internal divisions become public and fiscal pressures weaken the welfare narrative, shifting momentum to the opposition.",
          likelihood: "Less likely",
        },
      ],
      indicators: [
        "Public cohesion of the state Congress leadership",
        "Implementation reports on guarantee schemes",
        "Seat-sharing signals between the BJP and JD(S)",
        "Outcomes of urban and rural local body elections",
      ],
      wouldChange:
        "A visible leadership rupture, a breakdown of the BJP–JD(S) understanding or a significant fiscal shock would each prompt us to revise this outlook.",
    },
    assessment:
      "Sustaining dominance is possible but not the default in Karnataka’s competitive political history. On present evidence, a contested equilibrium is the most likely path, with organisational unity as the decisive variable.",
    sources: [
      "Election Commission of India — Statistical Report on the Karnataka Legislative Assembly Election, 2023.",
      "Election Commission of India — results of the 2024 General Election, Karnataka.",
      "Government of Karnataka — official budget documents and scheme notifications.",
    ],
  },
  {
    slug: "will-regional-parties-shape-2029-again",
    pillar: "political",
    topic: "Alliances",
    kind: "Forecast",
    series: "Political Lens",
    title: "Will Regional Parties Shape 2029 Again?",
    deck: "The structural role of regional forces in national coalition-making, and what could change it.",
    date: "2026-11-04",
    image: images.parliament,
    imageAlt: "The Parliament House of India in New Delhi",
    sections: [
      {
        id: "the-question",
        heading: "The Question",
        body: [
          "In 2024, no single party crossed the Lok Sabha majority mark on its own, and coalition partners became central to government formation. Will regional parties hold similar leverage after the next general election?",
        ],
      },
      {
        id: "baseline",
        heading: "Baseline",
        body: [
          "India’s national politics has alternated between periods of single-party dominance and periods of coalition bargaining. Regional parties gain leverage when national parties fall short of a majority, and when their own state bases remain secure.",
        ],
      },
      {
        id: "drivers",
        heading: "Drivers",
        body: [
          "Key drivers include the strength of regional parties in their home states between now and 2029, the outcome of state elections in the interim, and the ability of national parties to expand into regions where they are currently weaker.",
        ],
      },
    ],
    outlook: {
      horizon: "The 2029 general election.",
      confidence: "Low",
      baseline: "The 2024 outcome, in which coalition partners were central to government formation.",
      scenarios: [
        { name: "Coalition leverage persists", description: "Regional parties remain pivotal partners in government formation.", likelihood: "Plausible" },
        { name: "National consolidation", description: "A national party regains a majority on its own, reducing partner leverage.", likelihood: "Plausible" },
        { name: "Fragmented outcome", description: "Neither alliance is decisive and post-poll realignment shapes the government.", likelihood: "Less likely" },
      ],
      indicators: ["State election results before 2029", "Durability of existing alliances", "By-election trends"],
      wouldChange: "A clear trend in interim state elections in either direction would shift this outlook.",
    },
    assessment:
      "It is too early for confidence. The structural conditions for regional leverage remain in place, but interim state elections will be the best evidence of direction.",
    sources: ["Election Commission of India — results of the 2024 General Election."],
  },
  {
    slug: "maharashtra-coalition-politics-road-to-2029",
    pillar: "political",
    topic: "Alliances",
    kind: "Analysis",
    series: "Political Lens",
    title: "Maharashtra After the Splits: Coalition Politics and the Road to 2029",
    deck: "Mapping party incentives, alliances and possible pathways in a reshaped political landscape.",
    date: "2026-10-14",
    image: images.mumbai,
    imageAlt: "Government office buildings along a Mumbai seafront road under monsoon clouds",
    sections: [
      {
        id: "a-reshaped-landscape",
        heading: "A Reshaped Landscape",
        body: [
          "The splits in the Shiv Sena in 2022 and the Nationalist Congress Party in 2023 redrew Maharashtra’s political map, creating rival factions with competing claims to party legacies. The 2024 Assembly election delivered a decisive verdict for the Mahayuti alliance.",
        ],
      },
      {
        id: "incentives",
        heading: "Party Incentives",
        body: [
          "Within alliances, partners must balance seat-sharing with the desire to grow their own base. For opposition parties, the challenge is rebuilding organisation and voter identification after a difficult verdict.",
        ],
      },
      {
        id: "pathways",
        heading: "Possible Pathways",
        body: [
          "Over the next cycle, local body elections, the cohesion of each alliance and the consolidation of factional identities will shape the field ahead of 2029.",
        ],
      },
    ],
    assessment:
      "Maharashtra’s coalition politics has moved from fluidity towards a new, still-settling equilibrium. Alliance management, rather than ideological realignment, is likely to be the main determinant of the next phase.",
    sources: [
      "Election Commission of India — Maharashtra Legislative Assembly Election, 2024.",
      "Election Commission of India — orders on party names and symbols (2023–24).",
    ],
  },
  {
    slug: "first-time-voters-reading-signals-without-overclaiming",
    pillar: "political",
    topic: "Elections",
    kind: "Analysis",
    series: "Political Lens",
    title: "First-Time Voters: Reading Signals Without Overclaiming",
    deck: "Why the youth vote is frequently discussed and rarely measured well — and how to read it carefully.",
    date: "2026-09-24",
    image: images.votersQueue,
    imageAlt: "Voters queuing outside a polling station",
    sections: [
      {
        id: "the-problem",
        heading: "The Problem",
        body: [
          "Young voters are often described as decisive. Yet aggregate election results do not reveal how any particular age group voted, and claims about a youth wave frequently rest on anecdote.",
        ],
      },
      {
        id: "what-we-can-know",
        heading: "What We Can Know",
        body: [
          "Electoral roll data shows registration among young citizens, and turnout data shows participation by constituency. Surveys can indicate preferences, but their methods, sample sizes and margins of error must be disclosed to be meaningful.",
        ],
      },
      {
        id: "reading-carefully",
        heading: "Reading Carefully",
        body: [
          "OPINEO will treat youth voting claims as hypotheses to test, not conclusions to assert. Where we cite surveys, we will name the source and its method; we do not conduct polling ourselves.",
        ],
      },
    ],
    assessment:
      "The youth vote matters, but its political direction is rarely as clear as commentary suggests. Careful sourcing is the difference between insight and assumption.",
    sources: ["Election Commission of India — electoral roll summary revisions and turnout data."],
  },

  /* ───────────────────────── Electoral Intelligence ───────────────────────── */
  {
    slug: "constituency-files-aland",
    pillar: "electoral",
    topic: "Constituency Profiles",
    kind: "Constituency File",
    featured: true,
    series: "Karnataka 224 · Constituency Files",
    title: "Constituency Files: Aland",
    deck: "The first file in our Karnataka 224 series — profile, geography and the questions that will shape the next contest in a border constituency of Kalaburagi district.",
    date: "2026-11-22",
    image: images.ruralConstituency,
    imageAlt: "A village road beside farmland in the dry Deccan landscape of north Karnataka",
    glance: [
      { label: "State", value: "Karnataka" },
      { label: "District", value: "Kalaburagi" },
      { label: "Region", value: "Kalyana-Karnataka" },
      { label: "Series", value: "Karnataka 224 · File 001" },
    ],
    sections: [
      {
        id: "profile-and-geography",
        heading: "Profile and Geography",
        body: [
          "Aland is an Assembly constituency in Kalaburagi district, in the Kalyana-Karnataka region of north-east Karnataka, close to the state’s border with Maharashtra. Its landscape is shaped by the dry Deccan plateau, rain-fed agriculture and pulses cultivation, with Aland town as its administrative centre.",
          "Proximity to Maharashtra gives the constituency cross-border social and economic linkages, including in trade, migration and language.",
        ],
      },
      {
        id: "electoral-history",
        heading: "Electoral History",
        body: [
          "Aland has a history of competitive contests between national parties and strong local leaders. Our result tables for the constituency are compiled from Election Commission of India statistical reports and will be published once verified; we do not reproduce figures we have not checked against primary data.",
          "The constituency also featured in public debate on electoral-roll integrity in 2023, after complaints regarding applications for deletion of voters’ names were referred for investigation. We will follow official findings rather than allegations.",
        ],
      },
      {
        id: "voter-patterns",
        heading: "Voter Patterns",
        body: [
          "Voter behaviour in Aland is best understood through turnout, the rural–urban balance and local economic concerns. We use Census and electoral-roll indicators at the aggregate level only, and never as a proxy for any individual voter’s preference.",
        ],
      },
      {
        id: "local-issues",
        heading: "Key Local Issues",
        body: [
          "Recurring issues in the wider region include irrigation and drought resilience, prices and procurement for pulses, rural employment, migration for work and the quality of public services. The special constitutional provision for the Hyderabad-Karnataka region under Article 371J — covering development and reservations in education and employment — is an important part of the local governance context.",
        ],
      },
    ],
    assessment:
      "Aland is a constituency where local leadership, agrarian conditions and voter-roll integrity all matter. Our electoral outlook for the seat will be published with verified result tables, a transparent methodology and clear caveats.",
    sources: [
      "Election Commission of India — Statistical Reports, Karnataka Legislative Assembly elections.",
      "Census of India — District Census Handbook, Kalaburagi (Gulbarga).",
      "Constitution of India, Article 371J.",
      "Delimitation of Parliamentary and Assembly Constituencies Order, 2008.",
    ],
  },
  {
    slug: "karnataka-224-how-we-profile-every-constituency",
    pillar: "electoral",
    topic: "Data & Methods",
    kind: "Methods Note",
    series: "Karnataka 224 · Constituency Files",
    title: "Karnataka 224: How We Will Profile Every Assembly Constituency",
    deck: "The method, sources and safeguards behind our constituency-by-constituency series.",
    date: "2026-11-12",
    image: images.countingCentre,
    imageAlt: "Election officials at counting tables lined with voting machine control units",
    sections: [
      {
        id: "the-series",
        heading: "The Series",
        body: [
          "Karnataka’s Legislative Assembly has 224 constituencies. Our series will profile each one using a consistent seven-part structure: cover, profile and geography, electoral history, voter patterns, candidate and party landscape, local issues and data, and an electoral outlook.",
        ],
      },
      {
        id: "sources",
        heading: "Sources",
        body: [
          "Primary sources come first: Election Commission of India statistical reports and Form 20 results, the Delimitation Order of 2008, Census of India handbooks and official state data. Material claims are cross-checked against independent credible sources.",
        ],
      },
      {
        id: "safeguards",
        heading: "Safeguards",
        body: [
          "Every chart carries a title, units, time period and source. We do not truncate axes, do not imply fieldwork we have not conducted, and do not use demographic categories as proxies for individual voting behaviour. Outlooks state their assumptions and confidence.",
        ],
      },
    ],
    assessment:
      "Consistency is the value of a series. By applying one transparent method to all 224 seats, the files become comparable and accountable.",
    sources: [
      "Election Commission of India — Statistical Reports and Form 20 data.",
      "Delimitation of Parliamentary and Assembly Constituencies Order, 2008.",
    ],
  },
  {
    slug: "reading-turnout-data-responsibly",
    pillar: "electoral",
    topic: "Data & Methods",
    kind: "Explainer",
    title: "Reading Turnout Data Responsibly",
    deck: "Provisional figures, final figures, postal ballots — a short guide to interpreting turnout without misreading it.",
    date: "2026-10-28",
    image: images.evmVoting,
    imageAlt: "A voter pressing a button on an electronic voting machine",
    sections: [
      {
        id: "provisional-vs-final",
        heading: "Provisional vs Final",
        body: [
          "Turnout figures released on polling day are provisional and are typically revised as polling station data is compiled. Comparing a provisional figure with a final figure from a previous election can create an artificial trend.",
        ],
      },
      {
        id: "what-is-counted",
        heading: "What Is Counted",
        body: [
          "Turnout may be reported with or without postal ballots. Constituency-level comparisons must use the same definition across years, and changes in electoral rolls between elections should be noted.",
        ],
      },
      {
        id: "good-practice",
        heading: "Good Practice",
        body: [
          "Use final figures from statistical reports, state the definition used, and avoid attributing turnout changes to a single cause without evidence.",
        ],
      },
    ],
    assessment:
      "Turnout is among the most quoted and most misread electoral statistics. Definitional consistency is the first rule of responsible interpretation.",
    sources: ["Election Commission of India — Statistical Reports and voter turnout releases."],
  },
  {
    slug: "why-western-up-remains-electorally-pivotal",
    pillar: "electoral",
    topic: "State Snapshots",
    kind: "Analysis",
    title: "Why Western UP Remains Electorally Pivotal",
    deck: "Understanding agrarian economies, local issues and electoral geography in a closely watched region.",
    date: "2026-10-08",
    image: images.sugarcaneBelt,
    imageAlt: "A bullock cart and tractor carrying sugarcane along a rural road in western Uttar Pradesh",
    sections: [
      {
        id: "the-region",
        heading: "The Region",
        body: [
          "Western Uttar Pradesh is defined by a dense agrarian economy, with sugarcane central to livelihoods, and by proximity to the National Capital Region. Its seats are frequently closely contested.",
        ],
      },
      {
        id: "local-issues",
        heading: "Local Issues",
        body: [
          "Cane pricing and payment timelines, farm input costs, employment for young people and law and order recur as local concerns. These issues interact with the presence of regional parties with deep local roots.",
        ],
      },
      {
        id: "why-it-matters",
        heading: "Why It Matters",
        body: [
          "Because Uttar Pradesh sends the largest number of members to the Lok Sabha, regional swings within the state can carry national significance.",
        ],
      },
    ],
    assessment:
      "Western UP remains pivotal because local economic issues and alliance choices can move several seats at once. It rewards close, seat-level analysis rather than broad generalisation.",
    sources: ["Election Commission of India — Statistical Reports, Uttar Pradesh."],
  },
  {
    slug: "changing-electoral-dynamics-of-rural-india",
    pillar: "electoral",
    topic: "Voter Trends",
    kind: "Analysis",
    title: "The Changing Electoral Dynamics of Rural India",
    deck: "How local economies, welfare delivery and representation shape voter priorities.",
    date: "2026-09-12",
    image: images.bannerElectoral,
    imageAlt: "A voter's ink-marked finger pressing a blue button on a voting machine",
    imagePosition: "80% 50%",
    sections: [
      {
        id: "beyond-the-village-stereotype",
        heading: "Beyond the Village Stereotype",
        body: [
          "Rural India is diverse: irrigated and rain-fed regions, farm and non-farm livelihoods, and growing links to urban labour markets. Treating it as a single voting bloc obscures more than it reveals.",
        ],
      },
      {
        id: "welfare-and-delivery",
        heading: "Welfare and Delivery",
        body: [
          "Direct benefit transfers and welfare schemes have made service delivery more visible to voters. How that visibility translates into votes varies with local context and cannot be assumed.",
        ],
      },
      {
        id: "representation",
        heading: "Representation",
        body: [
          "Local representation — panchayats, cooperative bodies and legislators’ responsiveness — shapes voters’ judgements of governance as much as national messaging.",
        ],
      },
    ],
    assessment:
      "Rural electoral behaviour is changing, but in plural directions. Constituency-level evidence is the only reliable guide.",
    sources: ["Election Commission of India — Statistical Reports.", "Census of India."],
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

const sorted = [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date));

export function latestArticles(limit?: number): Article[] {
  return typeof limit === "number" ? sorted.slice(0, limit) : sorted;
}

export function articlesByPillar(pillar: Article["pillar"]): Article[] {
  return sorted.filter((a) => a.pillar === pillar);
}

export function relatedArticles(article: Article, limit = 3): Article[] {
  const same = sorted.filter((a) => a.slug !== article.slug && a.pillar === article.pillar);
  const others = sorted.filter((a) => a.slug !== article.slug && a.pillar !== article.pillar);
  return [...same, ...others].slice(0, limit);
}

export function wordCount(article: Article): number {
  const text = [
    article.deck,
    ...article.sections.flatMap((s) => [s.heading, ...s.body]),
    article.assessment,
  ].join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}

/** Reading time at ~200 words per minute, never below 3 minutes. */
export function readMinutes(article: Article): number {
  return Math.max(3, Math.round(wordCount(article) / 200));
}
