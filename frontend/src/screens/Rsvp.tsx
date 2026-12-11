// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Input, Label, Badge } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Check, X, Users, Bell, Home, Calendar, Clock, Edit, AlertCircle, CheckCircle } = Icons;

// Public RSVP Page - guests open the event's public link, see details, and claim a place.
const EVENT = {
  name: "Lantern Supper at Marsden Hall",
  dateLabel: "Saturday 19 December 2026",
  timeLabel: "Doors 6:30 pm, supper at 7:15 pm",
  place: "Marsden Hall, 14 Quay Street, Bristol BS1 4RN",
  max_guests: 60,
  public_token: "mh-lantern-7q4k",
  host: "rosa.whitfield@marsdenhall.co.uk",
  cancelledOn: "8 December 2026",
};

const BASE_TAKEN = 47;

// Emails that already hold a place for this event (never shown, only checked).
const TAKEN_EMAILS = [
  "theo.marchetti@outlook.com",
  "nadia.obi@gmail.com",
  "callum.reeve@bristol.gov.uk",
  "hannah.fitzgerald@kew.org",
  "idris.okonkwo@gmail.com",
];

const AFTER = [
  { icon: "mail", title: "A confirmation email", body: "Sent to the address you give, with the date, the place and a link that is yours alone." },
  { icon: "edit", title: "Change it any time", body: "That link lets you correct your name or cancel. Cancelling frees your place for someone else." },
  { icon: "lock", title: "Held on the server", body: "Your place is saved the moment you confirm, so closing this page does not lose it." },
];

const PREVIEWS = [
  { key: "open", label: "Taking RSVPs" },
  { key: "full", label: "All places taken" },
  { key: "cancelled", label: "Event cancelled" },
  { key: "mail", label: "Confirmed, email delayed" },
  { key: "loading", label: "Loading" },
  { key: "error", label: "Link failed" },
];

function PlaceRibbon({ taken, max }) {
  const segments = 12;
  const filled = Math.min(segments, Math.round((taken / max) * segments));
  return (
    <div role="img" aria-label={taken + " of " + max + " places taken"} className="flex gap-[4px]">
      {Array.from({ length: segments }).map((_, i) => (
        <span
          key={i}
          className="h-[10px] flex-1 rounded-full"
          style={{
            backgroundColor: i < filled ? brand.accentColor : "color-mix(in srgb, " + brand.primaryColor + " 18%, transparent)",
            transition: "background-color 300ms cubic-bezier(0.5, 0, 0.1, 1)",
          }}
        />
      ))}
    </div>
  );
}

