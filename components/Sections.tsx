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
        <Heading pre="Counting down to the big day" title="Save the Date" id="cdTitle" />
        <Countdown />
        <MonthCalendar />
      </Reveal>
    </section>
  );
}

export function Marriage() {
  const M = W.marriage;
  const wed = parseWall(M.date);
  return (
    <section className="sec" id="ceremony" aria-labelledby="cerTitle">
      <Reveal>
        <Heading pre="Holy Matrimony" title="The Marriage" dark id="cerTitle" />
        <div className="families">
          {W.families.map((f, i) => (
            <div className="family" key={f.side} style={{ "--i": i } as React.CSSProperties}>
              <p className="fam-side">{f.side}</p>
              {f.names.map((n) => <p className="fam-name" key={n}>{n}</p>)}
              <p className="fam-home">{f.home}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className="couple-block">
        <p className="announce">request the honour of your presence with family at the marriage of their children</p>
        <p className="couple-line">
          <ScriptName name={W.firstFull} className="nm" />
          <span className="amp">&amp;</span>
          <ScriptName name={W.secondFull} className="nm second" />
        </p>
      </Reveal>

      <Reveal className="ticket">
        <p className="ticket-top">{weekday(wed)}</p>
        <p className="ticket-main">
          <span className="bd-month">{monthName(wed)}</span>
          <CountUp to={wed.d} className="bd-num" />
          <span className="bd-year">{wed.y}</span>
        </p>
        <p className="ticket-time">at {time12(wed)}</p>
        <div className="ticket-venue">
          <Icon id="church" className="icon-church draw" />
          <p className="venue">{M.venue}</p>
          <p className="place">{M.place}</p>
        </div>
        <CalendarButtons />
      </Reveal>

      <Reveal className="map-wrap">
        <MapEmbed query={M.mapEmbedQuery} title={`Map to ${M.venue}`} />
      </Reveal>
    </section>
  );
}

export function Engagement() {
  const E = W.engagement;
  const eng = parseWall(E.date);
  return (
    <section className="panel slim" id="engagement" aria-labelledby="engTitle">
      <Reveal className="panel-in">
        <PanelCorners />
        <Icon id="rings" className="icon-rings draw" />
        <h2 className="title small" id="engTitle">{E.name}</h2>
        <p className="eng-date">{weekday(eng)}, {longDate(eng)}</p>
        <p className="eng-time">at {time12(eng)}</p>
        <p className="eng-venue">{E.venue}, {E.place}</p>
        <div className="actions">
          <a className="btn light" href={E.maps} target="_blank" rel="noopener"><Icon id="pin" />Directions</a>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  const wed = parseWall(W.marriage.date);
  return (
    <footer className="foot">
      <img className="fl fl-foot-l" src={asset("/assets/floral-bl.webp")} alt="" width={480} height={424} loading="lazy" />
      <img className="fl fl-foot-r" src={asset("/assets/floral-bl.webp")} alt="" width={480} height={424} loading="lazy" />
      <Reveal className="foot-text">
        <Icon id="flourish" className="flourish draw" />
        <p className="foot-pre">With best wishes from</p>
        <p className="foot-wishes">{W.bestWishes}</p>
        <p className="foot-names">
          <ScriptName name={W.first} />
          <span className="amp">&amp;</span>
          <ScriptName name={W.second} className="second" />
        </p>
        <p className="foot-date">{pad2(wed.d)} · {pad2(wed.m)} · {wed.y}</p>
        {W.phone && (
          <p className="foot-phone">Call <a href={`tel:${W.phone.replace(/[^\d+]/g, "")}`}>{W.phone}</a></p>
        )}
      </Reveal>
    </footer>
  );
}
