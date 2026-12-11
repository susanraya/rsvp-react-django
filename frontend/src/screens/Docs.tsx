// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataTable } from "@/blocks";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Button, Label, Select, Checkbox, Tabs } = UI;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { Check, X, User, Users, Calendar, Clock, Download, AlertCircle, CheckCircle } = Icons;

const PRODUCT = "rsvp react django";
const UPDATED = "11 December 2026";

const tone = (hex, a) => {
  const h = hex.replace("#", "");
  const f = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(f, 16);
  return "rgba(" + ((n >> 16) & 255) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")";
};

const TABS = [
  { key: "setup", label: "Run it locally" },
  { key: "config", label: "Configuration" },
  { key: "api", label: "REST API" },
];

const STEPS = [
  { title: "Clone and install", cmd: "git clone <repo-url> rsvp\ncd rsvp/api && pip install -r requirements.txt", note: "Python 3.12 and Node 20 or newer." },
  { title: "Create the tables", cmd: "python manage.py migrate", note: "Reads DATABASE_URL and creates organiser, session_token, event and guest." },
  { title: "Start the Django API", cmd: "python manage.py runserver 8000", note: "Serves every route under http://localhost:8000/api." },
  { title: "Start the React app", cmd: "cd ../web && npm install && npm run dev", note: "React 19 on http://localhost:5173, talking to the API above." },
];

const ENV_TEMPLATE = [
  "DATABASE_URL=<database-connection-string>",
  "DJANGO_SECRET_KEY=<django-secret-key>",
  "SESSION_LIFETIME_HOURS=<session-lifetime-hours>",
  "EMAIL_PROVIDER_API_KEY=<email-provider-api-key>",
  "EMAIL_FROM=rsvp@<your-domain>",
  "PUBLIC_BASE_URL=http://localhost:5173",
].join("\n");

const ENV_VARS = [
  { key: "DATABASE_URL", value: "<database-connection-string>", note: "PostgreSQL connection string. Every event and guest row is written here." },
  { key: "DJANGO_SECRET_KEY", value: "<django-secret-key>", note: "Signs session tokens. Generate a fresh one per environment." },
  { key: "SESSION_LIFETIME_HOURS", value: "<session-lifetime-hours>", note: "How long an organiser stays signed in before the token expires." },
  { key: "EMAIL_PROVIDER_API_KEY", value: "<email-provider-api-key>", note: "SendGrid key used to send the RSVP confirmation with the guest's manage link." },
  { key: "EMAIL_FROM", value: "rsvp@<your-domain>", note: "Sender address on confirmation and cancellation emails." },
  { key: "PUBLIC_BASE_URL", value: "http://localhost:5173", note: "Used to build public_token and manage_token links inside emails." },
];

const CHECKS = [
  { key: "db", label: "DATABASE_URL", result: "Connected, 4 tables migrated", ok: true },
  { key: "secret", label: "DJANGO_SECRET_KEY", result: "Set, 64 characters", ok: true },
  { key: "mail", label: "EMAIL_PROVIDER_API_KEY", result: "Not set. RSVPs will save, confirmation emails will not send.", ok: false },
  { key: "url", label: "PUBLIC_BASE_URL", result: "http://localhost:5173", ok: true },
];

const WALKTHROUGH = [
  { key: "run", label: "Both servers answer on 8000 and 5173" },
  { key: "account", label: "Organiser account created through POST /api/auth/signup" },
  { key: "event", label: "Event created and a public_token returned" },
  { key: "rsvp", label: "Test RSVP accepted on the public link" },
];

const EP_COLUMNS = [
  { key: "method", label: "Method" },
  { key: "path", label: "Path" },
  { key: "purpose", label: "What it does" },
  { key: "auth", label: "Access" },
];

