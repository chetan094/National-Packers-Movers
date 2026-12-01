/**
 * Complete, standardized registry of all operational cities across the 6 core states.
 * Replaces incomplete/truncated lists and eliminates any "Other ... Area" placeholders.
 */

export const ALL_STATES_MAP = {
  'jharkhand': {
    slug: 'jharkhand',
    name: 'Jharkhand',
    cities: [
      { slug: 'dhanbad', name: 'Dhanbad (HQ)' },
      { slug: 'ranchi', name: 'Ranchi' },
      { slug: 'bokaro', name: 'Bokaro Steel City' },
      { slug: 'jamshedpur', name: 'Jamshedpur (Tatanagar)' },
      { slug: 'deoghar', name: 'Deoghar' },
      { slug: 'hazaribagh', name: 'Hazaribagh' },
      { slug: 'giridih', name: 'Giridih' },
      { slug: 'ramgarh', name: 'Ramgarh' },
      { slug: 'chas', name: 'Chas' },
      { slug: 'adityapur', name: 'Adityapur' },
      { slug: 'medininagar', name: 'Medininagar (Daltonganj)' },
      { slug: 'dumka', name: 'Dumka' },
      { slug: 'chatra', name: 'Chatra' },
      { slug: 'gumla', name: 'Gumla' },
      { slug: 'koderma', name: 'Koderma' },
      { slug: 'pakur', name: 'Pakur' },
      { slug: 'sahibganj', name: 'Sahibganj' },
      { slug: 'simdega', name: 'Simdega' },
      { slug: 'latehar', name: 'Latehar' },
      { slug: 'khunti', name: 'Khunti' },
      { slug: 'saraikela', name: 'Saraikela' },
      { slug: 'garhwa', name: 'Garhwa' },
      { slug: 'lohardaga', name: 'Lohardaga' },
      { slug: 'ghatsila', name: 'Ghatsila' },
      { slug: 'phusro', name: 'Phusro' },
      { slug: 'katras', name: 'Katras' },
      { slug: 'jharia', name: 'Jharia' },
      { slug: 'govindpur', name: 'Govindpur' },
      { slug: 'dhansar', name: 'Dhansar' },
      { slug: 'chirkunda', name: 'Chirkunda' },
      { slug: 'sindri', name: 'Sindri' },
      { slug: 'jasidih', name: 'Jasidih' },
      { slug: 'madhupur', name: 'Madhupur' },
      { slug: 'chaibasa', name: 'Chaibasa' }
    ]
  },
  'west-bengal': {
    slug: 'west-bengal',
    name: 'West Bengal',
    cities: [
      { slug: 'kolkata', name: 'Kolkata' },
      { slug: 'durgapur', name: 'Durgapur' },
      { slug: 'asansol', name: 'Asansol' },
      { slug: 'siliguri', name: 'Siliguri' },
      { slug: 'howrah', name: 'Howrah' },
      { slug: 'darjeeling', name: 'Darjeeling' },
      { slug: 'kharagpur', name: 'Kharagpur' },
      { slug: 'haldia', name: 'Haldia' },
      { slug: 'bardhaman', name: 'Bardhaman' },
      { slug: 'malda', name: 'Malda' },
      { slug: 'jalpaiguri', name: 'Jalpaiguri' },
      { slug: 'cooch-behar', name: 'Cooch Behar' },
      { slug: 'purulia', name: 'Purulia' },
      { slug: 'bankura', name: 'Bankura' },
      { slug: 'midnapore', name: 'Midnapore (Medinipur)' },
      { slug: 'krishnanagar', name: 'Krishnanagar' },
      { slug: 'barasat', name: 'Barasat' },
      { slug: 'barrackpore', name: 'Barrackpore' },
      { slug: 'serampore', name: 'Serampore' },
      { slug: 'chinsurah', name: 'Chinsurah' },
      { slug: 'shantiniketan', name: 'Shantiniketan (Bolpur)' },
      { slug: 'raniganj', name: 'Raniganj' },
      { slug: 'burnpur', name: 'Burnpur' },
      { slug: 'salt-lake', name: 'Salt Lake City' },
      { slug: 'newtown', name: 'New Town' },
      { slug: 'rajarhat', name: 'Rajarhat' }
    ]
  },
  'bihar': {
    slug: 'bihar',
    name: 'Bihar',
    cities: [
      { slug: 'patna', name: 'Patna' },
      { slug: 'bhagalpur', name: 'Bhagalpur' },
      { slug: 'gaya', name: 'Gaya' },
      { slug: 'muzaffarpur', name: 'Muzaffarpur' },
      { slug: 'purnia', name: 'Purnia' },
      { slug: 'darbhanga', name: 'Darbhanga' },
      { slug: 'bihar-sharif', name: 'Bihar Sharif' },
      { slug: 'ara', name: 'Arrah (Ara)' },
      { slug: 'begusarai', name: 'Begusarai' },
      { slug: 'katihar', name: 'Katihar' },
      { slug: 'munger', name: 'Munger' },
      { slug: 'chhapra', name: 'Chhapra' },
      { slug: 'danapur', name: 'Danapur' },
      { slug: 'bettiah', name: 'Bettiah' },
      { slug: 'saharsa', name: 'Saharsa' },
      { slug: 'hajipur', name: 'Hajipur' },
      { slug: 'sasaram', name: 'Sasaram' },
      { slug: 'motihari', name: 'Motihari' },
      { slug: 'siwan', name: 'Siwan' },
      { slug: 'madhubani', name: 'Madhubani' },
      { slug: 'buxar', name: 'Buxar' },
      { slug: 'jehanabad', name: 'Jehanabad' },
      { slug: 'aurangabad', name: 'Aurangabad (Bihar)' },
      { slug: 'nawada', name: 'Nawada' },
      { slug: 'jamui', name: 'Jamui' },
      { slug: 'kishanganj', name: 'Kishanganj' },
      { slug: 'samastipur', name: 'Samastipur' },
      { slug: 'lakhisarai', name: 'Lakhisarai' },
      { slug: 'gopalganj', name: 'Gopalganj' }
    ]
  },
  'madhya-pradesh': {
    slug: 'madhya-pradesh',
    name: 'Madhya Pradesh',
    cities: [
      { slug: 'singrauli', name: 'Singrauli' },
      { slug: 'waidhan', name: 'Waidhan' },
      { slug: 'bhopal', name: 'Bhopal' },
      { slug: 'indore', name: 'Indore' },
      { slug: 'jabalpur', name: 'Jabalpur' },
      { slug: 'gwalior', name: 'Gwalior' },
      { slug: 'ujjain', name: 'Ujjain' },
      { slug: 'sagar', name: 'Sagar' },
      { slug: 'dewas', name: 'Dewas' },
      { slug: 'satna', name: 'Satna' },
      { slug: 'ratlam', name: 'Ratlam' },
      { slug: 'rewa', name: 'Rewa' },
      { slug: 'katni', name: 'Katni' },
      { slug: 'morwa', name: 'Morwa' },
      { slug: 'vindhyanagar', name: 'Vindhyanagar (NTPC)' },
      { slug: 'jayant', name: 'Jayant Colliery' },
      { slug: 'dudhichua', name: 'Dudhichua' }
    ]
  },
  'odisha': {
    slug: 'odisha',
    name: 'Odisha',
    cities: [
      { slug: 'bhubaneswar', name: 'Bhubaneswar' },
      { slug: 'cuttack', name: 'Cuttack' },
      { slug: 'rourkela', name: 'Rourkela' },
      { slug: 'brahmapur', name: 'Brahmapur (Berhampur)' },
      { slug: 'sambalpur', name: 'Sambalpur' },
      { slug: 'puri', name: 'Puri' },
      { slug: 'balasore', name: 'Balasore' },
      { slug: 'bhadrak', name: 'Bhadrak' },
      { slug: 'baripada', name: 'Baripada' },
      { slug: 'jharsuguda', name: 'Jharsuguda' },
      { slug: 'jeypore', name: 'Jeypore' },
      { slug: 'rayagada', name: 'Rayagada' },
      { slug: 'angul', name: 'Angul' },
      { slug: 'balangir', name: 'Balangir' }
    ]
  },
  'uttar-pradesh': {
    slug: 'uttar-pradesh',
    name: 'Uttar Pradesh',
    cities: [
      { slug: 'lucknow', name: 'Lucknow' },
      { slug: 'kanpur', name: 'Kanpur' },
      { slug: 'ghaziabad', name: 'Ghaziabad' },
      { slug: 'noida', name: 'Noida' },
      { slug: 'greater-noida', name: 'Greater Noida' },
      { slug: 'varanasi', name: 'Varanasi' },
      { slug: 'prayagraj', name: 'Prayagraj (Allahabad)' },
      { slug: 'agra', name: 'Agra' },
      { slug: 'meerut', name: 'Meerut' },
      { slug: 'bareilly', name: 'Bareilly' },
      { slug: 'aligarh', name: 'Aligarh' },
      { slug: 'moradabad', name: 'Moradabad' },
      { slug: 'saharanpur', name: 'Saharanpur' },
      { slug: 'gorakhpur', name: 'Gorakhpur' },
      { slug: 'jhansi', name: 'Jhansi' },
      { slug: 'muzaffarnagar', name: 'Muzaffarnagar' },
      { slug: 'mathura', name: 'Mathura' },
      { slug: 'ayodhya', name: 'Ayodhya (Faizabad)' },
      { slug: 'firozabad', name: 'Firozabad' },
      { slug: 'mirzapur', name: 'Mirzapur' },
      { slug: 'jaunpur', name: 'Jaunpur' },
      { slug: 'hapur', name: 'Hapur' },
      { slug: 'loni', name: 'Loni' },
      { slug: 'pilkhuwa', name: 'Pilkhuwa' }
    ]
  }
};

