import { wedding as W, parentsLine, type WeddingEvent } from "@/lib/wedding";
import { asset, longDate, parseWall, time12, weekday } from "@/lib/dates";
import Petals from "./Petals";
import ScriptName from "./ScriptName";
import { Icon } from "./Ornaments";

const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

function EventBox({ ev, icon, highlight, delay }: { ev: WeddingEvent; icon: string; highlight?: boolean; delay: number }) {
  const w = parseWall(ev.date);
  return (
    <div className={`evbox a-frame${highlight ? " hi" : ""}`} style={d(delay)}>
      <Icon id={icon} className="ev-icon" />
      <p className="ev-name">{ev.name}</p>
      <p className="ev-date">{longDate(w)}</p>
      <p className="ev-day">{weekday(w)}, {time12(w)}</p>
      <p className="ev-venue">{ev.venue}, {ev.place}</p>
    </div>
  );
}

// The printed card. It animates with CSS alone (see "Hero entrance" in globals.css). The church intro
// (Intro.tsx) holds it paused until the names have flown onto it, so the times below count from then:
// names, "with", roses bloom, verse, invitation, both families (each above its name),
// the engagement box, a one-line mention of the wedding, the couple walking in, best wishes.
export default function Hero() {
  const A = W.first;
  const B = W.second;
  return (
    <header className="hero">
      <Petals />
      <img className="fl fl-tl" src={asset("/assets/floral-tl.webp")} alt="" width={362} height={348} />
      <img className="fl fl-tr" src={asset("/assets/floral-tr.webp")} alt="" width={276} height={335} />
      <img className="fl fl-bl" src={asset("/assets/floral-bl.webp")} alt="" width={480} height={424} />

      <div className="hero-text">
        <p className="verse a-blur" style={d(0.7)}>
          <span>{W.verse}</span>
          <span className="verse-ref">– {W.verseRef} –</span>
        </p>
        <p className="invite a-up" style={d(1.0)}>{W.invite}</p>

        <p className="parents a-up" style={d(1.25)}>
          {parentsLine(A)}
          <br />
          <span className="home">{A.home}</span>
        </p>

        <h1 className="names">
          <ScriptName name={A.full} className="nm" delay={0.05} />
          <span className="with a-pop" style={d(0.3)}>with</span>
          <span className="parents a-up" style={d(1.45)}>
            {parentsLine(B)}
            <br />
            <span className="home">{B.home}</span>
          </span>
          <ScriptName name={B.full} className="nm" delay={0.4} />
        </h1>
      </div>

      <div className="hero-foot">
        <div className="hero-left">
          <EventBox ev={W.engagement} icon="rings" highlight delay={1.9} />
          <p className="ev-also a-up" style={d(2.25)}>
            {W.wedding.name} on {longDate(parseWall(W.wedding.date))}
            <br />
            {W.wedding.venue}, {W.wedding.place}
          </p>
          <p className="wishes a-up" style={d(2.7)}>
            With best wishes from {W.bestWishes}
          </p>
        </div>
        <img
          className="couple a-walk"
          style={d(2.0)}
          src={asset("/assets/couple.webp")}
          alt="Illustration of the bride and groom walking hand in hand"
          width={386}
          height={702}
        />
      </div>

      <a className="scroll-cue a-up" style={d(3.1)} href="#countdown" aria-label="Scroll to the details">
        <span />
      </a>
    </header>
  );
}
