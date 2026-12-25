import { useRef, useState } from "react";
import type { Working } from "./WorkingGauge";
import { ApiError, call, LINK_MESSAGES, savePending, clearPending, dropSecret, type Pending, type PendingShape } from "./audit-api";
import type { Preview } from "./AuditLanding";
import { useRequestPoll, type RequestState } from "./use-request-poll";

type Deps = {
  step: string;
  hours: number;
  hasForm: boolean;
  run: (fn: () => Promise<void>, task?: Working, messages?: Record<string, string>) => Promise<void>;
  human: () => Promise<string>;
  began: (token: string, to: string, existing?: boolean) => void;
  go: (step: "find" | "check" | "inbox" | "landing") => void;
  focus: (selector: string | null) => void;
  setError: (message: string) => void;
};

// The secret is finished with: forget it (the head script normally removed it from the address already).
const stripLink = () => {
  dropSecret();
  const url = new URL(window.location.href);
  url.searchParams.delete("confirm");
  window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
};

/* Email-first mode's two link states: the first tab waiting for the emailed
   link ("inbox"), and the page that link opens ("landing", ?confirm=). */
export function useEmailLink({ step, hours, hasForm, run, human, began, go, focus, setError }: Deps) {
  const [pending, setPending] = useState<Pending | null>(null);
  const [linkGone, setLinkGone] = useState(false);
  const [inboxNote, setInboxNote] = useState("");
  const [secret, setSecret] = useState("");
  const [preview, setPreview] = useState<Preview | null>(null);
  // One POST /confirm at a time, and once one has started the check, later answers are ignored
  // (a second tap just before expiry can come back 410 after the first already worked).
  const confirming = useRef(false);
  const confirmed = useRef(false);
  const [linkFailed, setLinkFailed] = useState("");

  const dead = (where: string) => {
    clearPending();
    focus(where);
  };

  // Read only: a mail scanner that loads the link gets this far and no further.
  function openLink(link: string) {
    setLinkFailed("");
    setPreview(null);
    call<Preview>("/confirm/preview", { secret: link })
      .then((p) => setPreview({ ...p, towns: Array.isArray(p.towns) ? p.towns : [] }))
      .catch((e) => {
        const code = e instanceof ApiError ? e.code : "try_later";
        if (code === "link_expired") stripLink();
        focus("#audit-landing-title");
        setLinkFailed(code);
      });
  }

  const land = (link: string) => {
    confirmed.current = false;
    setSecret(link);
    openLink(link);
    focus("#audit-landing-title");
    go("landing");
  };

  const confirmLink = () => {
    if (confirming.current || confirmed.current) return;
    confirming.current = true;
    return run(async () => {
      let r: { token: string; brand?: string; existing?: boolean };
      try {
        r = await call("/confirm", { secret, turnstile: await human() });
      } catch (e) {
        if (confirmed.current) return;
        if (e instanceof ApiError && e.code === "link_expired") {
          stripLink();
          focus("#audit-landing-title");
          setLinkFailed("link_expired");
          return;
        }
        throw e;
      } finally {
        confirming.current = false;
      }
      if (confirmed.current) return;
      confirmed.current = true;
      stripLink();
      clearPending();
      setPending(null);
      setSecret("");
      began(r.token, "", !!r.existing);
    }, { label: "Starting your check…", seconds: 25 }, LINK_MESSAGES);
  };

  // "Start again" from a dead link: back to the search, keeping any earlier results saved.
  const leaveLink = () => {
    stripLink();
    setSecret("");
    setPreview(null);
    setLinkFailed("");
    setError("");
    go("find");
  };

  const waitFor = (p: Pending) => {
    savePending(p);
    setPending(p);
    setLinkGone(false);
    setInboxNote("");
    focus("#audit-inbox-title");
    go("inbox");
  };

  const resume = (p: Pending) => {
    setPending(p);
    focus("#audit-inbox-title");
    go("inbox");
  };

  const onRequest = (r: RequestState) => {
    if (!pending) return;
    clearPending();
    if (r.status === "confirmed" && r.token) {
      setPending(null);
      began(r.token, pending.to);
    } else {
      dead("#audit-inbox-title");
      setLinkGone(true);
    }
  };
  const expiresAt = pending ? pending.sentAt + (pending.hours || hours) * 3600000 : 0;
  useRequestPoll(step === "inbox" && pending && !linkGone ? pending.handle : null, expiresAt, onRequest);

  const resend = () => {
    if (!pending) return;
    run(async () => {
      try {
        const r = await call<PendingShape>("/requests/" + encodeURIComponent(pending.handle) + "/resend", { turnstile: await human() });
        const next = { ...pending, sentAt: Date.now(), wait: r.resend_after_seconds, sendsLeft: r.sends_left };
        savePending(next);
        setPending(next);
        setInboxNote(`We've sent a new link to ${pending.to}. Please use the newest email, as it replaces the earlier link.`);
      } catch (e) {
        if (e instanceof ApiError && (e.code === "link_expired" || e.status === 404)) {
          dead("#audit-inbox-title");
          setLinkGone(true);
          return;
        }
        throw e;
      }
    });
  };

  // Back to the form, still filled in; after a reload the form is gone, so start from the search.
  const backToForm = () => {
    clearPending();
    setPending(null);
    setLinkGone(false);
    setInboxNote("");
    focus(hasForm ? "#audit-email" : null);
    go(hasForm ? "check" : "find");
  };

  const changeEmail = () => {
    if (!pending) return;
    run(async () => {
      const path = "/requests/" + encodeURIComponent(pending.handle);
      let r: { cancelled: boolean; status: string };
      try {
        r = await call(path + "/cancel", {});
      } catch (e) {
        if (e instanceof ApiError && e.status === 404) { backToForm(); return; }
        throw e;
      }
      if (!r.cancelled && r.status === "confirmed") {
        // The link was used first: the check has started, so go to it.
        const s = await call<RequestState>(path);
        if (s.status === "confirmed" && s.token) { onRequest(s); return; }
      }
      backToForm();
    });
  };

  const reset = () => {
    clearPending();
    dropSecret();
    setPending(null); setLinkGone(false); setInboxNote(""); setSecret(""); setPreview(null); setLinkFailed("");
  };

  return {
    pending, linkGone, inboxNote, preview, linkFailed,
    land, resume, retry: () => openLink(secret), confirmLink, leaveLink, waitFor, resend, changeEmail, backToForm, reset,
  };
}
