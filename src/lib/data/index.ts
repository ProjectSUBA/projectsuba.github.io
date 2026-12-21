import type {
  FieldEntry,
  NewsItem,
  Programme,
  Project,
  Publication,
  TeamMember,
} from '@/lib/types';

/* ------------------------------------------------------------------ *
 *  All editable content lives here. See CONTENT_GUIDE.md for how to
 *  add or change entries. Dates are ISO (YYYY-MM-DD).
 * ------------------------------------------------------------------ */

/**
 * Headline figures, defined once so the same number can never disagree with
 * itself in two places. Edit a figure here and every page that uses it follows.
 */
const F = {
  wasteKg: '847 kg',
  drives: '9',
  saplings: '312',
  firstCohort: '80',
  survival: '94%',
  surveyed: '340',
  pilot: '38',
  wards: '12',
};

export const publications: Publication[] = [
  {
    id: 'pub-008',
    slug: 'how-hard-is-a-first-class',
    title: 'How Hard Is a First Class in Meghalaya?',
    date: '2026-12-21',
    category: 'Research Paper',
    author: 'Symboh Research Team',
    kind: 'summary',
    summary: 'In 2024 about one in seven pupils who passed Class 12 under the Meghalaya board had a first class. In Mizoram, where pupils do about as well on national tests, it was more than two in five. We looked at how much of the difference comes from the exam.',
    wing: 'Symboh',
    tags: ['Education', 'Board Exams', 'MBOSE', 'Meghalaya'],
    body: [
      {
        heading: 'Similar pupils, very different mark sheets',
        paragraphs: [
          'A first class means 60 per cent or more. In 2024, 15 per cent of the pupils who passed Class 12 under the Meghalaya Board of School Education (MBOSE) had one. In Mizoram it was 43 per cent.',
          'On national tests the two states are hard to tell apart. The government’s survey of Class 10 pupils in November 2021 gave both an average of 221, and most of those pupils would have sat Class 12 in 2024. In the survey of 2018 Mizoram was a little ahead. In the NEET exam of 2024 the averages were less than two marks apart.',
        ],
        figure: {
          title: 'Meghalaya and Mizoram on national tests and in their own Class 12 exams',
          src: '/images/symboh/first-class-meghalaya-mizoram.svg',
          width: 680,
          height: 374,
          smallSrc: '/images/symboh/first-class-meghalaya-mizoram-small.svg',
          alt: 'Bar chart comparing Meghalaya and Mizoram. Class 10 national survey average in 2018: 242 and 249 out of 500. In 2021: 221 and 221. NEET 2024 average: 156 and 155 out of 720. Class 12 passers with a first class in 2024: 15 per cent and 43 per cent.',
          caption: 'Survey scores are averages for mathematics, science, social science and English in the National Achievement Survey. NEET averages are for exam centres in each state. Only pupils who want to study medicine sit it.',
        },
      },
      {
        heading: 'How we compared the boards',
        paragraphs: [
          'Each board sets and marks its own papers, so 60 per cent in one state may be harder to get than 60 in another. To compare them we used a test that pupils of many boards had taken, the National Achievement Survey of 2018.',
          'If the top 13 per cent of a board’s pupils got a first class, we looked up the score that the top 13 per cent had reached in the survey. A high score means that a first class from that board is hard to get.',
        ],
      },
      {
        heading: 'What we found',
        paragraphs: [
          'Up to 2024, a Class 12 first class from MBOSE was among the hardest in the country to get. In 2020 it was harder at only two of the 26 boards we could compare.',
          'Against Mizoram, exam standards explain about three quarters of the gap in Class 12 in the years from 2018 to 2024, leaving out 2021. In 2017, when the gap was still small, it was about a quarter. By Mizoram’s standard, about 29 per cent of Meghalaya’s candidates would have had a first class in 2024, and not 14 per cent. On our figures, a pupil in Shillong was less likely to get one than a pupil in Aizawl who knew just as much.',
          'Against CBSE the answer is different. In 2024, 82 per cent of those who passed Class 12 under CBSE had a first class, but CBSE’s pupils also scored much higher in the survey. Exam standards explain between a tenth and two fifths of that gap, depending on the year, and perhaps half in 2020. The rest comes from what pupils had learned. By CBSE’s standard, about 33 per cent of Meghalaya’s candidates would have had a first class in 2024, still less than half the share among CBSE’s own pupils.',
          'In Class 10 the exam matters less against CBSE. In 2018, the year of the survey, MBOSE’s first class was slightly easier to get than CBSE’s, and in the years after, exam standards explain no more than about a fifth of the gap. Against Mizoram they explain half of the Class 10 gap in 2018 and about 70 to 80 per cent after that. We could not check MBOSE’s Class 10 counts against its own result sheets, so these figures are less certain than the ones for Class 12.',
        ],
        figure: {
          title: 'Meghalaya’s Class 12 pupils with a first class, by three boards’ standards, 2024',
          src: '/images/symboh/first-class-other-standards.svg',
          width: 680,
          height: 238,
          smallSrc: '/images/symboh/first-class-other-standards-small.svg',
          alt: 'Bar chart of Class 12 candidates with a first class in 2024. Meghalaya’s pupils: 14 per cent by MBOSE’s own standard, an estimated 29 per cent by Mizoram’s standard and an estimated 33 per cent by CBSE’s. Pupils of the other two boards by their own standard: Mizoram 34 per cent, CBSE 76 per cent.',
          caption: 'Per cent of the school candidates who sat the exam. The shares given earlier count only those who passed, so they are higher. The estimates use the scores of the 2018 survey.',
        },
      },
      {
        heading: 'What this means for a pupil',
        paragraphs: [
          'Many colleges and employers use the same cut-off for every board, and up to 2024 that worked against pupils from MBOSE.',
          'Comparing ranks has the opposite problem. In 2023 a mark of 74 put a pupil in the top 1 per cent at MBOSE, while at CBSE it took 94. But CBSE’s pupils had learned more on average, so the two marks do not show the same learning. By our rough estimate, 74 from MBOSE matched about 80 from CBSE. That is an illustration for one year and should not be used to convert anyone’s marks.',
        ],
      },
      {
        heading: 'Results have risen since 2024',
        paragraphs: [
          'MBOSE’s Class 12 results have changed quickly. The share of passers with a first class went from 15 per cent in 2024 to 21 per cent in 2025 and 28 per cent in 2026. In Class 10 the pass rate went from 56 per cent to 87 in 2025, and it was still 87 in 2026.',
          'The exams changed too. The Class 10 papers of 2025 had many more multiple choice questions, and in Class 12 many subjects moved to CBSE’s question pattern in 2026. The Class 12 change can hardly explain the rise of 2025, which came a year earlier, and we do not know what does.',
          'When results jump this fast it is hard to say how much more pupils have learned. We found no figures for the other boards after 2024, so we also cannot say whether Meghalaya is catching up.',
        ],
        figure: {
          title: 'Class 12 passers with a first class, 2012 to 2026',
          src: '/images/symboh/first-class-share-by-year.svg',
          width: 680,
          height: 380,
          smallSrc: '/images/symboh/first-class-share-by-year-small.svg',
          alt: 'Line chart of the share of Class 12 passers with a first class. In 2012 Meghalaya had 11 per cent and Mizoram 12. By 2024 Meghalaya had 15 per cent, Mizoram 43, the middle board 66 and CBSE 82. Meghalaya then rose to 21 per cent in 2025 and 28 per cent in 2026.',
          caption: 'The middle board is the median of the 12 boards with figures for every year from 2012 to 2024. The dashed part for Meghalaya comes from MBOSE’s own result sheets. In 2021, the pandemic year, the way marks were given changed.',
        },
      },
      {
        heading: 'What we suggest',
        paragraphs: [
          'MBOSE could publish how marks are spread in each subject every year, and explain what has changed in its papers and marking. If it also repeated a few secret questions from one year to the next, anyone could tell a better year from an easier paper.',
          'The national tables need correcting. For 2018, 2019 and 2020 they show over a third fewer Class 12 first classes for MBOSE than the board’s own result sheets do.',
          'Colleges that select on Class 12 marks could stop treating every board’s marks as the same. For the gap with CBSE, though, the state’s best hope is better teaching, above all in mathematics and science, where Meghalaya’s pupils were furthest behind.',
        ],
      },
      {
        heading: 'What we do not know yet',
        paragraphs: [
          'The survey tested pupils in Class 10, and we used it to judge Class 12 exams as well. In CBSE’s case it covered private schools only. We also cannot tell whether MBOSE’s first class was strict or whether marks in Mizoram follow learning less closely, because both would look the same in the published totals. And if the survey measured learning better in one of the two states, the exam’s part of the gap with Mizoram could be nearer half.',
          'A short common test for Class 12 pupils of MBOSE, CBSE and Mizoram, held just before their board exams, would settle most of this. Nobody outside our team has checked the method yet, and we would like to hear from anyone who works on exams or testing.',
        ],
      },
      {
        heading: 'Data we used',
        paragraphs: [
          'Exam results: the Ministry of Education’s yearly volumes for 2012 to 2024 and MBOSE’s result sheets up to 2026. Tests: the National Achievement Surveys of 2018 and 2021 and the NEET results of 2024. The full paper has the method, the checks and the references.',
        ],
      },
    ],
  },
  {
    id: 'pub-007',
    slug: 'shillong-cherry-blossom-forecast',
    title: 'When Will the Cherry Trees Bloom? Planning Shillong’s Festival Around the Flowers',
    date: '2026-12-19',
    category: 'Research Paper',
    author: 'Symboh Research Team',
    kind: 'summary',
    summary: 'Shillong sets its cherry blossom festival dates months ahead, and the trees do not always agree. We compared 16 years of bloom dates with the weather and the festival calendar to see whether the flowers can be forecast.',
    wing: 'Symboh',
    tags: ['Cherry Blossom', 'Tourism', 'Climate', 'Shillong'],
    body: [
      {
        heading: 'The festival often misses the flowers',
        paragraphs: [
          'Shillong’s cherry trees flower in autumn, and not on the same date each year. Since 2010 the bloom has come as early as 5 November and as late as 29 November, leaving aside 2010 and 2025, where our dates are doubtful. The festival has to be announced long before anyone can see a flower.',
          'Eight festivals were held between 2016 and 2025, and six of them were more than a week away from the bloom (five, if our date for 2025 is wrong). In 2017 the festival closed on 11 November and the trees bloomed around the 22nd. In 2021 it opened on 25 November, ten days after the bloom.',
        ],
        figure: {
          title: 'Festival dates and bloom dates, 2016 to 2025',
          src: '/images/symboh/cherry-blossom-festival-and-bloom.svg',
          width: 680,
          height: 320,
          smallSrc: '/images/symboh/cherry-blossom-festival-and-bloom-small.svg',
          alt: 'Chart of festival dates and bloom dates in November for eight festivals. The festival came 11 days early in 2016 and 13 days early in 2017. It came 11 days late in 2018, 11 in 2021, 10 in 2023 and 13 in 2025. In 2019 and 2024 it fell during the bloom.',
          caption: 'Days between the middle of each festival and the date of the bloom. There was no festival in 2020 or 2022. The open circle for 2025 marks a date we are unsure of: a reporter at that year’s festival wrote that full bloom had not yet come.',
        },
      },
      {
        heading: 'How we dated the bloom',
        paragraphs: [
          'Nobody keeps an official record of when the trees flower. For each year from 2010 to 2025 we took the time when photos of the blossom on Twitter, Instagram and similar sites were most numerous.',
          'We then checked those dates against news reports, dated photos and the notes of SeasonWatch volunteers, who visit the same trees again and again. Other evidence supports our date in seven of the 16 years. In seven more we found nothing to check it against, and in 2010 and 2025 the evidence disagrees with us.',
        ],
      },
      {
        heading: 'Can the weather tell us?',
        paragraphs: [
          'The weather tells us some of it. When early October is warm, the trees tend to flower later. We tested a simple model that adds up how cold it has been since 1 October and expects flowers once the total reaches a set level.',
          'We first looked back, giving the model the weather that actually happened. October 2018 was the coldest of the 16. The cold added up quickly, the model put the bloom on 6 November, and the trees bloomed on the 5th. October 2020 was the warmest. The level was reached on 20 November, and the trees bloomed that day.',
          'Those are two of its best years. It was more than two weeks out in four others: 2010, 2011, 2014 and 2025.',
        ],
        figure: {
          title: 'The model’s date and the real bloom, 2010 to 2025',
          src: '/images/symboh/cherry-blossom-model-and-bloom.svg',
          width: 680,
          height: 448,
          smallSrc: '/images/symboh/cherry-blossom-model-and-bloom-small.svg',
          alt: 'Chart comparing the bloom date with the model’s date for each year from 2010 to 2025. In ten of the 16 years they are within five days of each other. The model was early by 10 days in 2016 and 8 days in 2017, and more than two weeks out in 2010, 2011, 2014 and 2025.',
          caption: 'Each row is one year. The model’s date is worked out from that autumn’s actual weather, with its level set using the other 15 years, so these are not forecasts made in advance. Open circles mark two bloom dates that other evidence contradicts. Temperatures are ERA5 estimates for Shillong.',
        },
      },
      {
        heading: 'How good is the forecast?',
        paragraphs: [
          'Made on 16 October each year from 2015 to 2025, the model’s forecasts were wrong by 5.5 days on average. Going by the middle of past bloom dates was wrong by 7 days.',
          'That is a small gain. Saying 15 November every year would have done just as well, although nobody knew that in 2015. With readings from Shillong’s own weather station the model did no better than past dates. We also chose the model after seeing all the years. When the choice had to be made from earlier years only, the forecasts missed by 9.4 days, which is worse than going by past dates. So the model’s first fair test is the 2027 season. For now, a forecast made in October can be wrong by about two weeks either way.',
        ],
      },
      {
        heading: 'What we suggest',
        paragraphs: [
          'Fix the concerts early, for the middle of November. Going by the middle of past bloom dates would have put four of the eight festivals within a week of the flowers, where the actual dates managed two. For 2027 we suggest 12 to 14 November. The trees may still peak before or after that weekend.',
          'Let the walks, photography events and stalls follow the trees. These are cheap to move, so their dates can wait for an October forecast and for the first flowers.',
          'Watch the trees. About twenty marked trees between Upper Shillong and Ward’s Lake, checked every week from October to December, would teach us more than another model.',
        ],
      },
      {
        heading: 'What we do not know yet',
        paragraphs: [
          'Sixteen years is a short record, and we have not published the photo counts behind the dates. The trees that volunteers followed most closely are at Nongstoin, about 60 kilometres from Shillong. We also do not know how many visitors come for the flowers and how many come for the music.',
          'You can help with the first of these. If you have photos of cherry trees in flower in Shillong from any past year, and you know the date and the place, please send them to us.',
        ],
      },
      {
        heading: 'Data we used',
        paragraphs: [
          'Weather: ERA5 and ERA5-Land through Open-Meteo, the India Meteorological Department’s gridded data, and the Shillong station record held by the US National Centers for Environmental Information. Trees: SeasonWatch and iNaturalist. The full paper has the method, the tests and the references.',
        ],
      },
    ],
  },
  {
    id: 'pub-001',
    slug: 'urban-mobility-shillong-policy-framework',
    title: 'Urban Mobility in Shillong: A Policy Framework for Sustainable Transport',
    date: '2025-03-15',
    category: 'Policy Brief',
    author: 'Symboh Research Team',
    kind: 'summary',
    summary: 'An assessment of traffic congestion, public transport gaps and policy proposals for Shillong’s mobility challenges, based on primary data collected across 12 wards.',
    wing: 'Symboh',
    tags: ['Mobility', 'Urban Policy', 'Shillong'],
    body: [
      {
        heading: 'The problem',
        paragraphs: [
          'Shillong was designed for a population a fraction of its current size. Streets laid out for foot and cart traffic now carry a daily volume of private vehicles the city was never built to hold. The result is a city where a five-kilometre journey during peak hours can take forty minutes, and where public transport has not kept pace with demand.',
          'This brief is based on field surveys conducted across twelve wards between October 2024 and February 2025, combining traffic counts, commuter interviews and route-time logging by our research volunteers.',
        ],
      },
      {
        heading: 'What we found',
        paragraphs: [
          'Three findings stood out. First, over sixty percent of surveyed commuters reported no viable public transport option for their daily route, forcing reliance on private vehicles or shared taxis with unpredictable wait times. Second, peak congestion is concentrated at a small number of junctions, which means targeted intervention could have outsized impact rather than requiring a city-wide infrastructure overhaul. Third, pedestrian infrastructure is close to absent on several arterial roads, despite high foot traffic.',
        ],
        quote: {
          text: 'We are not proposing a master plan. We are proposing five interventions at five junctions, each independently fundable and independently measurable.',
          attribution: 'Symboh Research Team, internal review note',
        },
      },
      {
        heading: 'What we recommend',
        paragraphs: [
          'The brief proposes a phased approach: junction-level signal timing studies, a pilot shared-shuttle route connecting two of the highest-demand corridors, and a pedestrian safety audit of three arterial roads. None of these require large capital outlay, and all are designed to produce measurable before and after data within a single budget cycle.',
          'A full methodology section, ward-by-ward data tables and a proposed implementation timeline are in the complete brief, which was submitted to the Shillong Municipal Board in March 2025.',
        ],
      },
    ],
  },
  {
    id: 'pub-002',
    slug: 'plastic-recovery-khasi-hills-informal-economy',
    title: 'Plastic Recovery in the Khasi Hills: Mapping the Informal Waste Economy',
    date: '2025-02-01',
    category: 'Research Paper',
    author: 'SUBA & Comma Initiative',
    kind: 'summary',
    summary: 'A ground-level mapping of waste flows, informal collectors and recovery infrastructure across Greater Shillong, with recommendations for circular economy integration.',
    wing: 'Comma',
    tags: ['Circular Economy', 'Waste', 'Khasi Hills'],
    body: [
      {
        heading: 'Why we mapped this',
        paragraphs: [
          'Most policy conversations about waste management in Shillong start from the assumption that an informal recovery economy does not exist, or is too fragmented to engage with. Our fieldwork found the opposite: a functioning, if invisible, network of waste pickers, scrap dealers and small recycling operators already recovering a large share of the city’s plastic waste, without any institutional support.',
        ],
      },
      {
        heading: 'The network we found',
        paragraphs: [
          'Over four months, our researchers interviewed waste pickers and scrap dealers across six collection points in Greater Shillong, tracing where plastic actually goes after it leaves a household bin. We found a multi-tier system: individual collectors sell to neighbourhood aggregators, who sell to larger scrap dealers, who in turn sell sorted plastic to recyclers, some local and some as far as Guwahati.',
          'This system recovers a lot of plastic. But it operates with no safety equipment, no price stability and no formal recognition, leaving collectors vulnerable and the system itself fragile.',
        ],
      },
      {
        heading: 'What integration could look like',
        paragraphs: [
          'We do not recommend replacing this network. We recommend strengthening it. Formal recognition, basic safety equipment and a stable price floor for recovered plastic would improve both how much is recovered and the lives of the people doing this work. The full paper includes a proposed pilot structure modelled on similar interventions in other Northeastern cities.',
        ],
      },
    ],
  },
  {
    id: 'pub-003',
    slug: 'environmental-education-meghalaya-schools',
    title: 'Environmental Education in Meghalaya Schools: Gaps, Opportunities, and a Pilot Curriculum',
    date: '2025-01-10',
    category: 'Report',
    author: 'Symboh Education Working Group',
    kind: 'summary',
    summary: `Drawing on surveys of ${F.surveyed} students across 6 Shillong schools, this report identifies gaps in environmental education and proposes a curriculum grounded in the Khasi Hills.`,
    wing: 'Symboh',
    tags: ['Education', 'Environment', 'Meghalaya'],
    body: [
      {
        heading: 'What we set out to learn',
        paragraphs: [
          'Environmental education exists on paper in most Meghalaya school curricula. We wanted to know what it looks like in practice, and whether it connects to the ecological knowledge students already carry from their communities.',
          `We surveyed ${F.surveyed} students across six Shillong schools, supplemented by interviews with 14 teachers and three sessions observing existing environmental science classes.`,
        ],
      },
      {
        heading: 'The gap we found',
        paragraphs: [
          'Most environmental curricula taught in Meghalaya schools are generic. They are built for a national syllabus with no reference to Khasi ecological knowledge, local biodiversity, or traditional land stewardship practices like sacred groves or living root bridge cultivation. Students could describe global concepts like the carbon cycle in textbook terms, but few could connect those concepts to the ecosystems outside their own classroom windows.',
        ],
        quote: {
          text: 'We are teaching children about rainforests they will never see, in a state that contains some of the most biodiverse forest in South Asia.',
          attribution: 'Interview with a Shillong secondary school science teacher, 2024',
        },
      },
      {
        heading: 'The pilot we propose',
        paragraphs: [
          `The report outlines a supplementary curriculum module, six sessions designed to run alongside existing science classes, that grounds core ecological concepts in Khasi Hills examples: local watershed health, indigenous tree species and traditional sustainable practices. The module was piloted with ${F.pilot} students in one school in late 2024, with positive teacher feedback. The full report includes the session plans and pilot evaluation.`,
        ],
      },
    ],
  },
  {
    id: 'pub-004',
    slug: 'suba-field-letter-vol-1',
    title: 'The SUBA Field Letter, Vol. I',
    date: '2024-12-01',
    category: 'Newsletter',
    author: 'SUBA Editorial Team',
    kind: 'full',
    summary: 'Our first newsletter: notes from the Ward 16 clean-ups, a reflection on the Mawkhar plantation, and thoughts from our first year.',
    wing: 'SUBA',
    tags: ['Community', 'Shillong', 'Field Notes'],
    body: [
      {
        heading: 'From the founding year',
        paragraphs: [
          'This is our first newsletter, and it feels strange to write “Vol. I” after a year that didn’t feel like a volume of anything. It felt like a lot of Saturdays. Clean-up drives that started with four people and grew to forty. A tree plantation where half the saplings were planted by people who had never planted a tree before. A logo that took a long time to settle into its final shape.',
          'We are publishing this newsletter because we think the small, specific things are worth writing down before they become “the early days” in someone’s memory instead of an actual record.',
        ],
      },
      {
        heading: 'Ward 16, so far',
        paragraphs: [
          'Our Ward 16 clean-up series has now run for six drives since January 2024, with a growing crew of regular volunteers and one junction that looks very different from a year ago. The people who live near that junction have started reporting illegal dumping to us directly, which feels like the actual win, more than any kilogram count.',
        ],
      },
      {
        heading: 'What is next',
        paragraphs: [
          'In 2025 we are formally launching Symboh, our policy and research wing, and building out Comma, our circular economy initiative. Both have been working informally until now. This is the year they get proper names and structure. More on both in the next letter.',
        ],
      },
    ],
  },
  {
    id: 'pub-005',
    slug: 'solid-waste-management-citizen-led-model',
    title: 'Solid Waste Management in Shillong: Towards a Citizen-Led Model',
    date: '2024-10-20',
    category: 'White Paper',
    author: 'Symboh Research Team',
    summary: 'An evidence-based white paper proposing a decentralised, community-first approach to solid waste management, with Shillong as the pilot geography.',
    wing: 'Symboh',
    tags: ['Waste Management', 'Policy', 'Urban'],
  },
  {
    id: 'pub-006',
    slug: 'living-root-bridges-bioregional-knowledge',
    title: 'Living Root Bridges and Bioregional Knowledge: What Development Can Learn',
    date: '2024-09-05',
    category: 'Research Paper',
    author: 'SUBA Research Team',
    summary: 'Explores the traditional ecological knowledge in Khasi living root bridge systems, and what these bioregional practices show about sustainable development at community scale.',
    wing: 'SUBA',
    tags: ['TEK', 'Bioregional', 'Khasi Heritage'],
  },
];

