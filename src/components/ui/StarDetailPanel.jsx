import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { STARS_DATA, STAR_IDS } from '../../config/starsData';
import { useUniverseState } from '../../state/useUniverseState';

/**
 * Editorial astronomical detail panel (floating glass card on desktop,
 * responsive translucent bottom sheet on mobile).
 * All copy, titles, and metrics read straight from src/config/starsData.js.
 */
export default function StarDetailPanel() {
  const { selectedStarId, selectStar, clearSelection } = useUniverseState();
  const [displayedId, setDisplayedId] = useState(selectedStarId);
  const panelRef = useRef(null);
  const contentRef = useRef(null);
  const exitTweenRef = useRef(null);
  const contentTweenRef = useRef(null);
  const isFirstOpenRef = useRef(true);

  // Sync displayedId with smooth exit / crossfade without dependency-cleanup races
  useEffect(() => {
    if (exitTweenRef.current) {
      exitTweenRef.current.kill();
      exitTweenRef.current = null;
    }

    if (!selectedStarId) {
      isFirstOpenRef.current = true;
      if (panelRef.current) {
        exitTweenRef.current = gsap.to(panelRef.current, {
          opacity: 0,
          y: 14,
          duration: 0.28,
          ease: 'power2.in',
          onComplete: () => {
            exitTweenRef.current = null;
            setDisplayedId(null);
          },
        });
      } else {
        setDisplayedId(null);
      }
      return;
    }

    if (!displayedId) {
      isFirstOpenRef.current = true;
      setDisplayedId(selectedStarId);
      return;
    }

    if (displayedId !== selectedStarId) {
      isFirstOpenRef.current = false;
      if (contentRef.current) {
        exitTweenRef.current = gsap.to(contentRef.current, {
          opacity: 0,
          y: 5,
          duration: 0.18,
          ease: 'power2.in',
          onComplete: () => {
            exitTweenRef.current = null;
            setDisplayedId(selectedStarId);
          },
        });
      } else {
        setDisplayedId(selectedStarId);
      }
    }
  }, [selectedStarId, displayedId]);

  const isPanelOpen = Boolean(displayedId);

  // Animate panel entrance whenever it mounts
  useEffect(() => {
    if (!isPanelOpen || !panelRef.current || !isFirstOpenRef.current) return;
    const tween = gsap.fromTo(
      panelRef.current,
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: 0.62,
        delay: 0.1,
        ease: 'power3.out',
      }
    );
    return () => tween.kill();
  }, [isPanelOpen]);

  // Always animate inner content cleanly back to opacity 1 whenever displayedId swaps
  useEffect(() => {
    if (!displayedId || !contentRef.current) return;
    if (contentTweenRef.current) {
      contentTweenRef.current.kill();
    }
    contentTweenRef.current = gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 7 },
      {
        opacity: 1,
        y: 0,
        duration: 0.36,
        ease: 'power2.out',
        clearProps: 'transform',
      }
    );
    return () => {
      if (contentTweenRef.current) {
        contentTweenRef.current.kill();
        contentTweenRef.current = null;
      }
    };
  }, [displayedId]);

  useEffect(() => {
    return () => {
      if (exitTweenRef.current) exitTweenRef.current.kill();
      if (contentTweenRef.current) contentTweenRef.current.kill();
    };
  }, []);

  if (!displayedId) return null;

  const star = STARS_DATA[displayedId];
  const companionId = STAR_IDS.find((id) => id !== displayedId);
  const companion = STARS_DATA[companionId];

  return (
    <aside
      ref={panelRef}
      className="star-panel"
      role="dialog"
      aria-label={`Detalles de ${star.name}`}
      style={{
        '--accent-color': star.visual.coronaColor,
        '--accent-soft': star.visual.surfaceColor,
      }}
    >
      <div className="star-panel-handle" aria-hidden="true" />

      <div ref={contentRef} className="star-panel-content">
        <div className="star-panel-top">
          <div className="star-panel-badge">
            <span className="star-panel-dot" aria-hidden="true" />
            <span className="star-panel-eyebrow">{star.classification}</span>
          </div>

          <button
            type="button"
            className="star-panel-close"
            onClick={clearSelection}
            aria-label="Cerrar panel y volver al sistema"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M4 4l8 8M12 4l-8 8"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <h2 className="star-panel-title">{star.name}</h2>
        <p className="star-panel-tagline">{star.tagline}</p>

        <div className="star-panel-divider" aria-hidden="true" />

        <p className="star-panel-description">{star.description}</p>

        <dl className="star-panel-metrics">
          {star.metrics.map((metric) => (
            <div key={metric.label} className="star-metric-item">
              <dt className="star-metric-label">{metric.label}</dt>
              <dd className="star-metric-value">{metric.value}</dd>
            </div>
          ))}
        </dl>

        <div className="star-panel-actions">
          <button
            type="button"
            className="star-action-primary"
            onClick={clearSelection}
          >
            Volver al sistema
          </button>

          {companion && (
            <button
              type="button"
              className="star-action-secondary"
              onClick={() => selectStar(companion.id)}
              style={{ '--companion-dot': companion.visual.coronaColor }}
            >
              <span className="star-action-dot" aria-hidden="true" />
              {companion.shortName} →
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
