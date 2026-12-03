import React, { useEffect, useRef, useState } from 'react';
import {
  SIGNAL_LAST_KEY,
  SIGNAL_SESSION_KEY,
  fetchSignalCount,
  formatSignalCount,
  nextDisplayValue,
  shouldCountSession,
} from '../../lib/signalTrace';

// Mini robot: rounded head, antenna, two digital eyes that blink (CSS),
// tiny body. Subtle idle bob; disabled under prefers-reduced-motion.
function RobotMascot() {
  return (
    <svg className="signal-robot" width="30" height="34" viewBox="0 0 30 34" fill="none" aria-hidden="true" focusable="false">
      <line x1="15" y1="2" x2="15" y2="7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="signal-robot-antenna" />
      <circle cx="15" cy="2" r="1.6" className="signal-robot-dot" />
      <rect x="4" y="7" width="22" height="16" rx="5" className="signal-robot-head" />
      <g className="signal-robot-eyes">
        <rect x="9" y="13" width="4" height="5" rx="2" className="signal-robot-eye" />
        <rect x="17" y="13" width="4" height="5" rx="2" className="signal-robot-eye" />
      </g>
      <rect x="12" y="19" width="6" height="1.6" rx="0.8" className="signal-robot-mouth" />
      <rect x="9" y="25" width="12" height="6" rx="3" className="signal-robot-body" />
      <circle cx="15" cy="28" r="1.2" className="signal-robot-core" />
    </svg>
  );
}

function Waveform() {
  return (
    <svg width="34" height="12" viewBox="0 0 34 12" fill="none" aria-hidden="true" focusable="false" className="shrink-0">
      <polyline points="0,6 6,6 9,2 12,10 15,6 22,6 25,3 28,9 31,6 34,6"
        className="signal-wave-line" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

export default function SignalTrace() {
  const [target, setTarget] = useState(() => {
    try {
      const last = Number(localStorage.getItem(SIGNAL_LAST_KEY));
      return Number.isFinite(last) && last > 0 ? last : null;
    } catch { return null; }
  });
  const [display, setDisplay] = useState(target);
  const [online, setOnline] = useState(false);
  const countedRef = useRef(false);

  // Fetch once; count only a fresh human production session; then poll gently.
  useEffect(() => {
    let alive = true;
    const load = async (count) => {
      const value = await fetchSignalCount({ count }).catch(() => null);
      if (!alive) return;
      if (value != null) {
        setTarget(value);
        setOnline(true);
        try { localStorage.setItem(SIGNAL_LAST_KEY, String(value)); } catch { /* private mode */ }
      } else {
        setOnline(false);
      }
    };
    let already = false;
    try { already = sessionStorage.getItem(SIGNAL_SESSION_KEY) === '1'; } catch { /* ignore */ }
    const wantsCount = !countedRef.current && shouldCountSession({
      hostname: window.location.hostname,
      userAgent: navigator.userAgent,
      webdriver: navigator.webdriver,
      alreadyCounted: already,
      isDevBuild: import.meta.env.DEV,
    });
    if (wantsCount) {
      countedRef.current = true;
      try { sessionStorage.setItem(SIGNAL_SESSION_KEY, '1'); } catch { /* ignore */ }
    }
    load(wantsCount);
    const id = setInterval(() => load(false), 45000);
    return () => { alive = false; clearInterval(id); };
  }, []);

  // Ease the digits toward the real value; snap if the user prefers stillness.
  useEffect(() => {
    if (target == null) return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || display == null) { setDisplay(target); return undefined; }
    if (display === target) return undefined;
    const id = setInterval(() => {
      setDisplay((cur) => nextDisplayValue(cur, target));
    }, 50);
    return () => clearInterval(id);
  }, [target, display]);

  return (
    <div className="signal-trace" role="status" aria-label={`Signal trace ${target == null ? 'unavailable' : formatSignalCount(target)}`}>
      <span className="signal-trace-bot text-sky-600 dark:text-nano-cyan"><RobotMascot /></span>
      <span className="min-w-0">
        <span className="flex items-center gap-2">
          <span className="font-mono text-[9px] font-bold tracking-[0.18em] text-slate-500 dark:text-slate-400">SIGNAL TRACE</span>
          <span className={`h-1 w-1 rounded-full ${online ? 'bg-emerald-500 dark:bg-emerald-400' : 'bg-slate-400 dark:bg-slate-600'}`} aria-hidden="true" />
          <span className="text-sky-600 dark:text-nano-cyan"><Waveform /></span>
        </span>
        {/* Fixed-width digits: reserving 6ch keeps layout still while loading */}
        <span className="block font-mono text-sm font-semibold tabular-nums tracking-[0.22em] text-slate-800 dark:text-slate-100" style={{ minWidth: '7ch' }}>
          {formatSignalCount(display)}
          <span className="sr-only">{online ? '' : ' signal unavailable, showing last known value if any'}</span>
        </span>
      </span>
    </div>
  );
}
