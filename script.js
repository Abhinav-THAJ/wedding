{
  const W = window.WEDDING || {};
  const $ = (id) => document.getElementById(id);
  const text = (id, v) => { const el = $(id); if (el) el.textContent = v ?? ""; };
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const M = W.marriage || {};
  const E = W.engagement || {};
  const wed = new Date(M.date);          // written as the venue's wall-clock time
  const eng = E.date ? new Date(E.date) : null;
  const hasWed = !isNaN(wed);

  const ordinal = (n) => n + (n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th");
  const monthName = (d) => d.toLocaleDateString("en-GB", { month: "long" });
  const weekday = (d) => d.toLocaleDateString("en-GB", { weekday: "long" });
  const longDate = (d) => `${ordinal(d.getDate())} ${monthName(d)} ${d.getFullYear()}`;
  const time12 = (d, sep = ":") => {
    const h = d.getHours(), m = d.getMinutes();
    return `${h % 12 || 12}${sep}${String(m).padStart(2, "0")}`;
  };
  const ampm = (d) => (d.getHours() < 12 ? "am" : "pm");

  /* ---------- 1. Card ---------- */
  text("verse", W.verse);
  text("verseRef", W.verseRef ? `– ${W.verseRef}` : "");
  text("hosts", W.hosts);
  text("hostsHome", W.hostsHome);
  text("invite", W.invite);
  text("nameOne", W.groomFull);
  text("nameTwo", W.brideFull);
  text("brideParents", W.brideParents);
  text("brideHome", W.brideHome);
  text("heroWishes", W.bestWishes);

  if (hasWed) {
    text("heroDate", `${longDate(wed)} | ${weekday(wed)}`);
    text("heroTime", `Time: ${time12(wed, ".")} ${ampm(wed)}`);
    text("heroVenue", [M.venue, M.place].filter(Boolean).join(", "));
  }
  if (eng && !isNaN(eng)) {
    const past = Date.now() > eng.getTime();
    text("engLine", `Engagement ${past ? "was" : "is"} on ${longDate(eng)}`);
    text("engVenue", [E.venue, E.place].filter(Boolean).join(", "));
  } else {
    document.querySelector(".eng-line").hidden = true;
  }

  /* ---------- 2. Countdown ---------- */
  const pad2 = (n) => String(n).padStart(2, "0");
  const tick = () => {
    const ms = wed - Date.now();
    if (ms <= 0) {
      $("timer").hidden = true;
      const done = $("timerDone");
      done.hidden = false;
      done.textContent = Date.now() - wed < 86400000 ? "Today is the day!" : `Married on ${longDate(wed)}. Thank you for celebrating with us.`;
      return false;
    }
    const s = Math.floor(ms / 1000);
    text("tDays", Math.floor(s / 86400));
    text("tHours", pad2(Math.floor(s / 3600) % 24));
    text("tMins", pad2(Math.floor(s / 60) % 60));
    text("tSecs", pad2(s % 60));
    return true;
  };
  if (hasWed && tick()) {
    const timerId = setInterval(() => { if (!tick()) clearInterval(timerId); }, 1000);
  }

  // Month calendar with the celebrations marked (Monday first)
  if (hasWed) {
    const y = wed.getFullYear(), m = wed.getMonth();
    text("calMonth", `${monthName(wed)} ${y}`);
    const marks = {};
    marks[wed.getDate()] = "wed";
    if (eng && eng.getFullYear() === y && eng.getMonth() === m) marks[eng.getDate()] = "eng";
    const first = (new Date(y, m, 1).getDay() + 6) % 7;
    const days = new Date(y, m + 1, 0).getDate();
    const heads = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => `<span class="cal-h">${d}</span>`).join("");
    let cells = "";
    for (let i = 0; i < first; i++) cells += `<span></span>`;
    for (let d = 1; d <= days; d++) {
      const k = marks[d];
      const label = k === "wed" ? ` aria-label="${d}, ${esc(M.name)}"` : k === "eng" ? ` aria-label="${d}, ${esc(E.name)}"` : "";
      cells += `<span class="cal-d${k ? " " + k : ""}"${label}>${d}</span>`;
    }
    $("calGrid").innerHTML = heads + cells;
    $("calKey").innerHTML =
      `<li><i class="key wed"></i>${esc(M.name)}, ${esc(weekday(wed))} ${wed.getDate()}</li>` +
      (marks[eng?.getDate()] === "eng" ? `<li><i class="key eng"></i>${esc(E.name)}, ${esc(weekday(eng))} ${eng.getDate()}</li>` : "");
  }

  /* ---------- 3. Ceremony ---------- */
  $("families").innerHTML = (W.families || []).map((f) => `
    <div class="family">
      <p class="fam-side">${esc(f.side)}</p>
      ${(f.names || []).map((n) => `<p class="fam-name">${esc(n)}</p>`).join("")}
      <p class="fam-home">${esc(f.home)}</p>
    </div>`).join("");

  text("cerOne", W.groomFull);
  text("cerTwo", W.brideFull);
  if (hasWed) {
    text("bdTime", `At ${time12(wed)} ${ampm(wed).toUpperCase()}`);
    text("bdDay", weekday(wed));
    text("bdNum", wed.getDate());
    $("bdMonth").innerHTML = `${esc(monthName(wed))}<br>${wed.getFullYear()}`;
  }
  text("cerVenue", M.venue);
  text("cerPlace", M.place);

  const mapsBtn = $("cerMaps");
  if (M.maps) mapsBtn.href = M.maps; else mapsBtn.hidden = true;

  const stamp = (d) => `${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}T${pad2(d.getHours())}${pad2(d.getMinutes())}00`;
  const wedEnd = new Date(wed.getTime() + (M.durationHours || 3) * 3600000);
  const title = `Marriage of ${W.groomFull} & ${W.brideFull}`;
  const where = [M.venue, M.place].filter(Boolean).join(", ");
  if (hasWed) {
    const p = new URLSearchParams({ action: "TEMPLATE", text: title, dates: `${stamp(wed)}/${stamp(wedEnd)}`, location: where });
    if (W.timezone) p.set("ctz", W.timezone);
    $("cerCal").href = "https://calendar.google.com/calendar/render?" + p.toString();
  } else $("cerCal").hidden = true;

  $("icsBtn").addEventListener("click", () => {
    const tz = W.timezone ? `;TZID=${W.timezone}` : "";
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//wedding-invitation//EN", "BEGIN:VEVENT",
      `UID:${stamp(wed)}-marriage@invitation`, `DTSTAMP:${stamp(new Date())}`,
      `DTSTART${tz}:${stamp(wed)}`, `DTEND${tz}:${stamp(wedEnd)}`,
      `SUMMARY:${title}`, `LOCATION:${where.replace(/,/g, "\\,")}`,
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "jose-vibina-wedding.ics" });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  });

  // Map loads only when it scrolls near, to keep the first screen fast
  if (M.mapEmbedQuery) {
    const wrap = $("mapWrap");
    const load = () => {
      wrap.innerHTML = `<iframe title="Map to ${esc(M.venue)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
        src="https://maps.google.com/maps?q=${encodeURIComponent(M.mapEmbedQuery)}&z=15&output=embed"></iframe>`;
    };
    if ("IntersectionObserver" in window) {
      const mapObserver = new IntersectionObserver((ents) => {
        if (ents.some((e) => e.isIntersecting)) { load(); mapObserver.disconnect(); }
      }, { rootMargin: "400px" });
      mapObserver.observe(wrap);
    } else load();
  } else $("mapWrap").hidden = true;

  // Engagement chip
  const chip = $("engChip");
  if (eng && !isNaN(eng)) {
    text("chipTitle", E.name);
    $("chipSub").innerHTML =
      `${esc(eng.toLocaleDateString("en-GB", { weekday: "short" }))}, ${esc(longDate(eng))}, ${esc(time12(eng))} ${ampm(eng)}<br>` +
      esc([E.venue, E.place].filter(Boolean).join(", "));
    if (E.maps) chip.href = E.maps; else chip.removeAttribute("href");
  } else chip.hidden = true;

  /* ---------- 4. RSVP ---------- */
  if (W.whatsapp) {
    $("rsvp").hidden = false;
    text("rsvpTo", W.whatsappName || "the family");
    $("fGuests").innerHTML = Array.from({ length: Math.max(1, W.maxGuests || 4) }, (_, i) => `<option value="${i + 1}">${i + 1}</option>`).join("");

    const form = $("rsvpForm");
    const nameIn = $("fName");
    try { nameIn.value = localStorage.getItem("rsvp-name") || ""; } catch {}
    const sync = () => { $("guestsRow").hidden = form.attending.value !== "yes"; };
    form.addEventListener("change", sync);
    sync();

    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const name = nameIn.value.trim();
      $("nameErr").hidden = !!name;
      nameIn.toggleAttribute("aria-invalid", !name);
      if (!name) { nameIn.focus(); return; }
      try { localStorage.setItem("rsvp-name", name); } catch {}

      const yes = form.attending.value === "yes";
      const lines = [
        `RSVP: ${W.groom} & ${W.bride}'s wedding`,
        `Name: ${name}`,
        yes ? `Joyfully accepts (${$("fGuests").value} ${$("fGuests").value === "1" ? "guest" : "guests"})` : "Regretfully declines"
      ];
      const note = $("fMsg").value.trim();
      if (note) lines.push(`Note: ${note}`);
      const url = `https://wa.me/${String(W.whatsapp).replace(/\D/g, "")}?text=${encodeURIComponent(lines.join("\n"))}`;
      window.open(url, "_blank", "noopener") || (location.href = url);
      $("sentNote").hidden = false;
    });
  }

  /* ---------- 5. Close ---------- */
  text("footWishes", W.bestWishes);
  text("footNames", `${W.groom} & ${W.bride}`);
  if (hasWed) text("footDate", `${pad2(wed.getDate())} · ${pad2(wed.getMonth() + 1)} · ${wed.getFullYear()}`);
  if (W.phone) {
    $("footPhone").hidden = false;
    const a = $("phoneLink");
    a.textContent = W.phone;
    a.href = "tel:" + W.phone.replace(/[^\d+]/g, "");
  }
}
