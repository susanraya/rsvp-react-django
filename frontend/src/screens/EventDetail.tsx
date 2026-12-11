// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataForm, DataList } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Badge, Tabs } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Check, X, Trash, ArrowLeft, AlertCircle, CheckCircle } = Icons;

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

const EVENT_SEED = {
  id: "evt_7421",
  name: "Winter Supper Club",
  event_date: "2027-01-17",
  place: "Granary Hall, Bristol",
  max_guests: 10,
  public_token: "wsc-7q2m-4vd",
  status: "Active",
};

const GUEST_SEED = [
  { id: "g_418", name: "Amara Okafor", email: "amara.okafor@wrenpost.co.uk", source: "link", created_at: "2026-12-02" },
  { id: "g_421", name: "Jonas Lindqvist", email: "j.lindqvist@northfold.se", source: "link", created_at: "2026-12-03" },
  { id: "g_427", name: "Priya Raghunathan", email: "priya.r@bristol-makers.org", source: "manual", created_at: "2026-12-04" },
  { id: "g_433", name: "Tomás Delgado", email: "tomas.delgado@casamar.es", source: "link", created_at: "2026-12-05" },
  { id: "g_440", name: "Ruth Abara", email: "ruth@abara-studio.co.uk", source: "link", created_at: "2026-12-07" },
  { id: "g_446", name: "Hannah Weiss", email: "hannah.weiss@lindenhof.de", source: "manual", created_at: "2026-12-08" },
  { id: "g_452", name: "Ivan Petrov", email: "i.petrov@kontur-labs.io", source: "link", created_at: "2026-12-09" },
  { id: "g_458", name: "Siobhán Carroll", email: "siobhan.carroll@fiveacre.ie", source: "link", created_at: "2026-12-10" },
];

function formatDate(iso) {
  const parts = String(iso || "").split("-");
  if (parts.length !== 3 || !MONTHS[Number(parts[1]) - 1]) return iso;
  return Number(parts[2]) + " " + MONTHS[Number(parts[1]) - 1] + " " + parts[0];
}

