// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataForm, DataList } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Tabs } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { X, FileText, Clock, AlertCircle, CheckCircle } = Icons;

// My Events Dashboard - rsvp react django
const ORGANISER_EMAIL = "susan.raya@quorq.ai";
const TODAY = "2026-12-11";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const START_EVENTS = [
  { id: "ev_8142", name: "Winter Lantern Supper", event_date: "2026-12-19", place: "Kafe Esaias, Stockholm", max_guests: 40, confirmed: 36, status: "open", public_token: "e4f9c2a" },
  { id: "ev_8097", name: "Django ORM evening, part two", event_date: "2027-01-14", place: "Hyperion Loft, Goteborg", max_guests: 60, confirmed: 60, status: "open", public_token: "e71bd30" },
  { id: "ev_8065", name: "Nyberg and Alm reception", event_date: "2027-05-30", place: "Villa Solrosen, Vaxholm", max_guests: 120, confirmed: 54, status: "open", public_token: "ea03c91" },
  { id: "ev_8051", name: "Saturday pottery workshop", event_date: "2027-01-31", place: "Studio Lerkarl, Malmo", max_guests: 12, confirmed: 9, status: "open", public_token: "eb8827f" },
  { id: "ev_8033", name: "Flower market brunch", event_date: "2026-12-13", place: "Hornstulls Marknad, Stockholm", max_guests: 25, confirmed: 22, status: "open", public_token: "ec4d15e" },
  { id: "ev_7988", name: "Annual report launch", event_date: "2026-11-20", place: "Sjofartshuset, Stockholm", max_guests: 90, confirmed: 88, status: "open", public_token: "e6a2f44" },
  { id: "ev_7954", name: "Autumn hike in Tyresta", event_date: "2026-11-08", place: "Tyresta by, Haninge", max_guests: 30, confirmed: 17, status: "cancelled", public_token: "e55ae02" },
];

const CREATE_FIELDS = [
  { key: "name", label: "Event name", required: true, placeholder: "Spring seed swap" },
  { key: "event_date", label: "Date", required: true, placeholder: "2027-03-21" },
  { key: "place", label: "Place", required: true, placeholder: "Vaxthuset, Uppsala" },
  { key: "max_guests", label: "Max guests", type: "number", required: true, placeholder: "40" },
];

const fmtDate = (iso) => {
  const p = String(iso).split("-");
  return p.length === 3 ? Number(p[2]) + " " + MONTHS[Number(p[1]) - 1] + " " + p[0] : iso;
};

const bucketOf = (ev) => (ev.status === "cancelled" ? "cancelled" : ev.event_date < TODAY ? "past" : "upcoming");

const badgeOf = (ev) => {
  const b = bucketOf(ev);
  if (b === "cancelled") return "Cancelled";
  if (b === "past") return "Finished";
  if (ev.confirmed >= ev.max_guests) return "Full";
  if (ev.confirmed / ev.max_guests >= 0.8) return "Filling up";
  return "Open";
};

