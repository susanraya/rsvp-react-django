import { NavLink, Navigate, Outlet, Route, Routes } from "react-router-dom";

import SignIn from "@/screens/SignIn";
import Dashboard from "@/screens/Dashboard";
import EventDetail from "@/screens/EventDetail";
import Rsvp from "@/screens/Rsvp";
import ManageRsvp from "@/screens/ManageRsvp";
import Docs from "@/screens/Docs";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    "block rounded-[var(--brand-radius)] px-3 py-2 text-sm font-medium transition-colors",
    isActive ? "bg-[var(--brand-hover)] text-[var(--brand-fg)]" : "text-[var(--brand-fg-muted)]",
  ].join(" ");

// The screens behind sign-in render inside the side menu. Login and the other
// screens shown before sign-in render on their own, with no menu around them.
function Shell() {
  return (
    <div className="flex min-h-screen">
      <aside
        className="w-56 shrink-0 border-r p-4"
        style={{
          backgroundColor: "var(--brand-surface)",
          borderColor: "var(--brand-border)",
        }}
      >
        <p
          className="mb-4 px-3 text-sm font-semibold"
          style={{ fontFamily: "var(--brand-font-heading)" }}
        >
          {"rsvp react django"}
        </p>
        <nav className="flex flex-col gap-1">
          <NavLink to="/dashboard" className={navLinkClass}>
            {"My Events Dashboard"}
          </NavLink>
          <NavLink to="/event-detail" className={navLinkClass}>
            {"Event & Guest List"}
          </NavLink>
          <NavLink to="/rsvp" className={navLinkClass}>
            {"Public RSVP Page"}
          </NavLink>
          <NavLink to="/manage-rsvp" className={navLinkClass}>
            {"Manage My RSVP"}
          </NavLink>
          <NavLink to="/docs" className={navLinkClass}>
            {"Setup & API Docs"}
          </NavLink>
        </nav>
      </aside>
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/sign-in" element={<SignIn />} />
      <Route element={<Shell />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/event-detail" element={<EventDetail />} />
        <Route path="/rsvp" element={<Rsvp />} />
        <Route path="/manage-rsvp" element={<ManageRsvp />} />
        <Route path="/docs" element={<Docs />} />
      </Route>
      <Route path="*" element={<Navigate to="/sign-in" replace />} />
    </Routes>
  );
}
