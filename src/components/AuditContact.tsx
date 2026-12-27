/* Email-first mode: name, email and the marketing tick box on "Check your
   details", asked before the check runs. */

export type Contact = { name: string; email: string; consent: boolean };

export default function AuditContact({ value, onChange, domain }: {
  value: Contact;
  onChange: (next: Contact) => void;
  domain: string | null;
}) {
  return (
    <div className="audit-unlock" role="group" aria-labelledby="audit-contact-title">
      <h3 id="audit-contact-title">Where should we send your report?</h3>
      <label className="audit-field"><span>Your name</span>
        <input id="audit-name" required maxLength={120} autoComplete="name" value={value.name}
          onChange={(e) => onChange({ ...value, name: e.target.value })} />
      </label>
      {/* The hint sits outside the label so the field's name is just "Email". */}
      <div className="audit-field">
        <label htmlFor="audit-email">Email</label>
        <input id="audit-email" required type="email" maxLength={254} autoComplete="email" value={value.email}
          aria-describedby="audit-email-note" onChange={(e) => onChange({ ...value, email: e.target.value })} />
        <small id="audit-email-note">
          {domain
            ? `We'll email you a link to confirm it, unless it ends in @${domain} like your website.`
            : "We'll email you a link to confirm it before the check starts."}
        </small>
      </div>
      <label className="audit-check">
        <input type="checkbox" checked={value.consent} onChange={(e) => onChange({ ...value, consent: e.target.checked })} />
        <span>Send me occasional tips and offers from Cumulus Digital. You can unsubscribe at any time.</span>
      </label>
      <p className="audit-small">We'll email your report either way. See our <a href="/privacy/">privacy notice</a>.</p>
    </div>
  );
}
