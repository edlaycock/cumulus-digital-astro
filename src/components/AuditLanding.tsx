import WorkingGauge, { type Working } from "./WorkingGauge";

export type Preview = { status: "pending" | "confirmed"; brand: string; towns: string[] };

const list = (items: string[]) =>
  items.length < 2 ? items.join("") : items.slice(0, -1).join(", ") + " and " + items[items.length - 1];

/* The page opened from the confirmation email (?confirm=). Loading it starts
   nothing: mail scanners open links too, so only the button confirms. */
export default function AuditLanding({ preview, failed, message, hours, busy, working, onStart, onRetry, onRestart }: {
  preview: Preview | null;
  failed: string;
  message: string;
  hours: number;
  busy: boolean;
  working: Working | null;
  onStart: () => void;
  onRetry: () => void;
  onRestart: () => void;
}) {
  if (failed === "link_expired") {
    return (
      <>
        <h2 id="audit-landing-title" tabIndex={-1}>This link has expired or was replaced</h2>
        <p className="audit-help">
          Confirmation links work for {hours} hours, and each new email replaces the link before it. If you asked
          for another email, use the newest one. Or start again and we'll send you a fresh link.
        </p>
        <button type="button" className="btn btn--primary btn--lg" onClick={onRestart}>Start again →</button>
      </>
    );
  }
  if (failed) {
    return (
      <>
        <h2 id="audit-landing-title" tabIndex={-1}>We couldn't open your link</h2>
        <p className="audit-help" role="status">{message}</p>
        <button type="button" className="btn btn--primary btn--lg" onClick={onRetry}>Try again →</button>
      </>
    );
  }
  if (!preview) {
    return (
      <>
        <h2 id="audit-landing-title" tabIndex={-1}>Your free check</h2>
        <p className="audit-help" role="status" aria-live="polite">Opening your link…</p>
      </>
    );
  }
  const used = preview.status === "confirmed";
  return (
    <>
      <p className="audit-eyebrow">Free AI visibility check</p>
      <h2 id="audit-landing-title" tabIndex={-1}>{preview.brand ? `Your check for ${preview.brand}` : "Your free check"}</h2>
      {preview.towns.length > 0 && <p className="audit-help">Towns: {list(preview.towns)}</p>}
      <p className="audit-help" role="status">
        {used
          ? "This link has already been used, so your check is under way."
          : "Press the button to confirm your email and we'll start asking ChatGPT. Results usually take 1 to 3 minutes."}
      </p>
      <button type="button" className="btn btn--primary btn--lg btn--wrap" onClick={onStart} disabled={busy}>
        {busy ? "Starting your check…" : used ? "See my results →" : preview.brand ? `Start my check for ${preview.brand} →` : "Start my free check →"}
      </button>
      {working && <WorkingGauge {...working} />}
    </>
  );
}
