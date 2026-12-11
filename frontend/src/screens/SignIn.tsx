// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { api } from "@/api/client";
import { setSessionToken } from "@/lib/api";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Input, Label, Tabs } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Check, FileText, AlertCircle, CheckCircle } = Icons;

// Bloomlist - organiser sign in / create account (US-001, US-002)
const PRODUCT = "Bloomlist";

const SEEDED_ACCOUNTS = [
  "mara.feldt@tulipvine.co",
  "jonas.ek@kvarteret.se",
  "priya.raman@northfold.org",
];

const THIS_WEEK = [
  {
    id: "ev-2041",
    name: "Winter wreath workshop",
    when: "Thu 17 Dec, 18:30",
    place: "Kvarteret Studio, Malmö",
    rsvps: 18,
    max: 24,
  },
  {
    id: "ev-2038",
    name: "Solstice supper club",
    when: "Sat 19 Dec, 19:00",
    place: "Northfold Greenhouse",
    rsvps: 32,
    max: 32,
  },
  {
    id: "ev-2052",
    name: "New year bouquet lab",
    when: "Tue 5 Jan, 10:00",
    place: "Tulipvine Loft, Göteborg",
    rsvps: 7,
    max: 20,
  },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Screen() {
  const navigate = useNavigate();
  const [mode, setMode] = React.useState("signin");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [errors, setErrors] = React.useState({});
  const [formError, setFormError] = React.useState(null);
  const [status, setStatus] = React.useState("idle"); // idle | submitting | done
  const [accounts, setAccounts] = React.useState(SEEDED_ACCOUNTS);
  const timerRef = React.useRef(null);

  React.useEffect(() => () => timerRef.current && clearTimeout(timerRef.current), []);

  const busy = status === "submitting";

  function switchMode(next) {
    setMode(next);
    setErrors({});
    setFormError(null);
    setStatus("idle");
    setPassword("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const found = {};
    const value = email.trim().toLowerCase();

    if (!value) found.email = "Enter the email address you organise with.";
    else if (!EMAIL_RE.test(value)) found.email = "This needs an @ and a domain, like name@studio.se.";

    if (!password) found.password = "Enter your password.";
    else if (mode === "signup" && password.length < 8)
      found.password = "Use at least 8 characters.";

    setErrors(found);
    setFormError(null);
    if (Object.keys(found).length > 0) return;

    if (mode === "signup") {
      setStatus("submitting");
      try {
        const { data, error, response } = await api.POST("/api/auth/signup", {
          body: { email: value, password },
        });
        if (error) {
          setStatus("idle");
          if (response && response.status === 409) {
            setErrors({ email: "duplicate" });
            return;
          }
          const fieldErrors = {};
          (error.field_errors || []).forEach((fe) => {
            fieldErrors[fe.field] = fe.message;
          });
          if (Object.keys(fieldErrors).length > 0) {
            setErrors(fieldErrors);
          } else {
            setFormError(error.message || "Something went wrong. Please try again.");
          }
          return;
        }
        setSessionToken(data.session_token);
        setAccounts(accounts.concat(value));
        setStatus("done");
      } catch {
        setStatus("idle");
        setFormError("Something went wrong. Please try again.");
      }
      return;
    }

    setStatus("submitting");
    timerRef.current = setTimeout(() => {
      if (password.length < 8) {
        setStatus("idle");
        setFormError("That email and password do not match an account. Check both and try again.");
        return;
      }
      setStatus("done");
    }, 700);
  }

  const line = "var(--bl-line)";
  const fieldBase =
    "bl-focus mt-[4px] h-[44px] w-full rounded-full border px-[14px] text-[15px] outline-none";

  function fieldStyle(hasError) {
    return {
      borderColor: hasError ? "var(--bl-accent)" : line,
      backgroundColor: "white",
      color: "var(--bl-fg)",
      fontFamily: brand.fontBody,
    };
  }

  return (
    <div
      className="min-h-screen"
      style={{
        "--bl-fg": brand.primaryColor,
        "--bl-bg": brand.backgroundColor,
        "--bl-accent": brand.accentColor,
        "--bl-line": `color-mix(in srgb, ${brand.primaryColor} 18%, transparent)`,
        "--bl-muted": `color-mix(in srgb, ${brand.primaryColor} 78%, ${brand.backgroundColor})`,
        "--bl-surface": `color-mix(in srgb, white 60%, ${brand.backgroundColor})`,
        "--bl-soft": `color-mix(in srgb, white 35%, ${brand.backgroundColor})`,
        backgroundColor: brand.backgroundColor,
        color: brand.primaryColor,
        fontFamily: brand.fontBody,
      }}
    >
      <style>{`
        .bl-focus:focus-visible{outline:2px solid var(--bl-accent);outline-offset:2px;}
        .bl-link{transition:color 300ms cubic-bezier(.5,0,.1,1);}
        .bl-link:hover{color:var(--bl-accent);}
        .bl-cta{transition:transform 300ms cubic-bezier(.5,0,.1,1),opacity 300ms cubic-bezier(.5,0,.1,1);}
        .bl-cta:hover:not(:disabled){transform:translateY(-1px);}
        .bl-cta:active:not(:disabled){transform:translateY(0);opacity:.9;}
        .bl-cta:disabled{opacity:.6;cursor:not-allowed;}
        .bl-rise{animation:bl-rise 350ms cubic-bezier(.5,0,.1,1) both;}
        @keyframes bl-rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
        @media (prefers-reduced-motion: reduce){
          .bl-rise{animation:none}
          .bl-cta:hover:not(:disabled){transform:none}
          *{transition-duration:1ms !important}
        }
      `}</style>

      <header className="border-b" style={{ borderColor: line }}>
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-[14px] px-[20px] py-[14px]">
          <p className="text-[26px] leading-none" style={{ fontFamily: brand.fontHeading }}>
            {PRODUCT}
          </p>
          <button
            type="button"
            onClick={() => navigate("docs")}
            className="bl-focus bl-link inline-flex min-h-[44px] items-center gap-[10px] rounded-full border px-[18px] text-[14px]"
            style={{ borderColor: line, color: "var(--bl-muted)" }}
          >
            <FileText aria-hidden="true" className="h-4 w-4" />
            Setup and API docs
          </button>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1120px] grid-cols-1 gap-[28px] px-[20px] py-[28px] lg:grid-cols-12">
        <section className="order-2 lg:order-1 lg:col-span-7">
          <h1
            className="max-w-[16ch] text-[30px] leading-[1.2]"
            style={{ fontFamily: brand.fontHeading }}
          >
            Every guest list, counted down to the last seat.
          </h1>
          <p
            className="mt-[14px] max-w-[52ch] text-[16px] leading-[1.5]"
            style={{ color: "var(--bl-muted)" }}
          >
            Create an event, share one public link, and watch replies land. {PRODUCT} closes the
            list the moment the last seat goes, and turns away a second reply from the same email.
            Free for every event you run.
          </p>

          <h2 className="mt-[28px] text-[15px] font-semibold">Happening this week on {PRODUCT}</h2>
          <ul className="mt-[14px] rounded-[28px] border" style={{ borderColor: line, backgroundColor: "var(--bl-soft)" }}>
            {THIS_WEEK.map((ev, i) => {
              const full = ev.rsvps >= ev.max;
              const pct = Math.round((ev.rsvps / ev.max) * 100);
              return (
                <li
                  key={ev.id}
                  className={
                    "flex flex-wrap items-center justify-between gap-[14px] px-[20px] py-[18px]" +
                    (i > 0 ? " border-t" : "")
                  }
                  style={{ borderColor: line }}
                >
                  <div className="min-w-[180px]">
                    <p className="text-[16px] font-semibold">{ev.name}</p>
                    <p className="mt-[4px] text-[14px]" style={{ color: "var(--bl-muted)" }}>
                      {ev.when} at {ev.place}
                    </p>
                  </div>
                  <div className="text-right">
                    <p
                      className="text-[13px] font-semibold"
                      style={{ fontVariantNumeric: "tabular-nums", color: "var(--bl-muted)" }}
                    >
                      {ev.rsvps} of {ev.max} seats {full ? "taken" : "filled"}
                    </p>
                    <div className="mt-[4px] flex items-center justify-end gap-[10px]">
                      <span
                        className="block h-[10px] w-[96px] overflow-hidden rounded-full"
                        style={{ backgroundColor: line }}
                        aria-hidden="true"
                      >
                        <span
                          className="block h-full rounded-full"
                          style={{
                            width: pct + "%",
                            backgroundColor: full ? "var(--bl-fg)" : "var(--bl-accent)",
                          }}
                        />
                      </span>
                      <span
                        className="rounded-full border px-[10px] py-[4px] text-[13px] font-semibold"
                        style={{
                          borderColor: full ? "var(--bl-fg)" : "var(--bl-accent)",
                          color: full ? "var(--bl-fg)" : "var(--bl-accent)",
                        }}
                      >
                        {full ? "Full" : "Open"}
                      </span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <p className="mt-[18px] text-[14px]" style={{ color: "var(--bl-muted)" }}>
            Guests never sign in. They open the event link, leave a name and email, and get a
            confirmation with their own cancel link.{" "}
            <button
              type="button"
              onClick={() => navigate("rsvp")}
              className="bl-focus rounded-full font-semibold underline underline-offset-4"
              style={{ color: "var(--bl-accent)" }}
            >
              See a public RSVP page
            </button>
          </p>
        </section>

        <section
          aria-labelledby="auth-heading"
          className="order-1 w-full max-w-[420px] self-start rounded-[28px] border p-[20px] lg:order-2 lg:col-span-5 sm:p-[28px]"
          style={{ borderColor: line, backgroundColor: "var(--bl-surface)" }}
        >
          <h2 id="auth-heading" className="text-[26px] leading-tight" style={{ fontFamily: brand.fontHeading }}>
            {mode === "signin" ? "Sign in to your events" : "Create an organiser account"}
          </h2>
          <p className="mt-[4px] text-[14px]" style={{ color: "var(--bl-muted)" }}>
            {mode === "signin"
              ? "Only your own events and guest lists are shown."
              : "An email and a password. That is the whole sign-up."}
          </p>

          <Tabs
            className="mt-[18px]"
            tabs={[
              { key: "signin", label: "Sign in" },
              { key: "signup", label: "Create account" },
            ]}
            active={mode}
            onChange={switchMode}
          />

          {status === "done" ? (
            <div
              key={mode + "-done"}
              className="bl-rise mt-[20px] rounded-[28px] border p-[20px]"
              style={{ borderColor: line, backgroundColor: "white" }}
            >
              <p className="flex items-center gap-[10px] text-[16px] font-semibold">
                <CheckCircle aria-hidden="true" className="h-5 w-5" style={{ color: brand.accentColor }} />
                {mode === "signup" ? "Account created" : "Signed in"}
              </p>
              <p className="mt-[10px] text-[14px] leading-[1.5]" style={{ color: "var(--bl-muted)" }}>
                You are signed in as {email.trim().toLowerCase()}. Your dashboard lists the events you
                own and the confirmed count for each.
              </p>
              <Button
                type="button"
                onClick={() => navigate("dashboard")}
                className="bl-focus bl-cta mt-[18px] h-[44px] w-full rounded-full border-0 text-[15px] font-semibold"
                style={{ backgroundColor: brand.accentColor, color: "white" }}
              >
                Open my events
              </Button>
            </div>
          ) : (
            <form key={mode} className="bl-rise mt-[20px]" onSubmit={handleSubmit} noValidate>
              <div aria-live="polite">
                {formError ? (
                  <p
                    role="alert"
                    className="mb-[18px] flex items-start gap-[10px] rounded-[18px] border px-[14px] py-[10px] text-[14px] leading-[1.5]"
                    style={{
                      borderColor: brand.accentColor,
                      color: brand.accentColor,
                      backgroundColor: "white",
                    }}
                  >
                    <AlertCircle aria-hidden="true" className="mt-[4px] h-4 w-4 shrink-0" />
                    <span>{formError}</span>
                  </p>
                ) : null}
              </div>

              <div>
                <Label htmlFor="organiser-email" className="text-[13px] font-semibold">
                  Email address
                </Label>
                <Input
                  id="organiser-email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  value={email}
                  disabled={busy}
                  aria-invalid={errors.email ? "true" : "false"}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  onChange={(e) => setEmail(e.target.value)}
                  className={fieldBase}
                  style={fieldStyle(!!errors.email)}
                />
                {errors.email === "duplicate" ? (
                  <p id="email-error" className="mt-[4px] text-[13px] leading-[1.5]" style={{ color: brand.accentColor }}>
                    That email already has an account.{" "}
                    <button
                      type="button"
                      onClick={() => switchMode("signin")}
                      className="bl-focus rounded-full font-semibold underline underline-offset-4"
                    >
                      Sign in instead
                    </button>
                  </p>
                ) : errors.email ? (
                  <p id="email-error" className="mt-[4px] text-[13px]" style={{ color: brand.accentColor }}>
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div className="mt-[18px]">
                <div className="flex items-center justify-between gap-[10px]">
                  <Label htmlFor="organiser-password" className="text-[13px] font-semibold">
                    Password
                  </Label>
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="bl-focus bl-link inline-flex min-h-[44px] items-center rounded-full px-[10px] text-[13px] font-semibold"
                    style={{ color: "var(--bl-muted)" }}
                  >
                    {showPassword ? "Hide password" : "Show password"}
                  </button>
                </div>
                {mode === "signup" ? (
                  <p id="password-hint" className="text-[13px]" style={{ color: "var(--bl-muted)" }}>
                    At least 8 characters.
                  </p>
                ) : null}
                <Input
                  id="organiser-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete={mode === "signup" ? "new-password" : "current-password"}
                  value={password}
                  disabled={busy}
                  aria-invalid={errors.password ? "true" : "false"}
                  aria-describedby={
                    errors.password
                      ? "password-error"
                      : mode === "signup"
                      ? "password-hint"
                      : undefined
                  }
                  onChange={(e) => setPassword(e.target.value)}
                  className={fieldBase}
                  style={fieldStyle(!!errors.password)}
                />
                {errors.password ? (
                  <p id="password-error" className="mt-[4px] text-[13px]" style={{ color: brand.accentColor }}>
                    {errors.password}
                  </p>
                ) : null}
              </div>

              <Button
                type="submit"
                disabled={busy}
                aria-busy={busy ? "true" : "false"}
                className="bl-focus bl-cta mt-[20px] h-[44px] w-full rounded-full border-0 text-[15px] font-semibold"
                style={{ backgroundColor: brand.accentColor, color: "white" }}
              >
                {busy
                  ? mode === "signup"
                    ? "Creating your account…"
                    : "Checking your details…"
                  : mode === "signup"
                  ? "Create account"
                  : "Sign in"}
              </Button>

              <p className="mt-[14px] text-[14px]" style={{ color: "var(--bl-muted)" }}>
                {mode === "signin" ? "First event on Bloomlist? " : "Already organising here? "}
                <button
                  type="button"
                  onClick={() => switchMode(mode === "signin" ? "signup" : "signin")}
                  className="bl-focus rounded-full font-semibold underline underline-offset-4"
                  style={{ color: "var(--bl-accent)" }}
                >
                  {mode === "signin" ? "Create an account" : "Sign in"}
                </button>
              </p>
            </form>
          )}

          <div className="mt-[20px] border-t pt-[14px]" style={{ borderColor: line }}>
            <p className="text-[13px] leading-[1.5]" style={{ color: "var(--bl-muted)" }}>
              Passwords are stored as a hash, never in plain text. Bloomlist has no paid tier and
              asks for no card.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
