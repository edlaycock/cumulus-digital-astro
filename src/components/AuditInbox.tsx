import { useEffect, useState } from "react";
import type { Pending } from "./audit-api";

/* Email-first link route: "Check your inbox" while the first tab waits for
   the link to be used, or "expired" once it can't be. */
export default function AuditInbox({ pending, hours, expired, note, busy, onResend, onChange, onRestart }: {
  pending: Pending;
  hours: number;
  expired: boolean;
  note: string;
  busy: boolean;
  onResend: () => void;
  onChange: () => void;
  onRestart: () => void;
}) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (expired) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [expired]);

  if (expired) {
    return (
      <>
        <h2 id="audit-inbox-title" tabIndex={-1}>This link has expired</h2>
        <p className="audit-notice" role="status">
          The link we sent to <strong>{pending.to}</strong> has expired or was replaced. Links work for {hours} hours,
          and each new email replaces the link before it.
        </p>
        <button type="button" className="btn btn--primary btn--lg" onClick={onRestart}>Start again →</button>
      </>
    );
  }

  const wait = Math.max(0, Math.ceil((pending.sentAt + pending.wait * 1000 - now) / 1000));
  const resendLabel = pending.sendsLeft <= 0 ? "No more resends"
    : wait > 0 ? `Resend in ${wait}s`
    : busy ? "Sending…" : `Resend the email (${pending.sendsLeft} left)`;

  return (
    <>
      <h2 id="audit-inbox-title" tabIndex={-1}>Check your inbox</h2>
      <p>
        We've sent a link to <strong>{pending.to}</strong>. Open it on any device to start your check
        {pending.brand ? ` for ${pending.brand}` : ""}. The link works for {hours} hours.
      </p>
      <p className="audit-small">Not there? Check your spam or promotions folder.</p>
      <p className="audit-notice" role="status" aria-live="polite">
        {note || "This page moves on by itself once you've used the link."}
      </p>
      <div className="audit-actions">
        <button type="button" className="btn btn--ghost" onClick={onResend}
          disabled={busy || wait > 0 || pending.sendsLeft <= 0}>{resendLabel}</button>
        <button type="button" className="audit-link" onClick={onChange} disabled={busy}>Use a different email</button>
      </div>
    </>
  );
}
