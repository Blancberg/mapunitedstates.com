// Utility functions for MapUnitedStates.com

// State data with capitals, populations, areas, and coordinates
const statesData = {
  alabama: { name: 'Alabama', abbr: 'AL', capital: 'Montgomery', population: '5,074,296', area: '52,420 sq mi', region: 'Southeast' },
  alaska: { name: 'Alaska', abbr: 'AK', capital: 'Juneau', population: '733,583', area: '665,384 sq mi', region: 'West' },
  arizona: { name: 'Arizona', abbr: 'AZ', capital: 'Phoenix', population: '7,359,197', area: '113,990 sq mi', region: 'Southwest' },
  arkansas: { name: 'Arkansas', abbr: 'AR', capital: 'Little Rock', population: '3,045,637', area: '53,179 sq mi', region: 'South' },
  california: { name: 'California', abbr: 'CA', capital: 'Sacramento', population: '39,029,342', area: '163,696 sq mi', region: 'West' },
  colorado: { name: 'Colorado', abbr: 'CO', capital: 'Denver', population: '5,839,926', area: '104,094 sq mi', region: 'West' },
  connecticut: { name: 'Connecticut', abbr: 'CT', capital: 'Hartford', population: '3,626,205', area: '5,543 sq mi', region: 'Northeast' },
  delaware: { name: 'Delaware', abbr: 'DE', capital: 'Dover', population: '1,018,396', area: '2,489 sq mi', region: 'Northeast' },
  florida: { name: 'Florida', abbr: 'FL', capital: 'Tallahassee', population: '22,244,823', area: '65,758 sq mi', region: 'Southeast' },
  georgia: { name: 'Georgia', abbr: 'GA', capital: 'Atlanta', population: '10,912,876', area: '59,425 sq mi', region: 'Southeast' },
  hawaii: { name: 'Hawaii', abbr: 'HI', capital: 'Honolulu', population: '1,440,196', area: '10,932 sq mi', region: 'West' },
  idaho: { name: 'Idaho', abbr: 'ID', capital: 'Boise', population: '1,939,033', area: '83,569 sq mi', region: 'West' },
  illinois: { name: 'Illinois', abbr: 'IL', capital: 'Springfield', population: '12,582,032', area: '57,914 sq mi', region: 'Midwest' },
  indiana: { name: 'Indiana', abbr: 'IN', capital: 'Indianapolis', population: '6,833,037', area: '36,420 sq mi', region: 'Midwest' },
  iowa: { name: 'Iowa', abbr: 'IA', capital: 'Des Moines', population: '3,200,517', area: '56,273 sq mi', region: 'Midwest' },
  kansas: { name: 'Kansas', abbr: 'KS', capital: 'Topeka', population: '2,937,150', area: '82,278 sq mi', region: 'Midwest' },
  kentucky: { name: 'Kentucky', abbr: 'KY', capital: 'Frankfort', population: '4,512,310', area: '40,408 sq mi', region: 'South' },
  louisiana: { name: 'Louisiana', abbr: 'LA', capital: 'Baton Rouge', population: '4,590,241', area: '52,378 sq mi', region: 'South' },
  maine: { name: 'Maine', abbr: 'ME', capital: 'Augusta', population: '1,385,340', area: '35,380 sq mi', region: 'Northeast' },
  maryland: { name: 'Maryland', abbr: 'MD', capital: 'Annapolis', population: '6,164,660', area: '12,406 sq mi', region: 'Northeast' },
  massachusetts: { name: 'Massachusetts', abbr: 'MA', capital: 'Boston', population: '6,981,974', area: '10,554 sq mi', region: 'Northeast' },
  michigan: { name: 'Michigan', abbr: 'MI', capital: 'Lansing', population: '10,034,113', area: '96,714 sq mi', region: 'Midwest' },
  minnesota: { name: 'Minnesota', abbr: 'MN', capital: 'St. Paul', population: '5,717,184', area: '86,936 sq mi', region: 'Midwest' },
  mississippi: { name: 'Mississippi', abbr: 'MS', capital: 'Jackson', population: '2,940,057', area: '48,432 sq mi', region: 'South' },
  missouri: { name: 'Missouri', abbr: 'MO', capital: 'Jefferson City', population: '6,177,957', area: '69,707 sq mi', region: 'Midwest' },
  montana: { name: 'Montana', abbr: 'MT', capital: 'Helena', population: '1,122,867', area: '147,040 sq mi', region: 'West' },
  nebraska: { name: 'Nebraska', abbr: 'NE', capital: 'Lincoln', population: '1,967,923', area: '77,348 sq mi', region: 'Midwest' },
  nevada: { name: 'Nevada', abbr: 'NV', capital: 'Carson City', population: '3,177,772', area: '110,572 sq mi', region: 'West' },
  'new-hampshire': { name: 'New Hampshire', abbr: 'NH', capital: 'Concord', population: '1,395,231', area: '9,349 sq mi', region: 'Northeast' },
  'new-jersey': { name: 'New Jersey', abbr: 'NJ', capital: 'Trenton', population: '9,288,994', area: '8,723 sq mi', region: 'Northeast' },
  'new-mexico': { name: 'New Mexico', abbr: 'NM', capital: 'Santa Fe', population: '2,113,344', area: '121,590 sq mi', region: 'Southwest' },
  'new-york': { name: 'New York', abbr: 'NY', capital: 'Albany', population: '19,677,151', area: '54,555 sq mi', region: 'Northeast' },
  'north-carolina': { name: 'North Carolina', abbr: 'NC', capital: 'Raleigh', population: '10,698,973', area: '53,819 sq mi', region: 'Southeast' },
  'north-dakota': { name: 'North Dakota', abbr: 'ND', capital: 'Bismarck', population: '779,261', area: '70,698 sq mi', region: 'Midwest' },
  ohio: { name: 'Ohio', abbr: 'OH', capital: 'Columbus', population: '11,799,448', area: '44,826 sq mi', region: 'Midwest' },
  oklahoma: { name: 'Oklahoma', abbr: 'OK', capital: 'Oklahoma City', population: '4,019,800', area: '69,899 sq mi', region: 'South' },
  oregon: { name: 'Oregon', abbr: 'OR', capital: 'Salem', population: '4,240,137', area: '98,379 sq mi', region: 'West' },
  pennsylvania: { name: 'Pennsylvania', abbr: 'PA', capital: 'Harrisburg', population: '12,972,008', area: '46,054 sq mi', region: 'Northeast' },
  'rhode-island': { name: 'Rhode Island', abbr: 'RI', capital: 'Providence', population: '1,093,734', area: '1,545 sq mi', region: 'Northeast' },
  'south-carolina': { name: 'South Carolina', abbr: 'SC', capital: 'Columbia', population: '5,282,634', area: '32,020 sq mi', region: 'Southeast' },
  'south-dakota': { name: 'South Dakota', abbr: 'SD', capital: 'Pierre', population: '909,824', area: '77,116 sq mi', region: 'Midwest' },
  tennessee: { name: 'Tennessee', abbr: 'TN', capital: 'Nashville', population: '7,051,339', area: '42,144 sq mi', region: 'South' },
  texas: { name: 'Texas', abbr: 'TX', capital: 'Austin', population: '30,029,572', area: '268,596 sq mi', region: 'South' },
  utah: { name: 'Utah', abbr: 'UT', capital: 'Salt Lake City', population: '3,380,800', area: '84,897 sq mi', region: 'West' },
  vermont: { name: 'Vermont', abbr: 'VT', capital: 'Montpelier', population: '647,064', area: '9,616 sq mi', region: 'Northeast' },
  virginia: { name: 'Virginia', abbr: 'VA', capital: 'Richmond', population: '8,683,619', area: '42,775 sq mi', region: 'Southeast' },
  washington: { name: 'Washington', abbr: 'WA', capital: 'Olympia', population: '7,785,786', area: '71,298 sq mi', region: 'West' },
  'west-virginia': { name: 'West Virginia', abbr: 'WV', capital: 'Charleston', population: '1,775,156', area: '24,230 sq mi', region: 'South' },
  wisconsin: { name: 'Wisconsin', abbr: 'WI', capital: 'Madison', population: '5,892,539', area: '65,496 sq mi', region: 'Midwest' },
  wyoming: { name: 'Wyoming', abbr: 'WY', capital: 'Cheyenne', population: '576,851', area: '97,813 sq mi', region: 'West' }
};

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