export default function Screen() {
  const navigate = useNavigate();
  const fg = brand.primaryColor;
  const accent = brand.accentColor;
  const muted = "color-mix(in srgb, " + fg + " 68%, " + brand.backgroundColor + ")";
  const surface = "color-mix(in srgb, " + brand.backgroundColor + " 52%, white)";
  const soft = "color-mix(in srgb, " + brand.backgroundColor + " 78%, white)";
  const line = "color-mix(in srgb, " + fg + " 20%, transparent)";
  const faint = "color-mix(in srgb, " + fg + " 12%, transparent)";

  const [event, setEvent] = React.useState(EVENT_SEED);
  const [guests, setGuests] = React.useState(GUEST_SEED);
  const [tab, setTab] = React.useState("all");
  const [pendingRemove, setPendingRemove] = React.useState(null);
  const [confirmDelete, setConfirmDelete] = React.useState(false);
  const [notice, setNotice] = React.useState(null);
  const [addError, setAddError] = React.useState("");
  const [copied, setCopied] = React.useState(false);
  const [syncing, setSyncing] = React.useState(false);
  const [synced, setSynced] = React.useState("11:04");

  const detailsRef = React.useRef(null);
  const confirmRef = React.useRef(null);

  const confirmed = guests.length;
  const cancelled = event.status === "Cancelled";
  const full = confirmed >= event.max_guests;
  const seatsLeft = Math.max(0, event.max_guests - confirmed);
  const publicUrl = "rsvp-react-django.app/r/" + event.public_token;

  React.useEffect(() => {
    if (!syncing) return;
    const t = setTimeout(() => { setSyncing(false); setSynced("12:18"); }, 700);
    return () => clearTimeout(t);
  }, [syncing]);

  React.useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1000);
    return () => clearTimeout(t);
  }, [copied]);

  React.useEffect(() => {
    if ((pendingRemove || confirmDelete) && confirmRef.current) confirmRef.current.focus();
  }, [pendingRemove, confirmDelete]);

  const visible = guests.filter((g) => tab === "all" || g.source === tab);
  const items = visible.map((g) => ({
    id: g.id,
    title: g.name,
    subtitle: g.email,
    meta: "RSVP " + formatDate(g.created_at),
    badge: g.source === "manual" ? "Added by hand" : "From the link",
  }));

  function copyLink() {
    try { if (navigator.clipboard) navigator.clipboard.writeText("https://" + publicUrl); } catch (e) {}
    setCopied(true);
  }

  function addGuest(values) {
    const name = String(values.name || "").trim();
    const email = String(values.email || "").trim();
    if (guests.some((g) => g.email.toLowerCase() === email.toLowerCase())) {
      setAddError(email + " already has an RSVP for this event. One RSVP per email address.");
      return;
    }
    setAddError("");
    setGuests(guests.concat([{ id: "g_" + (470 + guests.length), name, email, source: "manual", created_at: "2026-12-11" }]));
    setNotice({ tone: "ok", text: name + " is on the guest list and counts toward the seats." });
  }

  function removeGuest(g) {
    const idx = guests.findIndex((x) => x.id === g.id);
    setGuests(guests.filter((x) => x.id !== g.id));
    setPendingRemove(null);
    setNotice({ tone: "ok", text: "Removed " + g.name + ". One seat is free again.", undo: { guest: g, idx } });
  }

  function undoRemove() {
    const { guest, idx } = notice.undo;
    const next = guests.slice();
    next.splice(idx, 0, guest);
    setGuests(next);
    setNotice({ tone: "ok", text: guest.name + " is back on the guest list." });
  }

  function saveEvent(values) {
    const max = Number(values.max_guests);
    setEvent({ ...event, name: String(values.name).trim(), event_date: String(values.event_date).trim(), place: String(values.place).trim(), max_guests: max });
    if (max < confirmed) {
      setNotice({ tone: "warn", text: "Capacity is now " + max + " but " + confirmed + " guests are already confirmed. Nobody was dropped, and no new RSVP is accepted until the count falls below " + max + "." });
    } else {
      setNotice({ tone: "ok", text: "Event details saved. The public page shows them now." });
    }
  }

  const ghost = { borderColor: line, color: fg, backgroundColor: "transparent" };
  const solid = { backgroundColor: accent, color: "white", borderColor: accent };

  return (
    <div className="min-h-full" style={{ backgroundColor: brand.backgroundColor, color: fg, fontFamily: brand.fontBody, fontSize: 16, "--ring": accent }}>
      <style>{`
        .fr:focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; border-radius: 9999px; }
        @keyframes riseIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        .rise { animation: riseIn 350ms cubic-bezier(0.5, 0, 0.1, 1) both; }
        @media (prefers-reduced-motion: reduce) { .rise { animation: none; } * { transition-duration: 1ms !important; } }
      `}</style>

      <div className="mx-auto w-full max-w-[1120px] px-[20px] py-[28px]">
        <button type="button" onClick={() => navigate("dashboard")} className="fr inline-flex min-h-[44px] items-center gap-[10px] rounded-full px-[14px] text-[14px]" style={{ color: muted }}>
          <ArrowLeft size={16} aria-hidden="true" /> All my events
        </button>

        <header className="mt-[10px] flex flex-wrap items-end justify-between gap-[18px]">
          <div className="max-w-[560px]">
            <h1 className="text-[30px] leading-tight" style={{ fontFamily: brand.fontHeading }}>{event.name}</h1>
            <p className="mt-[4px] text-[15px]" style={{ color: muted }}>
              {formatDate(event.event_date)} at {event.place}
            </p>
          </div>
          <Badge className="rounded-full border px-[14px] py-[4px] text-[13px]" style={cancelled ? { borderColor: line, color: muted, backgroundColor: soft } : { borderColor: accent, color: accent, backgroundColor: "transparent" }}>
            {cancelled ? "Cancelled, link closed" : "Active, link open"}
          </Badge>
        </header>

        {/* Hero band: seats, public link, counts */}
        <section aria-labelledby="seats-h" className="mt-[20px] grid gap-[28px] rounded-[28px] border p-[28px] lg:grid-cols-3" style={{ borderColor: line, backgroundColor: surface }}>
          <div>
            <h2 id="seats-h" className="text-[13px] uppercase tracking-[0.08em]" style={{ color: muted, letterSpacing: "0.08em" }}>Seats</h2>
            <p className="mt-[4px] text-[30px] leading-none" style={{ fontFamily: brand.fontHeading, fontVariantNumeric: "tabular-nums" }}>
              {confirmed} <span className="text-[16px]" style={{ color: muted }}>of {event.max_guests} confirmed</span>
            </p>
            <ul className="mt-[14px] flex gap-[4px]" aria-hidden="true">
              {Array.from({ length: Math.min(event.max_guests, 24) }).map((_, i) => (
                <li key={i} className="h-[10px] flex-1 rounded-full transition-colors duration-300" style={{ backgroundColor: i < confirmed ? accent : faint, transitionTimingFunction: "cubic-bezier(0.5,0,0.1,1)" }} />
              ))}
            </ul>
            <p className="mt-[10px] text-[14px]" style={{ color: muted }}>
              {full ? "Full. The server turns new RSVPs away." : seatsLeft + (seatsLeft === 1 ? " seat left" : " seats left")}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[13px] uppercase" style={{ color: muted, letterSpacing: "0.08em" }}>Public RSVP link</h3>
            <div className="mt-[10px] flex flex-wrap items-center gap-[10px]">
              <code className="rounded-full border px-[14px] py-[10px] text-[14px]" style={{ borderColor: line, backgroundColor: soft, fontFamily: brand.fontBody }}>{publicUrl}</code>
              <Button type="button" onClick={copyLink} className="fr min-h-[44px] rounded-full border px-[18px] text-[14px] transition-colors duration-300" style={copied ? solid : ghost}>
                {copied ? <Check size={16} aria-hidden="true" /> : null} {copied ? "Link copied" : "Copy link"}
              </Button>
              <Button type="button" onClick={() => navigate("rsvp")} className="fr min-h-[44px] rounded-full border px-[18px] text-[14px]" style={ghost}>
                Open public page
              </Button>
            </div>
            <p className="mt-[10px] max-w-[420px] text-[14px]" style={{ color: muted }}>
              Guests open this link, give a name and an email, and land on your list. Names and emails are used for this RSVP only.
            </p>
          </div>
        </section>

        {notice ? (
          <div role="status" className="rise mt-[20px] flex flex-wrap items-center gap-[14px] rounded-full border px-[20px] py-[14px] text-[14px]" style={{ borderColor: notice.tone === "warn" ? accent : line, backgroundColor: soft }}>
            {notice.tone === "warn" ? <AlertCircle size={16} aria-hidden="true" style={{ color: accent }} /> : <CheckCircle size={16} aria-hidden="true" style={{ color: accent }} />}
            <span className="flex-1">{notice.text}</span>
            {notice.undo ? (
              <button type="button" onClick={undoRemove} className="fr min-h-[44px] rounded-full px-[14px] text-[14px] underline" style={{ color: accent }}>Put them back</button>
            ) : null}
            <button type="button" onClick={() => setNotice(null)} aria-label="Dismiss this message" className="fr grid h-[44px] w-[44px] place-items-center rounded-full">
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        ) : null}

        <div className="mt-[28px] grid gap-[28px] lg:grid-cols-5">
          {/* Guest list: the focal point */}
          <section aria-labelledby="guests-h" className="lg:col-span-3">
            <div className="flex flex-wrap items-end justify-between gap-[10px]">
              <div>
                <h2 id="guests-h" className="text-[26px]" style={{ fontFamily: brand.fontHeading }}>Guest list</h2>
                <p className="mt-[4px] text-[14px]" style={{ color: muted, fontVariantNumeric: "tabular-nums" }}>
                  {confirmed} confirmed. Counts synced at {synced}.
                </p>
              </div>
              <button type="button" onClick={() => setSyncing(true)} disabled={syncing} className="fr min-h-[44px] rounded-full border px-[18px] text-[14px] disabled:opacity-60" style={ghost}>
                {syncing ? "Refreshing" : "Refresh counts"}
              </button>
            </div>

            <div className="mt-[14px]">
              <Tabs
                tabs={[
                  { key: "all", label: "All (" + guests.length + ")" },
                  { key: "link", label: "From the link (" + guests.filter((g) => g.source === "link").length + ")" },
                  { key: "manual", label: "Added by hand (" + guests.filter((g) => g.source === "manual").length + ")" },
                ]}
                active={tab}
                onChange={setTab}
              />
            </div>

            {pendingRemove ? (
              <div
                role="alertdialog"
                aria-labelledby="remove-h"
                onKeyDown={(e) => { if (e.key === "Escape") setPendingRemove(null); }}
                className="rise mt-[14px] rounded-[28px] border p-[20px]"
                style={{ borderColor: accent, backgroundColor: soft }}
              >
                <h3 id="remove-h" className="text-[16px] font-semibold">Remove {pendingRemove.name}?</h3>
                <p className="mt-[4px] max-w-[420px] text-[14px]" style={{ color: muted }}>
                  They drop off the list, their seat goes back to the pool and their details stop counting toward capacity.
                </p>
                <div className="mt-[14px] flex flex-wrap gap-[10px]">
                  <Button ref={confirmRef} type="button" onClick={() => removeGuest(pendingRemove)} className="fr min-h-[44px] rounded-full border px-[20px] text-[14px]" style={solid}>
                    <Trash size={16} aria-hidden="true" /> Remove guest
                  </Button>
                  <Button type="button" onClick={() => setPendingRemove(null)} className="fr min-h-[44px] rounded-full border px-[20px] text-[14px]" style={ghost}>Keep guest</Button>
                </div>
              </div>
            ) : null}

            <div className="mt-[14px]">
              <DataList
                items={items}
                layout="rows"
                searchable
                state={syncing ? "loading" : items.length === 0 ? "empty" : "ready"}
                emptyText={
                  guests.length === 0
                    ? "No guests yet. Share the RSVP link, or add the people who told you in person."
                    : tab === "manual"
                      ? "You have not added anyone by hand yet."
                      : "Nobody has used the public link yet."
                }
                actions={[{ key: "remove", label: "Remove" }]}
                onAction={(key, item) => {
                  if (key === "remove") setPendingRemove(guests.find((g) => g.id === item.id));
                }}
              />
            </div>

            <div className="mt-[28px] rounded-[28px] border p-[28px]" style={{ borderColor: line, backgroundColor: surface }}>
              <h3 className="text-[16px] font-semibold">Add a guest by hand</h3>
              <p className="mt-[4px] max-w-[420px] text-[14px]" style={{ color: muted }}>
                For the people who replied by phone or in person. They count toward the seats like everyone else.
              </p>

              {cancelled || full ? (
                <div className="mt-[14px] flex flex-wrap items-center gap-[14px] rounded-[28px] border p-[20px] text-[14px]" style={{ borderColor: accent, backgroundColor: soft }}>
                  <AlertCircle size={18} aria-hidden="true" style={{ color: accent }} />
                  <p className="max-w-[420px] flex-1">
                    {cancelled
                      ? "This event is cancelled, so the list is closed. Reopen it below to take RSVPs again."
                      : event.name + " is full at " + event.max_guests + " seats. Remove a guest or raise the maximum to add someone."}
                  </p>
                  {cancelled ? null : (
                    <button
                      type="button"
                      onClick={() => { if (detailsRef.current) { detailsRef.current.focus(); detailsRef.current.scrollIntoView({ block: "center" }); } }}
                      className="fr min-h-[44px] rounded-full border px-[18px] text-[14px]"
                      style={ghost}
                    >
                      Raise the maximum
                    </button>
                  )}
                </div>
              ) : (
                <div className="mt-[14px]">
                  {addError ? (
                    <p role="alert" className="rise mb-[14px] rounded-full border px-[20px] py-[14px] text-[14px]" style={{ borderColor: accent, backgroundColor: soft, color: fg }}>
                      {addError}
                    </p>
                  ) : null}
                  <DataForm
                    fields={[
                      { key: "name", label: "Guest name", required: true, placeholder: "Nadia Haddad" },
                      { key: "email", label: "Email address", type: "email", required: true, placeholder: "nadia@example.org" },
                    ]}
                    submitLabel="Add to guest list"
                    successMessage="Guest added."
                    onSubmit={addGuest}
                  />
                </div>
              )}
            </div>
          </section>

          {/* Secondary column: details and closing the event */}
          <aside className="lg:col-span-2">
            <section aria-labelledby="details-h" className="rounded-[28px] border p-[28px]" style={{ borderColor: line, backgroundColor: surface }}>
              <h2 id="details-h" ref={detailsRef} tabIndex={-1} className="fr text-[26px]" style={{ fontFamily: brand.fontHeading }}>Event details</h2>
              <p className="mt-[4px] text-[14px]" style={{ color: muted }}>
                Saved changes show on the public RSVP page straight away.
              </p>
              <div className="mt-[18px]">
                <DataForm
                  fields={[
                    { key: "name", label: "Event name", required: true },
                    { key: "event_date", label: "Date (YYYY-MM-DD)", required: true, placeholder: "2027-01-17" },
                    { key: "place", label: "Place", required: true },
                    { key: "max_guests", label: "Maximum guests", type: "number", required: true },
                  ]}
                  defaultValues={{ name: event.name, event_date: event.event_date, place: event.place, max_guests: event.max_guests }}
                  submitLabel="Save changes"
                  successMessage="Details saved."
                  onSubmit={saveEvent}
                />
              </div>
            </section>

            <section aria-labelledby="close-h" className="mt-[20px] rounded-[28px] border p-[28px]" style={{ borderColor: line, backgroundColor: soft }}>
              <h2 id="close-h" className="text-[16px] font-semibold">Stop taking RSVPs</h2>
              <p className="mt-[4px] text-[14px]" style={{ color: muted }}>
                Cancelling keeps the guest list and shuts the public link. Deleting takes both away for good.
              </p>

              <div className="mt-[14px] flex flex-wrap gap-[10px]">
                {cancelled ? (
                  <Button type="button" onClick={() => { setEvent({ ...event, status: "Active" }); setNotice({ tone: "ok", text: "Event reopened. The public link accepts RSVPs again." }); }} className="fr min-h-[44px] rounded-full border px-[20px] text-[14px]" style={ghost}>
                    Reopen the event
                  </Button>
                ) : (
                  <Button type="button" onClick={() => { setEvent({ ...event, status: "Cancelled" }); setNotice({ tone: "warn", text: "Event cancelled. Guests who open the link are told it is no longer available." }); }} className="fr min-h-[44px] rounded-full border px-[20px] text-[14px]" style={ghost}>
                    Cancel the event
                  </Button>
                )}
                <Button type="button" onClick={() => setConfirmDelete(true)} className="fr min-h-[44px] rounded-full border px-[20px] text-[14px]" style={{ borderColor: accent, color: accent, backgroundColor: "transparent" }}>
                  <Trash size={16} aria-hidden="true" /> Delete event
                </Button>
              </div>

              {confirmDelete ? (
                <div
                  role="alertdialog"
                  aria-labelledby="delete-h"
                  onKeyDown={(e) => { if (e.key === "Escape") setConfirmDelete(false); }}
                  className="rise mt-[14px] rounded-[28px] border p-[20px]"
                  style={{ borderColor: accent, backgroundColor: surface }}
                >
                  <h3 id="delete-h" className="text-[16px] font-semibold">Delete {event.name}?</h3>
                  <p className="mt-[4px] text-[14px]" style={{ color: muted }}>
                    The {confirmed} guests on the list and the public link go with it. This cannot be undone.
                  </p>
                  <div className="mt-[14px] flex flex-wrap gap-[10px]">
                    <Button ref={confirmRef} type="button" onClick={() => navigate("dashboard")} className="fr min-h-[44px] rounded-full border px-[20px] text-[14px]" style={solid}>
                      Delete event
                    </Button>
                    <Button type="button" onClick={() => setConfirmDelete(false)} className="fr min-h-[44px] rounded-full border px-[20px] text-[14px]" style={ghost}>
                      Keep event
                    </Button>
                  </div>
                </div>
              ) : null}
            </section>

            <p className="mt-[18px] px-[4px] text-[13px]" style={{ color: muted }}>
              Only you can see this event. Organisers reach their own events and nobody else's.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
