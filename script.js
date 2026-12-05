{
  const W = window.WEDDING || {};
  const $ = (id) => document.getElementById(id);
  const text = (id, value) => { const el = $(id); if (el) el.textContent = value ?? ""; };
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  const one = W.partnerOne || "";
  const two = W.partnerTwo || "";
  const events = (W.events || []).map((e) => ({ ...e, when: new Date(e.date), id: slug(e.name) })).filter((e) => !isNaN(e.when));

  // Dates are written as the venue's wall-clock time, so format them as written.
  const fmtDate = (d) => d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const fmtTime = (d) => {
    const h = d.getHours(), m = d.getMinutes();
    return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
  };
  const calLink = (e) => {
    const pad = (n) => String(n).padStart(2, "0");
    const f = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
    const end = new Date(e.when.getTime() + (e.durationHours || 3) * 3600000);
    const p = new URLSearchParams({
      action: "TEMPLATE",
      text: `${e.name}: ${W.partnerOneFull || one} & ${W.partnerTwoFull || two}`,
      dates: `${f(e.when)}/${f(end)}`,
      location: [e.venue, e.place].filter(Boolean).join(", "),
      details: e.after ? `${e.after.name}: ${e.after.venue}, ${e.after.place}` : ""
    });
    if (W.timezone) p.set("ctz", W.timezone);
    return "https://calendar.google.com/calendar/render?" + p.toString();
  };

  /* ---------- Hero ---------- */
  const first = events[0];
  text("letterNames", `${one} & ${two}`);
  text("sealInitials", `${one[0] || ""}${two[0] || ""}`);
  if (first) text("letterDate", first.when.toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" }).replace(/\//g, "."));
  text("verse", W.verse);
  text("verseRef", W.verseRef);
  text("hosts", W.hosts);
  text("hostsHome", W.hostsHome);
  text("invite", W.invite);
  text("nameOne", W.partnerOneFull || one);
  text("nameTwo", W.partnerTwoFull || two);
  text("parentsTwo", W.partnerTwoParents);
  text("quote", W.quote);
  text("bestWishes", W.bestWishes);
  text("sharing", W.sharingHappiness);
  text("footNames", `${one} & ${two}`);
  text("contactName", W.contactName || "the family");

  if (first) {
    $("heroWhen").innerHTML =
      `<span class="when-date">${esc(fmtDate(first.when))}</span>` +
      `<span>at ${esc(fmtTime(first.when))}</span>` +
      `<span class="when-venue">${esc(first.venue)}, ${esc(first.place)}</span>`;
  }

  // Countdown to the next celebration, by local calendar day
  {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const next = events.find((e) => { const d = new Date(e.when); d.setHours(0, 0, 0, 0); return d >= today; });
    let msg = "Thank you for celebrating with us";
    if (next) {
      const d = new Date(next.when); d.setHours(0, 0, 0, 0);
      const days = Math.round((d - today) / 86400000);
      msg = days > 1 ? `${next.name} in ${days} days` : days === 1 ? `${next.name} is tomorrow` : `${next.name} is today`;
    }
    text("countdown", msg);
  }

  /* ---------- Events ---------- */
  $("events").innerHTML = events.map((e) => {
    const month = e.when.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
    const weekday = e.when.toLocaleDateString("en-GB", { weekday: "long" });
    const after = e.after ? `
      <div class="ev-after">
        <h3>${esc(e.after.name)}</h3>
        <p class="ev-venue">${esc(e.after.venue)}</p>
        <p class="ev-place">${esc(e.after.place)}</p>
        ${e.after.maps ? `<a class="text-link" href="${esc(e.after.maps)}" target="_blank" rel="noopener">Directions to the ${esc(e.after.name.toLowerCase())}</a>` : ""}
      </div>` : "";
    return `
      <section class="event" id="${esc(e.id)}">
        <h2>${esc(e.name)}</h2>
        <p class="ev-date"><span class="ev-day">${e.when.getDate()}</span><span class="ev-month">${esc(month)}<br>${esc(weekday)}</span></p>
        <p class="ev-time">${esc(fmtTime(e.when))}</p>
        ${e.note ? `<p class="ev-note">${esc(e.note)}</p>` : ""}
        <p class="ev-venue">${esc(e.venue)}</p>
        <p class="ev-place">${esc(e.place)}</p>
        <div class="actions">
          ${e.maps ? `<a class="btn" href="${esc(e.maps)}" target="_blank" rel="noopener">Directions</a>` : ""}
          <a class="btn ghost" href="${esc(calLink(e))}" target="_blank" rel="noopener">Add to calendar</a>
        </div>
        ${after}
      </section>`;
  }).join("");

  const showRsvp = W.rsvp?.enabled !== false && W.whatsapp;
  $("navLinks").innerHTML =
    events.map((e) => `<a href="#${esc(e.id)}">${esc(e.name)}</a>`).join("") +
    (showRsvp ? `<a href="#rsvp">Reply</a>` : "");

  /* ---------- Contact & RSVP ---------- */
  const phone = $("phoneLink");
  if (W.phone) { phone.textContent = W.phone; phone.href = "tel:" + W.phone.replace(/[^\d+]/g, ""); }
  else phone.parentElement.hidden = true;

  if (!showRsvp) {
    $("rsvp").querySelectorAll("h2, .muted, form").forEach((el) => { el.hidden = true; });
  }

  $("eventChoices").insertAdjacentHTML("beforeend", events.map((e) =>
    `<label class="choice"><input type="checkbox" name="events" value="${esc(e.name)}" checked> ${esc(e.name)}, ${esc(e.when.toLocaleDateString("en-GB", { day: "numeric", month: "short" }))}</label>`
  ).join(""));

  const guests = $("fGuests");
  guests.innerHTML = Array.from({ length: Math.max(1, W.rsvp?.maxGuests || 4) }, (_, i) => `<option value="${i + 1}">${i + 1}</option>`).join("");

  const form = $("rsvpForm");
  const nameIn = $("fName");
  try { nameIn.value = localStorage.getItem("rsvp-name") || ""; } catch {}

  const syncYes = () => { $("yesFields").hidden = form.attending.value !== "yes"; };
  form.addEventListener("change", syncYes);
  syncYes();

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const name = nameIn.value.trim();
    const yes = form.attending.value === "yes";
    const picked = [...form.querySelectorAll("input[name=events]:checked")].map((c) => c.value);

    $("nameErr").hidden = !!name;
    nameIn.toggleAttribute("aria-invalid", !name);
    $("eventErr").hidden = !yes || picked.length > 0;
    if (!name) { nameIn.focus(); return; }
    if (yes && !picked.length) { form.querySelector("input[name=events]").focus(); return; }
    try { localStorage.setItem("rsvp-name", name); } catch {}

    const lines = [`RSVP for ${one} & ${two}`, `Name: ${name}`];
    if (yes) {
      lines.push(`Joyfully accepts: ${picked.join(" and ")}`);
      lines.push(`Guests: ${guests.value}`);
    } else lines.push("Regretfully declines");
    if ($("fMsg").value.trim()) lines.push(`Note: ${$("fMsg").value.trim()}`);
    const msg = lines.join("\n");

    text("replyHead", yes ? `Wonderful, ${name}. Here's your reply.` : `You'll be missed, ${name}. Here's your reply.`);
    text("replyText", msg);
    $("replyActions").innerHTML =
      `<a class="btn" target="_blank" rel="noopener" href="https://wa.me/${esc(String(W.whatsapp).replace(/\D/g, ""))}?text=${encodeURIComponent(msg)}">Send on WhatsApp</a>` +
      `<button class="btn ghost" type="button" id="copyReply">Copy reply</button>`;
    $("copyReply").addEventListener("click", async (e) => {
      try { await navigator.clipboard.writeText(msg); e.target.textContent = "Copied"; }
      catch { e.target.textContent = "Select the text above to copy"; }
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
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  const reveal = () => {
    intro.classList.add("gone");
    document.body.classList.remove("locked");
    try { sessionStorage.setItem("opened", "1"); } catch {}
    setTimeout(() => { intro.hidden = true; }, 800);
  };
  $("seal").addEventListener("click", () => {
    if (intro.classList.contains("opening")) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    intro.classList.add("opening");
    setTimeout(reveal, reduce ? 0 : 2600);
  });

  // Skip the envelope if already opened this visit, or when linking straight to a section
  let opened = false, deepLink = false;
  try { opened = sessionStorage.getItem("opened") === "1"; } catch {}
  try { deepLink = !!(location.hash && document.querySelector(location.hash)); } catch {}
  if (opened || deepLink) reveal();
}