const ENDPOINTS = [
  { id: "signup", method: "POST", path: "/api/auth/signup", purpose: "Create an organiser account", auth: "Public",
    req: 'curl -X POST http://localhost:8000/api/auth/signup \\\n  -H "Content-Type: application/json" \\\n  -d \'{"email":"noor@kestrelhall.co.uk","password":"<organiser-password>"}\'',
    res: '201 Created\n{ "organiser": { "id": 7, "email": "noor@kestrelhall.co.uk" } }' },
  { id: "login", method: "POST", path: "/api/auth/login", purpose: "Start an organiser session", auth: "Public",
    req: 'curl -X POST http://localhost:8000/api/auth/login -c cookies.txt \\\n  -d \'{"email":"noor@kestrelhall.co.uk","password":"<organiser-password>"}\'',
    res: '200 OK\n{ "expires_at": "2026-12-12T08:30:00Z" }   // session_token set as a cookie' },
  { id: "events", method: "GET", path: "/api/events", purpose: "List the events you own", auth: "Organiser session",
    req: 'curl http://localhost:8000/api/events -b cookies.txt',
    res: '200 OK\n[{ "id": 12, "name": "Winter supper, Kestrel Hall", "event_date": "2027-01-17",\n   "place": "Kestrel Hall, Leeds", "max_guests": 60, "status": "open" }]' },
  { id: "create", method: "POST", path: "/api/events", purpose: "Create an event and get its public link", auth: "Organiser session",
    req: 'curl -X POST http://localhost:8000/api/events -b cookies.txt \\\n  -d \'{"name":"Winter supper, Kestrel Hall","event_date":"2027-01-17",\n       "place":"Kestrel Hall, Leeds","max_guests":60}\'',
    res: '201 Created\n{ "id": 12, "public_token": "<event-public-token>", "status": "open" }' },
  { id: "guests", method: "GET", path: "/api/events/{id}/guests", purpose: "Read the guest list and count", auth: "Owner only",
    req: 'curl http://localhost:8000/api/events/12/guests -b cookies.txt',
    res: '200 OK\n{ "confirmed": 41, "max_guests": 60,\n  "guests": [{ "name": "Priya Raman", "email": "priya.raman@gmail.com", "source": "public" }] }' },
  { id: "addguest", method: "POST", path: "/api/events/{id}/guests", purpose: "Add a guest by hand", auth: "Owner only",
    req: 'curl -X POST http://localhost:8000/api/events/12/guests -b cookies.txt \\\n  -d \'{"name":"Tomas Berg","email":"tomas.berg@outlook.com"}\'',
    res: '201 Created   // 409 Conflict if the event is full or the email already replied' },
  { id: "public", method: "GET", path: "/api/public/events/{public_token}", purpose: "Read an event for the public page", auth: "No sign-in",
    req: 'curl http://localhost:8000/api/public/events/<event-public-token>',
    res: '200 OK\n{ "name": "Winter supper, Kestrel Hall", "places_left": 19, "status": "open" }\n410 Gone if the organiser cancelled it' },
  { id: "rsvp", method: "POST", path: "/api/public/events/{public_token}/rsvp", purpose: "Record a guest RSVP", auth: "No sign-in",
    req: 'curl -X POST http://localhost:8000/api/public/events/<event-public-token>/rsvp \\\n  -d \'{"name":"Priya Raman","email":"priya.raman@gmail.com"}\'',
    res: '201 Created\n{ "manage_token": "<guest-manage-token>" }   // 409 when full or already replied' },
];