/** The four projects. Each gets its own page at /our-work/<id>. */
export const projects: Project[] = [
  {
    id: 'ward16-cleanup',
    title: 'Ward 16 clean-ups',
    wing: 'Comma',
    place: 'Ward 16, Shillong',
    since: 'January 2024',
    status: 'Active',
    summary: 'Community clean-up drives at a junction in Ward 16, about one every two months.',
    result: `${F.wasteKg} of waste collected over ${F.drives} drives, January 2024 to May 2025.`,
    description: [
      'The Ward 16 series started in January 2024. A drive takes place roughly every two months: volunteers collect waste at the junction, sort it by type, and photograph the site from the same angle before and after.',
      `By May 2025 there had been ${F.drives} drives and ${F.wasteKg} of waste collected. People who live near the junction have started reporting illegal dumping to us directly, which we count as a result too.`,
    ],
    facts: [
      { label: 'Waste collected', value: F.wasteKg, note: `Total across ${F.drives} drives, January 2024 to May 2025.` },
      { label: 'Drives', value: F.drives, note: 'Roughly one every two months.' },
      { label: 'Latest drive', value: '94 kg', note: '24 May 2025. 42 volunteers, 3 hours.' },
    ],
    publicationSlugs: ['suba-field-letter-vol-1'],
  },
  {
    id: 'mawkhar-plantation',
    title: 'Mawkhar plantation',
    wing: 'Comma',
    place: 'Mawkhar, Upper Shillong',
    since: 'September 2024',
    status: 'Active',
    summary: 'Reforestation with native Khasi Hills species, with every sapling tagged and tracked.',
    result: `${F.saplings} saplings planted. ${F.survival} of the first ${F.firstCohort} were alive at six months.`,
    description: [
      `The first plantation day was on 14 September 2024, when 28 volunteers planted ${F.firstCohort} saplings of four native species, many of them first-time planters. Three more plantation days followed, bringing the total to ${F.saplings} saplings.`,
      `Each sapling is staked, name-tagged and logged with GPS coordinates, so survival can be checked sapling by sapling. At the six-month check on 14 March 2025, ${F.survival} of the first ${F.firstCohort} were alive.`,
    ],
    facts: [
      { label: 'Saplings planted', value: F.saplings, note: 'Across four plantation days.' },
      { label: 'Survival at six months', value: F.survival, note: `Of the first ${F.firstCohort} saplings, checked 14 March 2025. It does not cover the later plantings.` },
      { label: 'Average growth', value: '+38 cm', note: `First ${F.firstCohort} saplings, measured at six months.` },
    ],
    publicationSlugs: ['suba-field-letter-vol-1'],
  },
  {
    id: 'symboh-schools',
    title: 'Environmental education pilot',
    wing: 'Symboh',
    place: 'Partner schools, Shillong',
    since: 'November 2024',
    status: 'Active',
    summary: 'A six-session environmental module built around the Khasi Hills, piloted in one school.',
    result: `${F.surveyed} students surveyed in six schools. The pilot ran with ${F.pilot} students in one school.`,
    description: [
      `Symboh surveyed ${F.surveyed} students across six Shillong schools and found that environmental education is mostly generic, with little link to Khasi ecology or local land practices. In response we wrote a six-session module and piloted it with ${F.pilot} students in one school in November 2024.`,
      'Teacher feedback on the pilot was positive. The full report includes the session plans and the pilot evaluation.',
    ],
    facts: [
      { label: 'Students surveyed', value: F.surveyed, note: 'In six Shillong schools, for the report published January 2025.' },
      { label: 'Pilot', value: `${F.pilot} students`, note: 'One school, six sessions, November 2024.' },
    ],
    publicationSlugs: ['environmental-education-meghalaya-schools'],
  },
  {
    id: 'shillong-mobility-study',
    title: 'Shillong mobility study',
    wing: 'Symboh',
    place: 'Twelve wards, Shillong',
    since: 'October 2024',
    status: 'Active',
    summary: 'Field research on how people get around Shillong and where the system fails them.',
    result: `${F.wards} wards surveyed between October 2024 and February 2025. The findings went to the Shillong Municipal Board in March 2025.`,
    description: [
      `Between October 2024 and February 2025 our researchers surveyed ${F.wards} wards, combining traffic counts, commuter interviews and route-time logging. The findings became a policy brief, which was submitted to the Shillong Municipal Board in March 2025.`,
      'The study is ongoing.',
    ],
    facts: [
      { label: 'Wards surveyed', value: F.wards, note: 'Field surveys, October 2024 to February 2025.' },
      { label: 'Policy brief', value: 'March 2025', note: 'Submitted to the Shillong Municipal Board.' },
    ],
    publicationSlugs: ['urban-mobility-shillong-policy-framework'],
  },
];

