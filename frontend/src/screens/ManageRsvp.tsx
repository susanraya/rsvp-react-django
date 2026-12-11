// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataForm } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Badge, Stat, Empty } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Check, X, Home, Calendar, AlertCircle, CheckCircle } = Icons;

const EVENT = {
  name: "Lantern Supper Club",
  event_date: "Saturday 20 December 2026, 7:00 pm",
  place: "Rookery Hall, 14 Mercer Street, Bristol",
  organiser: "Noor Haddad",
  confirmed: 38,
  max_guests: 48,
  checked: "18:42",
};

const ORIGINAL = {
  name: "Amara Boateng",
  email: "amara.boateng@kestrelmail.com",
  created_at: "7 December 2026",
  source: "Public link",
};

// Emails already holding an RSVP for this event (server refuses a duplicate).
const TAKEN = ["jonas.rietveld@kestrelmail.com", "priya.sundaram@mailbox.co.uk"];

const FIELDS = [
  { key: "name", label: "Your name", required: true, placeholder: "Name as it should appear on the door list" },
  { key: "email", label: "Email address", type: "email", required: true, placeholder: "Where your confirmation is sent" },
];

export default function Screen() {
  const navigate = useNavigate();
  const [view, setView] = React.useState("loading"); // loading | active | cancelled | notfound
  const [details, setDetails] = React.useState({ name: ORIGINAL.name, email: ORIGINAL.email });
  const [formError, setFormError] = React.useState("");
  const [savedAt, setSavedAt] = React.useState(null);
  const [confirming, setConfirming] = React.useState(false);
  const confirmRef = React.useRef(null);

  React.useEffect(() => {
    const t = setTimeout(() => setView("active"), 600);
    return () => clearTimeout(t);
  }, []);

  React.useEffect(() => {
    if (confirming && confirmRef.current) confirmRef.current.focus();
  }, [confirming]);

  const fg = brand.primaryColor;
  const accent = brand.accentColor;
  const bg = brand.backgroundColor;
  const hair = "color-mix(in srgb, " + fg + " 18%, transparent)";
  const muted = "color-mix(in srgb, " + fg + " 78%, " + bg + ")";
  const surface = "color-mix(in srgb, " + bg + " 55%, white)";
  const card = { backgroundColor: surface, border: "1px solid " + hair, borderRadius: "28px" };
  const pill = {
    backgroundColor: accent,
    color: bg,
    borderRadius: "9999px",
    border: "1px solid " + accent,
    fontFamily: brand.fontBody,
  };
  const quiet = {
    backgroundColor: "transparent",
    color: fg,
    borderRadius: "9999px",
    border: "1px solid " + hair,
    fontFamily: brand.fontBody,
  };

  const confirmed = view === "cancelled" ? EVENT.confirmed - 1 : EVENT.confirmed;
  const free = EVENT.max_guests - confirmed;

  const save = (values) => {
    const email = String(values.email || "").trim().toLowerCase();
    if (TAKEN.indexOf(email) !== -1) {
      setFormError(email + " already has an RSVP for " + EVENT.name + ". Your details are unchanged, pick another address.");
      return;
    }
    setFormError("");
    setDetails({ name: String(values.name || "").trim(), email: email });
    setSavedAt("Just now");
  };

  const reset = (next) => {
    setView(next);
    setConfirming(false);
    setFormError("");
    setSavedAt(null);
    setDetails({ name: ORIGINAL.name, email: ORIGINAL.email });
  };

  const Line = ({ label, value }) => (
    <div className="flex items-baseline justify-between gap-[14px] py-[10px]" style={{ borderTop: "1px solid " + hair }}>
      <dt className="text-[13px]" style={{ color: muted }}>{label}</dt>
      <dd className="text-[14px] text-right" style={{ fontVariantNumeric: "tabular-nums" }}>{value}</dd>
    </div>
  );

  return (
    <div
      className="mrsvp min-h-full"
      style={{ backgroundColor: bg, color: fg, fontFamily: brand.fontBody, "--mrsvp-accent": accent }}
    >
      <style>{`
        .mrsvp button:focus-visible, .mrsvp [tabindex]:focus-visible, .mrsvp input:focus-visible, .mrsvp a:focus-visible {
          outline: 2px solid var(--mrsvp-accent); outline-offset: 2px;
        }
        .mrsvp button { transition: opacity 300ms cubic-bezier(0.5,0,0.1,1), background-color 300ms cubic-bezier(0.5,0,0.1,1); }
        .mrsvp button:hover { opacity: 0.86; }
        .mrsvp-enter { animation: mrsvpIn 350ms cubic-bezier(0.5,0,0.1,1) both; }
        @keyframes mrsvpIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) {
          .mrsvp *, .mrsvp-enter { animation: none !important; transition: none !important; }
        }
      `}</style>

      <div className="mx-auto w-full max-w-[1040px] px-[20px] py-[28px]">
        <header className="pb-[28px]" style={{ borderBottom: "1px solid " + hair }}>
          <p className="text-[13px]" style={{ color: muted }}>Guest link, no sign in needed</p>
          <h1 className="mt-[4px] text-[30px] leading-tight" style={{ fontFamily: brand.fontHeading }}>
            Manage your RSVP
          </h1>
          <p className="mt-[10px] max-w-[420px] text-[16px] leading-relaxed" style={{ color: muted }}>
            {view === "notfound"
              ? "We could not match this link to an RSVP."
              : "You are on the guest list for " + EVENT.name + ". Correct your details or free your slot here."}
          </p>
        </header>

        {view === "loading" ? (
          <section aria-busy="true" aria-label="Checking your link" className="mt-[28px] grid gap-[28px] lg:grid-cols-[minmax(0,1fr)_320px]">
            <div className="animate-pulse p-[28px]" style={card}>
              <div className="h-[20px] w-[180px] rounded-full" style={{ backgroundColor: hair }} />
              <div className="mt-[20px] h-[44px] rounded-full" style={{ backgroundColor: hair }} />
              <div className="mt-[14px] h-[44px] rounded-full" style={{ backgroundColor: hair }} />
              <div className="mt-[20px] h-[44px] w-[160px] rounded-full" style={{ backgroundColor: hair }} />
            </div>
            <div className="animate-pulse p-[28px]" style={card}>
              <div className="h-[14px] w-[120px] rounded-full" style={{ backgroundColor: hair }} />
              <div className="mt-[18px] h-[60px] rounded-full" style={{ backgroundColor: hair }} />
            </div>
            <p className="text-[13px]" style={{ color: muted }}>Checking your link with the organiser's event.</p>
          </section>
        ) : null}

        {view === "notfound" ? (
          <div className="mrsvp-enter mt-[28px] max-w-[560px] p-[28px]" style={card}>
            <Empty
              title="This link is no longer active"
              description={
                "A manage link works while your RSVP is active. If you already cancelled, there is nothing left to change. Ask " +
                EVENT.organiser +
                " to resend the invitation, or RSVP again from the event page."
              }
              action={
                <Button style={pill} className="px-[20px] py-[10px] text-[14px]" onClick={() => navigate("rsvp")}>
                  Open the event page
                </Button>
              }
            />
          </div>
        ) : null}

        {view === "cancelled" ? (
          <div className="mrsvp-enter mt-[28px] max-w-[560px] p-[28px]" style={card}>
            <div className="flex items-start gap-[14px]">
              <CheckCircle size={20} style={{ color: accent }} aria-hidden="true" />
              <div>
                <h2 className="text-[26px] leading-tight" style={{ fontFamily: brand.fontHeading }}>
                  Your RSVP is cancelled
                </h2>
                <p className="mt-[10px] max-w-[420px] text-[16px] leading-relaxed" style={{ color: muted }}>
                  {details.name} is off the guest list for {EVENT.name}. We emailed {details.email} to confirm, and your
                  slot is open again.
                </p>
                <p className="mt-[10px] text-[14px]" style={{ color: muted, fontVariantNumeric: "tabular-nums" }}>
                  {confirmed} of {EVENT.max_guests} guests confirmed, {free} slots free.
                </p>
                <div className="mt-[20px] flex flex-wrap gap-[10px]">
                  <Button style={pill} className="px-[20px] py-[10px] text-[14px]" onClick={() => navigate("rsvp")}>
                    RSVP again
                  </Button>
                  <Button style={quiet} className="px-[20px] py-[10px] text-[14px]" onClick={() => reset("active")}>
                    Undo, put me back on
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {view === "active" ? (
          <section className="mrsvp-enter mt-[28px] grid gap-[28px] lg:grid-cols-[minmax(0,1fr)_320px]">
            <div className="p-[28px]" style={card}>
              <div className="flex flex-wrap items-center justify-between gap-[10px]">
                <h2 className="text-[26px] leading-tight" style={{ fontFamily: brand.fontHeading }}>
                  Your details
                </h2>
                <Badge
                  className="px-[14px] py-[4px] text-[13px]"
                  style={{ backgroundColor: accent, color: bg, borderRadius: "9999px" }}
                >
                  <Check size={13} aria-hidden="true" className="mr-[4px] inline" />
                  RSVP confirmed
                </Badge>
              </div>
              <p className="mt-[10px] max-w-[420px] text-[14px] leading-relaxed" style={{ color: muted }}>
                These are the details on the door list. Saving keeps your slot and sends a fresh confirmation to the
                address below.
              </p>

              {formError ? (
                <p
                  role="alert"
                  className="mrsvp-enter mt-[18px] flex items-start gap-[10px] p-[14px] text-[14px] leading-relaxed"
                  style={{ border: "1px solid " + accent, borderRadius: "20px", color: fg }}
                >
                  <AlertCircle size={16} style={{ color: accent }} aria-hidden="true" className="mt-[4px] shrink-0" />
                  <span>{formError}</span>
                </p>
              ) : null}

              <div className="mt-[20px]">
                <DataForm
                  fields={FIELDS}
                  defaultValues={details}
                  submitLabel="Save changes"
                  successMessage="Details updated. A new confirmation is on its way to you."
                  onSubmit={save}
                />
              </div>

              {savedAt ? (
                <p role="status" className="mt-[14px] text-[13px]" style={{ color: muted }}>
                  Last saved {savedAt.toLowerCase()}. Update email sent to {details.email}.
                </p>
              ) : null}

              <div className="my-[28px]" style={{ borderTop: "1px solid " + hair }} />

              <h3 className="text-[16px] font-semibold" style={{ fontFamily: brand.fontHeading }}>
                Cannot make it?
              </h3>
              <p className="mt-[4px] max-w-[420px] text-[14px] leading-relaxed" style={{ color: muted }}>
                Cancelling removes you from the guest list and frees your slot for the next guest. We will email you to
                confirm.
              </p>

              {confirming ? (
                <div
                  ref={confirmRef}
                  tabIndex={-1}
                  role="alertdialog"
                  aria-labelledby="cancel-title"
                  aria-describedby="cancel-body"
                  onKeyDown={(e) => { if (e.key === "Escape") setConfirming(false); }}
                  className="mrsvp-enter mt-[18px] p-[20px]"
                  style={{ border: "1px solid " + accent, borderRadius: "24px" }}
                >
                  <h4 id="cancel-title" className="text-[16px] font-semibold">Cancel your RSVP for {EVENT.name}?</h4>
                  <p id="cancel-body" className="mt-[4px] max-w-[420px] text-[14px] leading-relaxed" style={{ color: muted }}>
                    Your name and email come off the guest list straight away. You can RSVP again later if a slot is
                    still open.
                  </p>
                  <div className="mt-[18px] flex flex-wrap gap-[10px]">
                    <Button
                      style={pill}
                      className="px-[20px] py-[10px] text-[14px]"
                      onClick={() => { setView("cancelled"); setConfirming(false); }}
                    >
                      Yes, cancel my RSVP
                    </Button>
                    <Button style={quiet} className="px-[20px] py-[10px] text-[14px]" onClick={() => setConfirming(false)}>
                      Keep my RSVP
                    </Button>
                  </div>
                </div>
              ) : (
                <Button
                  style={{ ...quiet, borderColor: accent, color: accent }}
                  className="mt-[18px] px-[20px] py-[10px] text-[14px]"
                  onClick={() => setConfirming(true)}
                >
                  <X size={14} aria-hidden="true" className="mr-[4px] inline" />
                  Cancel my RSVP
                </Button>
              )}
            </div>

            <aside className="flex flex-col gap-[18px]">
              <div className="p-[20px]" style={card}>
                <h2 className="text-[16px] font-semibold" style={{ fontFamily: brand.fontHeading }}>
                  {EVENT.name}
                </h2>
                <p className="mt-[10px] flex items-start gap-[10px] text-[14px]" style={{ color: muted }}>
                  <Calendar size={15} aria-hidden="true" className="mt-[4px] shrink-0" />
                  {EVENT.event_date}
                </p>
                <p className="mt-[10px] flex items-start gap-[10px] text-[14px]" style={{ color: muted }}>
                  <Home size={15} aria-hidden="true" className="mt-[4px] shrink-0" />
                  {EVENT.place}
                </p>
                <div className="mt-[18px]">
                  <Stat
                    label="Guests confirmed"
                    value={confirmed + " / " + EVENT.max_guests}
                    hint={free + " slots left, checked at " + EVENT.checked}
                  />
                </div>
                <p className="mt-[10px] text-[13px]" style={{ color: muted }}>
                  Hosted by {EVENT.organiser}
                </p>
              </div>

              <div className="p-[20px]" style={card}>
                <h2 className="text-[16px] font-semibold" style={{ fontFamily: brand.fontHeading }}>
                  On the guest list as
                </h2>
                <dl className="mt-[10px]" style={{ fontVariantNumeric: "tabular-nums" }}>
                  <Line label="Name" value={details.name} />
                  <Line label="Email" value={<span className="break-all">{details.email}</span>} />
                  <Line label="RSVP taken" value={ORIGINAL.created_at} />
                  <Line label="Came from" value={ORIGINAL.source} />
                </dl>
              </div>

              <div className="p-[20px]" style={{ ...card, backgroundColor: "transparent" }}>
                <h2 className="text-[16px] font-semibold" style={{ fontFamily: brand.fontHeading }}>
                  What we do with this
                </h2>
                <p className="mt-[10px] text-[13px] leading-relaxed" style={{ color: muted }}>
                  Your name and email are used only to manage this RSVP and to email you about it. Cancel and we take
                  them off the active guest list, so {EVENT.organiser} no longer sees or counts them.
                </p>
              </div>
            </aside>
          </section>
        ) : null}

        <div className="mt-[28px] pt-[18px]" style={{ borderTop: "1px solid " + hair }}>
          <p className="text-[13px]" style={{ color: muted }}>
            Preview the other states a guest link can be in
          </p>
          <div className="mt-[10px] flex flex-wrap gap-[10px]">
            {[
              { key: "active", label: "Active RSVP" },
              { key: "cancelled", label: "Already cancelled" },
              { key: "notfound", label: "Link not found" },
            ].map((s) => (
              <Button
                key={s.key}
                aria-pressed={view === s.key}
                onClick={() => reset(s.key)}
                className="px-[14px] py-[10px] text-[13px]"
                style={
                  view === s.key
                    ? { ...quiet, borderColor: fg, backgroundColor: surface }
                    : { ...quiet, color: muted }
                }
              >
                {s.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
