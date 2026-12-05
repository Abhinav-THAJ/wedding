// SVG symbols used across the page. Paths carry pathLength="1" so CSS can "draw" them in.
export default function Ornaments() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <symbol id="flourish" viewBox="0 0 240 30">
        <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
          <path pathLength={1} d="M120 15H86M120 15H154" />
          <path pathLength={1} d="M86 15H6M154 15H234" />
          <path pathLength={1} d="M86 15c8 0 12-7 7-10s-10 3-5 6" />
          <path pathLength={1} d="M86 15c8 0 12 7 7 10s-10-3-5-6" />
          <path pathLength={1} d="M154 15c-8 0-12-7-7-10s10 3 5 6" />
          <path pathLength={1} d="M154 15c-8 0-12 7-7 10s10-3 5-6" />
          <path pathLength={1} d="M108 15l12-8 12 8-12 8z" />
        </g>
        <g fill="currentColor" className="dots">
          <circle cx="120" cy="15" r="2.6" /><circle cx="40" cy="15" r="1.6" /><circle cx="200" cy="15" r="1.6" />
          <circle cx="100" cy="15" r="1.3" /><circle cx="140" cy="15" r="1.3" />
        </g>
      </symbol>
      <symbol id="church" viewBox="0 0 48 48">
        <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
          <path pathLength={1} d="M5 44h38" />
          <path pathLength={1} d="M8 44V30l8-4M40 44V30l-8-4M16 26v18M32 26v18" />
          <path pathLength={1} d="M24 11l-8 9v6h16v-6z" />
          <path pathLength={1} d="M21 44v-7a3 3 0 0 1 6 0v7" />
          <path pathLength={1} d="M24 3v8M20.5 6.5h7" />
          <path pathLength={1} d="M26.2 19.5a2.2 2.2 0 1 1-4.4 0a2.2 2.2 0 1 1 4.4 0" />
        </g>
      </symbol>
      <symbol id="rings" viewBox="0 0 48 48">
        <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
          <path pathLength={1} d="M29 28a11 11 0 1 1-22 0a11 11 0 1 1 22 0" />
          <path pathLength={1} d="M41 28a11 11 0 1 1-22 0a11 11 0 1 1 22 0" />
          <path pathLength={1} d="M27 13l3-5 3 5-3 3z" />
        </g>
      </symbol>
      <symbol id="corner" viewBox="0 0 60 60">
        <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
          <path pathLength={1} d="M3 50V16C3 9 9 3 16 3h34" />
          <path pathLength={1} d="M11 42V20c0-5 4-9 9-9h22" />
          <path pathLength={1} d="M16 3c0 7 6 13 13 13M3 16c7 0 13 6 13 13" />
        </g>
        <circle cx="11" cy="11" r="2.6" fill="currentColor" className="dots" />
      </symbol>
      <symbol id="pin" viewBox="0 0 24 24">
        <g fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" />
        </g>
      </symbol>
      <symbol id="cal" viewBox="0 0 24 24">
        <g fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="3.5" y="5" width="17" height="15.5" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" />
        </g>
      </symbol>
    </svg>
  );
}

export function Icon({ id, className, style }: { id: string; className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} aria-hidden="true">
      <use href={`#${id}`} />
    </svg>
  );
}

export function PanelCorners() {
  return (
    <>
      <Icon id="corner" className="corner c-tl" />
      <Icon id="corner" className="corner c-tr" />
      <Icon id="corner" className="corner c-bl" />
      <Icon id="corner" className="corner c-br" />
    </>
  );
}