export const commaProgrammes: Programme[] = [
  {
    id: 'ward16',
    title: 'Ward 16 clean-ups',
    status: 'Active',
    since: 'Jan 2024',
    metric: F.wasteKg,
    context: `waste collected across ${F.drives} drives`,
    description: 'Clean-up drives every two months at Ward 16, with before and after documentation.',
    projectId: 'ward16-cleanup',
  },
  {
    id: 'plastic',
    title: 'Plastic recovery',
    status: 'Active',
    since: 'Mar 2024',
    metric: '420+ kg',
    context: 'plastic separated by this programme',
    description: 'Structured plastic collection with informal waste pickers and recovery facilities in Shillong. Tracked separately from the clean-up drive totals.',
  },
  {
    id: 'plantation',
    title: 'Mawkhar plantation',
    status: 'Active',
    since: 'Sep 2024',
    metric: `${F.saplings} saplings`,
    context: `${F.survival} of the first ${F.firstCohort} alive at 6 months`,
    description: 'Reforestation using native Khasi Hills species, with community stewardship.',
    projectId: 'mawkhar-plantation',
  },
  {
    id: 'upcycle',
    title: 'Upcycling workshops',
    status: 'Planned',
    metric: 'In planning',
    context: 'community skill-building',
    description: 'Hands-on workshops turning recovered materials into usable products.',
  },
];

