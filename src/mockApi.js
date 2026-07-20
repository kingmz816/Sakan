export const mockAreas = [
  { id: 1, name: "Juffair" },
  { id: 2, name: "Adliya" },
  { id: 3, name: "Manama" },
  { id: 4, name: "Saar" },
  { id: 5, name: "Seef" },
  { id: 6, name: "Riffa" },
  { id: 7, name: "Muharraq" },
];

// LoremFlickr supports topic keywords directly in the URL path (unlike picsum,
// which only takes a random seed) — a `lock` query param pins a deterministic
// photo per id so the same listing always shows the same set on reload.
let lock = 100;
const roomPhoto = (keywords) => ({ id: lock, image: `https://loremflickr.com/800/600/${keywords}?lock=${lock++}` });

export const mockListings = [
  {
    id: 1, title: "Cozy 1BR near Juffair Avenue", area: mockAreas[0],
    price_bhd: "230.00", bedrooms: 1, bathrooms: 1, furnished_status: "furnished",
    latitude: 26.2103, longitude: 50.6058, verified: true, contact_count: 6, owner_phone: "+973 0000 0001",
    description: "Bright 1-bedroom flat, 5 minutes' walk to Juffair Avenue. EWA included, building has a gym and covered parking.",
    photos: [
      roomPhoto("living-room,apartment"),
      roomPhoto("bedroom,apartment"),
      roomPhoto("kitchen,apartment"),
    ],
    reviews: [
      { id: 1, reviewer_name: "Amara", rating: 5, text: "Owner was responsive and the flat matched the photos exactly.", created_at: "2026-07-10" },
    ],
  },
  {
    id: 2, title: "Spacious 2BR family flat, Adliya", area: mockAreas[1],
    price_bhd: "310.00", bedrooms: 2, bathrooms: 2, furnished_status: "semi",
    latitude: 26.2141, longitude: 50.5891, verified: true, contact_count: 9, owner_phone: "+973 0000 0002",
    description: "Quiet residential street near Block 338 cafes. Semi-furnished, good natural light, close to international schools.",
    photos: [
      roomPhoto("living-room,flat"),
      roomPhoto("bedroom,flat"),
      roomPhoto("kitchen,flat"),
      roomPhoto("bathroom,interior"),
    ],
    reviews: [],
  },
  {
    id: 3, title: "Studio with EWA included, Manama", area: mockAreas[2],
    price_bhd: "140.00", bedrooms: 0, bathrooms: 1, furnished_status: "furnished",
    latitude: 26.2287, longitude: 50.5858, verified: false, contact_count: 2, owner_phone: "+973 0000 0003",
    description: "Compact studio, walking distance to Bab Al Bahrain souk. Good for a single tenant on a budget.",
    photos: [
      roomPhoto("studio,apartment"),
      roomPhoto("kitchen,studio"),
      roomPhoto("bathroom,apartment"),
    ],
    reviews: [],
  },
  {
    id: 4, title: "3BR villa flat near Saar Mall", area: mockAreas[3],
    price_bhd: "380.00", bedrooms: 3, bathrooms: 2, furnished_status: "unfurnished",
    latitude: 26.0731, longitude: 50.4791, verified: true, contact_count: 4, owner_phone: "+973 0000 0004",
    description: "Ground-floor unit with a small private garden, close to Saar Mall and Riffa Views golf course.",
    photos: [
      roomPhoto("empty,living-room"),
      roomPhoto("empty,bedroom"),
      roomPhoto("kitchen,house"),
      roomPhoto("garden,villa"),
    ],
    reviews: [
      { id: 2, reviewer_name: "Faisal", rating: 4, text: "Great space for the price, a bit far from the highway exit.", created_at: "2026-07-08" },
    ],
  },
  {
    id: 5, title: "Modern 1BR, Seef district", area: mockAreas[4],
    price_bhd: "260.00", bedrooms: 1, bathrooms: 1, furnished_status: "furnished",
    latitude: 26.2391, longitude: 50.5339, verified: true, contact_count: 11, owner_phone: "+973 0000 0005",
    description: "Newly renovated, close to Seef Mall and City Centre. High floor with sea view.",
    photos: [
      roomPhoto("living-room,modern"),
      roomPhoto("bedroom,modern"),
      roomPhoto("kitchen,modern"),
    ],
    reviews: [],
  },
  {
    id: 6, title: "Unfurnished 3BR flat, East Riffa", area: mockAreas[5],
    price_bhd: "300.00", bedrooms: 3, bathrooms: 2, furnished_status: "unfurnished",
    latitude: 26.1300, longitude: 50.5550, verified: false, contact_count: 0, owner_phone: "+973 0000 0006",
    description: "Ground-plus-two building, quiet family neighborhood near Riffa Fort. Bring your own furniture, EWA not included.",
    photos: [
      roomPhoto("empty,room"),
      roomPhoto("empty,apartment"),
      roomPhoto("kitchen,empty"),
    ],
    reviews: [],
  },
  {
    id: 7, title: "2BR heritage-style flat, Muharraq", area: mockAreas[6],
    price_bhd: "210.00", bedrooms: 2, bathrooms: 1, furnished_status: "semi",
    latitude: 26.2571, longitude: 50.6112, verified: true, contact_count: 3, owner_phone: "+973 0000 0007",
    description: "Traditional building near Muharraq souq, walking distance to the pearling path. Semi-furnished with A/C units and curtains included.",
    photos: [
      roomPhoto("living-room,traditional"),
      roomPhoto("bedroom,house"),
      roomPhoto("kitchen,house"),
    ],
    reviews: [],
  },
  {
    id: 8, title: "Furnished studio, Seef high-rise", area: mockAreas[4],
    price_bhd: "180.00", bedrooms: 0, bathrooms: 1, furnished_status: "furnished",
    latitude: 26.2410, longitude: 50.5280, verified: true, contact_count: 5, owner_phone: "+973 0000 0008",
    description: "High floor studio in a Seef tower, fully furnished with building gym and pool access.",
    photos: [
      roomPhoto("studio,modern"),
      roomPhoto("kitchen,small"),
      roomPhoto("bathroom,modern"),
    ],
    reviews: [
      { id: 3, reviewer_name: "Layla", rating: 5, text: "Loved the pool access, building felt very secure.", created_at: "2026-07-12" },
    ],
  },
  {
    id: 9, title: "1BR loft near Block 338, Adliya", area: mockAreas[1],
    price_bhd: "260.00", bedrooms: 1, bathrooms: 1, furnished_status: "semi",
    latitude: 26.2155, longitude: 50.5910, verified: false, contact_count: 1, owner_phone: "+973 0000 0009",
    description: "Loft-style layout above a café row, semi-furnished with kitchen appliances included. Walking distance to Block 338 restaurants.",
    photos: [
      roomPhoto("loft,living-room"),
      roomPhoto("loft,bedroom"),
      roomPhoto("kitchen,loft"),
    ],
    reviews: [],
  },
  {
    id: 10, title: "Unfurnished 3BR family flat, Juffair", area: mockAreas[0],
    price_bhd: "340.00", bedrooms: 3, bathrooms: 2, furnished_status: "unfurnished",
    latitude: 26.2085, longitude: 50.6090, verified: false, contact_count: 0, owner_phone: "+973 0000 0010",
    description: "Large 3-bedroom unit close to Juffair's embassy district. Bring your own furniture, building has covered parking.",
    photos: [
      roomPhoto("empty,flat"),
      roomPhoto("empty,bedroom"),
      roomPhoto("bathroom,house"),
    ],
    reviews: [],
  },
  {
    id: 11, title: "Furnished 2BR compound flat, Saar", area: mockAreas[3],
    price_bhd: "300.00", bedrooms: 2, bathrooms: 2, furnished_status: "furnished",
    latitude: 26.0755, longitude: 50.4770, verified: true, contact_count: 7, owner_phone: "+973 0000 0011",
    description: "Family compound with shared garden and pool, close to Saar roundabout. Fully furnished, ready to move in.",
    photos: [
      roomPhoto("living-room,house"),
      roomPhoto("bedroom,house"),
      roomPhoto("kitchen,family"),
      roomPhoto("pool,compound"),
    ],
    reviews: [],
  },
];

