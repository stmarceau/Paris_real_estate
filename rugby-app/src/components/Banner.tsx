import { useId } from 'react';

/**
 * Site banner, from the "Bannière du site" artboard of the Logo Rugby Nations design canvas:
 * navy ground, emblem (rugby ball between the posts in front of a globe), "Rugby Nations"
 * wordmark in Barlow Condensed with a gold accent, green rule, tagline, and a slice of pitch.
 */
const NAVY = '#0E2A47';
const GLOBE = '#163A5F';
const GREEN = '#2FA36B';
const GOLD = '#E0A526';

/** The emblem on its own, reused small in the navigation bar. */
export function Emblem({ size, title }: { size: number; title?: string }) {
  const clip = `globe-${useId().replace(/:/g, '')}`;
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <defs>
        <clipPath id={clip}>
          <circle cx="100" cy="100" r="86" />
        </clipPath>
      </defs>
      <circle cx="100" cy="100" r="95" fill="none" stroke={GREEN} strokeWidth="7" />
      <circle cx="100" cy="100" r="86" fill={GLOBE} />
      <g clipPath={`url(#${clip})`} fill="none" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1.6">
        <ellipse cx="100" cy="100" rx="38" ry="86" />
        <ellipse cx="100" cy="100" rx="70" ry="86" />
        <line x1="100" y1="10" x2="100" y2="190" />
        <line x1="10" y1="62" x2="190" y2="62" />
        <line x1="10" y1="100" x2="190" y2="100" />
        <line x1="10" y1="138" x2="190" y2="138" />
      </g>
      <g clipPath={`url(#${clip})`} stroke={GOLD} strokeWidth="6" strokeLinecap="round">
        <line x1="66" y1="44" x2="66" y2="190" />
        <line x1="134" y1="44" x2="134" y2="190" />
        <line x1="66" y1="128" x2="134" y2="128" />
      </g>
      <g transform="translate(100 96) rotate(-35)">
        <ellipse cx="0" cy="0" rx="50" ry="29" fill="#FFFFFF" stroke={NAVY} strokeWidth="3.5" />
        <path d="M -36 -19 Q -26 0 -36 19" fill="none" stroke={NAVY} strokeWidth="2.5" />
        <path d="M 36 -19 Q 26 0 36 19" fill="none" stroke={NAVY} strokeWidth="2.5" />
        <line x1="-18" y1="0" x2="18" y2="0" stroke={NAVY} strokeWidth="2.5" />
        <g stroke={NAVY} strokeWidth="2.2" strokeLinecap="round">
          <line x1="-12" y1="-5" x2="-12" y2="5" />
          <line x1="-4" y1="-5" x2="-4" y2="5" />
          <line x1="4" y1="-5" x2="4" y2="5" />
          <line x1="12" y1="-5" x2="12" y2="5" />
        </g>
      </g>
    </svg>
  );
}

export function Banner() {
  return (
    <section className="banner" aria-label="RugbyNations">
      <div className="banner-main">
        <span className="banner-emblem">
          <Emblem size={216} title="RugbyNations emblem: a rugby ball between the posts in front of a globe" />
        </span>
        <div className="banner-text">
          <p className="banner-wordmark">
            Rugby<span className="banner-accent">Nations</span>
          </p>
          <span className="banner-rule" aria-hidden="true" />
          <p className="banner-tagline">The clash of nations</p>
        </div>
      </div>
      <div className="banner-pitch" aria-hidden="true">
        <svg viewBox="0 0 440 360" preserveAspectRatio="xMinYMid slice">
          <g fill="none" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="3">
            <line x1="120" y1="0" x2="120" y2="360" />
            <line x1="400" y1="0" x2="400" y2="360" />
          </g>
          <g stroke={GOLD} strokeWidth="10" strokeLinecap="round">
            <line x1="215" y1="40" x2="215" y2="360" />
            <line x1="335" y1="40" x2="335" y2="360" />
            <line x1="215" y1="235" x2="335" y2="235" />
          </g>
        </svg>
      </div>
    </section>
  );
}

/**
 * The banner's rugby ball on its own, drawn at emoji size: white ball, navy outline, seams and
 * lacing, tilted like in the emblem. Used instead of the 🏉 emoji.
 */
export function BallIcon({ size = 24, title }: { size?: number; title?: string }) {
  return (
    <svg
      className="ball-icon"
      width={size}
      height={size}
      viewBox="-60 -60 120 120"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <g transform="rotate(-35)">
        <ellipse cx="0" cy="0" rx="52" ry="31" fill="#FFFFFF" stroke={NAVY} strokeWidth="6" />
        <path d="M -37 -20 Q -27 0 -37 20" fill="none" stroke={NAVY} strokeWidth="4.5" strokeLinecap="round" />
        <path d="M 37 -20 Q 27 0 37 20" fill="none" stroke={NAVY} strokeWidth="4.5" strokeLinecap="round" />
        <line x1="-19" y1="0" x2="19" y2="0" stroke={NAVY} strokeWidth="4.5" strokeLinecap="round" />
        <g stroke={NAVY} strokeWidth="4" strokeLinecap="round">
          <line x1="-12" y1="-7" x2="-12" y2="7" />
          <line x1="-4" y1="-7" x2="-4" y2="7" />
          <line x1="4" y1="-7" x2="4" y2="7" />
          <line x1="12" y1="-7" x2="12" y2="7" />
        </g>
      </g>
    </svg>
  );
}
