"use client";

import { useEffect, useState } from "react";
import { wedding as W } from "@/lib/wedding";
import Reveal from "./Reveal";
import { Icon } from "./Ornaments";
import { longDate, parseWall, weekday } from "@/lib/dates";

/** Shown only when a WhatsApp number is set in lib/wedding.ts. Opens WhatsApp with the reply written out. */
export default function Rsvp() {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState("1");
  const [note, setNote] = useState("");
  const [error, setError] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => { try { setName(localStorage.getItem("rsvp-name") || ""); } catch {} }, []);

  if (!W.whatsapp) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const n = name.trim();
    if (!n) { setError(true); return; }
    setError(false);
    try { localStorage.setItem("rsvp-name", n); } catch {}
    const lines = [
      `RSVP: ${W.first.name} & ${W.second.name}'s engagement`,
      `Name: ${n}`,
      attending === "yes" ? `Joyfully accepts (${guests} ${guests === "1" ? "guest" : "guests"})` : "Regretfully declines"
    ];
    if (note.trim()) lines.push(`Note: ${note.trim()}`);
    const url = `https://wa.me/${W.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(lines.join("\n"))}`;
    if (!window.open(url, "_blank", "noopener")) location.href = url;
    setSent(true);
  };

  return (
    <section className="sec" id="rsvp" aria-labelledby="rsvpTitle">
      <Reveal className="rsvp-card">
        <p className="pre">Kindly respond</p>
        <h2 className="title dark" id="rsvpTitle">Confirm Attendance</h2>
        <Icon id="flourish" className="flourish draw" />
        <p className="muted">
          For the {W.engagement.name.toLowerCase()} on {weekday(parseWall(W.engagement.date))}, {longDate(parseWall(W.engagement.date))}.
          Your reply goes to {W.whatsappName} on WhatsApp.
        </p>

        <form className="form" onSubmit={submit} noValidate>
          <label htmlFor="fName">Your name</label>
          <input id="fName" autoComplete="name" value={name} aria-invalid={error || undefined} onChange={(e) => setName(e.target.value)} />
          {error && <p className="err">Add your name so the family knows who's replying.</p>}

          <fieldset>
            <legend>Will you join us?</legend>
            <label className="choice"><input type="radio" name="attending" checked={attending === "yes"} onChange={() => setAttending("yes")} /> Joyfully accepts</label>
            <label className="choice"><input type="radio" name="attending" checked={attending === "no"} onChange={() => setAttending("no")} /> Regretfully declines</label>
          </fieldset>

          {attending === "yes" && (
            <>
              <label htmlFor="fGuests">Number of guests, including you</label>
              <select id="fGuests" value={guests} onChange={(e) => setGuests(e.target.value)}>
                {Array.from({ length: Math.max(1, W.maxGuests) }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
              </select>
            </>
          )}

          <label htmlFor="fMsg">A note for the couple <span className="muted">(optional)</span></label>
          <textarea id="fMsg" rows={3} value={note} onChange={(e) => setNote(e.target.value)} />

          <button className="btn solid" type="submit">Send reply on WhatsApp</button>
        </form>
        {sent && <p className="muted sent">WhatsApp opened with your reply. Press send there to deliver it.</p>}
      </Reveal>
    </section>
  );
}