export const newsItems: NewsItem[] = [
  {
    id: 'n8',
    title: 'New research: how hard is a first class in Meghalaya?',
    type: 'News',
    date: '2026-12-21',
    description: 'Pupils in Meghalaya and Mizoram do about equally well on national tests, but in 2024 Mizoram’s board gave a first class to nearly three times as large a share of its Class 12 passers. Symboh looked at how much of the gap comes from the exam.',
    location: 'Shillong',
    publication: 'how-hard-is-a-first-class',
  },
  {
    id: 'n7',
    title: 'New research: can Shillong’s cherry blossom be forecast?',
    type: 'News',
    date: '2026-12-19',
    description: 'Six of the eight cherry blossom festivals held between 2016 and 2025 were more than a week away from the bloom. Symboh looked at 16 years of bloom dates and what the festival could do about it.',
    location: 'Shillong',
    publication: 'shillong-cherry-blossom-forecast',
  },
  {
    id: 'n1',
    title: 'Ward 16 clean-up, drive 9: 94 kg in 3 hours',
    type: 'Update',
    date: '2025-05-24',
    description: 'Forty-two volunteers, two Khoh baskets and a clear morning. The ninth Ward 16 drive left the junction a little cleaner again.',
    location: 'Ward 16, Shillong',
    project: 'ward16-cleanup',
  },
  {
    id: 'n2',
    title: 'Symboh at the Meghalaya Urban Forum',
    type: 'Event',
    date: '2025-06-10',
    description: 'Our mobility research was presented at the Meghalaya Urban Forum, alongside policymakers and researchers from across the state.',
    location: 'Shillong',
    project: 'shillong-mobility-study',
  },
  {
    id: 'n3',
    title: 'Call for research collaborators, round 2',
    type: 'Announcement',
    date: '2025-05-15',
    description: 'Symboh opened applications for research collaborators in environmental data analysis, urban governance and education policy.',
  },
  {
    id: 'n4',
    title: 'Mawkhar plantation: six-month check',
    type: 'Update',
    date: '2025-03-14',
    description: `Of the first ${F.firstCohort} saplings, ${F.survival} had survived at six months. Local volunteers measured growth against the original stake markers.`,
    location: 'Mawkhar, Upper Shillong',
    project: 'mawkhar-plantation',
  },
  {
    id: 'n5',
    title: 'The SUBA Field Letter, Vol. I',
    type: 'Announcement',
    date: '2024-12-01',
    description: 'Our first newsletter: field notes and reflections from our first year.',
  },
  {
    id: 'n6',
    title: 'Volunteer orientation, July 2025',
    type: 'Event',
    date: '2025-07-05',
    description: 'An orientation for new volunteers covering ongoing projects, how to get involved and what to expect.',
    location: 'Shillong',
  },
];

