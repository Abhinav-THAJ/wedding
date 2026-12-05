{
  const W = window.WEDDING || {};
  const $ = (id) => document.getElementById(id);
  const text = (id, value) => { const el = $(id); if (el) el.textContent = value ?? ""; };
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k) { try { return sessionStorage.getItem(k) || localStorage.getItem(k); } catch { return null; } },
    set(k, v, local) { try { (local ? localStorage : sessionStorage).setItem(k, v); } catch {} }
  };

  const one = W.partnerOne || "Partner";
  const two = W.partnerTwo || "Partner";
  const when = new Date(W.date); // "YYYY-MM-DDTHH:MM" parses as local time
  const validDate = !isNaN(when);

  /* ---------- Fill content ---------- */
  document.title = `${one} & ${two} · Wedding invitation`;
  text("letterNames", `${one} & ${two}`);
  text("sealInitials", `${one[0]}${two[0]}`);
  text("hosts", W.hostsLine);
  text("nameOne", one);
  text("nameTwo", two);
  text("footNames", `${one} & ${two}`);
  text("hashtag", W.hashtag);
  text("venueName", W.venueName);
  text("venueAddress", W.venueAddress);
  text("venueName2", W.venueName);
  text("venueAddress2", W.venueAddress);
  text("storyText", W.story);

  if (validDate) {
    text("dateLong", when.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric" }));
    text("timeLong", "at " + when.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" }));
  }

  // Countdown in whole days, using local calendar dates
  if (validDate) {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const day = new Date(when); day.setHours(0, 0, 0, 0);
    const days = Math.round((day - today) / 86400000);
    text("countdown",
      days > 1 ? `${days} days to go` :
      days === 1 ? "Tomorrow!" :
      days === 0 ? "Today's the day" :
      "Thank you for celebrating with us");
  }

  $("schedule").innerHTML = (W.schedule || []).map((s) =>
    `<li><time>${esc(s.time)}</time><div><b>${esc(s.title)}</b><span>${esc(s.detail)}</span></div></li>`
  ).join("");

  $("notesList").innerHTML = (W.notes || []).map((n) =>
    `<dt>${esc(n.title)}</dt><dd>${esc(n.text)}</dd>`
  ).join("");
  if (!(W.notes || []).length) $("notes").hidden = true;

  // Links
  const maps = $("mapsBtn");
  if (W.mapsLink) maps.href = W.mapsLink; else maps.hidden = true;

  const cal = $("calBtn");
  if (validDate) {
    const pad = (n) => String(n).padStart(2, "0");
    const fmt = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
    const end = new Date(when.getTime() + (W.durationHours || 6) * 3600000);
    const p = new URLSearchParams({
      action: "TEMPLATE",
      text: `${one} & ${two}'s wedding`,
      dates: `${fmt(when)}/${fmt(end)}`,
      location: [W.venueName, W.venueAddress].filter(Boolean).join(", "),
      details: "We can't wait to celebrate with you."
    });
    if (W.timezone) p.set("ctz", W.timezone);
    cal.href = "https://calendar.google.com/calendar/render?" + p.toString();
  } else cal.hidden = true;

  /* ---------- RSVP ---------- */
  const R = W.rsvp || {};
  if (R.replyBy) {
    const by = new Date(R.replyBy + "T12:00");
    text("replyBy", `Please let us know by ${by.toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" })}.`);
  }
  const guests = $("fGuests");
  guests.innerHTML = Array.from({ length: Math.max(1, R.maxGuests || 2) }, (_, i) => `<option value="${i + 1}">${i + 1}</option>`).join("");

  const form = $("rsvpForm");
  const nameIn = $("fName");
  nameIn.value = store.get("rsvp-name") || "";

  const syncGuests = () => { $("guestsRow").hidden = form.attending.value !== "yes"; };
  form.addEventListener("change", syncGuests);
  syncGuests();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameIn.value.trim();
    if (!name) {
      nameIn.setAttribute("aria-invalid", "true");
      $("nameErr").hidden = false;
      nameIn.focus();
      return;
    }
    nameIn.removeAttribute("aria-invalid");
    $("nameErr").hidden = true;
    store.set("rsvp-name", name, true);

    const yes = form.attending.value === "yes";
    const lines = [
      `RSVP for ${one} & ${two}'s wedding`,
      `Name: ${name}`,
      yes ? `Joyfully accepts, ${guests.value} ${guests.value === "1" ? "guest" : "guests"}` : "Regretfully declines",
    ];
    if ($("fDiet").value.trim()) lines.push(`Dietary needs: ${$("fDiet").value.trim()}`);
    if ($("fMsg").value.trim()) lines.push(`Note: ${$("fMsg").value.trim()}`);
    const msg = lines.join("\n");

    text("replyHead", yes ? `Wonderful, ${name}. Here's your reply.` : `We'll miss you, ${name}. Here's your reply.`);
    text("replyText", msg);

    const acts = [];
    if (R.whatsapp) acts.push(`<a class="btn" target="_blank" rel="noopener" href="https://wa.me/${esc(String(R.whatsapp).replace(/\D/g, ""))}?text=${encodeURIComponent(msg)}">Send on WhatsApp</a>`);
    if (R.email) acts.push(`<a class="btn${R.whatsapp ? " ghost" : ""}" href="mailto:${esc(R.email)}?subject=${encodeURIComponent("RSVP: " + name)}&body=${encodeURIComponent(msg)}">Send by email</a>`);
    acts.push(`<button class="btn ghost" type="button" id="copyReply">Copy reply</button>`);
    $("replyActions").innerHTML = acts.join("");
    text("replyNote",
      R.email ? `Email not opening? Send it to ${R.email}.` :
      R.whatsapp ? "" : `Copy your reply and send it to ${one} or ${two}.`);

    $("copyReply").addEventListener("click", async (ev) => {
      try { await navigator.clipboard.writeText(msg); ev.target.textContent = "Copied"; }
      catch { ev.target.textContent = "Select the text above to copy"; }
    });

    form.hidden = true;
    $("reply").hidden = false;
    $("reply").scrollIntoView({ block: "nearest" });
  });

  $("editReply").addEventListener("click", () => {
    $("reply").hidden = true;
    form.hidden = false;
    nameIn.focus();
  });

  /* ---------- Envelope ---------- */
  const intro = $("intro");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveal = () => {
    intro.classList.add("gone");
    document.body.classList.remove("locked");
    store.set("opened", "1");
    setTimeout(() => { intro.hidden = true; }, 800);
  };
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  const open = () => {
    if (intro.classList.contains("opening")) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    intro.classList.add("opening");
    setTimeout(reveal, reduce ? 0 : 2600);
  };
  $("seal").addEventListener("click", open);

  // Skip the envelope if already opened this visit, or when linking straight to a section
  let openedThisVisit = false;
  try { openedThisVisit = sessionStorage.getItem("opened") === "1"; } catch {}
  let deepLink = false;
  try { deepLink = !!(location.hash && document.querySelector(location.hash)); } catch {}
  if (openedThisVisit || deepLink) reveal();
}
