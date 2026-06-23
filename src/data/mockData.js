// ============================================
// 01. DESTINATIONS — reusable image + meta data
// ============================================
export const destinationImages = {
  spiti: 'https://images.unsplash.com/photo-1626621341169-7a294a99a0bd?w=800&q=80',
  ladakh: 'https://images.unsplash.com/photo-1589553416260-f586c8f1514f?w=800&q=80',
  kedarnath: 'https://images.unsplash.com/photo-1626016570398-7c6c87f08af1?w=800&q=80',
  valleyOfFlowers: 'https://images.unsplash.com/photo-1591019479261-4f44e3b30c50?w=800&q=80',
  meghalaya: 'https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=800&q=80',
  kashmir: 'https://images.unsplash.com/photo-1566837497312-7be4c853a940?w=800&q=80',
  goa: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80',
  rishikesh: 'https://images.unsplash.com/photo-1591608971362-f08b2a75731a?w=800&q=80',
};

// ============================================
// 02. PACKAGES — pre-built trip listings
// ============================================
export const packages = [
  {
    id: 'pkg-001',
    title: 'Spiti Valley Circuit',
    region: 'Himachal Pradesh',
    image: destinationImages.spiti,
    duration: '7 Days / 6 Nights',
    difficulty: 'Moderate',
    groupSize: '6-12 people',
    price: 14500,
    rating: 4.8,
    reviews: 142,
    agency: 'Highland Trail Expeditions',
    tags: ['Mountains', 'Road Trip', 'Adventure'],
  },
  {
    id: 'pkg-002',
    title: 'Leh-Ladakh Bike & Lake Trip',
    region: 'Ladakh',
    image: destinationImages.ladakh,
    duration: '8 Days / 7 Nights',
    difficulty: 'Challenging',
    groupSize: '4-10 people',
    price: 22000,
    rating: 4.9,
    reviews: 268,
    agency: 'Trans-Himalaya Voyages',
    tags: ['Biking', 'High Altitude', 'Lakes'],
  },
  {
    id: 'pkg-003',
    title: 'Kedarnath Yatra Package',
    region: 'Uttarakhand',
    image: destinationImages.kedarnath,
    duration: '5 Days / 4 Nights',
    difficulty: 'Moderate',
    groupSize: '10-25 people',
    price: 9800,
    rating: 4.7,
    reviews: 391,
    agency: 'Char Dham Yatra Co.',
    tags: ['Pilgrimage', 'Temple', 'Group Friendly'],
  },
  {
    id: 'pkg-004',
    title: 'Valley of Flowers Trek',
    region: 'Uttarakhand',
    image: destinationImages.valleyOfFlowers,
    duration: '6 Days / 5 Nights',
    difficulty: 'Moderate',
    groupSize: '8-15 people',
    price: 12200,
    rating: 4.8,
    reviews: 97,
    agency: 'Highland Trail Expeditions',
    tags: ['Trekking', 'Nature', 'Monsoon Special'],
  },
  {
    id: 'pkg-005',
    title: 'Meghalaya Living Roots Trail',
    region: 'North-East India',
    image: destinationImages.meghalaya,
    duration: '6 Days / 5 Nights',
    difficulty: 'Easy',
    groupSize: '6-14 people',
    price: 16800,
    rating: 4.9,
    reviews: 73,
    agency: 'NE Explorer Collective',
    tags: ['Nature', 'Offbeat', 'Waterfalls'],
  },
  {
    id: 'pkg-006',
    title: 'Kashmir Great Lakes Trek',
    region: 'Jammu & Kashmir',
    image: destinationImages.kashmir,
    duration: '7 Days / 6 Nights',
    difficulty: 'Challenging',
    groupSize: '6-10 people',
    price: 18500,
    rating: 4.8,
    reviews: 156,
    agency: 'Trans-Himalaya Voyages',
    tags: ['Trekking', 'Alpine Lakes', 'Camping'],
  },
];

// ============================================
// 03. AGENCIES
// ============================================
export const agencies = [
  {
    id: 'ag-001',
    name: 'Highland Trail Expeditions',
    verified: true,
    rating: 4.8,
    trips: 320,
    city: 'Manali',
  },
  {
    id: 'ag-002',
    name: 'Trans-Himalaya Voyages',
    verified: true,
    rating: 4.9,
    trips: 410,
    city: 'Leh',
  },
  {
    id: 'ag-003',
    name: 'Char Dham Yatra Co.',
    verified: true,
    rating: 4.7,
    trips: 580,
    city: 'Haridwar',
  },
];

// ============================================
// 04. GROUP MEMBERS — for payment tracker demo
// ============================================
export const groupMembers = [
  { id: 'u1', name: 'Aarav Singh', status: 'paid', share: 3625 },
  { id: 'u2', name: 'Priya Nair', status: 'paid', share: 3625 },
  { id: 'u3', name: 'Rohan Mehta', status: 'paid', share: 3625 },
  { id: 'u4', name: 'Sanya Kapoor', status: 'pending', share: 3625 },
  { id: 'u5', name: 'Dev Patel', status: 'pending', share: 3625 },
  { id: 'u6', name: 'Ishita Rao', status: 'paid', share: 3625 },
];

// ============================================
// 05. GROUP TRIP REQUEST (active example)
// ============================================
export const activeGroupRequest = {
  id: 'grp-001',
  destination: 'Spiti Valley Circuit',
  organizer: 'Aarav Singh',
  dates: 'Oct 14 - Oct 20, 2026',
  totalBudget: 21750,
  groupSize: 6,
  perPersonShare: 3625,
  status: 'collecting_payments',
  members: groupMembers,
};

// ============================================
// 06. AGENCY PROPOSALS — bids on a group request
// ============================================
export const proposals = [
  {
    id: 'prop-001',
    agency: agencies[0],
    pricePerPerson: 14500,
    totalPrice: 87000,
    itinerarySummary: 'Manali - Kaza - Chandratal - Kalpa - Manali, with homestays in Langza and Komic.',
    inclusions: ['Stay (6N)', 'All meals', 'Private cab', 'Permits', 'Local guide'],
    responseTime: '4 hours',
    rating: 4.8,
  },
  {
    id: 'prop-002',
    agency: agencies[1],
    pricePerPerson: 15800,
    totalPrice: 94800,
    itinerarySummary: 'Manali - Kaza - Spiti monasteries - Chandratal lake camping, with experienced high-altitude guide.',
    inclusions: ['Stay (6N)', 'All meals', 'Private cab', 'Permits', 'Camping gear', 'Oxygen support'],
    responseTime: '2 hours',
    rating: 4.9,
  },
  {
    id: 'prop-003',
    agency: agencies[2],
    pricePerPerson: 13200,
    totalPrice: 79200,
    itinerarySummary: 'Budget-friendly circuit covering Kaza, Chandratal, and Kalpa with shared accommodation.',
    inclusions: ['Stay (6N)', 'Breakfast & dinner', 'Shared cab', 'Permits'],
    responseTime: '8 hours',
    rating: 4.6,
  },
];

// ============================================
// 07. AUTH MOCK USERS (for demo login)
// ============================================
export const mockUsers = {
  traveller: { id: 'usr-1', name: 'Aarav Singh', email: 'aarav@example.com', role: 'traveller' },
  agency: { id: 'usr-2', name: 'Highland Trail Expeditions', email: 'contact@highlandtrail.com', role: 'agency' },
};