/**
 * Canonical mapping: stateSlug -> array of citySlug strings (143 total cities)
 */
export const CANONICAL_STATE_CITIES = Object.fromEntries(
  Object.entries(ALL_STATES_MAP).map(([stateSlug, stateData]) => [
    stateSlug,
    stateData.cities.map(c => c.slug)
  ])
);

/**
 * 301 Permanent Redirects for legacy/duplicate city aliases
 * Eliminates keyword cannibalization and consolidates PageRank onto canonical URLs
 */
export const CITY_ALIAS_REDIRECTS = [
  // Jharkhand
  { source: '/branches/jharkhand/kodarma', destination: '/branches/jharkhand/koderma', permanent: true },
  { source: '/branches/jharkhand/sahebganj', destination: '/branches/jharkhand/sahibganj', permanent: true },
  { source: '/branches/jharkhand/daltonganj', destination: '/branches/jharkhand/medininagar', permanent: true },
  // West Bengal
  { source: '/branches/west-bengal/medinipur', destination: '/branches/west-bengal/midnapore', permanent: true },
  { source: '/branches/west-bengal/bolpur', destination: '/branches/west-bengal/shantiniketan', permanent: true },
  // Bihar
  { source: '/branches/bihar/arrah', destination: '/branches/bihar/ara', permanent: true },
  // Odisha
  { source: '/branches/odisha/berhampur', destination: '/branches/odisha/brahmapur', permanent: true },
  // Uttar Pradesh
  { source: '/branches/uttar-pradesh/allahabad', destination: '/branches/uttar-pradesh/prayagraj', permanent: true },
  { source: '/branches/uttar-pradesh/faizabad', destination: '/branches/uttar-pradesh/ayodhya', permanent: true },
];

/**
 * Checks if a city slug is valid for a given state
 */
export function isValidCity(stateSlug, citySlug) {
  if (!stateSlug || !citySlug) return false;
  const cities = CANONICAL_STATE_CITIES[stateSlug.toLowerCase()];
  return Array.isArray(cities) && cities.includes(citySlug.toLowerCase());
}

/**
 * Retrieves city info { slug, name, stateSlug, stateName }
 */
export function getCityData(stateSlug, citySlug) {
  const state = ALL_STATES_MAP[stateSlug?.toLowerCase()];
  if (!state) return null;
  const city = state.cities.find(c => c.slug === citySlug?.toLowerCase());
  if (!city) return null;
  return {
    slug: city.slug,
    name: city.name,
    stateSlug: state.slug,
    stateName: state.name
  };
}

/**
 * Flattened list of all 143 operational cities
 */
export function getAllCanonicalCities() {
  const all = [];
  Object.values(ALL_STATES_MAP).forEach(state => {
    state.cities.forEach(city => {
      all.push({
        stateSlug: state.slug,
        stateName: state.name,
        citySlug: city.slug,
        cityName: city.name
      });
    });
  });
  return all;
}