export default function Screen() {
  const navigate = useNavigate();
  const [tab, setTab] = React.useState("setup");
  const [copied, setCopied] = React.useState("");
  const [ticked, setTicked] = React.useState({ run: true, account: false, event: false, rsvp: false });
  const [check, setCheck] = React.useState("idle");
  const [selected, setSelected] = React.useState(null);

  const ink = brand.primaryColor;
  const muted = tone(ink, 0.68);
  const line = tone(ink, 0.14);
  const surface = "rgba(255,255,255,0.55)";
  const ring = { ["--tw-ring-color"]: brand.accentColor };

  React.useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(""), 1000);
    return () => clearTimeout(t);
  }, [copied]);

  React.useEffect(() => {
    if (check !== "checking") return;
    const t = setTimeout(() => setCheck("done"), 1000);
    return () => clearTimeout(t);
  }, [check]);

  React.useEffect(() => {
    if (!selected) return;
    const onKey = (e) => { if (e.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const copy = (id, text) => {
    try { if (navigator.clipboard) navigator.clipboard.writeText(text); } catch (e) {}
    setCopied(id);
  };

  const doneCount = WALKTHROUGH.filter((w) => ticked[w.key]).length;

  const CodeBlock = ({ text, label }) => (
    <pre aria-label={label} tabIndex={0} className="mt-[10px] overflow-x-auto rounded-[18px] px-[18px] py-[14px] text-[13px] leading-[1.6] focus-visible:outline-none focus-visible:ring-2"
      style={{ backgroundColor: ink, color: brand.backgroundColor, fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", ...ring }}>
      <code>{text}</code>
    </pre>
  );

  const Panel = ({ children, className = "" }) => (
    <section className={"rounded-[24px] border p-[28px] " + className} style={{ borderColor: line, backgroundColor: surface }}>
      {children}
    </section>
  );

  const CopyButton = ({ id, text, label }) => (
    <button type="button" onClick={() => copy(id, text)} aria-label={label}
      className="inline-flex h-11 shrink-0 items-center gap-[4px] rounded-full border px-[14px] text-[13px] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2"
      style={{ borderColor: line, color: ink, transitionTimingFunction: "cubic-bezier(0.5,0,0.1,1)", ...ring }}>
      {copied === id ? <Check size={14} aria-hidden="true" /> : null}
      {copied === id ? "Copied" : "Copy"}
    </button>
  );

  return (
    <div className="min-h-full px-[18px] py-[28px]" style={{ backgroundColor: brand.backgroundColor, color: ink, fontFamily: brand.fontBody }}>
      <style>{`
        @keyframes docsRise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        .docs-rise { animation: docsRise 350ms cubic-bezier(0.5,0,0.1,1) both; }
        @media (prefers-reduced-motion: reduce) { .docs-rise { animation: none; } }
      `}</style>

      <div className="mx-auto max-w-[1120px]">
        <header className="flex flex-wrap items-end justify-between gap-[20px]">
          <div className="max-w-[560px]">
            <h1 className="text-[30px] leading-[1.2]" style={{ fontFamily: brand.fontHeading }}>Setup and API docs</h1>
            <p className="mt-[10px] text-[16px] leading-[1.55]" style={{ color: muted }}>
              Everything needed to run {PRODUCT} on your own machine: the database connection, the email provider key, and the calls that take you from a new organiser account to a test RSVP.
            </p>
          </div>
          <Button onClick={() => copy("env", ENV_TEMPLATE)}
            className="h-11 rounded-full px-[20px] text-[15px] focus-visible:ring-2"
            style={{ backgroundColor: brand.accentColor, color: brand.backgroundColor, borderColor: brand.accentColor, ...ring }}>
            {copied === "env" ? <Check size={16} aria-hidden="true" /> : <Download size={16} aria-hidden="true" />}
            {copied === "env" ? "Copied to clipboard" : "Copy .env template"}
          </Button>
        </header>

        <div className="mt-[20px] flex flex-wrap items-center gap-[10px] text-[13px]" style={{ color: muted }}>
          <span className="rounded-full border px-[14px] py-[4px]" style={{ borderColor: line }}>Django 5 and React 19</span>
          <span className="rounded-full border px-[14px] py-[4px]" style={{ borderColor: line }}>Updated {UPDATED}</span>
          <span className="inline-flex items-center gap-[4px] rounded-full border px-[14px] py-[4px]" style={{ borderColor: line }}>
            <Clock size={13} aria-hidden="true" /> Read from the main branch, 2 days old
          </span>
        </div>

        <div className="mt-[28px]">
          <Tabs tabs={TABS} active={tab} onChange={setTab} />
        </div>

        {tab === "setup" ? (
          <div key="setup" className="docs-rise mt-[20px] grid gap-[18px] lg:grid-cols-3">
            <Panel className="lg:col-span-2">
              <h2 className="text-[26px] leading-[1.25]" style={{ fontFamily: brand.fontHeading }}>Four commands to a running app</h2>
              <ol className="mt-[18px]">
                {STEPS.map((s, i) => (
                  <li key={s.title} className={"py-[18px] " + (i === 0 ? "" : "border-t")} style={{ borderColor: line }}>
                    <h3 className="text-[16px] font-semibold">{s.title}</h3>
                    <p className="mt-[4px] text-[14px] leading-[1.55]" style={{ color: muted }}>{s.note}</p>
                    <CodeBlock text={s.cmd} label={s.title + " commands"} />
                  </li>
                ))}
              </ol>
            </Panel>

            <Panel>
              <h2 className="text-[16px] font-semibold">End to end check</h2>
              <p className="mt-[4px] text-[14px] leading-[1.55]" style={{ color: muted }}>
                Tick these off once each one answers. They are the same four calls the REST tab documents.
              </p>
              <p className="mt-[18px] text-[14px]" style={{ fontVariantNumeric: "tabular-nums" }}>
                <span className="text-[26px]" style={{ fontFamily: brand.fontHeading }}>{doneCount}</span> of {WALKTHROUGH.length} confirmed
              </p>
              <div className="mt-[10px] h-[6px] w-full overflow-hidden rounded-full" style={{ backgroundColor: tone(ink, 0.12) }}>
                <div className="h-full rounded-full transition-[width] duration-1000" style={{ width: (doneCount / WALKTHROUGH.length) * 100 + "%", backgroundColor: brand.accentColor, transitionTimingFunction: "cubic-bezier(0.5,0,0.1,1)" }} />
              </div>
              <ul className="mt-[18px] space-y-[14px]">
                {WALKTHROUGH.map((w) => (
                  <li key={w.key} className="flex items-start gap-[10px]">
                    <Checkbox id={"wt-" + w.key} checked={ticked[w.key]} onChange={() => setTicked((p) => ({ ...p, [w.key]: !p[w.key] }))} className="mt-[4px]" style={ring} />
                    <Label htmlFor={"wt-" + w.key} className="text-[14px] leading-[1.5]" style={{ color: ticked[w.key] ? muted : ink }}>{w.label}</Label>
                  </li>
                ))}
              </ul>
              {doneCount === WALKTHROUGH.length ? (
                <p className="mt-[18px] flex items-start gap-[4px] text-[13px]" style={{ color: brand.accentColor }}>
                  <CheckCircle size={14} className="mt-[2px] shrink-0" aria-hidden="true" />
                  Your copy is working. Open the dashboard and create a real event.
                </p>
              ) : null}
            </Panel>
          </div>
        ) : null}

        {tab === "config" ? (
          <div key="config" className="docs-rise mt-[20px] grid gap-[18px] lg:grid-cols-3">
            <Panel className="lg:col-span-2">
              <h2 className="text-[26px] leading-[1.25]" style={{ fontFamily: brand.fontHeading }}>Environment file</h2>
              <p className="mt-[10px] text-[14px] leading-[1.55]" style={{ color: muted }}>
                Save these in <span className="font-semibold">api/.env</span>. Angle brackets are placeholders: replace each one with your own value and keep the file out of version control.
              </p>
              <ul className="mt-[18px]">
                {ENV_VARS.map((v, i) => (
                  <li key={v.key} className={"flex flex-wrap items-start justify-between gap-[14px] py-[18px] " + (i === 0 ? "" : "border-t")} style={{ borderColor: line }}>
                    <div className="min-w-[220px] flex-1">
                      <p className="text-[14px] font-semibold" style={{ fontVariantNumeric: "tabular-nums" }}>{v.key}</p>
                      <p className="mt-[4px] break-all text-[13px]" style={{ color: brand.accentColor, fontFamily: "ui-monospace, Menlo, monospace" }}>{v.value}</p>
                      <p className="mt-[4px] text-[14px] leading-[1.5]" style={{ color: muted }}>{v.note}</p>
                    </div>
                    <CopyButton id={v.key} text={v.key + "=" + v.value} label={"Copy the " + v.key + " line"} />
                  </li>
                ))}
              </ul>
            </Panel>

            <Panel>
              <h2 className="text-[16px] font-semibold">Configuration check</h2>
              <p className="mt-[4px] text-[14px] leading-[1.55]" style={{ color: muted }}>
                Reads the running server's settings. Nothing is written and no key is printed back.
              </p>

              {check === "idle" ? (
                <Button onClick={() => setCheck("checking")} className="mt-[18px] h-11 w-full rounded-full text-[15px] focus-visible:ring-2"
                  style={{ backgroundColor: "transparent", color: ink, borderColor: ink, ...ring }}>
                  Check configuration
                </Button>
              ) : null}

              {check === "checking" ? (
                <div aria-live="polite" className="mt-[18px] space-y-[10px]">
                  <p className="text-[13px]" style={{ color: muted }}>Reading settings from localhost:8000</p>
                  {CHECKS.map((c) => (
                    <div key={c.key} className="h-[44px] animate-pulse rounded-[18px]" style={{ backgroundColor: tone(ink, 0.1) }} />
                  ))}
                </div>
              ) : null}

              {check === "done" ? (
                <div aria-live="polite" className="mt-[18px]">
                  <ul className="space-y-[14px]">
                    {CHECKS.map((c) => (
                      <li key={c.key} className="flex items-start gap-[10px]">
                        {c.ok
                          ? <CheckCircle size={16} className="mt-[2px] shrink-0" aria-hidden="true" />
                          : <AlertCircle size={16} className="mt-[2px] shrink-0" style={{ color: brand.accentColor }} aria-hidden="true" />}
                        <div>
                          <p className="text-[14px] font-semibold">
                            {c.label} <span style={{ color: c.ok ? muted : brand.accentColor }}>{c.ok ? "ready" : "missing"}</span>
                          </p>
                          <p className="mt-[4px] text-[13px] leading-[1.5]" style={{ color: muted }}>{c.result}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-[18px] rounded-[18px] border p-[14px]" style={{ borderColor: brand.accentColor }}>
                    <p className="text-[14px] leading-[1.5]">
                      Set EMAIL_PROVIDER_API_KEY in api/.env, then restart the API. Until then RSVPs are still recorded and the send failure is written to the log.
                    </p>
                    <button type="button" onClick={() => setCheck("checking")}
                      className="mt-[10px] h-11 rounded-full px-[18px] text-[14px] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2"
                      style={{ backgroundColor: brand.accentColor, color: brand.backgroundColor, transitionTimingFunction: "cubic-bezier(0.5,0,0.1,1)", ...ring }}>
                      Check again
                    </button>
                  </div>
                </div>
              ) : null}
            </Panel>
          </div>
        ) : null}

        {tab === "api" ? (
          <div key="api" className="docs-rise mt-[20px] space-y-[18px]">
            <Panel>
              <h2 className="text-[26px] leading-[1.25]" style={{ fontFamily: brand.fontHeading }}>REST endpoints</h2>
              <p className="mt-[10px] max-w-[640px] text-[14px] leading-[1.55]" style={{ color: muted }}>
                Base URL http://localhost:8000. Organiser routes need the session cookie from the login call. Select a row to see a request and its reply.
              </p>
              <div className="mt-[18px]" style={{ fontVariantNumeric: "tabular-nums" }}>
                <DataTable
                  columns={EP_COLUMNS}
                  rows={ENDPOINTS}
                  searchKeys={["path", "purpose"]}
                  filterKey="method"
                  pageSize={8}
                  emptyText="No endpoint matches that. Try a path fragment such as guests or rsvp."
                  onRowClick={(r) => setSelected(r)}
                />
              </div>
              <p className="mt-[18px] text-[14px] leading-[1.55]" style={{ color: muted }}>
                Not listed above: POST /api/auth/logout ends a session, PATCH and DELETE on /api/events/&#123;id&#125; edit or cancel an event, DELETE /api/events/&#123;id&#125;/guests/&#123;guestId&#125; frees a place, and GET, PATCH and DELETE on /api/rsvp/&#123;manage_token&#125; let a guest edit or cancel from the link in their email.
              </p>
            </Panel>

            {selected ? (
              <section className="docs-rise rounded-[24px] border p-[28px]" style={{ borderColor: tone(ink, 0.3), backgroundColor: surface }}>
                <div className="flex flex-wrap items-start justify-between gap-[14px]">
                  <div>
                    <h3 className="text-[16px] font-semibold">
                      <span className="mr-[10px] rounded-full px-[14px] py-[4px] text-[13px]" style={{ backgroundColor: brand.accentColor, color: brand.backgroundColor }}>{selected.method}</span>
                      {selected.path}
                    </h3>
                    <p className="mt-[10px] text-[14px]" style={{ color: muted }}>{selected.purpose}. Access: {selected.auth}.</p>
                  </div>
                  <button type="button" onClick={() => setSelected(null)} aria-label="Close the endpoint example"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2"
                    style={{ borderColor: line, color: ink, transitionTimingFunction: "cubic-bezier(0.5,0,0.1,1)", ...ring }}>
                    <X size={16} aria-hidden="true" />
                  </button>
                </div>
                <div className="mt-[18px] grid gap-[18px] lg:grid-cols-2">
                  <div>
                    <h4 className="text-[13px] font-semibold">Request</h4>
                    <CodeBlock text={selected.req} label="Example request" />
                    <div className="mt-[10px]">
                      <CopyButton id={"req-" + selected.id} text={selected.req} label="Copy the example request" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-[13px] font-semibold">Reply</h4>
                    <CodeBlock text={selected.res} label="Example reply" />
                  </div>
                </div>
              </section>
            ) : null}
          </div>
        ) : null}

        <footer className="mt-[28px] border-t pt-[20px]" style={{ borderColor: line }}>
          <h2 className="text-[16px] font-semibold">See it working</h2>
          <p className="mt-[4px] text-[14px]" style={{ color: muted }}>The same data these calls return, in the app itself.</p>
          <div className="mt-[14px] flex flex-wrap gap-[10px]">
            <Button onClick={() => navigate("dashboard")} className="h-11 rounded-full px-[18px] text-[14px] focus-visible:ring-2" style={{ backgroundColor: "transparent", color: ink, borderColor: ink, ...ring }}>
              <Calendar size={14} aria-hidden="true" /> Organiser dashboard
            </Button>
            <Button onClick={() => navigate("rsvp")} className="h-11 rounded-full px-[18px] text-[14px] focus-visible:ring-2" style={{ backgroundColor: "transparent", color: ink, borderColor: ink, ...ring }}>
              <Users size={14} aria-hidden="true" /> Public RSVP page
            </Button>
            <Button onClick={() => navigate("sign-in")} className="h-11 rounded-full px-[18px] text-[14px] focus-visible:ring-2" style={{ backgroundColor: "transparent", color: ink, borderColor: ink, ...ring }}>
              <User size={14} aria-hidden="true" /> Create an organiser account
            </Button>
          </div>
        </footer>
      </div>
    </div>
  );
}
