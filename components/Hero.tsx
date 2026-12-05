import { wedding as W } from "@/lib/wedding";
import { asset, longDate, parseWall, time12, weekday } from "@/lib/dates";
import Petals from "./Petals";
import ScriptName from "./ScriptName";
import EngagementLine from "./EngagementLine";

// The printed card. Everything here animates on load with CSS alone (see "Hero entrance" in globals.css),
// in this order: roses bloom, verse, hosts, invitation, names written one after the other,
// bride's parents, date box frame, the couple walking in, engagement line, best wishes.
export default function Hero() {
  const wed = parseWall(W.marriage.date);
  return (
    <header className="hero">
      <Petals />
      <img className="fl fl-tl" src={asset("/assets/floral-tl.webp")} alt="" width={362} height={348} />
      <img className="fl fl-tr" src={asset("/assets/floral-tr.webp")} alt="" width={276} height={335} />
      <img className="fl fl-bl" src={asset("/assets/floral-bl.webp")} alt="" width={480} height={424} />

      <div className="hero-text">
        <p className="verse a-blur" style={{ "--d": "0.5s" } as React.CSSProperties}>
          <span>{W.verse}</span>
          <span className="verse-ref">– {W.verseRef}</span>
        </p>
        <p className="hosts a-track" style={{ "--d": "0.9s" } as React.CSSProperties}>{W.hosts}</p>
        <p className="hosts-home a-up" style={{ "--d": "1.15s" } as React.CSSProperties}>{W.hostsHome}</p>
        <p className="invite a-up" style={{ "--d": "1.35s" } as React.CSSProperties}>{W.invite}</p>

        <h1 className="names">
          <ScriptName name={W.firstFull} className="nm" delay={1.7} />
          <span className="with a-pop" style={{ "--d": "3.05s" } as React.CSSProperties}>with</span>
          <ScriptName name={W.secondFull} className="nm" delay={3.25} />
        </h1>

        <p className="second-parents a-up" style={{ "--d": "4.5s" } as React.CSSProperties}>
          {W.secondParents}
          <br />
          {W.secondHome}
        </p>
      </div>

      <div className="hero-foot">
        <div className="hero-left">
          <div className="datebox a-frame" style={{ "--d": "4.8s" } as React.CSSProperties}>
            <p className="datebox-date">
              <span>{longDate(wed)}</span>
              <span className="bar"> | </span>
              <span>{weekday(wed)}</span>
            </p>
            <p className="datebox-time">Time: {time12(wed)}</p>
            <p className="datebox-venue">{W.marriage.venue}, {W.marriage.place}</p>
          </div>
          <EngagementLine />
          <p className="wishes a-up" style={{ "--d": "5.6s" } as React.CSSProperties}>
            With best wishes from {W.bestWishes}
          </p>
        </div>
        <img
          className="couple a-walk"
          style={{ "--d": "4.7s" } as React.CSSProperties}
          src={asset("/assets/couple.webp")}
          alt="Illustration of the bride and groom walking hand in hand"
          width={386}
          height={702}
        />
      </div>

      <a className="scroll-cue a-up" style={{ "--d": "6s" } as React.CSSProperties} href="#countdown" aria-label="Scroll to the details">
        <span />
      </a>
    </header>
  );
}