export const symbohResearchAreas = [
  { title: 'Urban mobility and transport', description: 'Traffic, public transport gaps and infrastructure analysis across Shillong.' },
  { title: 'Solid waste and governance', description: 'Policy mapping and community-led models for waste management.' },
  { title: 'Environmental education', description: 'Curriculum research and school partnership frameworks.' },
  { title: 'Urban development', description: 'Land use, housing and planning research for Meghalayan cities.' },
  { title: 'Data and civic analytics', description: 'Open data, GIS and civic data pipelines for the Northeast.' },
  { title: 'Policy and governance', description: 'Policy briefs, submissions and dialogue with government bodies.' },
];

/** How Symboh works, as plain commitments. These are standards we hold ourselves to, not claims about every document so far. */
export const symbohMethods = [
  'We collect our own data before we cite anyone else’s.',
  'Each publication should say how its data was collected, so readers can judge the findings for themselves.',
  'We share findings with the communities they describe before we publish them.',
  'Our research is free to read online, because Meghalaya’s problems should not sit behind a paywall.',
];

/**
 * The people behind SUBA. Empty until you add real entries, and the About page
 * hides the section while it is empty. Example:
 *
 * {
 *   name: 'Full Name',
 *   role: 'Co-founder and coordinator',
 *   bio: 'One or two sentences about what they do at SUBA.',
 *   photo: '/images/team/full-name.jpg',
 * },
 */
