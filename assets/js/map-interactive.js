// Interactive Map functionality for MapUnitedStates.com

class InteractiveMap {
  constructor(svgElement) {
    this.svg = svgElement;
    this.states = this.svg.querySelectorAll('.state-path');
    this.tooltip = this.createTooltip();
    this.init();
  }

  init() {
    this.states.forEach(state => {
      // Mouse events
      state.addEventListener('mouseenter', (e) => this.handleMouseEnter(e));
      state.addEventListener('mousemove', (e) => this.handleMouseMove(e));
      state.addEventListener('mouseleave', (e) => this.handleMouseLeave(e));
      state.addEventListener('click', (e) => this.handleClick(e));

      // Keyboard events
      state.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.handleClick(e);
        }
      });

      // Set ARIA attributes
      const stateName = state.getAttribute('data-state');
      state.setAttribute('role', 'button');
      state.setAttribute('aria-label', `View ${stateName} details`);
      state.setAttribute('tabindex', '0');
    });
  }

  createTooltip() {
    const tooltip = document.createElement('div');
    tooltip.className = 'map-tooltip';
    tooltip.style.cssText = `
      position: absolute;
      background: rgba(0, 0, 0, 0.9);
      color: white;
      padding: 8px 12px;
      border-radius: 6px;
      font-size: 14px;
      pointer-events: none;
      opacity: 0;
      transition: opacity 200ms ease;
      z-index: 1000;
      white-space: nowrap;
    `;
    document.body.appendChild(tooltip);
    return tooltip;
  }

  handleMouseEnter(e) {
    const state = e.target;
    const stateName = state.getAttribute('data-state');
    const stateSlug = state.getAttribute('data-slug');

    // Get state data if available
    if (typeof getStateData === 'function') {
      const data = getStateData(stateSlug);
      if (data) {
        this.tooltip.innerHTML = `
          <strong>${data.name}</strong><br>
          Capital: ${data.capital}<br>
          Population: ${data.population}
        `;
      } else {
        this.tooltip.textContent = stateName;
      }
    } else {
      this.tooltip.textContent = stateName;
    }

    this.tooltip.style.opacity = '1';
  }

  handleMouseMove(e) {
    const x = e.clientX + 15;
    const y = e.clientY + 15;
    this.tooltip.style.left = `${x}px`;
    this.tooltip.style.top = `${y}px`;
  }

  handleMouseLeave(e) {
    this.tooltip.style.opacity = '0';
  }

  handleClick(e) {
    const state = e.target;
    const stateSlug = state.getAttribute('data-slug');

    if (stateSlug) {
      // Navigate to state page
      window.location.href = `/states/${stateSlug}/`;
    }
  }

  // Method to highlight specific states
  highlightStates(stateAbbrs, color = '#2563eb') {
    this.states.forEach(state => {
      const abbr = state.getAttribute('data-abbr');
      if (stateAbbrs.includes(abbr)) {
        state.style.fill = color;
        state.classList.add('highlighted');
      }
    });
  }

  // Method to reset all states
  resetStates() {
    this.states.forEach(state => {
      state.style.fill = '';
      state.classList.remove('highlighted', 'active');
    });
  }

  // Method to set active state
  setActiveState(stateAbbr) {
    this.resetStates();
    this.states.forEach(state => {
      const abbr = state.getAttribute('data-abbr');
      if (abbr === stateAbbr) {
        state.classList.add('active');
      }
    });
  }
}

// Initialize interactive map when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const mapSvg = document.querySelector('.map-svg');
  if (mapSvg) {
    window.interactiveMap = new InteractiveMap(mapSvg);
  }
});

// SVG Pan & Zoom functionality (optional enhancement)
class MapZoom {
  constructor(svgElement) {
    this.svg = svgElement;
    this.isPanning = false;
    this.startPoint = { x: 0, y: 0 };
    this.scale = 1;
    this.translate = { x: 0, y: 0 };
    this.init();
  }

  init() {
    // Mouse wheel zoom
    this.svg.addEventListener('wheel', (e) => this.handleWheel(e), { passive: false });

    // Touch events for mobile
    this.svg.addEventListener('touchstart', (e) => this.handleTouchStart(e));
    this.svg.addEventListener('touchmove', (e) => this.handleTouchMove(e));
    this.svg.addEventListener('touchend', (e) => this.handleTouchEnd(e));
  }

  handleWheel(e) {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    this.scale *= delta;
    this.scale = Math.min(Math.max(this.scale, 1), 5);
    this.updateTransform();
  }

  handleTouchStart(e) {
    if (e.touches.length === 2) {
      this.isPanning = true;
      this.startPoint = {
        x: (e.touches[0].clientX + e.touches[1].clientX) / 2,
        y: (e.touches[0].clientY + e.touches[1].clientY) / 2
      };
    }
  }

  handleTouchMove(e) {
    if (this.isPanning && e.touches.length === 2) {
      const currentPoint = {
        x: (e.touches[0].clientX + e.touches[1].clientX) / 2,
        y: (e.touches[0].clientY + e.touches[1].clientY) / 2
      };

      this.translate.x += currentPoint.x - this.startPoint.x;
      this.translate.y += currentPoint.y - this.startPoint.y;
      this.startPoint = currentPoint;
      this.updateTransform();
    }
  }

  handleTouchEnd(e) {
    if (e.touches.length < 2) {
      this.isPanning = false;
    }
  }

  updateTransform() {
    const g = this.svg.querySelector('g') || this.svg;
    g.style.transform = `translate(${this.translate.x}px, ${this.translate.y}px) scale(${this.scale})`;
    g.style.transformOrigin = 'center center';
  }

  reset() {
    this.scale = 1;
    this.translate = { x: 0, y: 0 };
    this.updateTransform();
  }
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { InteractiveMap, MapZoom };
}
