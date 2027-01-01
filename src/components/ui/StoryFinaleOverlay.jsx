import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { STORY_COPY, UNIVERSE_META } from '../../config/starsData';
import { useUniverseState } from '../../state/useUniverseState';

/**
 * Choreographed cinematic overlays for the merger caption, the "¿Por un 2027 juntos?"
 * interactive prompt, and the GSAP poetic countdown + grand finale message.
 */
export default function StoryFinaleOverlay() {
  const { storyPhase, accept2027, resetStory } = useUniverseState();
  const [noClicks, setNoClicks] = useState(0);
  const [contemplating, setContemplating] = useState(false);

  const questionRef = useRef(null);
  const line0Ref = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const dividerRef = useRef(null);
  const finalRef = useRef(null);
  const actionsRef = useRef(null);

  // Reset local interactive states whenever story phase changes
  useEffect(() => {
    if (storyPhase !== 'question') setNoClicks(0);
    if (storyPhase !== 'finale') setContemplating(false);
  }, [storyPhase]);

  // Smooth entrance for "¿Por un 2027 juntos?"
  useEffect(() => {
    if (storyPhase !== 'question' || !questionRef.current) return;
    const tween = gsap.fromTo(
      questionRef.current,
      { opacity: 0, y: 20, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 0.85, delay: 0.3, ease: 'power3.out' }
    );
    return () => tween.kill();
  }, [storyPhase]);

  // Choreographed GSAP poetic sequence & grand finale after clicking "Sí"
  useEffect(() => {
    if (storyPhase !== 'finale' || contemplating) return;

    const tl = gsap.timeline({ delay: 0.45 });
    tl.fromTo(
      line0Ref.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 1.05, ease: 'power2.out' }
    )
      .fromTo(
        line1Ref.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 1.05, ease: 'power2.out' },
        '+=0.45'
      )
      .fromTo(
        line2Ref.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 1.1, ease: 'power2.out' },
        '+=0.45'
      )
      .fromTo(
        dividerRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.95, ease: 'power2.inOut' },
        '+=0.65'
      )
      .fromTo(
        finalRef.current,
        { opacity: 0, y: 18, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 1.45, ease: 'power3.out' },
        '-=0.35'
      )
      .fromTo(
        actionsRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.85, ease: 'power2.out' },
        '+=0.4'
      );

    return () => tl.kill();
  }, [storyPhase, contemplating]);

  if (storyPhase === 'merging') {
    return (
      <div className="story-merging-caption" aria-live="polite">
        <span>{UNIVERSE_META.mergingHint}</span>
      </div>
    );
  }

  if (storyPhase === 'question') {
    const nudge =
      noClicks > 0
        ? STORY_COPY.noNudges[(noClicks - 1) % STORY_COPY.noNudges.length]
        : null;
    const noScale = Math.max(0.76, 1 - noClicks * 0.08);
    const noOpacity = Math.max(0.38, 1 - noClicks * 0.2);

    return (
      <div className="story-stage-overlay">
        <section
          ref={questionRef}
          className="story-question-card"
          role="dialog"
          aria-label={STORY_COPY.questionTitle}
        >
          <span className="story-eyebrow">{STORY_COPY.questionEyebrow}</span>
          <h2 className="story-question-title">{STORY_COPY.questionTitle}</h2>

          {nudge && <p className="story-nudge">{nudge}</p>}

          <div className="story-question-actions">
            <button
              type="button"
              className="story-btn-yes"
              onClick={accept2027}
            >
              {STORY_COPY.yesLabel}
            </button>
            <button
              type="button"
              className="story-btn-no"
              onClick={() => setNoClicks((c) => c + 1)}
              style={{ transform: `scale(${noScale})`, opacity: noOpacity }}
            >
              {STORY_COPY.noLabel}
            </button>
          </div>
        </section>
      </div>
    );
  }

  if (storyPhase === 'finale') {
    if (contemplating) {
      return (
        <div className="story-contemplate-bar">
          <button
            type="button"
            className="star-action-primary"
            onClick={() => setContemplating(false)}
          >
            Mostrar mensaje
          </button>
          <button
            type="button"
            className="star-action-secondary"
            onClick={resetStory}
          >
            {STORY_COPY.replayLabel}
          </button>
        </div>
      );
    }

    return (
      <div className="story-stage-overlay is-finale">
        <section className="story-finale-card" aria-live="polite">
          <div className="story-poetic-lines">
            <p ref={line0Ref} className="story-poetic-line">
              {STORY_COPY.poeticLines[0]}
            </p>
            <p ref={line1Ref} className="story-poetic-line">
              {STORY_COPY.poeticLines[1]}
            </p>
            <p ref={line2Ref} className="story-poetic-line">
              {STORY_COPY.poeticLines[2]}
            </p>
          </div>

          <div ref={dividerRef} className="story-finale-divider" aria-hidden="true" />

          <h2 ref={finalRef} className="story-final-message">
            {STORY_COPY.finalMessage}
          </h2>

          <div ref={actionsRef} className="story-finale-actions">
            <button
              type="button"
              className="star-action-primary"
              onClick={() => setContemplating(true)}
            >
              {STORY_COPY.exploreAmorLabel}
            </button>
            <button
              type="button"
              className="star-action-secondary"
              onClick={resetStory}
            >
              {STORY_COPY.replayLabel}
            </button>
          </div>
        </section>
      </div>
    );
  }

  return null;
}
