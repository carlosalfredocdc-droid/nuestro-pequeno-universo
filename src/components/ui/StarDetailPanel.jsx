import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AMOR_STAR_DATA, STARS_DATA, STAR_IDS, STORY_COPY } from '../../config/starsData';
import { useUniverseState } from '../../state/useUniverseState';

/**
 * Editorial astronomical detail panel (floating glass card on desktop,
 * responsive translucent bottom sheet on mobile) for Alesita, Carlitos & AMOR.
 */
export default function StarDetailPanel() {
  const {
    selectedStarId,
    storyPhase,
    hasVisitedBoth,
    selectStar,
    clearSelection,
    startMerger,
    openQuestion,
  } = useUniverseState();

  const [displayedId, setDisplayedId] = useState(selectedStarId);
  const panelRef = useRef(null);
  const contentRef = useRef(null);
  const exitTweenRef = useRef(null);
  const contentTweenRef = useRef(null);
  const isFirstOpenRef = useRef(true);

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

  useEffect(() => {
    if (!isPanelOpen || !panelRef.current || !isFirstOpenRef.current) return;
    const tween = gsap.fromTo(
      panelRef.current,
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        delay: 0.12,
        ease: 'power3.out',
      }
    );
    return () => tween.kill();
  }, [isPanelOpen]);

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
        duration: 0.38,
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

  const isAmor = displayedId === 'amor';
  const star = isAmor ? AMOR_STAR_DATA : STARS_DATA[displayedId];
  if (!star) return null;

  const companionId = !isAmor ? STAR_IDS.find((id) => id !== displayedId) : null;
  const companion = companionId ? STARS_DATA[companionId] : null;

  const handleClose = () => {
    if (isAmor && storyPhase === 'amor') {
      openQuestion();
    } else {
      clearSelection();
    }
  };

  return (
    <aside
      ref={panelRef}
      className={`star-panel${isAmor ? ' is-amor' : ''}`}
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
            onClick={handleClose}
            aria-label={isAmor ? 'Continuar' : 'Cerrar panel y volver al sistema'}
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
          {isAmor ? (
            <button
              type="button"
              className="star-action-merge star-action-full"
              onClick={openQuestion}
            >
              {STORY_COPY.amorContinueLabel} →
            </button>
          ) : hasVisitedBoth ? (
            <>
              <button
                type="button"
                className="star-action-primary"
                onClick={clearSelection}
              >
                Volver
              </button>
              <button
                type="button"
                className="star-action-merge"
                onClick={startMerger}
              >
                ✦ {STORY_COPY.mergeButtonLabel} →
              </button>
            </>
          ) : (
            <>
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
            </>
          )}
        </div>
      </div>
    </aside>
  );
}
