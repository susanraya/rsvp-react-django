import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi, beforeEach } from "vitest";

import Screen from "./SignIn";
import { api } from "@/api/client";
import { getSessionToken, clearSessionToken } from "@/lib/api";

vi.mock("@/api/client", () => ({
  api: { POST: vi.fn() },
}));

function renderScreen() {
  return render(
    <MemoryRouter>
      <Screen />
    </MemoryRouter>,
  );
}

function switchToSignup() {
  fireEvent.click(screen.getByRole("button", { name: "Create an account" }));
}

function fillAndSubmit(email: string, password: string) {
  fireEvent.change(screen.getByLabelText("Email address"), { target: { value: email } });
  fireEvent.change(screen.getByLabelText("Password"), { target: { value: password } });
  const form = document.querySelector("form");
  if (!form) throw new Error("form not found");
  fireEvent.submit(form);
}

describe("Sign up form", () => {
  beforeEach(() => {
    vi.mocked(api.POST).mockReset();
    clearSessionToken();
  });

  it("[AC-001] creates the account, signs the organiser in, and stores the session token", async () => {
    const sessionToken = crypto.randomUUID();
    vi.mocked(api.POST).mockResolvedValue({
      data: { organiser_id: "org-1", email: "mara@studio.se", session_token: sessionToken },
      error: undefined,
      response: { status: 200 },
    } as never);

    renderScreen();
    switchToSignup();
    fillAndSubmit("mara@studio.se", "longenough123");

    await waitFor(() => expect(screen.getByText("Account created")).toBeInTheDocument());
    expect(api.POST).toHaveBeenCalledWith("/api/auth/signup", {
      body: { email: "mara@studio.se", password: "longenough123" },
    });
    expect(getSessionToken()).toBe(sessionToken);
  });

  it("[AC-002] tells the organiser the email is already registered, and does not sign them in", async () => {
    vi.mocked(api.POST).mockResolvedValue({
      data: undefined,
      error: { code: "duplicate_email", message: "This email is already registered." },
      response: { status: 409 },
    } as never);

    renderScreen();
    switchToSignup();
    fillAndSubmit("mara@studio.se", "longenough123");

    await waitFor(() => expect(screen.getByText("That email already has an account.")).toBeInTheDocument());
    expect(screen.queryByText("Account created")).toBeNull();
    expect(getSessionToken()).toBeNull();
  });

  it("[AC-003] shows which field needs correcting for a weak password from the server", async () => {
    vi.mocked(api.POST).mockResolvedValue({
      data: undefined,
      error: {
        code: "invalid_input",
        message: "Fix the highlighted fields.",
        field_errors: [{ field: "password", message: "Password is too common." }],
      },
      response: { status: 400 },
    } as never);

    renderScreen();
    switchToSignup();
    fillAndSubmit("mara@studio.se", "longenough123");

    await waitFor(() => expect(screen.getByText("Password is too common.")).toBeInTheDocument());
    expect(screen.queryByText("Account created")).toBeNull();
  });

  it("[AC-003] catches an invalid email format before calling the API", () => {
    renderScreen();
    switchToSignup();
    fillAndSubmit("not-an-email", "longenough123");

    expect(screen.getByText("This needs an @ and a domain, like name@studio.se.")).toBeInTheDocument();
    expect(api.POST).not.toHaveBeenCalled();
  });

  it("[AC-003] catches a too-short password before calling the API", () => {
    renderScreen();
    switchToSignup();
    fillAndSubmit("mara@studio.se", "short1");

    expect(screen.getByText("Use at least 8 characters.")).toBeInTheDocument();
    expect(api.POST).not.toHaveBeenCalled();
  });
});
