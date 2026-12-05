// A name in script that "writes itself" left to right (see .write in globals.css).
// Each word is its own box so the script font keeps a gap between first and last name.
export default function ScriptName({ name, className = "", delay }: { name: string; className?: string; delay?: number }) {
  return (
    <span className={`write ${className}`} style={delay !== undefined ? ({ "--d": `${delay}s` } as React.CSSProperties) : undefined}>
      {name.split(/\s+/).map((w, i) => (
        <span key={i} className="word">{w}</span>
      ))}
    </span>
  );
}