export default function Screen() {
  const navigate = useNavigate();
  const ink = brand.primaryColor;
  const blush = brand.backgroundColor;
  const muted = "color-mix(in srgb, " + ink + " 76%, " + blush + ")";
  const hair = "color-mix(in srgb, " + ink + " 18%, transparent)";
  const onDark = "color-mix(in srgb, " + blush + " 80%, " + ink + ")";
  const tint = "color-mix(in srgb, " + ink + " 6%, transparent)";

  const [scenario, setScenario] = React.useState("open");
  const [taken, setTaken] = React.useState(BASE_TAKEN);
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [errors, setErrors] = React.useState({});
  const [sending, setSending] = React.useState(false);
  const [result, setResult] = React.useState(null);
  const timer = React.useRef(null);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  const isFull = taken >= EVENT.max_guests;
  const left = Math.max(0, EVENT.max_guests - taken);

  function preview(key) {
    clearTimeout(timer.current);
    setSending(false);
    setErrors({});
    if (key === "mail") {
      setScenario("open");
      setTaken(BASE_TAKEN + 1);
      setResult({ name: name || "Priya Raghunathan", email: email || "priya.raghunathan@gmail.com", mailDelayed: true });
      return;
    }
    setResult(null);
    setTaken(key === "full" ? EVENT.max_guests : BASE_TAKEN);
    setScenario(key);
  }

  function submit(e) {
    e.preventDefault();
    const next = {};
    if (!name.trim()) next.name = "Enter the name to put on the door list.";
    if (!email.trim()) next.email = "Enter an email so we can send your confirmation.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "That address is missing an @ or a domain. Try name@example.com.";
    else if (TAKEN_EMAILS.includes(email.trim().toLowerCase())) next.email = "This email already holds a place for this supper. One RSVP per guest.";
    if (isFull) next.form = "All " + EVENT.max_guests + " places are taken, so the server did not record this RSVP.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setSending(true);
    timer.current = setTimeout(() => {
      setSending(false);
      setTaken((t) => t + 1);
      setResult({ name: name.trim(), email: email.trim(), mailDelayed: false });
    }, 650);
  }

  const css =
    ".rsvpf:focus-visible{outline:2px solid " + brand.accentColor + ";outline-offset:3px}" +
    ".rsvpf-l:focus-visible{outline:2px solid " + blush + ";outline-offset:3px}" +
    "@keyframes rsvpIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}" +
    ".rsvp-in{animation:rsvpIn 350ms cubic-bezier(0.5,0,0.1,1) both}" +
    "@media (prefers-reduced-motion:reduce){.rsvp-in{animation:none}}";

  const panelBase = "rounded-[28px] border p-[20px]";
  const statusWord = scenario === "cancelled" ? "Cancelled" : isFull ? "Full" : "Taking RSVPs";

  function Shell({ children }) {
    return (
      <div className="min-h-full" style={{ backgroundColor: blush, color: ink, fontFamily: brand.fontBody }}>
        <style>{css}</style>
        <div className="mx-auto w-full max-w-[1120px] px-[20px] py-[28px]">{children}</div>
      </div>
    );
  }

  const topBar = (
    <div className="flex flex-wrap items-center justify-between gap-[14px] border-b pb-[14px]" style={{ borderColor: hair }}>
      <p className="text-[13px]" style={{ color: muted }}>
        Invitation from <span style={{ color: ink }}>{EVENT.host}</span>, link {EVENT.public_token}
      </p>
      <Badge
        className="rounded-full border px-[14px] py-[4px] text-[13px]"
        style={{
          borderColor: scenario === "cancelled" || isFull ? hair : brand.accentColor,
          backgroundColor: "transparent",
          color: scenario === "cancelled" || isFull ? muted : brand.accentColor,
        }}
      >
        {statusWord}
      </Badge>
    </div>
  );

  if (scenario === "loading") {
    return (
      <Shell>
        {topBar}
        <div aria-busy="true" aria-label="Loading this invitation" className="mt-[28px] animate-pulse space-y-[20px]">
          <div className="h-[36px] w-[70%] rounded-full" style={{ backgroundColor: tint }} />
          <div className="h-[18px] w-[45%] rounded-full" style={{ backgroundColor: tint }} />
          <div className="grid gap-[18px] md:grid-cols-3">
            {[0, 1, 2].map((i) => <div key={i} className="h-[112px] rounded-[28px]" style={{ backgroundColor: tint }} />)}
          </div>
          <div className="grid gap-[28px] lg:grid-cols-[1fr_420px]">
            <div className="h-[220px] rounded-[28px]" style={{ backgroundColor: tint }} />
            <div className="h-[320px] rounded-[28px]" style={{ backgroundColor: tint }} />
          </div>
        </div>
      </Shell>
    );
  }

  if (scenario === "error") {
    return (
      <Shell>
        {topBar}
        <div className={"mt-[28px] max-w-[420px] " + panelBase} style={{ borderColor: hair }}>
          <h1 className="text-[26px] leading-tight" style={{ fontFamily: brand.fontHeading }}>This invitation did not load</h1>
          <p className="mt-[10px] text-[15px] leading-relaxed" style={{ color: muted }}>
            The server did not answer when we asked for the event behind this link. Your place has not been claimed yet.
          </p>
          <Button
            className="rsvpf mt-[18px] min-h-[44px] rounded-full px-[28px] text-[15px]"
            style={{ backgroundColor: ink, color: blush }}
            onClick={() => preview("open")}
          >
            Load the invitation again
          </Button>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      {topBar}

      <header className="mt-[28px] max-w-[640px]">
        <h1 className="text-[30px] leading-tight" style={{ fontFamily: brand.fontHeading }}>{EVENT.name}</h1>
        <p className="mt-[10px] max-w-[420px] text-[16px] leading-relaxed" style={{ color: muted }}>
          {scenario === "cancelled"
            ? "The organiser closed this link, so no new RSVPs can be sent."
            : "One long table, mulled cider and a carol from the Quay Street choir. Tell us you are coming and we will hold a seat."}
        </p>
      </header>

      {scenario === "cancelled" ? (
        <section className={"mt-[28px] max-w-[640px] " + panelBase} style={{ borderColor: hair, backgroundColor: tint }}>
          <h2 className="flex items-center gap-[10px] text-[26px] leading-tight" style={{ fontFamily: brand.fontHeading }}>
            <X size={20} aria-hidden="true" />
            This event is no longer available
          </h2>
          <p className="mt-[10px] max-w-[420px] text-[15px] leading-relaxed" style={{ color: muted }}>
            {EVENT.host} cancelled the supper on {EVENT.cancelledOn}. The public link stays open so guests are not left guessing, but it cannot take an RSVP.
          </p>
          <p className="mt-[14px] max-w-[420px] text-[15px] leading-relaxed" style={{ color: muted }}>
            If you had already RSVPed, your place was released and no further email will be sent.
          </p>
          <Button
            className="rsvpf mt-[18px] min-h-[44px] rounded-full px-[28px] text-[15px]"
            style={{ backgroundColor: "transparent", color: ink, border: "1px solid " + hair }}
            onClick={() => navigate("manage-rsvp")}
          >
            Check an RSVP I sent earlier
          </Button>
        </section>
      ) : (
        <>
          <dl className="mt-[28px] grid gap-[18px] md:grid-cols-3">
            <div className={panelBase} style={{ borderColor: hair }}>
              <dt className="flex items-center gap-[10px] text-[13px]" style={{ color: muted }}>
                <Calendar size={14} aria-hidden="true" /> When
              </dt>
              <dd className="mt-[10px] text-[16px] leading-relaxed">{EVENT.dateLabel}</dd>
              <dd className="mt-[4px] text-[13px]" style={{ color: muted }}>{EVENT.timeLabel}</dd>
            </div>
            <div className={panelBase} style={{ borderColor: hair }}>
              <dt className="flex items-center gap-[10px] text-[13px]" style={{ color: muted }}>
                <Home size={14} aria-hidden="true" /> Where
              </dt>
              <dd className="mt-[10px] text-[16px] leading-relaxed">{EVENT.place}</dd>
            </div>
            <div className={panelBase} style={{ borderColor: hair }}>
              <dt className="flex items-center gap-[10px] text-[13px]" style={{ color: muted }}>
                <Users size={14} aria-hidden="true" /> Places
              </dt>
              <dd className="mt-[10px] text-[16px]" style={{ fontVariantNumeric: "tabular-nums" }}>
                {taken} of {EVENT.max_guests} taken
                <span className="ml-[4px]" style={{ color: isFull ? muted : brand.accentColor }}>
                  {isFull ? "(none left)" : "(" + left + " left)"}
                </span>
              </dd>
              <dd className="mt-[14px]"><PlaceRibbon taken={taken} max={EVENT.max_guests} /></dd>
            </div>
          </dl>

          <div className="mt-[28px] grid gap-[28px] lg:grid-cols-[1fr_420px]">
            <section>
              <h2 className="text-[26px] leading-tight" style={{ fontFamily: brand.fontHeading }}>After you confirm</h2>
              <ul className="mt-[18px] space-y-[18px]">
                {AFTER.map((item) => (
                  <li key={item.title} className="flex gap-[14px] border-b pb-[18px] last:border-b-0" style={{ borderColor: hair }}>
                    <span className="mt-[4px] shrink-0" style={{ color: brand.accentColor }} aria-hidden="true">
                      {item.icon === "mail" ? <Bell size={18} /> : item.icon === "edit" ? <Edit size={18} /> : <Check size={18} />}
                    </span>
                    <div className="max-w-[420px]">
                      <h3 className="text-[16px] font-semibold">{item.title}</h3>
                      <p className="mt-[4px] text-[15px] leading-relaxed" style={{ color: muted }}>{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section
              className="h-fit rounded-[28px] border p-[28px]"
              style={{ backgroundColor: ink, borderColor: ink, color: blush }}
            >
              {result ? (
                <div className="rsvp-in">
                  <span
                    className="flex h-[44px] w-[44px] items-center justify-center rounded-full"
                    style={{ backgroundColor: brand.accentColor, color: blush }}
                  >
                    <CheckCircle size={20} aria-hidden="true" />
                  </span>
                  <h2 className="mt-[18px] text-[26px] leading-tight" style={{ fontFamily: brand.fontHeading }}>
                    You have a place, {result.name.split(" ")[0]}
                  </h2>
                  <p className="mt-[10px] text-[15px] leading-relaxed" style={{ color: onDark }}>
                    {EVENT.name}, {EVENT.dateLabel}. You are guest number{" "}
                    <span style={{ fontVariantNumeric: "tabular-nums", color: blush }}>{taken}</span> of {EVENT.max_guests}.
                  </p>
                  <p className="mt-[18px] flex gap-[10px] rounded-[28px] border p-[18px] text-[14px] leading-relaxed"
                     style={{ borderColor: "color-mix(in srgb, " + blush + " 32%, transparent)", color: onDark }}>
                    <span className="mt-[2px] shrink-0" aria-hidden="true">
                      {result.mailDelayed ? <Clock size={16} /> : <Check size={16} />}
                    </span>
                    {result.mailDelayed
                      ? "Your place is recorded. The confirmation email to " + result.email + " is queued, our email provider is slow to answer. It will go out on its own, and your place is safe meanwhile."
                      : "Confirmation sent to " + result.email + ", with a link that lets you change your name or cancel."}
                  </p>
                  <Button
                    className="rsvpf-l mt-[18px] min-h-[44px] w-full rounded-full text-[15px]"
                    style={{ backgroundColor: brand.accentColor, color: blush }}
                    onClick={() => navigate("manage-rsvp")}
                  >
                    Change or cancel my place
                  </Button>
                </div>
              ) : (
                <form noValidate onSubmit={submit} className="space-y-[18px]">
                  <div>
                    <h2 className="text-[26px] leading-tight" style={{ fontFamily: brand.fontHeading }}>
                      {isFull ? "The table is full" : "Claim a place"}
                    </h2>
                    <p className="mt-[10px] text-[15px] leading-relaxed" style={{ color: onDark }}>
                      {isFull
                        ? "All " + EVENT.max_guests + " places are taken. If a guest cancels, a place opens here again."
                        : "No account needed. Two fields and you are on the door list."}
                    </p>
                  </div>

                  {errors.form ? (
                    <p role="alert" className="flex gap-[10px] rounded-[28px] border p-[18px] text-[14px] leading-relaxed"
                       style={{ borderColor: blush, color: blush }}>
                      <span className="mt-[2px] shrink-0" aria-hidden="true"><AlertCircle size={16} /></span>
                      {errors.form}
                    </p>
                  ) : null}

                  <div>
                    <Label htmlFor="rsvp-name" className="block text-[14px] font-semibold" style={{ color: blush }}>
                      Your name
                    </Label>
                    <p id="rsvp-name-help" className="mt-[4px] text-[13px]" style={{ color: onDark }}>
                      As it should read on the door list.
                    </p>
                    <Input
                      id="rsvp-name"
                      name="name"
                      value={name}
                      disabled={isFull || sending}
                      onChange={(e) => setName(e.target.value)}
                      aria-invalid={errors.name ? "true" : undefined}
                      aria-describedby={errors.name ? "rsvp-name-err" : "rsvp-name-help"}
                      className="rsvpf-l mt-[10px] min-h-[44px] w-full rounded-full border-0 px-[18px] text-[16px]"
                      style={{ backgroundColor: blush, color: ink, opacity: isFull ? 0.55 : 1 }}
                    />
                    {errors.name ? (
                      <p id="rsvp-name-err" className="mt-[10px] flex gap-[4px] text-[13px]" style={{ color: blush }}>
                        <span className="mt-[2px] shrink-0" aria-hidden="true"><AlertCircle size={14} /></span>
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <Label htmlFor="rsvp-email" className="block text-[14px] font-semibold" style={{ color: blush }}>
                      Email
                    </Label>
                    <p id="rsvp-email-help" className="mt-[4px] text-[13px]" style={{ color: onDark }}>
                      Your confirmation and your cancel link go here.
                    </p>
                    <Input
                      id="rsvp-email"
                      name="email"
                      type="email"
                      value={email}
                      disabled={isFull || sending}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={errors.email ? "true" : undefined}
                      aria-describedby={errors.email ? "rsvp-email-err" : "rsvp-email-help"}
                      className="rsvpf-l mt-[10px] min-h-[44px] w-full rounded-full border-0 px-[18px] text-[16px]"
                      style={{ backgroundColor: blush, color: ink, opacity: isFull ? 0.55 : 1 }}
                    />
                    {errors.email ? (
                      <div id="rsvp-email-err" className="mt-[10px] text-[13px]" style={{ color: blush }}>
                        <p className="flex gap-[4px]">
                          <span className="mt-[2px] shrink-0" aria-hidden="true"><AlertCircle size={14} /></span>
                          {errors.email}
                        </p>
                        {errors.email.indexOf("already holds") > -1 ? (
                          <button
                            type="button"
                            onClick={() => navigate("manage-rsvp")}
                            className="rsvpf-l mt-[10px] rounded-full underline"
                            style={{ color: blush }}
                          >
                            Open the RSVP that is already on file
                          </button>
                        ) : null}
                      </div>
                    ) : null}
                  </div>

                  <Button
                    type="submit"
                    disabled={isFull || sending}
                    aria-disabled={isFull || sending ? "true" : undefined}
                    className="rsvpf-l min-h-[44px] w-full rounded-full text-[15px] font-semibold"
                    style={{
                      backgroundColor: isFull ? "transparent" : brand.accentColor,
                      color: blush,
                      border: isFull ? "1px solid color-mix(in srgb, " + blush + " 40%, transparent)" : "1px solid " + brand.accentColor,
                      cursor: isFull || sending ? "not-allowed" : "pointer",
                      opacity: sending ? 0.75 : 1,
                      transition: "opacity 300ms cubic-bezier(0.5, 0, 0.1, 1)",
                    }}
                  >
                    {isFull ? "No places left" : sending ? "Saving your place" : "Confirm my place"}
                  </Button>

                  <p className="text-[13px]" style={{ color: onDark }}>
                    Already told us you are coming?{" "}
                    <button type="button" onClick={() => navigate("manage-rsvp")} className="rsvpf-l rounded-full underline" style={{ color: blush }}>
                      Manage your RSVP
                    </button>
                  </p>
                </form>
              )}
            </section>
          </div>
        </>
      )}

      <footer className="mt-[28px] border-t pt-[18px]" style={{ borderColor: hair }}>
        <p className="max-w-[420px] text-[13px] leading-relaxed" style={{ color: muted }}>
          Lists and counts for this supper are kept on the server by rsvp react django. Hosting your own evening?{" "}
          <button type="button" onClick={() => navigate("sign-in")} className="rsvpf rounded-full underline" style={{ color: brand.accentColor }}>
            Sign in as an organiser
          </button>
        </p>
        <div className="mt-[14px] flex flex-wrap items-center gap-[10px]">
          <span className="text-[13px]" style={{ color: muted }}>Preview this page as:</span>
          {PREVIEWS.map((p) => {
            const on = p.key === scenario || (p.key === "full" && isFull) || (p.key === "mail" && result && result.mailDelayed);
            return (
              <button
                key={p.key}
                type="button"
                onClick={() => preview(p.key)}
                aria-pressed={on ? "true" : "false"}
                className="rsvpf min-h-[44px] rounded-full border px-[14px] text-[13px]"
                style={{
                  borderColor: on ? ink : hair,
                  backgroundColor: on ? ink : "transparent",
                  color: on ? blush : muted,
                  transition: "background-color 300ms cubic-bezier(0.5, 0, 0.1, 1)",
                }}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </footer>
    </Shell>
  );
}
