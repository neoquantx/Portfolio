import React, { useState } from 'react';
import Loader from './components/ui/Loader';
import Cursor from './components/ui/Cursor';
import SoundToggle from './components/ui/SoundToggle';
import ThemeToggle from './components/ui/ThemeToggle';
import ZoomController from './components/layout/ZoomController';
import DataRain from './components/ui/data-rain';
import TerminalEasterEgg from './components/ui/TerminalEasterEgg';
import { useMouseParallax } from './hooks/useMouseParallax';
import { portfolioData } from './config/portfolio';
import { useTheme } from './context/ThemeContext';

// Isolated component so mouse moves don't re-render the whole App
function GridBackground() {
  const bgRef = React.useRef(null);
  const isTouch = React.useMemo(() => {
    try { return window.matchMedia?.('(pointer: coarse)').matches; } catch { return false; }
  }, []);
  const prefersReduced = React.useMemo(() => {
    try { return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches; } catch { return false; }
  }, []);
  // Disable parallax on touch/reduced-motion: it causes iOS jank + battery drain
  useMouseParallax(bgRef, 0.08, -20, { disabled: isTouch || prefersReduced });
  return (
    <div className="grid-bg-container">
      <div
        ref={bgRef}
        className="grid-bg"
      />
    </div>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const { isDark } = useTheme();

  // DataRain palette follows the app theme (project accents only).
  const rainPalette = React.useMemo(() => (isDark
    ? { calm: '#00f0ff', mid: '#a855f7', hot: '#f97316' }
    : { calm: '#0ea5e9', mid: '#3b82f6', hot: '#f97316' }), [isDark]);

  return (
    <>
      {/* Loader — z-index 9999, on top of everything */}
      {isLoading && <Loader onComplete={() => setIsLoading(false)} />}

      {/* Portfolio sections live in normal document flow and scroll natively.
          The canvas + grid stay fixed behind them. */}
      <div>
        {/* UI elements — only show after load to prevent click-through */}
        {!isLoading && (
          <>
            <Cursor />
            <SoundToggle />
            <ThemeToggle />
          </>
        )}

        {/* Scan line overlay */}
        <div className="scan-line-overlay" style={{ zIndex: 5 }} />

        {/* Grid parallax background — z-index 0 */}
        <GridBackground />

        {/* DataRain canvas background — z-index 1 */}
        <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 1 }}>
          <DataRain palette={rainPalette} />
        </div>

        {/* Content sections — real page flow, z-index 10 */}
        {!isLoading && (
          <div className="relative" style={{ zIndex: 10 }}>
            <ZoomController portfolioData={portfolioData} />
          </div>
        )}

        {/* Terminal Easter Egg — z-index 45, above HUD controls (40) & content (10), below nav/modals (50) */}
        {!isLoading && (
          <div className="relative" style={{ zIndex: 45 }}>
            <TerminalEasterEgg />
          </div>
        )}
      </div>
    </>
  );
}