export const team: TeamMember[] = [];

export const fieldEntries: FieldEntry[] = [
  {
    id: 'ward16-drive-9',
    project: 'ward16-cleanup',
    title: 'Drive 9',
    date: '2025-05-24',
    location: 'Ward 16 junction, Shillong',
    summary: 'The ninth drive in the series. Forty-two volunteers, two Khoh baskets, and a junction that has visibly changed over sixteen months of repeated effort.',
    stats: [
      { label: 'Waste', value: '94 kg' },
      { label: 'Volunteers', value: '42' },
      { label: 'Duration', value: '3 hours' },
    ],
    before: 'Accumulated waste at the junction, photographed the same morning.',
    during: 'Volunteers sorting recovered waste by category for separation into recycling streams.',
    after: 'The same junction three hours later. Before and after shots are taken from the identical angle every time.',
    reflection: 'The difference in baseline waste between drive one and drive nine is the main thing. Less waste shows up between drives now, because residents nearby have started reporting dumping directly to us.',
  },
  {
    id: 'mawkhar-plantation-day',
    project: 'mawkhar-plantation',
    title: 'First plantation day',
    date: '2024-09-14',
    location: 'Mawkhar, Upper Shillong',
    summary: 'The founding plantation day for the Mawkhar series: 80 saplings of native species planted by first-time volunteers.',
    stats: [
      { label: 'Saplings', value: '80' },
      { label: 'Species', value: '4 native' },
      { label: 'Volunteers', value: '28' },
    ],
    before: 'The site before work began, cleared and marked for spacing.',
    during: 'A volunteer planting their first tree, briefed on depth and spacing beforehand.',
    after: 'Saplings staked and name-tagged for individual monitoring.',
    reflection: 'This was the first of four plantation days at the site. We log GPS coordinates for every sapling so survival can be tracked one by one rather than estimated.',
  },
  {
    id: 'mawkhar-6month-followup',
    project: 'mawkhar-plantation',
    title: 'Six-month survival check',
    date: '2025-03-14',
    location: 'Mawkhar, Upper Shillong',
    summary: 'Six months after the first plantation day, a return visit to check survival and measure growth.',
    stats: [
      { label: 'Survival', value: '94%' },
      { label: 'Saplings checked', value: '80' },
      { label: 'Average growth', value: '+38 cm' },
    ],
    before: 'The site overview at six months, showing canopy density compared with planting day.',
    during: 'A local volunteer measuring sapling growth against the original stake markers.',
    after: 'Close detail of new growth on one of the surviving saplings.',
    reflection: 'People want to know if their tree survived. That is why we follow up at regular intervals, not just on planting day.',
  },
  {
    id: 'schools-pilot-session',
    project: 'symboh-schools',
    title: 'Pilot session',
    date: '2024-11-08',
    location: 'Partner school, Shillong',
    summary: 'The first delivery of the supplementary environmental education module, piloted with a single class before any wider rollout.',
    stats: [
      { label: 'Students', value: '38' },
      { label: 'Sessions', value: '6' },
      { label: 'Schools', value: '1' },
    ],
    before: 'Classroom setup before the session, with materials prepared around local ecological examples.',
    during: 'Students working on a local watershed mapping exercise.',
    after: 'Student-made material from the session, displayed in the classroom afterwards.',
    reflection: 'The pilot ran in one school first. We wanted teacher feedback before scaling, not after.',
  },
];
