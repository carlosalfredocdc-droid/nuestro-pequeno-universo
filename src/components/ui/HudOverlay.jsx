import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { STARS_DATA, STAR_IDS, STORY_COPY, UNIVERSE_META } from '../../config/starsData';
import { useUniverseState } from '../../state/useUniverseState';
import StarDetailPanel from './StarDetailPanel';
import StoryFinaleOverlay from './StoryFinaleOverlay';

/**
 * Minimalist astronomical HUD overlay with Alesita & Carlitos navigation pills,
 * gravitational merger trigger, orbit pause toggle, detail panel, and finale overlay.
 */
export default function HudOverlay() {
  const headerRef = useRef(null);
  const footerRef = useRef(null);
  const {
    selectedStarId,
    isPaused,
    storyPhase,
    hasVisitedBoth,
    selectStar,
    clearSelection,
    togglePause,
    startMerger,
  } = useUniverseState();

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.45 });
    tl.fromTo(
      headerRef.current,
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 1.5, ease: 'power2.out', clearProps: 'opacity,transform' }
    ).fromTo(
      footerRef.current,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'power2.out', clearProps: 'opacity,transform' },
      '-=0.8'
    );
    return () => tl.kill();
  }, []);

  const handlePillClick = (id) => {
    if (selectedStarId === id) {
      clearSelection();
    } else {
      selectStar(id);
    }
  };

  const showExploringDock = storyPhase === 'exploring';

  return (
    <div
      className={`hud-overlay${selectedStarId ? ' is-focused' : ''}${
        storyPhase !== 'exploring' ? ` phase-${storyPhase}` : ''
      }`}
      aria-label="Interfaz astronómica"
    >
      <header ref={headerRef} className="hud-header">
        <span className="hud-eyebrow">{UNIVERSE_META.subtitle}</span>
        <h1 className="hud-title">{UNIVERSE_META.title}</h1>
      </header>

      <StarDetailPanel />
      <StoryFinaleOverlay />

      <footer
        ref={footerRef}
        className={`hud-footer${!showExploringDock ? ' is-hidden' : ''}`}
      >
        <nav className="hud-dock" aria-label="Selector de estrellas">
          {STAR_IDS.map((id) => {
            const star = STARS_DATA[id];
            const active = selectedStarId === id;
            return (
              <button
                key={id}
                type="button"
                className={`star-pill${active ? ' is-active' : ''}`}
                style={{ '--pill-color': star.visual.coronaColor }}
                aria-pressed={active}
                onClick={() => handlePillClick(id)}
              >
                <span className="star-pill-dot" aria-hidden="true" />
                <span>{star.shortName}</span>
              </button>
            );
          })}

          <span className="hud-dock-sep" aria-hidden="true" />

          <button
            type="button"
            className={`star-pill star-pill-merge${hasVisitedBoth ? ' is-ready' : ''}`}
            onClick={startMerger}
            title={STORY_COPY.mergeReadyLabel}
          >
            <span className="star-pill-spark" aria-hidden="true">✦</span>
            <span>Unir</span>
          </button>

          <button
            type="button"
            className="hud-icon-btn"
            onClick={togglePause}
            aria-label={isPaused ? 'Reanudar órbita' : 'Pausar órbita'}
            title={isPaused ? 'Reanudar órbita' : 'Pausar órbita'}
          >
            {isPaused ? (
              <svg width="11" height="12" viewBox="0 0 11 12" fill="currentColor" aria-hidden="true">
                <path d="M1.5 1.2L9.8 6L1.5 10.8V1.2Z" />
              </svg>
            ) : (
              <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor" aria-hidden="true">
                <rect x="1.2" y="1.5" width="2.4" height="9" rx="0.6" />
                <rect x="6.4" y="1.5" width="2.4" height="9" rx="0.6" />
              </svg>
            )}
          </button>
        </nav>

        <span className="hud-hint">
          {selectedStarId ? UNIVERSE_META.focusHint : UNIVERSE_META.hint}
        </span>
      </footer>
    </div>
  );
}
