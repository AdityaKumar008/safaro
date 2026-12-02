// ============================================
// STATIC MOCK DATA
// Everything on the site reads from this file. There is no backend —
// swap these exports for API calls when one exists.
// ============================================

// ============================================
// 01. IMAGES — Unsplash (all verified to load)
// ============================================
const img = (id, w = 900) => `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

export const destinationImages = {
  spiti: img('photo-1653844573020-71f77a0ccb8c'),
  ladakh: img('photo-1536295243470-d7cba4efab7b'),
  ladakhFlags: img('photo-1593118845043-359e5f628214'),
  kedarnath: img('photo-1612438214708-f428a707dd4e'),
  valleyOfFlowers: img('photo-1618468355232-88a329df0182'),
  meghalaya: img('photo-1593813738953-fb3c93e0769d'),
  kashmir: img('photo-1567601169793-64703dc5324a'),
  kerala: img('photo-1593693411515-c20261bcad6e'),
  jaisalmer: img('photo-1654245363109-b873bb61b2fa'),
  andaman: img('photo-1586053226626-febc8817962f'),
  goa: img('photo-1614082242765-7c98ca0f3df3'),
  rishikesh: img('photo-1720819029162-8500607ae232'),
};

// Larger versions for hero / detail banners
export const heroImage = (src) => src.replace('w=900', 'w=1800');

// ============================================
// 02. FILTER VOCABULARY (shared by Browse + Trip Request)
// ============================================
export const TRIP_STYLES = ['Trekking', 'Road Trip', 'Pilgrimage', 'Beach', 'Cultural', 'Nature', 'Adventure'];
export const GROUP_TYPES = ['Friends', 'Family', 'Couples', 'Solo'];
export const DIFFICULTIES = ['Easy', 'Moderate', 'Challenging'];

export const BUDGET_RANGES = [
  { id: 'any', label: 'Any budget', min: 0, max: Infinity },
  { id: 'under-10k', label: 'Under ₹10k', min: 0, max: 9999 },
  { id: '10-20k', label: '₹10k – ₹20k', min: 10000, max: 20000 },
  { id: '20k-plus', label: '₹20k +', min: 20001, max: Infinity },
];

export const DURATION_RANGES = [
  { id: 'any', label: 'Any length', min: 0, max: Infinity },
  { id: 'short', label: 'Up to 4 days', min: 1, max: 4 },
  { id: 'mid', label: '5 – 6 days', min: 5, max: 6 },
  { id: 'long', label: '7 + days', min: 7, max: Infinity },
];

// ============================================
// 03. AGENCIES
// ============================================
export const agencies = [
  { id: 'ag-001', name: 'Highland Trail Expeditions', city: 'Manali', verified: true, rating: 4.8, trips: 320, since: 2014 },
  { id: 'ag-002', name: 'Trans-Himalaya Voyages', city: 'Leh', verified: true, rating: 4.9, trips: 410, since: 2011 },
  { id: 'ag-003', name: 'Char Dham Yatra Co.', city: 'Haridwar', verified: true, rating: 4.7, trips: 580, since: 2009 },
  { id: 'ag-004', name: 'NE Explorer Collective', city: 'Shillong', verified: true, rating: 4.9, trips: 140, since: 2018 },
  { id: 'ag-005', name: 'Backwater Bay Holidays', city: 'Kochi', verified: true, rating: 4.7, trips: 260, since: 2015 },
  { id: 'ag-006', name: 'Thar Caravan Co.', city: 'Jaisalmer', verified: true, rating: 4.6, trips: 190, since: 2016 },
  { id: 'ag-007', name: 'Bay Islands Travel', city: 'Port Blair', verified: true, rating: 4.8, trips: 170, since: 2017 },
  { id: 'ag-008', name: 'Konkan Coastline Tours', city: 'Panaji', verified: true, rating: 4.5, trips: 230, since: 2013 },
  { id: 'ag-009', name: 'Ganga Rapids Collective', city: 'Rishikesh', verified: true, rating: 4.7, trips: 300, since: 2012 },
];

// ============================================
// 04. PACKAGES — pre-built trip listings
// `itinerary` always has exactly `days` entries.
// ============================================
export const packages = [
  {
    id: 'pkg-001',
    code: 'SFR-101',
    title: 'Spiti Valley Circuit',
    region: 'Himachal Pradesh',
    from: 'Manali',
    to: 'Kaza',
    image: destinationImages.spiti,
    days: 7,
    difficulty: 'Moderate',
    style: 'Road Trip',
    groupSize: { min: 6, max: 12 },
    groupTypes: ['Friends', 'Solo'],
    price: 14500,
    rating: 4.8,
    reviews: 142,
    bookings: 318,
    agency: 'Highland Trail Expeditions',
    tags: ['Mountains', 'Monasteries', 'Homestays'],
    inclusions: ['6 nights stay (homestays + camp)', 'Breakfast & dinner', 'Tempo traveller with driver', 'Inner-line permits', 'Local Spitian guide'],
    itinerary: [
      { title: 'Manali meet-up', text: 'Group briefing, gear check and an easy evening walk through Old Manali.' },
      { title: 'Over Kunzum to Kaza', text: 'Cross Atal Tunnel and Kunzum Pass; reach Kaza by evening.' },
      { title: 'Key & Kibber', text: 'Morning at Key Monastery, afternoon in Kibber — one of the highest villages on a motorable road.' },
      { title: 'Langza, Hikkim & Komic', text: 'Fossil hunting at Langza and a postcard from the world\'s highest post office in Hikkim.' },
      { title: 'Dhankar & Tabo', text: 'Cliff-top Dhankar Monastery and the thousand-year-old murals of Tabo.' },
      { title: 'Chandratal camp', text: 'Drive to the moon lake and camp under one of India\'s clearest night skies.' },
      { title: 'Back to Manali', text: 'Return through Atal Tunnel; the trip wraps up by evening.' },
    ],
  },
  {
    id: 'pkg-002',
    code: 'SFR-102',
    title: 'Leh–Ladakh Bike & Lake Trip',
    region: 'Ladakh',
    from: 'Leh',
    to: 'Pangong',
    image: destinationImages.ladakh,
    days: 8,
    difficulty: 'Challenging',
    style: 'Adventure',
    groupSize: { min: 4, max: 10 },
    groupTypes: ['Friends', 'Solo'],
    price: 22000,
    rating: 4.9,
    reviews: 268,
    bookings: 540,
    agency: 'Trans-Himalaya Voyages',
    tags: ['Biking', 'High Altitude', 'Lakes'],
    inclusions: ['7 nights stay', 'Royal Enfield 350 + fuel', 'Backup vehicle & mechanic', 'All permits', 'Oxygen support'],
    itinerary: [
      { title: 'Land in Leh', text: 'Rest day to acclimatise; slow evening stroll through Leh market.' },
      { title: 'Leh local loop', text: 'Shanti Stupa, Leh Palace and a short test ride to fit your bike.' },
      { title: 'Khardung La to Nubra', text: 'Ride over one of the world\'s highest motorable passes into Nubra Valley.' },
      { title: 'Hunder & Turtuk', text: 'Sand dunes, double-humped camels and a detour to the border village of Turtuk.' },
      { title: 'Shyok route to Pangong', text: 'Follow the Shyok river all the way to the shores of Pangong Tso.' },
      { title: 'Pangong sunrise', text: 'Lakeside morning, then cross Chang La back towards Leh.' },
      { title: 'Monastery day', text: 'Thiksey and Hemis monasteries, and a slow, bike-free afternoon.' },
      { title: 'Fly out', text: 'Airport drop — bikes are returned the evening before.' },
    ],
  },
  {
    id: 'pkg-003',
    code: 'SFR-103',
    title: 'Kedarnath Yatra',
    region: 'Uttarakhand',
    from: 'Haridwar',
    to: 'Kedarnath',
    image: destinationImages.kedarnath,
    days: 5,
    difficulty: 'Moderate',
    style: 'Pilgrimage',
    groupSize: { min: 10, max: 25 },
    groupTypes: ['Family', 'Friends'],
    price: 9800,
    rating: 4.7,
    reviews: 391,
    bookings: 1210,
    agency: 'Char Dham Yatra Co.',
    tags: ['Pilgrimage', 'Temple Trek', 'Group Friendly'],
    inclusions: ['4 nights stay', 'All vegetarian meals', 'AC tempo traveller', 'Yatra registration', 'Trek assistance'],
    itinerary: [
      { title: 'Haridwar & Ganga Aarti', text: 'Check in and join the evening aarti at Har Ki Pauri.' },
      { title: 'Drive to Guptkashi', text: 'Scenic drive along the Mandakini via Devprayag and Rudraprayag.' },
      { title: 'Trek to Kedarnath', text: '16 km trek (ponies and palkis available) to the temple; overnight near the shrine.' },
      { title: 'Darshan & descent', text: 'Early-morning darshan, then trek back to Gaurikund and on to Guptkashi.' },
      { title: 'Return to Haridwar', text: 'Drive back with a stop in Rishikesh; the trip ends by evening.' },
    ],
  },
  {
    id: 'pkg-004',
    code: 'SFR-104',
    title: 'Valley of Flowers Trek',
    region: 'Uttarakhand',
    from: 'Rishikesh',
    to: 'Ghangaria',
    image: destinationImages.valleyOfFlowers,
    days: 6,
    difficulty: 'Moderate',
    style: 'Trekking',
    groupSize: { min: 8, max: 15 },
    groupTypes: ['Friends', 'Solo'],
    price: 12200,
    rating: 4.8,
    reviews: 97,
    bookings: 260,
    agency: 'Highland Trail Expeditions',
    tags: ['Trekking', 'Wildflowers', 'Monsoon Special'],
    inclusions: ['5 nights stay', 'All meals on trek', 'Transport from Rishikesh', 'Forest permits', 'Certified trek leader'],
    itinerary: [
      { title: 'Rishikesh to Joshimath', text: 'A long Himalayan drive past the sacred river confluences.' },
      { title: 'Govindghat to Ghangaria', text: '10 km trail along the Lakshman Ganga to base camp.' },
      { title: 'Valley of Flowers', text: 'A full day among 500+ species of wildflowers (best July–September).' },
      { title: 'Hemkund Sahib', text: 'Steep climb to the glacial lake and gurudwara at 4,300 m.' },
      { title: 'Back to Govindghat', text: 'Easy descent and drive to Joshimath.' },
      { title: 'Return to Rishikesh', text: 'Drive back down; the trip ends by evening.' },
    ],
  },
  {
    id: 'pkg-005',
    code: 'SFR-105',
    title: 'Meghalaya Living Roots Trail',
    region: 'North-East India',
    from: 'Guwahati',
    to: 'Cherrapunji',
    image: destinationImages.meghalaya,
    days: 6,
    difficulty: 'Easy',
    style: 'Nature',
    groupSize: { min: 6, max: 14 },
    groupTypes: ['Friends', 'Couples', 'Family'],
    price: 16800,
    rating: 4.9,
    reviews: 73,
    bookings: 150,
    agency: 'NE Explorer Collective',
    tags: ['Waterfalls', 'Root Bridges', 'Offbeat'],
    inclusions: ['5 nights stay', 'Breakfast & dinner', 'Private SUV', 'Khasi village guide', 'Entry fees'],
    itinerary: [
      { title: 'Guwahati to Shillong', text: 'Drive up into the hills with a stop at Umiam Lake.' },
      { title: 'Shillong & Laitlum', text: 'Cafés of Police Bazaar, then the edge of the Laitlum canyons.' },
      { title: 'Double-decker root bridge', text: 'Descend 3,500 steps to the living root bridges of Nongriat.' },
      { title: 'Sohra waterfalls', text: 'Nohkalikai, Seven Sisters falls and the Mawsmai caves.' },
      { title: 'Dawki & Mawlynnong', text: 'The glass-clear Umngot river and Asia\'s cleanest village.' },
      { title: 'Back to Guwahati', text: 'Drive down for onward travel.' },
    ],
  },
  {
    id: 'pkg-006',
    code: 'SFR-106',
    title: 'Kashmir Great Lakes Trek',
    region: 'Jammu & Kashmir',
    from: 'Srinagar',
    to: 'Gangabal',
    image: destinationImages.kashmir,
    days: 7,
    difficulty: 'Challenging',
    style: 'Trekking',
    groupSize: { min: 6, max: 10 },
    groupTypes: ['Friends', 'Solo'],
    price: 18500,
    rating: 4.8,
    reviews: 156,
    bookings: 340,
    agency: 'Trans-Himalaya Voyages',
    tags: ['Alpine Lakes', 'Camping', 'High Passes'],
    inclusions: ['6 nights camping', 'All meals on trek', 'Srinagar transfers', 'Tents & sleeping bags', 'Trek leader + cook'],
    itinerary: [
      { title: 'Srinagar to Shitkadi', text: 'Drive past Sonamarg and camp by the Sindh river.' },
      { title: 'To Nichnai', text: 'Climb through maple and birch forests to open meadows.' },
      { title: 'Nichnai Pass to Vishansar', text: 'Cross the pass to the twin lakes of Vishansar and Kishansar.' },
      { title: 'Gadsar Pass', text: 'The highest point of the trek at 4,200 m, with five lakes in view.' },
      { title: 'Satsar lakes', text: 'A rocky trail past the chain of seven Satsar lakes.' },
      { title: 'Gangabal twin lakes', text: 'Camp below Mt Harmukh beside Gangabal and Nundkol.' },
      { title: 'Descend to Naranag', text: 'A steep forest descent, then the drive back to Srinagar.' },
    ],
  },
  {
    id: 'pkg-007',
    code: 'SFR-107',
    title: 'Kerala Backwaters & Munnar',
    region: 'Kerala',
    from: 'Kochi',
    to: 'Alleppey',
    image: destinationImages.kerala,
    days: 6,
    difficulty: 'Easy',
    style: 'Nature',
    groupSize: { min: 2, max: 12 },
    groupTypes: ['Family', 'Couples'],
    price: 19900,
    rating: 4.7,
    reviews: 212,
    bookings: 480,
    agency: 'Backwater Bay Holidays',
    tags: ['Houseboat', 'Tea Estates', 'Family Friendly'],
    inclusions: ['5 nights stay incl. 1 on houseboat', 'Breakfast daily + houseboat meals', 'Private sedan / SUV', 'Kathakali show', 'Spice plantation tour'],
    itinerary: [
      { title: 'Fort Kochi', text: 'Chinese fishing nets, Jew Town lanes and an evening Kathakali show.' },
      { title: 'Up to Munnar', text: 'Waterfall stops on the climb into tea country.' },
      { title: 'Munnar tea estates', text: 'Eravikulam National Park and a walk through a working tea factory.' },
      { title: 'Thekkady spice trail', text: 'Spice plantation tour and a boat ride on Periyar lake.' },
      { title: 'Alleppey houseboat', text: 'Overnight on a kettuvallam drifting through the backwaters.' },
      { title: 'Back to Kochi', text: 'Breakfast on board, then drop at Kochi airport.' },
    ],
  },
  {
    id: 'pkg-008',
    code: 'SFR-108',
    title: 'Jaisalmer Desert & Forts',
    region: 'Rajasthan',
    from: 'Jaisalmer',
    to: 'Sam Dunes',
    image: destinationImages.jaisalmer,
    days: 4,
    difficulty: 'Easy',
    style: 'Cultural',
    groupSize: { min: 2, max: 16 },
    groupTypes: ['Family', 'Couples', 'Friends'],
    price: 11400,
    rating: 4.6,
    reviews: 188,
    bookings: 410,
    agency: 'Thar Caravan Co.',
    tags: ['Desert Camp', 'Heritage', 'Folk Music'],
    inclusions: ['3 nights stay incl. desert camp', 'Breakfast & dinner', 'Camel safari', 'Fort & haveli entries', 'Folk night'],
    itinerary: [
      { title: 'Jaisalmer arrival', text: 'Golden-hour walk around Gadisar Lake.' },
      { title: 'The living fort', text: 'Jaisalmer Fort, Patwon ki Haveli and the lanes of the old city.' },
      { title: 'Sam dunes camp', text: 'Sunset camel ride, folk music and a night in the desert camp.' },
      { title: 'Kuldhara & departure', text: 'The abandoned village of Kuldhara on the way out.' },
    ],
  },
  {
    id: 'pkg-009',
    code: 'SFR-109',
    title: 'Andaman Island Hopper',
    region: 'Andaman & Nicobar',
    from: 'Port Blair',
    to: 'Havelock',
    image: destinationImages.andaman,
    days: 6,
    difficulty: 'Easy',
    style: 'Beach',
    groupSize: { min: 2, max: 12 },
    groupTypes: ['Couples', 'Family'],
    price: 26500,
    rating: 4.8,
    reviews: 129,
    bookings: 290,
    agency: 'Bay Islands Travel',
    tags: ['Islands', 'Snorkelling', 'Beaches'],
    inclusions: ['5 nights beach stay', 'Breakfast daily', 'Inter-island ferries', 'Snorkelling session', 'Airport transfers'],
    itinerary: [
      { title: 'Port Blair', text: 'Cellular Jail and the evening light-and-sound show.' },
      { title: 'Ferry to Havelock', text: 'Afternoon at Radhanagar beach.' },
      { title: 'Elephant beach', text: 'Snorkel over coral reefs — gear and guide included.' },
      { title: 'Neil island', text: 'The natural rock bridge and a slow cycle around the island.' },
      { title: 'Back to Port Blair', text: 'Ferry back and sunset at Chidiya Tapu.' },
      { title: 'Departure', text: 'Airport drop.' },
    ],
  },
  {
    id: 'pkg-010',
    code: 'SFR-110',
    title: 'Goa Beyond the Beaches',
    region: 'Goa',
    from: 'Panaji',
    to: 'Palolem',
    image: destinationImages.goa,
    days: 4,
    difficulty: 'Easy',
    style: 'Beach',
    groupSize: { min: 2, max: 10 },
    groupTypes: ['Friends', 'Couples'],
    price: 8900,
    rating: 4.5,
    reviews: 301,
    bookings: 720,
    agency: 'Konkan Coastline Tours',
    tags: ['Heritage Walks', 'Food', 'Beaches'],
    inclusions: ['3 nights boutique stay', 'Breakfast daily', 'Scooter or cab transfers', 'Fontainhas walk', 'Spice farm lunch'],
    itinerary: [
      { title: 'Panaji & Fontainhas', text: 'A walk through the Latin quarter and a Goan thali dinner.' },
      { title: 'Old Goa & Divar', text: 'The churches of Old Goa and a ferry ride to sleepy Divar island.' },
      { title: 'Spice farm & Dudhsagar', text: 'Plantation lunch, then a jeep ride to the falls.' },
      { title: 'South Goa morning', text: 'Quiet Palolem beach before departure.' },
    ],
  },
  {
    id: 'pkg-011',
    code: 'SFR-111',
    title: 'Rishikesh Rafting & Camps',
    region: 'Uttarakhand',
    from: 'Rishikesh',
    to: 'Shivpuri',
    image: destinationImages.rishikesh,
    days: 3,
    difficulty: 'Moderate',
    style: 'Adventure',
    groupSize: { min: 4, max: 20 },
    groupTypes: ['Friends', 'Solo'],
    price: 6500,
    rating: 4.7,
    reviews: 445,
    bookings: 1500,
    agency: 'Ganga Rapids Collective',
    tags: ['Rafting', 'Riverside Camp', 'Weekend'],
    inclusions: ['2 nights riverside camp', 'All meals', '16 km rafting with gear', 'Bonfire evening', 'Rishikesh pickup & drop'],
    itinerary: [
      { title: 'Riverside camp', text: 'Check in at the Shivpuri camp; evening bonfire by the Ganga.' },
      { title: '16 km of rapids', text: 'Grade III rapids from Marine Drive to Shivpuri, then Ganga Aarti at Triveni Ghat.' },
      { title: 'Neer waterfall & goodbye', text: 'A short waterfall hike, then drop back in Rishikesh.' },
    ],
  },
];

export const getPackageById = (id) => packages.find((p) => p.id === id) ?? null;
export const durationLabel = (days) => `${days} Days / ${Math.max(days - 1, 0)} Nights`;

// ============================================
// 05. LIVE TRIP REQUESTS — feeds the departure board + agency leads
// ============================================
export const liveRequests = [
  { id: 'REQ-2041', destination: 'Spiti Valley', pax: 6, budget: 15000, bids: 3, closesIn: '18H' },
  { id: 'REQ-2042', destination: 'Kashmir Lakes', pax: 8, budget: 17500, bids: 2, closesIn: '1D 4H' },
  { id: 'REQ-2043', destination: 'Andaman', pax: 2, budget: 28000, bids: 5, closesIn: '09H' },
  { id: 'REQ-2044', destination: 'Hampi', pax: 4, budget: 9000, bids: 1, closesIn: '2D' },
  { id: 'REQ-2045', destination: 'Tawang', pax: 5, budget: 21000, bids: 4, closesIn: '12H' },
  { id: 'REQ-2046', destination: 'Coorg', pax: 10, budget: 7500, bids: 6, closesIn: '06H' },
  { id: 'REQ-2047', destination: 'Valley of Flowers', pax: 5, budget: 11800, bids: 3, closesIn: '20H' },
];

// ============================================
// 06. ACTIVE GROUP REQUEST (demo) + MEMBERS
// The per-person share is NOT stored here — it always comes from the
// proposal the group accepted, so the numbers can't drift apart.
// ============================================
export const activeGroupRequest = {
  id: 'grp-001',
  destination: 'Spiti Valley Circuit',
  region: 'Himachal Pradesh',
  organizer: 'Aarav Singh',
  dates: 'Jun 12 – Jun 18, 2027',
  groupSize: 6,
  budgetPerPerson: 15000,
  tripStyle: 'Road Trip',
};

export const groupMembers = [
  { id: 'u1', name: 'Aarav Singh', status: 'paid', isOrganizer: true },
  { id: 'u2', name: 'Priya Nair', status: 'paid' },
  { id: 'u3', name: 'Rohan Mehta', status: 'paid' },
  { id: 'u4', name: 'Sanya Kapoor', status: 'pending', isYou: true },
  { id: 'u5', name: 'Dev Patel', status: 'pending' },
  { id: 'u6', name: 'Ishita Rao', status: 'paid' },
];

// ============================================
// 07. AGENCY PROPOSALS — bids on the active group request
// Total = pricePerPerson × group size (computed where shown).
// ============================================
export const proposals = [
  {
    id: 'prop-001',
    agency: agencies[0],
    pricePerPerson: 14500,
    itinerarySummary: 'Manali → Kaza → Chandratal → Manali, with homestays in Langza and Komic.',
    inclusions: ['Stay (6N)', 'All meals', 'Private tempo traveller', 'Permits', 'Local guide'],
    responseTime: '4 hours',
    rating: 4.8,
  },
  {
    id: 'prop-002',
    agency: agencies[1],
    pricePerPerson: 15800,
    itinerarySummary: 'Manali → Kaza → Spiti monasteries → Chandratal lakeside camping, with a high-altitude guide.',
    inclusions: ['Stay (6N)', 'All meals', 'Private tempo traveller', 'Permits', 'Camping gear', 'Oxygen support'],
    responseTime: '2 hours',
    rating: 4.9,
  },
  {
    id: 'prop-003',
    agency: agencies[2],
    pricePerPerson: 13200,
    itinerarySummary: 'Budget-friendly circuit covering Kaza, Chandratal and Kalpa, with shared rooms.',
    inclusions: ['Stay (6N)', 'Breakfast & dinner', 'Shared cab', 'Permits'],
    responseTime: '8 hours',
    rating: 4.6,
  },
];

export const getProposalById = (id) => proposals.find((p) => p.id === id) ?? null;

// ============================================
// 08. MARKET FACTS (from the investor report)
// ============================================
export const marketFacts = [
  { value: '1.4 B+', label: 'domestic trips in India every year' },
  { value: '40,000+', label: 'independent travel agencies' },
  { value: '~8%', label: 'of them have a digital booking platform' },
];

// ============================================
// 09. DEMO USERS — used by the static login/signup only
// ============================================
export const demoUsers = {
  traveller: { id: 'demo-traveller', name: 'Aarav Singh', role: 'traveller' },
  agency: { id: 'demo-agency', name: 'Highland Trail Expeditions', role: 'agency' },
};