// Card thumbnails reuse each listing's first photo — same content, no extra request.
for (const listing of mockListings) listing.thumbnail = listing.photos[0].image;

// Mutable in-memory copies so contact/review actions feel real during the demo
let listingsState = JSON.parse(JSON.stringify(mockListings));
let nextReviewId = 100;

const delay = (ms = 250) => new Promise((res) => setTimeout(res, ms));

export const getAreas = async () => { await delay(); return mockAreas; };

export const getListings = async (params = {}) => {
  await delay();
  return listingsState.filter((l) => {
    if (params.area && String(l.area.id) !== String(params.area)) return false;
    if (params.min_price && Number(l.price_bhd) < Number(params.min_price)) return false;
    if (params.max_price && Number(l.price_bhd) > Number(params.max_price)) return false;
    if (params.bedrooms && String(l.bedrooms) !== String(params.bedrooms)) return false;
    if (params.furnished_status && l.furnished_status !== params.furnished_status) return false;
    return true;
  });
};

export const getListing = async (id) => {
  await delay();
  return listingsState.find((l) => String(l.id) === String(id));
};

export const contactListing = async (id, viewerPhone) => {
  await delay(400);
  const listing = listingsState.find((l) => String(l.id) === String(id));
  listing.contact_count += 1;
  const message = `Hi, I'm interested in "${listing.title}" (${listing.area.name}, ${listing.price_bhd} BHD). Is it still available?`;
  const waNumber = listing.owner_phone.replace(/[^\d]/g, "");
  return { phone_number: listing.owner_phone, whatsapp_url: `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}` };
};

export const postReview = async (id, payload) => {
  await delay(400);
  const listing = listingsState.find((l) => String(l.id) === String(id));
  const review = {
    id: nextReviewId++, reviewer_name: payload.reviewer_name, reviewer_phone: payload.reviewer_phone,
    rating: payload.rating, text: payload.text, created_at: new Date().toISOString(),
  };
  listing.reviews.unshift(review);
  return review;
};

export const reportListing = async (id, payload) => {
  await delay(300);
  return { detail: "Thanks — we'll take a look." };
};

export const getMyReviews = async (phone) => {
  await delay();
  const mine = [];
  for (const listing of listingsState) {
    for (const r of listing.reviews) {
      if (r.reviewer_phone === phone) mine.push({ ...r, listingId: listing.id, listingTitle: listing.title });
    }
  }
  return mine.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
};
