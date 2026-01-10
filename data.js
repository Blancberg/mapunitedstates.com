/**
 * Data structure for US Maps website
 * This JSON structure populates all templates dynamically
 */

const DATA = {
  states: {
    california: {
      name: 'California',
      slug: 'california',
      capital: 'Sacramento',
      population: '39,538,223',
      area: '163,696 sq mi',
      timeZone: 'PST (UTC-8)',
      neighbors: ['Oregon', 'Nevada', 'Arizona'],
      coordinates: { lat: 36.7783, lng: -119.4179 },
      bounds: [[32.5343, -124.4096], [42.0095, -114.1312]],
      description: 'California is the most populous state in the United States and the third-largest by area. Known for its diverse geography, ranging from beaches to mountains, and its influential economy.',
      counties: [
        { name: 'Los Angeles County', slug: 'los-angeles-county' },
        { name: 'Orange County', slug: 'orange-county' },
        { name: 'San Diego County', slug: 'san-diego-county' },
        { name: 'San Francisco County', slug: 'san-francisco-county' },
        { name: 'Sacramento County', slug: 'sacramento-county' }
      ],
      cities: [
        { name: 'Los Angeles', slug: 'los-angeles' },
        { name: 'San Francisco', slug: 'san-francisco' },
        { name: 'San Diego', slug: 'san-diego' },
        { name: 'Sacramento', slug: 'sacramento' }
      ],
      svgPath: 'M 10,50 L 15,45 L 20,40 L 25,35 L 30,30 L 35,32 L 40,35 L 45,40 L 50,50 L 55,60 L 60,70 L 65,80 L 60,85 L 55,88 L 50,90 L 45,92 L 40,90 L 35,85 L 30,80 L 25,75 L 20,70 L 15,65 L 12,60 Z'
    },
    texas: {
      name: 'Texas',
      slug: 'texas',
      capital: 'Austin',
      population: '29,145,505',
      area: '268,596 sq mi',
      timeZone: 'CST (UTC-6)',
      neighbors: ['Oklahoma', 'Arkansas', 'Louisiana', 'New Mexico'],
      coordinates: { lat: 31.9686, lng: -99.9018 },
      bounds: [[25.8371, -106.6456], [36.5007, -93.5083]],
      description: 'Texas is the second-largest state by area and population. Famous for its rich history, diverse culture, and significant contributions to energy and technology sectors.',
      counties: [
        { name: 'Harris County', slug: 'harris-county' },
        { name: 'Dallas County', slug: 'dallas-county' },
        { name: 'Travis County', slug: 'travis-county' },
        { name: 'Bexar County', slug: 'bexar-county' }
      ],
      cities: [
        { name: 'Houston', slug: 'houston' },
        { name: 'Dallas', slug: 'dallas' },
        { name: 'Austin', slug: 'austin' },
        { name: 'San Antonio', slug: 'san-antonio' }
      ],
      svgPath: 'M 60,30 L 70,28 L 80,30 L 90,35 L 95,45 L 98,55 L 95,65 L 90,75 L 85,80 L 80,82 L 70,85 L 60,83 L 50,78 L 45,70 L 42,60 L 45,50 L 50,40 L 55,35 Z'
    }
  },

  cities: {
    'los-angeles': {
      name: 'Los Angeles',
      slug: 'los-angeles',
      state: 'California',
      stateSlug: 'california',
      county: 'Los Angeles County',
      countySlug: 'los-angeles-county',
      population: '3,979,576',
      coordinates: { lat: 34.0522, lng: -118.2437 },
      elevation: '305 ft',
      timeZone: 'PST (UTC-8)',
      description: 'Los Angeles is the largest city in California and the second-most populous city in the United States. Known globally for entertainment, culture, media, and international trade.',
      history: 'Founded in 1781 by Spanish governor Felipe de Neve as El Pueblo de Nuestra Señora la Reina de los Ángeles.',
      landmarks: ['Hollywood Sign', 'Griffith Observatory', 'Santa Monica Pier']
    },
    atlanta: {
      name: 'Atlanta',
      slug: 'atlanta',
      state: 'Georgia',
      stateSlug: 'georgia',
      county: 'Fulton County',
      countySlug: 'fulton-county',
      population: '498,715',
      coordinates: { lat: 33.7490, lng: -84.3880 },
      elevation: '1,050 ft',
      timeZone: 'EST (UTC-5)',
      description: 'Atlanta is the capital and most populous city of Georgia. A major economic and cultural hub of the Southeastern United States.',
      history: 'Founded in 1837 at the terminus of the Western & Atlantic railroad. Rose from Civil War ashes to become a major metropolitan center.',
      landmarks: ['Georgia Aquarium', 'World of Coca-Cola', 'Martin Luther King Jr. National Historical Park']
    },
    'new-york-city': {
      name: 'New York City',
      slug: 'new-york-city',
      state: 'New York',
      stateSlug: 'new-york',
      county: 'Multiple (5 Boroughs)',
      countySlug: null,
      population: '8,336,817',
      coordinates: { lat: 40.7128, lng: -74.0060 },
      elevation: '33 ft',
      timeZone: 'EST (UTC-5)',
      description: 'The most populous city in the United States and a global center for finance, culture, art, and commerce.',
      history: 'Founded as New Amsterdam by Dutch colonists in 1624. Renamed New York when the English took control in 1664.',
      landmarks: ['Statue of Liberty', 'Empire State Building', 'Central Park', 'Times Square']
    }
  },

  counties: {
    'orange-county': {
      name: 'Orange County',
      slug: 'orange-county',
      state: 'California',
      stateSlug: 'california',
      population: '3,186,989',
      area: '948 sq mi',
      seat: 'Santa Ana',
      coordinates: { lat: 33.7175, lng: -117.8311 },
      description: 'Orange County is located in Southern California, known for its beaches, theme parks, and affluent communities.',
      cities: ['Anaheim', 'Irvine', 'Santa Ana', 'Huntington Beach']
    },
    'cook-county': {
      name: 'Cook County',
      slug: 'cook-county',
      state: 'Illinois',
      stateSlug: 'illinois',
      population: '5,275,541',
      area: '1,635 sq mi',
      seat: 'Chicago',
      coordinates: { lat: 41.8781, lng: -87.6298 },
      description: 'Cook County is the most populous county in Illinois and the second-most populous county in the United States. Home to Chicago.',
      cities: ['Chicago', 'Evanston', 'Schaumburg', 'Palatine']
    }
  },

  timeZones: [
    {
      name: 'Eastern Standard Time',
      abbr: 'EST',
      offset: 'UTC-5',
      offsetDST: 'UTC-4',
      color: '#1e40af',
      states: ['Maine', 'New York', 'Florida', 'Georgia', 'North Carolina', 'South Carolina', 'Virginia', 'West Virginia', 'Vermont', 'New Hampshire', 'Massachusetts', 'Rhode Island', 'Connecticut', 'New Jersey', 'Delaware', 'Maryland', 'Pennsylvania', 'Ohio', 'Michigan', 'Indiana', 'Kentucky']
    },
    {
      name: 'Central Standard Time',
      abbr: 'CST',
      offset: 'UTC-6',
      offsetDST: 'UTC-5',
      color: '#059669',
      states: ['Wisconsin', 'Illinois', 'Minnesota', 'Iowa', 'Missouri', 'Arkansas', 'Louisiana', 'Mississippi', 'Alabama', 'Tennessee', 'Oklahoma', 'Kansas', 'Nebraska', 'South Dakota', 'North Dakota', 'Texas']
    },
    {
      name: 'Mountain Standard Time',
      abbr: 'MST',
      offset: 'UTC-7',
      offsetDST: 'UTC-6',
      color: '#d97706',
      states: ['Montana', 'Wyoming', 'Colorado', 'New Mexico', 'Idaho', 'Utah', 'Arizona']
    },
    {
      name: 'Pacific Standard Time',
      abbr: 'PST',
      offset: 'UTC-8',
      offsetDST: 'UTC-7',
      color: '#dc2626',
      states: ['Washington', 'Oregon', 'California', 'Nevada']
    },
    {
      name: 'Alaska Standard Time',
      abbr: 'AKST',
      offset: 'UTC-9',
      offsetDST: 'UTC-8',
      color: '#7c3aed',
      states: ['Alaska']
    },
    {
      name: 'Hawaii-Aleutian Standard Time',
      abbr: 'HST',
      offset: 'UTC-10',
      offsetDST: 'UTC-10',
      color: '#db2777',
      states: ['Hawaii']
    }
  ],

  history: [
    {
      year: 1776,
      title: 'Original 13 Colonies',
      description: 'The United States declared independence with 13 original colonies along the Eastern seaboard.'
    },
    {
      year: 1803,
      title: 'Louisiana Purchase',
      description: 'The U.S. purchased approximately 827,000 square miles from France, doubling the size of the nation.'
    },
    {
      year: 1845,
      title: 'Texas Annexation',
      description: 'Texas joined the United States as the 28th state after being an independent republic.'
    },
    {
      year: 1848,
      title: 'Mexican Cession',
      description: 'Following the Mexican-American War, the U.S. gained territories including California, Nevada, Utah, and parts of several other states.'
    },
    {
      year: 1867,
      title: 'Alaska Purchase',
      description: 'The United States purchased Alaska from Russia for $7.2 million, adding 586,412 square miles.'
    },
    {
      year: 1959,
      title: 'Alaska & Hawaii Statehood',
      description: 'Alaska and Hawaii became the 49th and 50th states, completing the current composition of the United States.'
    }
  ],

  downloads: [
    {
      title: 'Complete US Map - High Resolution',
      format: 'PDF',
      size: '15 MB',
      resolution: '300 DPI',
      description: 'Full political map of the United States with all 50 states, capitals, and major cities.'
    },
    {
      title: 'US State Boundaries',
      format: 'SVG',
      size: '2 MB',
      resolution: 'Vector',
      description: 'Scalable vector graphics of US state boundaries, perfect for design projects.'
    },
    {
      title: 'US Time Zones Map',
      format: 'JPG',
      size: '8 MB',
      resolution: '300 DPI',
      description: 'Color-coded map showing all US time zones including Alaska and Hawaii.'
    },
    {
      title: 'US County Map',
      format: 'PDF',
      size: '25 MB',
      resolution: '300 DPI',
      description: 'Detailed map showing all 3,143 counties and county-equivalents in the United States.'
    }
  ]
};

// Search index generation
const SEARCH_INDEX = (() => {
  const index = [];

  // Index states
  Object.values(DATA.states).forEach(state => {
    index.push({
      type: 'state',
      name: state.name,
      slug: state.slug,
      url: `/${state.slug}/`,
      keywords: `${state.name} ${state.capital} state map`
    });
  });

  // Index cities
  Object.values(DATA.cities).forEach(city => {
    index.push({
      type: 'city',
      name: city.name,
      slug: city.slug,
      url: `/${city.slug}/`,
      keywords: `${city.name} ${city.state} city map`
    });
  });

  // Index counties
  Object.values(DATA.counties).forEach(county => {
    index.push({
      type: 'county',
      name: county.name,
      slug: county.slug,
      url: `/${county.slug}/`,
      keywords: `${county.name} ${county.state} county map`
    });
  });

  return index;
})();