export default function Screen() {
  const navigate = useNavigate();
  const [events, setEvents] = React.useState(START_EVENTS);
  const [tab, setTab] = React.useState("upcoming");
  const [listState, setListState] = React.useState("ready");
  const [syncedAt, setSyncedAt] = React.useState("10:42 today");
  const [toast, setToast] = React.useState("");
  const [formError, setFormError] = React.useState("");
  const [sessionNote, setSessionNote] = React.useState(true);
  const [confirmSignOut, setConfirmSignOut] = React.useState(false);

  const line = "color-mix(in srgb, " + brand.primaryColor + " 16%, transparent)";
  const surface = "color-mix(in srgb, " + brand.backgroundColor + " 45%, white)";
  const muted = "color-mix(in srgb, " + brand.primaryColor + " 70%, " + brand.backgroundColor + ")";
  const onDark = brand.backgroundColor;
  const ring = { "--tw-ring-color": brand.accentColor };

  React.useEffect(() => {
    if (listState !== "loading") return;
    const t = setTimeout(() => {
      setListState("ready");
      setSyncedAt("just now");
    }, 900);
    return () => clearTimeout(t);
  }, [listState]);

  React.useEffect(() => {
    if (!confirmSignOut) return;
    const onKey = (e) => {
      if (e.key === "Escape") setConfirmSignOut(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [confirmSignOut]);

  const counts = {
    upcoming: events.filter((e) => bucketOf(e) === "upcoming").length,
    past: events.filter((e) => bucketOf(e) === "past").length,
    cancelled: events.filter((e) => bucketOf(e) === "cancelled").length,
  };

  const upcoming = events.filter((e) => bucketOf(e) === "upcoming");
  const seats = upcoming.reduce((n, e) => n + e.max_guests, 0);
  const taken = upcoming.reduce((n, e) => n + e.confirmed, 0);
  const pct = seats ? Math.round((taken / seats) * 100) : 0;

  const shown = events.filter((e) => bucketOf(e) === tab);
  const items = shown.map((e) => ({
    id: e.id,
    title: e.name,
    subtitle: e.place,
    meta: fmtDate(e.event_date) + ", " + e.confirmed + " of " + e.max_guests + " seats taken",
    badge: badgeOf(e),
  }));

  const emptyText =
    tab === "upcoming"
      ? "Nothing booked yet. Fill in the form on the right and you get a public RSVP link straight away."
      : tab === "past"
      ? "No events have finished yet. They move here the day after their date, guest lists and all."
      : "No cancelled events. Everything you have planned is still on.";

  const handleCreate = (values) => {
    const name = String(values.name || "").trim();
    const place = String(values.place || "").trim();
    const date = String(values.event_date || "").trim();
    const n = Number(values.max_guests);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      setFormError("Date: write it as 2027-03-21, year first. Your other answers are kept.");
      return;
    }
    if (!Number.isInteger(n) || n < 1) {
      setFormError("Max guests: a whole number of 1 or more. Your other answers are kept.");
      return;
    }
    setFormError("");
    const token = "e" + Math.random().toString(36).slice(2, 8);
    const ev = { id: "ev_" + token, name, event_date: date, place, max_guests: n, confirmed: 0, status: "open", public_token: token };
    setEvents([ev, ...events]);
    setTab(date < TODAY ? "past" : "upcoming");
    setToast(name + " is saved. Share rsvp/e/" + token + " and RSVPs land here.");
  };

  const btnPrimary = "inline-flex min-h-[44px] items-center justify-center gap-[10px] rounded-full px-[20px] text-[14px] font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

  return (
    <div className="min-h-full px-[20px] pb-[28px] pt-[20px]" style={{ backgroundColor: brand.backgroundColor, fontFamily: brand.fontBody, color: brand.primaryColor }}>
      <style>{`
        @keyframes rsvpRise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .rsvp-rise { animation: rsvpRise 350ms cubic-bezier(0.5, 0, 0.1, 1) both; }
        .rsvp-fill { transition: width 1000ms cubic-bezier(0.5, 0, 0.1, 1); }
        @media (prefers-reduced-motion: reduce) {
          .rsvp-rise { animation: none; }
          .rsvp-fill { transition: none; }
        }
      `}</style>

      <div className="mx-auto w-full max-w-[1180px]">
        <header className="flex flex-wrap items-end justify-between gap-[18px]">
          <div className="max-w-[420px]">
            <h1 className="text-[30px] leading-tight" style={{ fontFamily: brand.fontHeading }}>My events</h1>
            <p className="mt-[4px] text-[14px]" style={{ color: muted }}>
              Signed in as {ORGANISER_EMAIL}. Only events you created are listed here.
            </p>
          </div>
          <div className="flex items-center gap-[10px]">
            <button
              type="button"
              onClick={() => navigate("docs")}
              className={btnPrimary}
              style={{ ...ring, backgroundColor: "transparent", border: "1px solid " + line, color: brand.primaryColor }}
            >
              <FileText size={16} aria-hidden="true" />
              Setup guide
            </button>
            <button
              type="button"
              onClick={() => setConfirmSignOut(true)}
              className={btnPrimary}
              style={{ ...ring, backgroundColor: "transparent", border: "1px solid " + brand.primaryColor, color: brand.primaryColor }}
            >
              Sign out
            </button>
          </div>
        </header>

        {sessionNote ? (
          <div
            className="mt-[18px] flex flex-wrap items-center justify-between gap-[10px] rounded-full px-[20px] py-[10px] text-[13px]"
            style={{ border: "1px solid " + line, color: muted }}
          >
            <span className="flex items-center gap-[10px]">
              <Clock size={16} aria-hidden="true" />
              Your session ends at 18:30 today. Sign in again after that to reach your guest lists.
            </span>
            <button
              type="button"
              onClick={() => setSessionNote(false)}
              aria-label="Hide session notice"
              className="rounded-full p-[4px] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2"
              style={ring}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        ) : null}

        <section
          aria-labelledby="seats-heading"
          className="mt-[18px] grid gap-[28px] rounded-[28px] p-[28px] lg:grid-cols-[minmax(0,420px)_1fr]"
          style={{ backgroundColor: brand.primaryColor, color: onDark }}
        >
          <div className="max-w-[420px]">
            <h2 id="seats-heading" className="text-[26px] leading-tight" style={{ fontFamily: brand.fontHeading }}>
              Seats confirmed
            </h2>
            <p className="mt-[10px] text-[15px]" style={{ color: onDark, opacity: 0.84 }}>
              Across your {counts.upcoming} upcoming events, counted live from confirmed RSVPs.
            </p>
            <p className="mt-[14px] text-[30px]" style={{ fontVariantNumeric: "tabular-nums", fontFamily: brand.fontHeading }}>
              {taken} <span className="text-[16px]" style={{ opacity: 0.8 }}>of {seats} seats</span>
            </p>
            <div
              className="mt-[14px] h-[18px] w-full overflow-hidden rounded-full"
              role="img"
              aria-label={taken + " of " + seats + " seats confirmed, " + pct + " percent"}
              style={{ backgroundColor: "color-mix(in srgb, " + brand.backgroundColor + " 22%, transparent)" }}
            >
              <div className="rsvp-fill h-full rounded-full" style={{ width: pct + "%", backgroundColor: brand.accentColor }} />
            </div>
            <p className="mt-[10px] text-[13px]" style={{ opacity: 0.8 }}>
              {seats - taken} seats still open. Counts update as guests RSVP or cancel.
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-[18px] sm:grid-cols-3 lg:border-l lg:pl-[28px]" style={{ borderColor: "color-mix(in srgb, " + brand.backgroundColor + " 25%, transparent)" }}>
            {[
              { label: "Upcoming events", value: counts.upcoming, hint: "Accepting RSVPs" },
              { label: "Events at capacity", value: upcoming.filter((e) => e.confirmed >= e.max_guests).length, hint: "No further RSVPs taken" },
              { label: "Finished and cancelled", value: counts.past + counts.cancelled, hint: "Guest lists kept" },
            ].map((s) => (
              <div key={s.label}>
                <dt className="text-[13px]" style={{ opacity: 0.8 }}>{s.label}</dt>
                <dd className="mt-[4px] text-[26px]" style={{ fontVariantNumeric: "tabular-nums", fontFamily: brand.fontHeading }}>{s.value}</dd>
                <p className="mt-[4px] text-[13px]" style={{ opacity: 0.7 }}>{s.hint}</p>
              </div>
            ))}
          </dl>
        </section>

        <div aria-live="polite" className="mt-[14px]">
          {toast ? (
            <div
              className="rsvp-rise flex flex-wrap items-center justify-between gap-[10px] rounded-full px-[20px] py-[10px] text-[14px]"
              style={{ border: "1px solid " + brand.accentColor, backgroundColor: surface }}
            >
              <span className="flex items-center gap-[10px]">
                <CheckCircle size={16} aria-hidden="true" style={{ color: brand.accentColor }} />
                {toast}
              </span>
              <button
                type="button"
                onClick={() => setToast("")}
                className="rounded-full px-[14px] py-[4px] text-[13px] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2"
                style={{ ...ring, border: "1px solid " + line }}
              >
                Dismiss
              </button>
            </div>
          ) : null}
        </div>

        <div className="mt-[18px] grid items-start gap-[28px] lg:grid-cols-3">
          <section aria-labelledby="list-heading" className="lg:col-span-2">
            <div className="flex flex-wrap items-end justify-between gap-[10px]">
              <h2 id="list-heading" className="text-[26px]" style={{ fontFamily: brand.fontHeading }}>
                Your event list
              </h2>
              <p className="flex items-center gap-[10px] text-[13px]" style={{ color: muted, fontVariantNumeric: "tabular-nums" }}>
                Counts from {syncedAt}
                <button
                  type="button"
                  onClick={() => setListState("loading")}
                  disabled={listState === "loading"}
                  className="min-h-[44px] rounded-full px-[14px] text-[13px] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 disabled:opacity-50"
                  style={{ ...ring, border: "1px solid " + line, color: brand.primaryColor }}
                >
                  {listState === "loading" ? "Refreshing" : "Refresh counts"}
                </button>
              </p>
            </div>

            <div className="mt-[14px]">
              <Tabs
                tabs={[
                  { key: "upcoming", label: "Upcoming (" + counts.upcoming + ")" },
                  { key: "past", label: "Finished (" + counts.past + ")" },
                  { key: "cancelled", label: "Cancelled (" + counts.cancelled + ")" },
                ]}
                active={tab}
                onChange={setTab}
              />
            </div>

            <div className="mt-[18px] rounded-[28px] p-[18px]" style={{ backgroundColor: surface, border: "1px solid " + line }}>
              <DataList
                items={items}
                searchable
                state={listState === "loading" ? "loading" : items.length ? "ready" : "empty"}
                emptyText={emptyText}
                actions={[{ key: "guests", label: "Guest list" }]}
                onAction={(key, item) => {
                  if (key === "guests") navigate("event-detail");
                }}
                onItemClick={() => navigate("event-detail")}
              />
            </div>

            <p className="mt-[14px] text-[13px]" style={{ color: muted }}>
              Free to use, with no billing step and no paid tier. Every event and RSVP is stored on the server, so your lists are here next time you sign in.
            </p>
          </section>

          <section aria-labelledby="create-heading" className="max-w-[420px] rounded-[28px] p-[28px]" style={{ backgroundColor: surface, border: "1px solid " + brand.primaryColor }}>
            <h2 id="create-heading" className="text-[26px] leading-tight" style={{ fontFamily: brand.fontHeading }}>
              Create an event
            </h2>
            <p className="mt-[10px] text-[14px]" style={{ color: muted }}>
              Save it and you get a public RSVP link to share. Guests do not need an account.
            </p>

            {formError ? (
              <p
                role="alert"
                className="rsvp-rise mt-[14px] flex items-start gap-[10px] rounded-[20px] px-[18px] py-[10px] text-[14px]"
                style={{ border: "1px solid " + brand.accentColor, color: brand.primaryColor }}
              >
                <AlertCircle size={16} aria-hidden="true" style={{ color: brand.accentColor, marginTop: "4px" }} />
                {formError}
              </p>
            ) : null}

            <div className="mt-[18px]">
              <DataForm
                fields={CREATE_FIELDS}
                submitLabel="Create event"
                successMessage="Event saved. It is at the top of your list with its public link."
                onSubmit={handleCreate}
              />
            </div>

            <p className="mt-[18px] text-[13px]" style={{ color: muted }}>
              Need the guest view first? Open a <button type="button" onClick={() => navigate("rsvp")} className="rounded-full underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2" style={ring}>sample public RSVP page</button>.
            </p>
          </section>
        </div>
      </div>

      {confirmSignOut ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-[20px]"
          style={{ backgroundColor: "color-mix(in srgb, " + brand.primaryColor + " 60%, transparent)" }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="signout-title"
            className="rsvp-rise w-full max-w-[420px] rounded-[28px] p-[28px]"
            style={{ backgroundColor: surface, border: "1px solid " + brand.primaryColor }}
          >
            <h2 id="signout-title" className="text-[26px] leading-tight" style={{ fontFamily: brand.fontHeading }}>
              Sign out now?
            </h2>
            <p className="mt-[10px] text-[14px]" style={{ color: muted }}>
              Your session ends straight away. You will need your email and password to reach your events again. Guests keep RSVPing through your public links either way.
            </p>
            <div className="mt-[20px] flex flex-wrap gap-[10px]">
              <button
                type="button"
                autoFocus
                onClick={() => navigate("sign-in")}
                className={btnPrimary}
                style={{ ...ring, backgroundColor: brand.accentColor, color: brand.backgroundColor, border: "1px solid " + brand.accentColor }}
              >
                Sign out
              </button>
              <button
                type="button"
                onClick={() => setConfirmSignOut(false)}
                className={btnPrimary}
                style={{ ...ring, backgroundColor: "transparent", border: "1px solid " + line, color: brand.primaryColor }}
              >
                Stay signed in
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
