/* The free check's client for the Cumulus app's /public/audit API, and the
   email-first helpers (mode, pending request, masked address). */

export const API = (import.meta.env.PUBLIC_AUDIT_API_BASE || "").replace(/\/$/, "") + "/public/audit";

export type Config = {
  email_first: boolean; fast_route: boolean; confirm_hours: number;
  resend_after_seconds: number; max_sends: number;
};

// Until /config answers, and whenever it fails, the page runs today's flow.
export const OFF: Config = { email_first: false, fast_route: false, confirm_hours: 24, resend_after_seconds: 60, max_sends: 3 };

export type PendingShape = { pending: true; handle: string; route: "link"; resend_after_seconds: number; sends_left: number };

// What the "Check your inbox" state needs after a reload (no full address is kept).
export type Pending = { handle: string; to: string; brand: string; sentAt: number; wait: number; sendsLeft: number; hours?: number };

export class ApiError extends Error {
  constructor(public code: string, public status = 0) { super(code); }
}

export async function call<T>(path: string, body?: unknown, timeoutMs = 0): Promise<T> {
  let res: Response;
  const abort = timeoutMs ? new AbortController() : null;
  const timer = abort ? window.setTimeout(() => abort.abort(), timeoutMs) : 0;
  try {
    const init: RequestInit = body === undefined ? {} : {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
    };
    res = await fetch(API + path, abort ? { ...init, signal: abort.signal } : init);
  } catch {
    window.clearTimeout(timer);
    throw new ApiError("network");
  }
  window.clearTimeout(timer);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const detail = typeof data?.detail === "string" ? data.detail : res.status === 404 ? "not_found" : "try_later";
    throw new ApiError(detail, res.status);
  }
  return data as T;
}

const CONFIG_WAIT_MS = 5000;

// The mode, or null if the app didn't answer sensibly within 5 s.
export async function fetchConfig(): Promise<Config | null> {
  try {
    const c = await call<Partial<Config>>("/config", undefined, CONFIG_WAIT_MS);
    if (!c || typeof c !== "object" || Array.isArray(c)) return null;
    const n = (v: unknown, d: number) => (typeof v === "number" && v > 0 ? v : d);
    return {
      email_first: c.email_first === true, fast_route: c.fast_route === true,
      confirm_hours: n(c.confirm_hours, OFF.confirm_hours), resend_after_seconds: n(c.resend_after_seconds, OFF.resend_after_seconds),
      max_sends: n(c.max_sends, OFF.max_sends),
    };
  } catch {
    return null;
  }
}

export async function loadConfig(): Promise<Config> {
  return (await fetchConfig()) || OFF;
}

export const MESSAGES: Record<string, string> = {
  verification: "We couldn't confirm you're a person. Please refresh the page and try again.",
  tick: "Please tick \"Verify you are human\" below, then press the button again.",
  ip_limit: "You've run three audits today. Please come back tomorrow.",
  daily_cap: "We've reached today's limit for free audits. Please try again tomorrow.",
  try_later: "Our AI checks are busy right now. Please try again in a few minutes.",
  inputs: "Please add at least one town and one service.",
  email: "Please check your email address.",
  email_limit: "You've had three reports this month. Please check your inbox for the earlier ones.",
  not_ready: "Your results aren't ready yet.",
  already_unlocked: "This report was already sent to a different email address.",
  network: "We couldn't reach our servers. Please check your connection and try again.",
  // Email-first mode
  email_disposable: "Please use an email address you check. We can't send the report to a temporary inbox.",
  reload: "We've changed how the free check works. Please add your name and email below, then press the button again.",
  too_many_emails: "We've sent several emails to this address today. Please use the latest one, or try again tomorrow.",
  resend_wait: "Please wait a moment before asking for another email.",
  link_expired: "This link has expired or was replaced by a newer email.",
  confirm_required: "The full report for this check goes to the email address that confirmed it.",
  config: "We couldn't load the latest version of the free check. Please refresh the page and try again.",
};

// The confirm page: the link is not used up by these, so say it still works.
export const LINK_MESSAGES: Record<string, string> = {
  email_limit: "This email address has had three reports this month. Please check your inbox for the earlier ones.",
  ip_limit: "Three checks have been run from this connection today. Your link keeps working until it expires, so please try again later.",
  daily_cap: "We've reached today's limit for free checks. Your link keeps working until it expires, so please try again later.",
  try_later: "Our AI checks are busy right now. Your link still works, so please press the button again in a few minutes.",
};

export const maskEmail = (email: string) => {
  const at = email.lastIndexOf("@");
  if (at < 1) return email;
  return email[0] + "***" + email.slice(at);
};

// The server decides the route; this only picks the button's wording.
export const matchesDomain = (email: string, domain: string | null) => {
  if (!domain) return false;
  const host = email.trim().toLowerCase().split("@")[1] || "";
  const d = domain.toLowerCase();
  return host === d || host.endsWith("." + d);
};

const PENDING_KEY = "cd_audit_pending";
const CONTACT_KEY = "cd_audit_to";

// A request whose link has run out is dropped, so a returning visitor sees their saved check instead.
export function loadPending(): Pending | null {
  try {
    const p = JSON.parse(localStorage.getItem(PENDING_KEY) || "null");
    if (!p || typeof p.handle !== "string") return null;
    if (Date.now() - Number(p.sentAt || 0) > (p.hours || OFF.confirm_hours) * 3600000) {
      clearPending();
      return null;
    }
    return p;
  } catch { return null; }
}

export function savePending(p: Pending) {
  try { localStorage.setItem(PENDING_KEY, JSON.stringify(p)); } catch { /* private mode */ }
}

export function clearPending() {
  try { localStorage.removeItem(PENDING_KEY); } catch { /* private mode */ }
}

// Which check this browser gave an address for (email-first), so the teaser
// says where the report is going rather than asking again.
export function loadContact(token: string): { to: string } | null {
  try {
    const c = JSON.parse(localStorage.getItem(CONTACT_KEY) || "null");
    return c && c.token === token ? { to: String(c.to || "") } : null;
  } catch { return null; }
}

export function saveContact(token: string, to: string) {
  try { localStorage.setItem(CONTACT_KEY, JSON.stringify({ token, to })); } catch { /* private mode */ }
}

export function clearContact() {
  try { localStorage.removeItem(CONTACT_KEY); } catch { /* private mode */ }
}

// The confirm secret, moved out of the address bar by the inline script at
// the top of the page head, before analytics or any other script can read it.
const SECRET_KEY = "cd_audit_confirm";

declare global {
  interface Window { __cdConfirm?: string }
}

export function takeSecret(): string {
  let s = "";
  try { s = sessionStorage.getItem(SECRET_KEY) || ""; } catch { /* private mode */ }
  s = s || window.__cdConfirm || "";
  // Fallback only: the head script normally has already removed it.
  return s || new URLSearchParams(window.location.search).get("confirm") || "";
}

export function dropSecret() {
  try { sessionStorage.removeItem(SECRET_KEY); } catch { /* private mode */ }
  window.__cdConfirm = undefined;
}
