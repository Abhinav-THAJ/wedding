{
  const W = window.WEDDING || {};
  const $ = (id) => document.getElementById(id);
  const text = (id, v) => { const el = $(id); if (el) el.textContent = v ?? ""; };
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const M = W.marriage || {};
  const E = W.engagement || {};
  const wed = new Date(M.date);          // written as the venue's wall-clock time
  const eng = E.date ? new Date(E.date) : null;
  const hasWed = !isNaN(wed);
  const hasEng = eng && !isNaN(eng);

  const ordinal = (n) => n + (n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th");
  const monthName = (d) => d.toLocaleDateString("en-GB", { month: "long" });
  const weekday = (d) => d.toLocaleDateString("en-GB", { weekday: "long" });
  const longDate = (d) => `${ordinal(d.getDate())} ${monthName(d)} ${d.getFullYear()}`;
  const time12 = (d, sep = ":") => `${d.getHours() % 12 || 12}${sep}${String(d.getMinutes()).padStart(2, "0")}`;
  const ampm = (d) => (d.getHours() < 12 ? "am" : "pm");
  const pad2 = (n) => String(n).padStart(2, "0");
  // Script fonts run first and last names together; wrap each word so it keeps its gap
  const nameHTML = (s) => String(s || "").split(/\s+/).map((w) => `<span>${esc(w)}</span>`).join(" ");

  /* ---------- 1. Card ---------- */
  text("verse", W.verse);
  text("verseRef", W.verseRef ? `– ${W.verseRef}` : "");
  text("hosts", W.hosts);
  text("hostsHome", W.hostsHome);
  text("invite", W.invite);
  $("nameOne").innerHTML = nameHTML(W.groomFull);
  $("nameTwo").innerHTML = nameHTML(W.brideFull);
  text("brideParents", W.brideParents);
  text("brideHome", W.brideHome);
  text("heroWishes", W.bestWishes);

  if (hasWed) {
    $("heroDate").innerHTML = `<span>${esc(longDate(wed))}</span><span class="bar"> | </span><span>${esc(weekday(wed))}</span>`;
    text("heroTime", `Time: ${time12(wed, ".")} ${ampm(wed)}`);
    text("heroVenue", [M.venue, M.place].filter(Boolean).join(", "));
  }
  if (hasEng) {
    text("engLine", `Engagement ${Date.now() > eng.getTime() ? "was" : "is"} on ${longDate(eng)}`);
    text("engVenue", [E.venue, E.place].filter(Boolean).join(", "));
  } else document.querySelector(".eng-line").hidden = true;

  // Falling petals over the card
  if (!reduce) {
    const n = innerWidth < 600 ? 10 : 16;
    $("petals").innerHTML = Array.from({ length: n }, (_, i) => {
      const left = Math.round(Math.random() * 100);
      const size = 9 + Math.round(Math.random() * 9);
      const dur = 9 + Math.random() * 9;
      const delay = -Math.random() * dur;
      const drift = Math.round(Math.random() * 80 - 40);
      return `<i style="left:${left}%;width:${size}px;height:${Math.round(size * 0.75)}px;animation-duration:${dur.toFixed(1)}s;animation-delay:${delay.toFixed(1)}s;--drift:${drift}px"></i>`;
    }).join("");
  }

  /* ---------- 2. Countdown ---------- */
  const tick = () => {
    const ms = wed - Date.now();
    if (ms <= 0) {
      $("timer").hidden = true;
      const done = $("timerDone");
      done.hidden = false;
      done.textContent = Date.now() - wed < 86400000 ? "Today is the day!" : `Married on ${longDate(wed)}. Thank you for your blessings.`;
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

  // Month calendar with both celebrations marked (Monday first)
  if (hasWed) {
    const y = wed.getFullYear(), m = wed.getMonth();
    text("calMonth", `${monthName(wed)} ${y}`);
    const marks = { [wed.getDate()]: "wed" };
    if (hasEng && eng.getFullYear() === y && eng.getMonth() === m) marks[eng.getDate()] = "eng";
    const first = (new Date(y, m, 1).getDay() + 6) % 7;
    const days = new Date(y, m + 1, 0).getDate();
    let html = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => `<span class="cal-h">${d}</span>`).join("");
    for (let i = 0; i < first; i++) html += `<span></span>`;
    for (let d = 1; d <= days; d++) {
      const k = marks[d];
      const label = k ? ` aria-label="${d}, ${esc(k === "wed" ? M.name : E.name)}"` : "";
      html += `<span class="cal-d${k ? " " + k : ""}"${label}>${d}</span>`;
    }
    $("calGrid").innerHTML = html;
    $("calKey").innerHTML =
      `<li><i class="key wed"></i>${esc(M.name)}, ${esc(weekday(wed))} ${wed.getDate()}</li>` +
      (hasEng && marks[eng.getDate()] === "eng" ? `<li><i class="key eng"></i>${esc(E.name)}, ${esc(weekday(eng))} ${eng.getDate()}</li>` : "");
  }

  /* ---------- 3. Marriage ---------- */
  $("families").innerHTML = (W.families || []).map((f) => `
    <div class="family">
      <p class="fam-side">${esc(f.side)}</p>
      ${(f.names || []).map((n) => `<p class="fam-name">${esc(n)}</p>`).join("")}
      <p class="fam-home">${esc(f.home)}</p>
    </div>`).join("");

  $("cerOne").innerHTML = nameHTML(W.groomFull);
  $("cerTwo").innerHTML = nameHTML(W.brideFull);
  if (hasWed) {
    text("bdDay", weekday(wed));
    text("bdMonth", monthName(wed));
    text("bdNum", wed.getDate());
    text("bdYear", wed.getFullYear());
    text("bdTime", `at ${time12(wed, ".")} ${ampm(wed)}`);
  }
  text("cerVenue", M.venue);
  text("cerPlace", M.place);
  if (M.maps) $("cerMaps").href = M.maps; else $("cerMaps").hidden = true;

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

  // Map loads when it comes near the screen
  if (M.mapEmbedQuery) {
    const wrap = $("mapWrap");
    const load = () => {
      wrap.innerHTML = `<iframe title="Map to ${esc(M.venue)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
        src="https://maps.google.com/maps?q=${encodeURIComponent(M.mapEmbedQuery)}&z=15&output=embed"></iframe>`;
    };
    if ("IntersectionObserver" in window) {
      const mapObserver = new IntersectionObserver((ents) => {
        if (ents.some((e) => e.isIntersecting)) { load(); mapObserver.disconnect(); }
      }, { rootMargin: "500px" });
      mapObserver.observe(wrap);
    } else load();
  } else $("mapWrap").hidden = true;

  /* ---------- 4. Engagement ---------- */
  if (hasEng) {
    text("engTitle", E.name);
    text("engDate", `${weekday(eng)}, ${longDate(eng)}`);
    text("engTime", `at ${time12(eng, ".")} ${ampm(eng)}`);
    text("engVenueBig", [E.venue, E.place].filter(Boolean).join(", "));
    if (E.maps) $("engMaps").href = E.maps; else $("engMaps").hidden = true;
  } else $("engagement").hidden = true;

  /* ---------- 5. RSVP ---------- */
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
      const g = $("fGuests").value;
      const lines = [`RSVP: ${W.groom} & ${W.bride}'s wedding`, `Name: ${name}`, yes ? `Joyfully accepts (${g} ${g === "1" ? "guest" : "guests"})` : "Regretfully declines"];
      const note = $("fMsg").value.trim();
      if (note) lines.push(`Note: ${note}`);
      const url = `https://wa.me/${String(W.whatsapp).replace(/\D/g, "")}?text=${encodeURIComponent(lines.join("\n"))}`;
      window.open(url, "_blank", "noopener") || (location.href = url);
      $("sentNote").hidden = false;
    });
  }

  /* ---------- 6. Close ---------- */
  text("footWishes", W.bestWishes);
  text("footOne", W.groom);
  text("footTwo", W.bride);
  if (hasWed) text("footDate", `${pad2(wed.getDate())} · ${pad2(wed.getMonth() + 1)} · ${wed.getFullYear()}`);
  if (W.phone) {
    $("footPhone").hidden = false;
    const a = $("phoneLink");
    a.textContent = W.phone;
    a.href = "tel:" + W.phone.replace(/[^\d+]/g, "");
  }

  /* ---------- Music (optional: set W.music to an mp3 path) ---------- */
  if (W.music) {
    const btn = $("musicBtn");
    const audio = new Audio(W.music);
    audio.loop = true;
    btn.hidden = false;
    btn.addEventListener("click", async () => {
      if (audio.paused) {
        try { await audio.play(); btn.setAttribute("aria-pressed", "true"); btn.setAttribute("aria-label", "Pause music"); btn.classList.add("on"); } catch {}
      } else {
        audio.pause(); btn.setAttribute("aria-pressed", "false"); btn.setAttribute("aria-label", "Play music"); btn.classList.remove("on");
      }
    });
  }

  /* ---------- Gentle reveal as sections scroll in ---------- */
  const items = document.querySelectorAll(".rv");
  if (reduce || !("IntersectionObserver" in window)) items.forEach((el) => el.classList.add("in"));
  else {
    document.documentElement.classList.add("js-rv");
    const revealObserver = new IntersectionObserver((ents) => {
      ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); revealObserver.unobserve(e.target); } });
    }, { threshold: 0.12 });
    items.forEach((el) => revealObserver.observe(el));
  }
}
