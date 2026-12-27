// Utility functions for MapUnitedStates.com

// State data: capitals, populations (US Census Bureau July 1, 2025 estimates), total areas and regions
const statesData = {
  alabama: { name: 'Alabama', abbr: 'AL', capital: 'Montgomery', population: '5,193,088', area: '52,420 sq mi', region: 'Southeast' },
  alaska: { name: 'Alaska', abbr: 'AK', capital: 'Juneau', population: '737,270', area: '665,384 sq mi', region: 'West' },
  arizona: { name: 'Arizona', abbr: 'AZ', capital: 'Phoenix', population: '7,623,818', area: '113,990 sq mi', region: 'Southwest' },
  arkansas: { name: 'Arkansas', abbr: 'AR', capital: 'Little Rock', population: '3,114,791', area: '53,179 sq mi', region: 'South' },
  california: { name: 'California', abbr: 'CA', capital: 'Sacramento', population: '39,355,309', area: '163,696 sq mi', region: 'West' },
  colorado: { name: 'Colorado', abbr: 'CO', capital: 'Denver', population: '6,012,561', area: '104,094 sq mi', region: 'West' },
  connecticut: { name: 'Connecticut', abbr: 'CT', capital: 'Hartford', population: '3,688,496', area: '5,543 sq mi', region: 'Northeast' },
  delaware: { name: 'Delaware', abbr: 'DE', capital: 'Dover', population: '1,059,952', area: '2,489 sq mi', region: 'Northeast' },
  florida: { name: 'Florida', abbr: 'FL', capital: 'Tallahassee', population: '23,462,518', area: '65,758 sq mi', region: 'Southeast' },
  georgia: { name: 'Georgia', abbr: 'GA', capital: 'Atlanta', population: '11,302,748', area: '59,425 sq mi', region: 'Southeast' },
  hawaii: { name: 'Hawaii', abbr: 'HI', capital: 'Honolulu', population: '1,432,820', area: '10,932 sq mi', region: 'West' },
  idaho: { name: 'Idaho', abbr: 'ID', capital: 'Boise', population: '2,029,733', area: '83,569 sq mi', region: 'West' },
  illinois: { name: 'Illinois', abbr: 'IL', capital: 'Springfield', population: '12,719,141', area: '57,914 sq mi', region: 'Midwest' },
  indiana: { name: 'Indiana', abbr: 'IN', capital: 'Indianapolis', population: '6,973,333', area: '36,420 sq mi', region: 'Midwest' },
  iowa: { name: 'Iowa', abbr: 'IA', capital: 'Des Moines', population: '3,238,387', area: '56,273 sq mi', region: 'Midwest' },
  kansas: { name: 'Kansas', abbr: 'KS', capital: 'Topeka', population: '2,977,220', area: '82,278 sq mi', region: 'Midwest' },
  kentucky: { name: 'Kentucky', abbr: 'KY', capital: 'Frankfort', population: '4,606,864', area: '40,408 sq mi', region: 'South' },
  louisiana: { name: 'Louisiana', abbr: 'LA', capital: 'Baton Rouge', population: '4,618,189', area: '52,378 sq mi', region: 'South' },
  maine: { name: 'Maine', abbr: 'ME', capital: 'Augusta', population: '1,414,874', area: '35,380 sq mi', region: 'Northeast' },
  maryland: { name: 'Maryland', abbr: 'MD', capital: 'Annapolis', population: '6,265,347', area: '12,406 sq mi', region: 'Northeast' },
  massachusetts: { name: 'Massachusetts', abbr: 'MA', capital: 'Boston', population: '7,154,084', area: '10,554 sq mi', region: 'Northeast' },
  michigan: { name: 'Michigan', abbr: 'MI', capital: 'Lansing', population: '10,127,884', area: '96,714 sq mi', region: 'Midwest' },
  minnesota: { name: 'Minnesota', abbr: 'MN', capital: 'St. Paul', population: '5,830,405', area: '86,936 sq mi', region: 'Midwest' },
  mississippi: { name: 'Mississippi', abbr: 'MS', capital: 'Jackson', population: '2,954,160', area: '48,432 sq mi', region: 'South' },
  missouri: { name: 'Missouri', abbr: 'MO', capital: 'Jefferson City', population: '6,270,541', area: '69,707 sq mi', region: 'Midwest' },
  montana: { name: 'Montana', abbr: 'MT', capital: 'Helena', population: '1,144,694', area: '147,040 sq mi', region: 'West' },
  nebraska: { name: 'Nebraska', abbr: 'NE', capital: 'Lincoln', population: '2,018,006', area: '77,348 sq mi', region: 'Midwest' },
  nevada: { name: 'Nevada', abbr: 'NV', capital: 'Carson City', population: '3,282,188', area: '110,572 sq mi', region: 'West' },
  'new-hampshire': { name: 'New Hampshire', abbr: 'NH', capital: 'Concord', population: '1,415,342', area: '9,349 sq mi', region: 'Northeast' },
  'new-jersey': { name: 'New Jersey', abbr: 'NJ', capital: 'Trenton', population: '9,548,215', area: '8,723 sq mi', region: 'Northeast' },
  'new-mexico': { name: 'New Mexico', abbr: 'NM', capital: 'Santa Fe', population: '2,125,498', area: '121,590 sq mi', region: 'Southwest' },
  'new-york': { name: 'New York', abbr: 'NY', capital: 'Albany', population: '20,002,427', area: '54,555 sq mi', region: 'Northeast' },
  'north-carolina': { name: 'North Carolina', abbr: 'NC', capital: 'Raleigh', population: '11,197,968', area: '53,819 sq mi', region: 'Southeast' },
  'north-dakota': { name: 'North Dakota', abbr: 'ND', capital: 'Bismarck', population: '799,358', area: '70,698 sq mi', region: 'Midwest' },
  ohio: { name: 'Ohio', abbr: 'OH', capital: 'Columbus', population: '11,900,510', area: '44,826 sq mi', region: 'Midwest' },
  oklahoma: { name: 'Oklahoma', abbr: 'OK', capital: 'Oklahoma City', population: '4,123,288', area: '69,899 sq mi', region: 'South' },
  oregon: { name: 'Oregon', abbr: 'OR', capital: 'Salem', population: '4,273,586', area: '98,379 sq mi', region: 'West' },
  pennsylvania: { name: 'Pennsylvania', abbr: 'PA', capital: 'Harrisburg', population: '13,059,432', area: '46,054 sq mi', region: 'Northeast' },
  'rhode-island': { name: 'Rhode Island', abbr: 'RI', capital: 'Providence', population: '1,114,521', area: '1,545 sq mi', region: 'Northeast' },
  'south-carolina': { name: 'South Carolina', abbr: 'SC', capital: 'Columbia', population: '5,570,274', area: '32,020 sq mi', region: 'Southeast' },
  'south-dakota': { name: 'South Dakota', abbr: 'SD', capital: 'Pierre', population: '935,094', area: '77,116 sq mi', region: 'Midwest' },
  tennessee: { name: 'Tennessee', abbr: 'TN', capital: 'Nashville', population: '7,315,076', area: '42,144 sq mi', region: 'South' },
  texas: { name: 'Texas', abbr: 'TX', capital: 'Austin', population: '31,709,821', area: '268,596 sq mi', region: 'South' },
  utah: { name: 'Utah', abbr: 'UT', capital: 'Salt Lake City', population: '3,538,904', area: '84,897 sq mi', region: 'West' },
  vermont: { name: 'Vermont', abbr: 'VT', capital: 'Montpelier', population: '644,663', area: '9,616 sq mi', region: 'Northeast' },
  virginia: { name: 'Virginia', abbr: 'VA', capital: 'Richmond', population: '8,880,107', area: '42,775 sq mi', region: 'Southeast' },
  washington: { name: 'Washington', abbr: 'WA', capital: 'Olympia', population: '8,001,020', area: '71,298 sq mi', region: 'West' },
  'west-virginia': { name: 'West Virginia', abbr: 'WV', capital: 'Charleston', population: '1,766,147', area: '24,230 sq mi', region: 'South' },
  wisconsin: { name: 'Wisconsin', abbr: 'WI', capital: 'Madison', population: '5,972,787', area: '65,496 sq mi', region: 'Midwest' },
  wyoming: { name: 'Wyoming', abbr: 'WY', capital: 'Cheyenne', population: '588,753', area: '97,813 sq mi', region: 'West' }
};

