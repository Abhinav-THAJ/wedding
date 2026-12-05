import { wedding as W } from "@/lib/wedding";
import { asset, longDate, monthName, pad2, parseWall, time12, weekday } from "@/lib/dates";
import Reveal from "./Reveal";
import Countdown from "./Countdown";
import MonthCalendar from "./MonthCalendar";
import CountUp from "./CountUp";
import CalendarButtons from "./CalendarButtons";
import MapEmbed from "./MapEmbed";
import ScriptName from "./ScriptName";
import { Icon, PanelCorners } from "./Ornaments";

function Heading({ pre, title, dark, small, id }: { pre?: string; title: string; dark?: boolean; small?: boolean; id: string }) {
  return (
    <>
      {pre && <p className="pre">{pre}</p>}
      <h2 className={`title${dark ? " dark" : ""}${small ? " small" : ""}`} id={id}>{title}</h2>
      <Icon id="flourish" className="flourish draw" />
    </>
  );
}

export function SaveTheDate() {
  return (
    <section className="panel" id="countdown" aria-labelledby="cdTitle">
      <Reveal className="panel-in">
        <PanelCorners />
        <Heading pre={`Counting down to the ${W.engagement.name.toLowerCase()}`} title="Save the Date" id="cdTitle" />
        <Countdown />
        <MonthCalendar />
      </Reveal>
    </section>
  );
}

/** The highlighted event: families, both names, the date ticket, calendar buttons and a map. */
export function Engagement() {
  const E = W.engagement;
  const eng = parseWall(E.date);
  const people = [W.first, W.second];
  return (
    <section className="sec" id="engagement" aria-labelledby="engTitle">
      <Reveal>
        <Heading pre="Join us for the" title={E.name} dark id="engTitle" />
        <div className="families">
          {people.map((p, i) => (
            <div className="family" key={p.side} style={{ "--i": i } as React.CSSProperties}>
              <p className="fam-side">{p.side}</p>
              {p.parents.map((n) => <p className="fam-name" key={n}>{n}</p>)}
              <p className="fam-home">{p.home}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className="couple-block">
        <p className="announce">With the blessings of God and our families, we invite you to the engagement of</p>
        <p className="couple-line">
          <ScriptName name={W.first.full} className="nm" />
          <span className="amp">&amp;</span>
          <ScriptName name={W.second.full} className="nm second" />
        </p>
      </Reveal>

      <Reveal className="ticket">
        <p className="ticket-top">{weekday(eng)}</p>
        <p className="ticket-main">
          <span className="bd-month">{monthName(eng)}</span>
          <CountUp to={eng.d} className="bd-num" />
          <span className="bd-year">{eng.y}</span>
        </p>
        <p className="ticket-time">at {time12(eng)}</p>
        <div className="ticket-venue">
          <Icon id="rings" className="ticket-icon draw" />
          <p className="venue">{E.venue}</p>
          <p className="place">{E.place}</p>
        </div>
        <CalendarButtons ev={E} />
      </Reveal>

      <Reveal className="map-wrap">
        <MapEmbed query={E.mapEmbedQuery} title={`Map to ${E.venue}`} />
      </Reveal>
    </section>
  );
}

export function Wedding() {
  const M = W.wedding;
  const wed = parseWall(M.date);
  return (
    <section className="panel slim" id="wedding" aria-labelledby="wedTitle">
      <Reveal className="panel-in">
        <PanelCorners />
        <Icon id="church" className="slim-icon draw" />
        <p className="pre">Followed by the</p>
        <h2 className="title small" id="wedTitle">{M.name}</h2>
        <p className="slim-date">{weekday(wed)}, {longDate(wed)}</p>
        <p className="slim-time">at {time12(wed)}</p>
        <p className="slim-venue">{M.venue}, {M.place}</p>
        <div className="actions">
          <a className="btn light" href={M.maps} target="_blank" rel="noopener"><Icon id="pin" />Directions</a>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  const eng = parseWall(W.engagement.date);
  return (
    <footer className="foot">
      <img className="fl fl-foot-l" src={asset("/assets/floral-bl.webp")} alt="" width={480} height={424} loading="lazy" />
      <img className="fl fl-foot-r" src={asset("/assets/floral-bl.webp")} alt="" width={480} height={424} loading="lazy" />
      <Reveal className="foot-text">
        <Icon id="flourish" className="flourish draw" />
        <p className="foot-pre">With best wishes from</p>
        <p className="foot-wishes">{W.bestWishes}</p>
        <p className="foot-names">
          <ScriptName name={W.first.name} />
          <span className="amp">&amp;</span>
          <ScriptName name={W.second.name} className="second" />
        </p>
        <p className="foot-date">{pad2(eng.d)} · {pad2(eng.m)} · {eng.y}</p>
        {W.phone && (
          <p className="foot-phone">Call <a href={`tel:${W.phone.replace(/[^\d+]/g, "")}`}>{W.phone}</a></p>
        )}
      </Reveal>
    </footer>
  );
}
