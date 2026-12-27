// Leaflet configuration (OpenStreetMap tiles, attribution shown as the tile licence requires)

// Tile layer
const tileLayer = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

// US States coordinates (center points)
const stateCoordinates = {
  alabama: [32.806671, -86.791130],
  alaska: [61.370716, -152.404419],
  arizona: [33.729759, -111.431221],
  arkansas: [34.969704, -92.373123],
  california: [36.116203, -119.681564],
  colorado: [39.059811, -105.311104],
  connecticut: [41.597782, -72.755371],
  delaware: [39.318523, -75.507141],
  florida: [27.766279, -81.686783],
  georgia: [33.040619, -83.643074],
  hawaii: [21.094318, -157.498337],
  idaho: [44.240459, -114.478828],
  illinois: [40.349457, -88.986137],
  indiana: [39.849426, -86.258278],
  iowa: [42.011539, -93.210526],
  kansas: [38.526600, -96.726486],
  kentucky: [37.668140, -84.670067],
  louisiana: [31.169546, -91.867805],
  maine: [44.693947, -69.381927],
  maryland: [39.063946, -76.802101],
  massachusetts: [42.230171, -71.530106],
  michigan: [43.326618, -84.536095],
  minnesota: [45.694454, -93.900192],
  mississippi: [32.741646, -89.678696],
  missouri: [38.456085, -92.288368],
  montana: [46.921925, -110.454353],
  nebraska: [41.125370, -98.268082],
  nevada: [38.313515, -117.055374],
  'new-hampshire': [43.452492, -71.563896],
  'new-jersey': [40.298904, -74.521011],
  'new-mexico': [34.840515, -106.248482],
  'new-york': [42.165726, -74.948051],
  'north-carolina': [35.630066, -79.806419],
  'north-dakota': [47.528912, -99.784012],
  ohio: [40.388783, -82.764915],
  oklahoma: [35.565342, -96.928917],
  oregon: [44.572021, -122.070938],
  pennsylvania: [40.590752, -77.209755],
  'rhode-island': [41.680893, -71.511780],
  'south-carolina': [33.856892, -80.945007],
  'south-dakota': [44.299782, -99.438828],
  tennessee: [35.747845, -86.692345],
  texas: [31.054487, -97.563461],
  utah: [40.150032, -111.862434],
  vermont: [44.045876, -72.710686],
  virginia: [37.769337, -78.169968],
  washington: [47.400902, -121.490494],
  'west-virginia': [38.491226, -80.954453],
  wisconsin: [44.268543, -89.616508],
  wyoming: [42.755966, -107.302490]
};

// Initialize a basic map
function initMap(elementId, center, zoom = 10) {
  const map = L.map(elementId, {
    attributionControl: true,
    zoomControl: true,
    scrollWheelZoom: true,
    doubleClickZoom: true,
    dragging: true,
    touchZoom: true
  }).setView(center, zoom);

  // Add tile layer
  L.tileLayer(tileLayer, {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19,
    minZoom: 3
  }).addTo(map);

  return map;
}

// Initialize US map with all states
function initUSMap(elementId) {
  const map = L.map(elementId, {
    attributionControl: true,
    zoomControl: true,
    scrollWheelZoom: false, // Disable on US overview
    doubleClickZoom: true,
    dragging: true,
    touchZoom: true,
    minZoom: 3,
    maxZoom: 10
  }).setView([39.8283, -98.5795], 4); // Center of continental US

  L.tileLayer(tileLayer, {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 10,
    minZoom: 3
  }).addTo(map);

  return map;
}

// Add state markers to US map
function addStateMarkers(map, onStateClick) {
  const markers = [];

  Object.entries(stateCoordinates).forEach(([slug, coords]) => {
    const stateData = window.statesData ? window.statesData[slug] : null;

    if (stateData) {
      const marker = L.marker(coords, {
        title: stateData.name
      }).addTo(map);

      marker.bindPopup(`
        <div style="min-width: 200px;">
          <h3 style="margin: 0 0 0.5rem 0; color: #2563eb; font-size: 1.1rem;">
            ${stateData.name}
          </h3>
          <p style="margin: 0.25rem 0; color: #4b5563;">
            <strong>Capital:</strong> ${stateData.capital}
          </p>
          <p style="margin: 0.25rem 0; color: #4b5563;">
            <strong>Population:</strong> ${stateData.population}
          </p>
          <p style="margin: 0.25rem 0; color: #4b5563;">
            <strong>Area:</strong> ${stateData.area}
          </p>
          <a href="/states/${slug}/"
             style="display: inline-block; margin-top: 0.5rem; padding: 0.5rem 1rem; background: #2563eb; color: white; text-decoration: none; border-radius: 0.375rem; font-weight: 600;">
            View Details
          </a>
        </div>
      `);

      marker.bindTooltip(stateData.name, {
        permanent: false,
        direction: 'top'
      });

      if (onStateClick) {
        marker.on('click', () => onStateClick(slug, stateData));
      }

      markers.push(marker);
    }
  });

  return markers;
}

// Initialize state detail map
function initStateMap(elementId, stateSlug, markers = []) {
  const coords = stateCoordinates[stateSlug];
  if (!coords) {
    console.error(`No coordinates found for state: ${stateSlug}`);
    return null;
  }

  // Determine zoom level based on state size
  const zoomLevels = {
    'rhode-island': 9,
    'delaware': 8,
    'connecticut': 8,
    'new-jersey': 8,
    'massachusetts': 8,
    'alaska': 4,
    'texas': 6,
    'california': 6,
    'montana': 6
  };

  const zoom = zoomLevels[stateSlug] || 7;
  const map = initMap(elementId, coords, zoom);

  // Add capital marker
  if (markers && markers.length > 0) {
    markers.forEach(markerData => {
      const marker = L.marker(markerData.coords, {
        title: markerData.title
      }).addTo(map);

      if (markerData.popup) {
        marker.bindPopup(markerData.popup);
      }

      if (markerData.icon === 'capital') {
        marker.setIcon(L.divIcon({
          className: 'custom-capital-marker',
          html: '<div style="background: #ef4444; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>',
          iconSize: [16, 16],
          iconAnchor: [8, 8]
        }));
      }
    });
  }

  return map;
}

// Add city markers
function addCityMarkers(map, cities) {
  cities.forEach(city => {
    const marker = L.marker(city.coords, {
      title: city.name
    }).addTo(map);

    marker.bindPopup(`
      <div>
        <h4 style="margin: 0 0 0.5rem 0; color: #2563eb;">${city.name}</h4>
        ${city.population ? `<p style="margin: 0.25rem 0;"><strong>Population:</strong> ${city.population}</p>` : ''}
        ${city.description ? `<p style="margin: 0.5rem 0 0 0;">${city.description}</p>` : ''}
      </div>
    `);

    if (city.isCapital) {
      marker.setIcon(L.divIcon({
        className: 'custom-capital-marker',
        html: '<div style="background: #ef4444; width: 14px; height: 14px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.4);"></div>',
        iconSize: [20, 20],
        iconAnchor: [10, 10]
      }));
    }
  });
}

// Lazy load maps (for performance)
function lazyLoadMap(elementId, initFunction) {
  const element = document.getElementById(elementId);
  if (!element) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        initFunction();
        observer.unobserve(element);
      }
    });
  }, {
    rootMargin: '200px'
  });

  observer.observe(element);
}

// Export for use in pages
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    initMap,
    initUSMap,
    initStateMap,
    addStateMarkers,
    addCityMarkers,
    stateCoordinates,
    lazyLoadMap
  };
}
