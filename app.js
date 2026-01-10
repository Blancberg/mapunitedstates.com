/**
 * Map United States - Main JavaScript
 * Handles Leaflet maps, search, lazy loading, and dynamic content
 */

(function() {
  'use strict';

  // Configuration
  const CONFIG = {
    tileLayer: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    tileAttribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    usCenter: [39.8283, -98.5795],
    usZoom: 4,
    stateZoom: 6,
    cityZoom: 10
  };

  // Initialize on DOMContentLoaded
  document.addEventListener('DOMContentLoaded', init);

  function init() {
    initSearch();
    initMaps();
    initLazyLoading();
    initSmoothScroll();
  }

  // ============================================
  // SEARCH FUNCTIONALITY
  // ============================================
  function initSearch() {
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');

    if (!searchInput || !searchResults) return;

    let debounceTimer;

    searchInput.addEventListener('input', function() {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        handleSearch(this.value, searchResults);
      }, 200);
    });

    // Close search results when clicking outside
    document.addEventListener('click', function(e) {
      if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
        searchResults.classList.remove('active');
      }
    });

    // Handle keyboard navigation
    searchInput.addEventListener('keydown', function(e) {
      const items = searchResults.querySelectorAll('.search-result-item');
      const activeItem = searchResults.querySelector('.search-result-item:focus');

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (!activeItem && items.length > 0) {
          items[0].focus();
        } else if (activeItem && activeItem.nextElementSibling) {
          activeItem.nextElementSibling.focus();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (activeItem && activeItem.previousElementSibling) {
          activeItem.previousElementSibling.focus();
        }
      } else if (e.key === 'Escape') {
        searchResults.classList.remove('active');
        searchInput.blur();
      }
    });
  }

  function handleSearch(query, resultsContainer) {
    if (!query || query.length < 2) {
      resultsContainer.classList.remove('active');
      resultsContainer.innerHTML = '';
      return;
    }

    // Search through index
    const results = SEARCH_INDEX.filter(item => {
      const searchText = (item.name + ' ' + item.keywords).toLowerCase();
      return searchText.includes(query.toLowerCase());
    }).slice(0, 8); // Limit to 8 results

    if (results.length === 0) {
      resultsContainer.innerHTML = '<div class="search-result-item">No results found</div>';
      resultsContainer.classList.add('active');
      return;
    }

    // Render results
    const html = results.map(result => `
      <a href="${result.url}" class="search-result-item" tabindex="0">
        <span class="search-result-type">${result.type}</span>
        <span class="search-result-name">${highlightMatch(result.name, query)}</span>
      </a>
    `).join('');

    resultsContainer.innerHTML = html;
    resultsContainer.classList.add('active');
  }

  function highlightMatch(text, query) {
    const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');
    return text.replace(regex, '<strong>$1</strong>');
  }

  function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // ============================================
  // LEAFLET MAP INITIALIZATION
  // ============================================
  function initMaps() {
    // Initialize all map containers
    const mapContainers = document.querySelectorAll('[data-map]');

    mapContainers.forEach(container => {
      const mapType = container.dataset.map;

      switch(mapType) {
        case 'us-overview':
          initUSMap(container);
          break;
        case 'state':
          initStateMap(container);
          break;
        case 'city':
          initCityMap(container);
          break;
        case 'time-zones':
          initTimeZonesMap(container);
          break;
      }
    });
  }

  function initUSMap(container) {
    const map = L.map(container.id, {
      zoomControl: true,
      scrollWheelZoom: true
    }).setView(CONFIG.usCenter, CONFIG.usZoom);

    L.tileLayer(CONFIG.tileLayer, {
      attribution: CONFIG.tileAttribution,
      maxZoom: 18,
      loading: 'lazy'
    }).addTo(map);

    // Add state markers/polygons if data exists
    if (typeof DATA !== 'undefined' && DATA.states) {
      addStateMarkers(map, DATA.states);
    }

    // Responsive map invalidation
    setTimeout(() => map.invalidateSize(), 100);
  }

  function initStateMap(container) {
    const stateSlug = container.dataset.state;
    if (!stateSlug || typeof DATA === 'undefined') return;

    const stateData = DATA.states[stateSlug];
    if (!stateData) return;

    const map = L.map(container.id, {
      zoomControl: true,
      scrollWheelZoom: true
    }).setView(stateData.coordinates, CONFIG.stateZoom);

    L.tileLayer(CONFIG.tileLayer, {
      attribution: CONFIG.tileAttribution,
      maxZoom: 18
    }).addTo(map);

    // Fit to state bounds if available
    if (stateData.bounds) {
      map.fitBounds(stateData.bounds);
    }

    // Add markers for cities and counties
    if (stateData.cities) {
      stateData.cities.forEach(city => {
        const cityData = DATA.cities[city.slug];
        if (cityData && cityData.coordinates) {
          L.marker([cityData.coordinates.lat, cityData.coordinates.lng])
            .addTo(map)
            .bindPopup(`<strong>${cityData.name}</strong><br><a href="/${city.slug}/">View Details</a>`);
        }
      });
    }

    setTimeout(() => map.invalidateSize(), 100);
  }

  function initCityMap(container) {
    const citySlug = container.dataset.city;
    if (!citySlug || typeof DATA === 'undefined') return;

    const cityData = DATA.cities[citySlug];
    if (!cityData || !cityData.coordinates) return;

    const map = L.map(container.id, {
      zoomControl: true,
      scrollWheelZoom: true
    }).setView([cityData.coordinates.lat, cityData.coordinates.lng], CONFIG.cityZoom);

    L.tileLayer(CONFIG.tileLayer, {
      attribution: CONFIG.tileAttribution,
      maxZoom: 18
    }).addTo(map);

    // Add marker for the city
    L.marker([cityData.coordinates.lat, cityData.coordinates.lng])
      .addTo(map)
      .bindPopup(`<strong>${cityData.name}</strong><br>${cityData.state}`)
      .openPopup();

    setTimeout(() => map.invalidateSize(), 100);
  }

  function initTimeZonesMap(container) {
    const map = L.map(container.id, {
      zoomControl: true,
      scrollWheelZoom: true
    }).setView(CONFIG.usCenter, CONFIG.usZoom);

    L.tileLayer(CONFIG.tileLayer, {
      attribution: CONFIG.tileAttribution,
      maxZoom: 18
    }).addTo(map);

    // Add time zone overlays if data exists
    if (typeof DATA !== 'undefined' && DATA.timeZones) {
      addTimeZoneOverlays(map, DATA.timeZones);
    }

    setTimeout(() => map.invalidateSize(), 100);
  }

  function addStateMarkers(map, states) {
    Object.values(states).forEach(state => {
      if (!state.coordinates) return;

      const marker = L.circleMarker([state.coordinates.lat, state.coordinates.lng], {
        radius: 8,
        fillColor: '#1e3a5f',
        color: '#fff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.7
      }).addTo(map);

      marker.bindPopup(`
        <div style="text-align: center;">
          <strong>${state.name}</strong><br>
          <small>Capital: ${state.capital}</small><br>
          <a href="/${state.slug}/" style="margin-top: 5px; display: inline-block;">View State</a>
        </div>
      `);

      marker.on('click', function() {
        window.location.href = `/${state.slug}/`;
      });
    });
  }

  function addTimeZoneOverlays(map, timeZones) {
    // This is a simplified representation
    // In production, you'd use GeoJSON data for accurate time zone boundaries

    const legend = L.control({ position: 'bottomright' });

    legend.onAdd = function() {
      const div = L.DomUtil.create('div', 'legend');
      div.style.background = 'white';
      div.style.padding = '10px';
      div.style.borderRadius = '5px';
      div.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';

      let html = '<h4 style="margin: 0 0 10px 0;">Time Zones</h4>';

      timeZones.forEach(tz => {
        html += `
          <div style="margin-bottom: 5px;">
            <span style="display: inline-block; width: 20px; height: 10px; background: ${tz.color}; margin-right: 5px;"></span>
            <strong>${tz.abbr}</strong> (${tz.offset})
          </div>
        `;
      });

      div.innerHTML = html;
      return div;
    };

    legend.addTo(map);
  }

  // ============================================
  // LAZY LOADING
  // ============================================
  function initLazyLoading() {
    // Use Intersection Observer for lazy loading images
    if ('IntersectionObserver' in window) {
      const lazyImages = document.querySelectorAll('img[loading="lazy"]');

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

      lazyImages.forEach(img => imageObserver.observe(img));
    }

    // Lazy load maps when they come into view
    const lazyMaps = document.querySelectorAll('[data-map-lazy]');

    if (lazyMaps.length > 0 && 'IntersectionObserver' in window) {
      const mapObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const mapContainer = entry.target;
            mapContainer.removeAttribute('data-map-lazy');
            mapContainer.setAttribute('data-map', mapContainer.dataset.mapType);
            initMaps(); // Re-initialize to pick up newly activated maps
            observer.unobserve(mapContainer);
          }
        });
      });

      lazyMaps.forEach(map => mapObserver.observe(map));
    }
  }

  // ============================================
  // SMOOTH SCROLL
  // ============================================
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);

        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }

  // ============================================
  // UTILITY FUNCTIONS
  // ============================================

  // Expose utility for dynamic page generation
  window.MapUS = {
    initMap: initMaps,
    initSearch: initSearch,
    getData: function(type, slug) {
      if (typeof DATA === 'undefined') return null;
      return DATA[type] ? DATA[type][slug] : null;
    }
  };

  // Performance monitoring (optional, can be removed in production)
  if ('performance' in window && 'PerformanceObserver' in window) {
    // Monitor Largest Contentful Paint
    const lcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      console.log('LCP:', lastEntry.renderTime || lastEntry.loadTime);
    });

    try {
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
    } catch (e) {
      // LCP not supported
    }

    // Monitor Cumulative Layout Shift
    let clsScore = 0;
    const clsObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) {
          clsScore += entry.value;
        }
      }
      console.log('CLS:', clsScore);
    });

    try {
      clsObserver.observe({ entryTypes: ['layout-shift'] });
    } catch (e) {
      // CLS not supported
    }
  }

})();
