import '../style/Home.css';
import '../style/ItalyMap.css';
import { useNavigate } from 'react-router';
import { useEffect, useRef, useState, useCallback } from 'react';
import { getStoriesCount } from '../api/api.mjs';
import AboutDialectModal from '../components/AboutDialectModal';
import DictionaryModal from '../components/DictionaryModal';

function HistoryMap() {
  const navigate = useNavigate();
  const svgContainerRef = useRef(null);
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [storyCounts, setStoryCounts] = useState({});
  const [svgContent, setSvgContent] = useState(null);
  const [svgInjected, setSvgInjected] = useState(false);
  const chosenLabelRef = useRef(null);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showDictionaryModal, setShowDictionaryModal] = useState(false);
  const [loadError, setLoadError] = useState(null);
  const listenersRef = useRef([]);
  const storyCountsRef = useRef({});

  // Fetch SVG content on mount
  useEffect(() => {
    fetch('/images/italy.svg')
      .then(res => {
        if (!res.ok) throw new Error('Failed to load map');
        return res.text();
      })
      .then(text => {
        // Remove XML declaration if present
        const cleanSvg = text.replace(/<\?xml[^?]*\?>/gi, '');
        setSvgContent(cleanSvg);
      })
      .catch(err => {
        console.error('Failed to load SVG:', err);
        setLoadError('Unable to load the map. Please refresh the page.');
      });
  }, []);

  // Fetch story counts on mount
  useEffect(() => {
    getStoriesCount('HISTORY').then(counts => {
      console.log('HISTORY counts from API:', counts);
      setStoryCounts(counts);
      storyCountsRef.current = counts;
    }).catch(err => {
      console.error('Failed to fetch story counts:', err);
      setLoadError('Unable to load story data. Please refresh the page.');
      setStoryCounts({});
      storyCountsRef.current = {};
    });
  }, []);

  // Helper function to calculate centroid of a path
  const getPathCentroid = useCallback((path) => {
    try {
      const length = path.getTotalLength();
      let x = 0, y = 0, count = 0;
      const samples = Math.min(50, Math.floor(length / 10));
      for (let i = 0; i <= samples; i++) {
        const point = path.getPointAtLength((i / samples) * length);
        x += point.x;
        y += point.y;
        count++;
      }
      return { x: x / count, y: y / count };
    } catch (e) {
      const bbox = path.getBBox();
      return { x: bbox.x + bbox.width / 2, y: bbox.y + bbox.height / 2 };
    }
  }, []);

  // Inject SVG content once when loaded
  useEffect(() => {
    if (svgContent && svgContainerRef.current && !svgContainerRef.current.querySelector('svg')) {
      svgContainerRef.current.innerHTML = svgContent;
      setSvgInjected(true);
    }
  }, [svgContent]);

  // Process SVG regions when SVG is injected
  useEffect(() => {
    const container = svgContainerRef.current;
    if (!container || !svgInjected) return;

    const svgEl = container.querySelector('svg');
    if (!svgEl) return;

    // Update ref for use in click handlers
    storyCountsRef.current = storyCounts;
    console.log('Processing inline SVG with storyCounts:', storyCounts);

    const rootStyle = getComputedStyle(document.documentElement);
    const colorLight = rootStyle.getPropertyValue('--color-light').trim();
    const color4 = rootStyle.getPropertyValue('--color-4').trim();
    const strokeColor = rootStyle.getPropertyValue('--color-1').trim();

    const regionPaths = svgEl.querySelectorAll('path[id^="IT"]');

    // style unavailable / external areas (Vatican, San Marino, Corsica, Malta)
    const unavailableIds = ['VA', 'SM', 'FR-H', 'MT'];
    const unavailableColor = '#9a9a9a';
    unavailableIds.forEach(id => {
      const el = svgEl.querySelector(`#${CSS.escape(id)}`);
      if (!el) return;
      el.style.fill = unavailableColor;
      el.style.stroke = unavailableColor;
      el.style.strokeWidth = '1';
      el.style.cursor = 'default';
      el.style.pointerEvents = 'none';
    });

    // Clean up previous listeners and text elements
    listenersRef.current.forEach(({ p, handleMouseOver, handleMouseOut, handleClick }) => {
      p.removeEventListener('mouseover', handleMouseOver);
      p.removeEventListener('mouseout', handleMouseOut);
      p.removeEventListener('click', handleClick);
    });
    listenersRef.current = [];

    // Remove any existing text labels
    svgEl.querySelectorAll('text[data-region]').forEach(t => t.remove());

    const newListeners = [];

    regionPaths.forEach(p => {
      const fullName = p.getAttribute('title') || p.id;
      const count = storyCounts[fullName] || 0;
      const isDisabled = count === 0;

      // Set base styles
      p.style.fill = isDisabled ? '#d0d0d0' : colorLight;
      p.style.stroke = strokeColor;
      p.style.strokeWidth = '1';
      p.style.transition = 'fill 0.18s ease';
      p.style.cursor = isDisabled ? 'default' : 'pointer';
      if (isDisabled) {
        p.style.opacity = '0.6';
      } else {
        p.style.opacity = '1';
      }

      // Add text label showing story count
      let textEl = null;
      try {
        const centroid = getPathCentroid(p);
        
        textEl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        textEl.setAttribute('x', centroid.x);
        textEl.setAttribute('y', centroid.y);
        textEl.setAttribute('text-anchor', 'middle');
        textEl.setAttribute('dominant-baseline', 'middle');
        textEl.setAttribute('font-size', '14');
        textEl.setAttribute('font-weight', 'bold');
        textEl.setAttribute('fill', isDisabled ? '#888' : '--var(--color-dark)');
        textEl.setAttribute('pointer-events', 'none');
        textEl.setAttribute('data-region', fullName);
        textEl.style.transition = 'fill 0.18s ease';
        textEl.textContent = count;
        p.parentNode.appendChild(textEl);
      } catch (e) {
        // ignore if can't add text
      }

      const handleMouseOver = () => { 
        if (!isDisabled) {
          p.style.fill = color4;
          if (textEl) textEl.setAttribute('fill', 'white');
        }
      };
      const handleMouseOut = () => {
        if (p.getAttribute('data-selected') === 'true') return;
        p.style.fill = isDisabled ? '#d0d0d0' : colorLight;
        if (textEl) textEl.setAttribute('fill', isDisabled ? '#888' : '--var(--color-dark)');
      };
      const handleClick = () => {
        if (isDisabled) return;
        const slug = (fullName || p.id).toLowerCase().replace(/\s+/g, '-');

        // clear previously selected region
        const prev = svgEl.querySelector('path[data-selected="true"]');
        if (prev && prev !== p) {
          const prevName = prev.getAttribute('title') || prev.id;
          const prevDisabled = (storyCountsRef.current[prevName] || 0) === 0;
          prev.style.fill = prevDisabled ? '#d0d0d0' : colorLight;
          prev.removeAttribute('data-selected');
          const prevText = svgEl.querySelector(`text[data-region="${prevName}"]`);
          if (prevText) prevText.setAttribute('fill', prevDisabled ? '#888' : '--var(--color-dark)');
        }

        // mark this one as selected
        p.style.fill = color4;
        p.setAttribute('data-selected', 'true');
        if (textEl) textEl.setAttribute('fill', 'white');

        setSelectedRegion({ name: fullName, slug });
      };

      p.addEventListener('mouseover', handleMouseOver);
      p.addEventListener('mouseout', handleMouseOut);
      p.addEventListener('click', handleClick);

      newListeners.push({ p, handleMouseOver, handleMouseOut, handleClick, textEl });
    });

    listenersRef.current = newListeners;

    // Cleanup function
    return () => {
      newListeners.forEach(({ p, handleMouseOver, handleMouseOut, handleClick }) => {
        p.removeEventListener('mouseover', handleMouseOver);
        p.removeEventListener('mouseout', handleMouseOut);
        p.removeEventListener('click', handleClick);
      });
    };
  }, [storyCounts, svgInjected, getPathCentroid]);

  const confirmNavigate = () => {
    if (!selectedRegion) return;
    navigate(`/history/${selectedRegion.slug}`);
  };

  const cancelSelection = () => setSelectedRegion(null);

  // Clear highlighted region inside the SVG when cancelling
  const clearSvgSelection = () => {
    const container = svgContainerRef.current;
    if (!container) return;
    const svgEl = container.querySelector('svg');
    if (!svgEl) return;

    const prev = svgEl.querySelector('path[data-selected="true"]');
    if (prev) {
      const colorLight = getComputedStyle(document.documentElement).getPropertyValue('--color-light').trim() || '#ffffff';
      prev.style.fill = colorLight;
      prev.removeAttribute('data-selected');
      const regionName = prev.getAttribute('title') || prev.id;
      const textEl = svgEl.querySelector(`text[data-region="${regionName}"]`);
      if (textEl) textEl.setAttribute('fill', '--var(--color-dark)');
    }
  };

  const cancelSelectionWrapped = () => {
    clearSvgSelection();
    cancelSelection();
  };

  // when a region is selected, scroll the "You choose ..." label into view
  useEffect(() => {
    if (!selectedRegion) return;
    const el = chosenLabelRef.current;
    if (!el) return;
    try {
      el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
    } catch (e) {
      el.scrollIntoView();
    }
  }, [selectedRegion]);

  return (
    <div className="map-page-container">
      {loadError ? (
        <div className="container mt-5 text-center">
          <div className="error-screen">
            <i className="bi bi-exclamation-triangle-fill" style={{ fontSize: '5rem', color: '#dc3545' }}></i>
            <h1 className="mt-4">Oops! Something went wrong</h1>
            <p className="lead mt-3">{loadError}</p>
            <button className="btn btn-dark mt-4" onClick={() => window.location.reload()}>
              <i className="bi bi-arrow-clockwise me-2"></i>
              Refresh Page
            </button>
          </div>
        </div>
      ) : (
      <div className="map-layout mt-3">
        <div className="map-section">
          <div className="italy-map-container">
            <div
              ref={svgContainerRef}
              className="italy-map"
              aria-label="Mappa dell'Italia - Seleziona una regione"
              tabIndex={0}
            />
          </div>
        </div>
        <div className="info-sidebar">
          {!selectedRegion ? (
            <h1 className="sidebar-title shadow-main">Pick a region to discover its history</h1>
          ) : (
            <>
              <h1 ref={chosenLabelRef} className="sidebar-title shadow-main mb-3">You choose {selectedRegion.name}</h1>
              <div className="region-confirm-actions">
                <button className="btn btn btn-outline-option" onClick={cancelSelectionWrapped}>Cancel</button>
                <button className="btn btn-dark" onClick={confirmNavigate}>Continue</button>
              </div>
              <div className="region-info-actions mt-4">
                <button className="btn btn-outline-dark" onClick={() => setShowAboutModal(true)}>
                  <i className="bi bi-info-circle-fill"></i> About This Dialect
                </button>
                <button className="btn btn-outline-dark" onClick={() => setShowDictionaryModal(true)}>
                  <i className="bi bi-book-fill"></i> Dialect Words
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      )}

      {/* Modals */}
      {showAboutModal && selectedRegion && (
        <AboutDialectModal 
          region={selectedRegion.name} 
          onClose={() => setShowAboutModal(false)} 
        />
      )}
      
      {showDictionaryModal && selectedRegion && (
        <DictionaryModal 
          region={selectedRegion.name} 
          onClose={() => setShowDictionaryModal(false)} 
        />
      )}
    </div>
  );
}

export default HistoryMap;
