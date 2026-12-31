import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { UNIVERSE_META } from '../../config/starsData';

/**
 * Minimalist astronomical HUD overlay.
 * Appears with a soft editorial fade alongside the camera intro glide.
 */
export default function HudOverlay() {
  const headerRef = useRef(null);
  const footerRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.45 });
    tl.fromTo(
      headerRef.current,
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 1.5, ease: 'power2.out' }
    ).fromTo(
      footerRef.current,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'power2.out' },
      '-=0.8'
    );
    return () => tl.kill();
  }, []);

  return (
    <div className="hud-overlay" aria-label="Interfaz astronómica">
      <header ref={headerRef} className="hud-header">
        <span className="hud-eyebrow">{UNIVERSE_META.subtitle}</span>
        <h1 className="hud-title">{UNIVERSE_META.title}</h1>
      </header>

      <footer ref={footerRef} className="hud-footer">
        <span className="hud-hint">{UNIVERSE_META.hint}</span>
      </footer>
    </div>
  );
}