// Expose for scripts that read it from window (leaflet-config.js)
if (typeof window !== 'undefined') { window.statesData = statesData; }

// Get state data by slug
function getStateData(slug) {
  return statesData[slug] || null;
}

// Get all states
function getAllStates() {
  return Object.keys(statesData).map(slug => ({
    slug,
    ...statesData[slug]
  }));
}

// Format number with commas
function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Debounce function for search
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Search states
function searchStates(query) {
  const lowerQuery = query.toLowerCase();
  return getAllStates().filter(state =>
    state.name.toLowerCase().includes(lowerQuery) ||
    state.abbr.toLowerCase().includes(lowerQuery) ||
    state.capital.toLowerCase().includes(lowerQuery)
  );
}

// Mobile menu toggle
function initMobileMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      menuToggle.setAttribute(
        'aria-expanded',
        navMenu.classList.contains('active')
      );
    });
  }
}

// Initialize search functionality
function initSearch() {
  const searchInput = document.querySelector('.search-input');
  if (!searchInput) return;

  const handleSearch = debounce((e) => {
    const query = e.target.value;
    const results = searchStates(query);
    displaySearchResults(results);
  }, 300);

  searchInput.addEventListener('input', handleSearch);
}

// Display search results
function displaySearchResults(results) {
  let resultsContainer = document.querySelector('.search-results');

  if (!resultsContainer) {
    resultsContainer = document.createElement('div');
    resultsContainer.className = 'search-results';
    const searchBox = document.querySelector('.search-box');
    searchBox.appendChild(resultsContainer);
  }

  if (results.length === 0) {
    resultsContainer.innerHTML = '<div class="no-results">No states found</div>';
    return;
  }

  resultsContainer.innerHTML = results
    .slice(0, 5)
    .map(
      state => `
        <a href="/states/${state.slug}/" class="search-result-item">
          <strong>${state.name}</strong>
          <span>${state.capital}</span>
        </a>
      `
    )
    .join('');
}

// Lazy load images
function initLazyLoad() {
  const images = document.querySelectorAll('img[loading="lazy"]');

  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          observer.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  }
}

// Initialize everything on DOM load
document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initSearch();
  initLazyLoad();
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    statesData,
    getStateData,
    getAllStates,
    formatNumber,
    searchStates
  };
}
