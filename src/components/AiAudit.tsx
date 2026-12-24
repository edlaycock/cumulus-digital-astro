import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTurnstile } from "./ui/use-turnstile";
import WorkingGauge, { type Working } from "./WorkingGauge";
import ServicesPicker, { QuestionPreview, type Service } from "./ServicesPicker";
import { AnimatedCircularProgressBar } from "./ui/animated-circular-progress-bar";
import VisibilityQuiz, { QuizHelp, gaps, QUIZ, type QuizAnswer, type QuizAnswers } from "./VisibilityQuiz";

/* Free AI visibility audit. Talks to the Cumulus app's /public/audit API.
   PUBLIC_AUDIT_API_BASE: the app's address, e.g. https://app.cumulusdigital.co.uk
   PUBLIC_AUDIT_TURNSTILE_SITE_KEY: the audit's own Turnstile widget (its secret is in the
   app's .env). Not PUBLIC_TURNSTILE_SITE_KEY, which is the contact form's widget. */

const API = (import.meta.env.PUBLIC_AUDIT_API_BASE || "").replace(/\/$/, "") + "/public/audit";
const SITE_KEY = import.meta.env.PUBLIC_AUDIT_TURNSTILE_SITE_KEY || "";
const TOKEN_WAIT_MS = 10000;
const TICK_WAIT_MS = 90000; // time to notice the box and tick it
const STORAGE_KEY = "cd_audit";
const QUIZ_KEY = "cd_audit_quiz";
const POLL_MS = 5000;

type Listing = Record<string, string | number | boolean | null>;
type Inputs = {
  brand: string; variations: string[]; address: string; phone: string; website: string;
  category: string; towns: string[]; services: string[];
};
type Status = {
  status: "collecting" | "completed" | "partial" | "failed"; brand: string | null; total: number;
  received: number; score: number | null; answered: number | null;
  competitors: { name: string; count: number }[]; sample: { question: string; answer: string } | null;
  unlocked: boolean;
  created_at?: string | null;
};
type Step = "find" | "confirm" | "manual" | "check" | "running" | "teaser" | "done";

const MESSAGES: Record<string, string> = {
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
};

const NOT_FOUND = "We couldn't find that business on Google. Check the name matches your Google Maps listing and search again, or enter your details below.";
const NOT_AVAILABLE = "Google search isn't responding right now. Try again in a minute, or enter your details below.";

class ApiError extends Error {
  constructor(public code: string) { super(code); }
}

async function call<T>(path: string, body?: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(API + path, body === undefined ? {} : {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
    });
  } catch {
    throw new ApiError("network");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const detail = typeof data?.detail === "string" ? data.detail : res.status === 404 ? "not_found" : "try_later";
    throw new ApiError(detail);
  }
  return data as T;
}

// ChatGPT answers come as markdown; the teaser shows them as plain text.
const plain = (md: string) => md
  .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
  .replace(/^#{1,6}\s+/gm, "")
  .replace(/(\*\*|__)(.+?)\1/g, "$2")
  .replace(/^\s*[-*]\s+/gm, "• ");

const checkedOn = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "";

const lines = (s: string) => s.split(/[\n,]/).map((x) => x.trim()).filter(Boolean);

export default function AiAudit() {
  const [step, setStep] = useState<Step>("find");
  const [busy, setBusy] = useState(false);
  const [working, setWorking] = useState<Working | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [earlier, setEarlier] = useState(false);
  const [name, setName] = useState("");
  const [town, setTown] = useState("");
  const [listing, setListing] = useState<Listing | null>(null);
  const [signature, setSignature] = useState("");
  const [form, setForm] = useState<Record<string, string>>({});
  const [services, setServices] = useState<Service[]>([]);
  const [confirmed, setConfirmed] = useState(false);
  const [token, setToken] = useState("");
  const [status, setStatus] = useState<Status | null>(null);
  const [unlock, setUnlock] = useState({ name: "", email: "", consent: false });
  const [quiz, setQuiz] = useState<QuizAnswers>({});
  useEffect(() => {
    try { setQuiz(JSON.parse(localStorage.getItem(QUIZ_KEY) || "{}")); } catch { /* private mode */ }
  }, []);
  const answer = (key: string, value: QuizAnswer) => {
    const next = { ...quiz, [key]: value };
    setQuiz(next);
    try { localStorage.setItem(QUIZ_KEY, JSON.stringify(next)); } catch { /* private mode */ }
  };
  const [result, setResult] = useState<{ report_url: string; email_sent: boolean } | null>(null);

  // Turnstile (the site's shared hook): every spending call takes the current
  // token, then resets the widget so the next call gets a fresh one.
  const turnstile = useTurnstile(SITE_KEY || undefined);

  async function human(): Promise<string> {
    if (!turnstile.enabled) return "";
    let shown = false;
    for (let waited = 0; ; waited += 250) {
      const t = turnstile.token();
      if (t) { turnstile.reset(); return t; }
      const asking = turnstile.isAsking();
      if (asking && !shown) {
        // Cloudflare wants a tick: bring the box into view and wait for it.
        shown = true;
        document.querySelector(".audit-turnstile")?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      if (waited >= (asking ? TICK_WAIT_MS : TOKEN_WAIT_MS)) throw new ApiError(asking ? "tick" : "verification");
      await new Promise((r) => window.setTimeout(r, 250));
    }
  }

  async function run(fn: () => Promise<void>, task?: Working) {
    setBusy(true);
    setWorking(task || null);
    setError("");
    try {
      await fn();
    } catch (e) {
      const code = e instanceof ApiError ? e.code : "try_later";
      setError(MESSAGES[code] || MESSAGES.try_later);
    } finally {
      setBusy(false);
      setWorking(null);
    }
  }

  // Returning visitor: show their last audit (UX only; the server enforces limits).
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;
    call<Status>("/" + encodeURIComponent(saved))
      .then((s) => { setToken(saved); setStatus(s); setEarlier(true); setStep(s.unlocked ? "done" : s.status === "collecting" ? "running" : "teaser"); })
      .catch(() => localStorage.removeItem(STORAGE_KEY));
  }, []);

  // Poll while ChatGPT answers.
  useEffect(() => {
    if (step !== "running" || !token) return;
    let stop = false;
    const tick = async () => {
      try {
        const s = await call<Status>("/" + encodeURIComponent(token));
        if (stop) return;
        setStatus(s);
        if (s.status === "failed") { setError(MESSAGES.try_later); localStorage.removeItem(STORAGE_KEY); setStep("find"); return; }
        if (s.status !== "collecting") { setStep("teaser"); return; }
      } catch { /* keep polling */ }
      if (!stop) window.setTimeout(tick, POLL_MS);
    };
    tick();
    return () => { stop = true; };
  }, [step, token]);

  const find = (e: { preventDefault(): void }) => {
    e.preventDefault();
    run(async () => {
      const r = await call<{ found: boolean; listing?: Listing; signature?: string; reason?: string }>("/lookup", {
        turnstile: await human(), name, town,
      });
      if (r.found && r.listing) { setListing(r.listing); setSignature(r.signature || ""); setNotice(""); setStep("confirm"); }
      else {
        setListing(null); setSignature(""); setForm({ title: name });
        setNotice(r.reason === "unavailable" ? NOT_AVAILABLE : NOT_FOUND);
        setStep("manual");
      }
    }, { label: "Searching Google for your business…", seconds: 35 });
  };

  const prepare = (source: Listing) => run(async () => {
    const p = await call<Inputs>("/prepare", { turnstile: await human(), listing: source });
    setForm({
      brand: p.brand, variations: p.variations.join(", "), address: p.address, phone: p.phone,
      website: p.website, category: p.category,
      towns: [...new Map([town, ...p.towns].filter(Boolean).map((t) => [t.toLowerCase(), t])).values()].slice(0, 3).join(", "),
    });
    setServices([...new Map(p.services.filter(Boolean).map((s) => [s.toLowerCase(), s])).values()]
      .slice(0, 20).map((name) => ({ name, on: true })));
    setConfirmed(false);
    setStep("check");
  }, { label: "Reading your Google listing and website…", seconds: 20 });

  const manualListing = (): Listing => ({
    title: form.title || name, address: form.address || "", phone: form.phone || "",
    website: form.website || "", category: form.category || "",
  });

  const start = (e: { preventDefault(): void }) => {
    e.preventDefault();
    run(async () => {
      const inputs: Inputs = {
        brand: form.brand || "", variations: lines(form.variations || ""), address: form.address || "",
        phone: form.phone || "", website: form.website || "", category: form.category || "",
        towns: lines(form.towns || ""), services: services.filter((s) => s.on).map((s) => s.name),
      };
      if (!inputs.towns.length || !inputs.services.length) throw new ApiError("inputs");
      const r = await call<{ token: string; existing?: boolean }>("/start", {
        turnstile: await human(), listing: listing || manualListing(), signature, inputs,
      });
      localStorage.setItem(STORAGE_KEY, r.token);
      setEarlier(!!r.existing);
      setToken(r.token);
      setStatus(null);
      setStep("running");
    }, { label: "Writing your 20 questions and sending them to ChatGPT…", seconds: 25 });
  };

  const sendReport = (e: { preventDefault(): void }) => {
    e.preventDefault();
    run(async () => {
      const r = await call<{ report_url: string; email_sent: boolean }>(
        "/" + encodeURIComponent(token) + "/unlock",
        { name: unlock.name, email: unlock.email, marketing_consent: unlock.consent, quiz },
      );
      setResult(r);
      setStep("done");
    });
  };

  const restart = () => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(QUIZ_KEY);
    setQuiz({});
    setToken(""); setStatus(null); setEarlier(false); setListing(null); setSignature(""); setResult(null); setError("");
    setStep("find");
  };

  const field = (key: string, label: string, opts: { area?: boolean; hint?: string; type?: string } = {}) => (
    <label className="audit-field">
      <span>{label}</span>
      {opts.area ? (
        <textarea rows={6} value={form[key] || ""} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
      ) : (
        <input type={opts.type || "text"} value={form[key] || ""} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
      )}
      {opts.hint && <small>{opts.hint}</small>}
    </label>
  );

  const fade = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -16 },
    transition: { duration: 0.35 } };
  const progress = status && status.total ? Math.round((status.received / status.total) * 100) : 0;

  return (
    <div className="audit">
      {error && <p className="audit-error" role="alert">{error}</p>}
      <AnimatePresence mode="wait">
        {step === "find" && (
          <motion.form key="find" className="audit-card" onSubmit={find} {...fade}>
            <h2>Find your business</h2>
            <label className="audit-field"><span>Business name</span>
              <input required minLength={2} maxLength={120} value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label className="audit-field"><span>Town</span>
              <input maxLength={60} value={town} onChange={(e) => setTown(e.target.value)} placeholder="e.g. Guildford" />
            </label>
            <button className="btn btn--primary btn--lg" disabled={busy}>{busy ? "Searching…" : "Find my business →"}</button>
            {working && <WorkingGauge {...working} />}
            <button type="button" className="audit-link" onClick={() => { setForm({ title: name }); setNotice(""); setStep("manual"); }}>
              Not on Google? Enter your details
            </button>
          </motion.form>
        )}

        {step === "confirm" && listing && (
          <motion.div key="confirm" className="audit-card" {...fade}>
            <h2>Is this you?</h2>
            <div className="audit-listing">
              <strong>{String(listing.title || "")}</strong>
              <span>{String(listing.address || "")}</span>
              {listing.category && <span>{String(listing.category)}</span>}
            </div>
            <button className="btn btn--primary btn--lg" disabled={busy} onClick={() => prepare(listing)}>
              {busy ? "Getting your details…" : "Yes, that's us →"}
            </button>
            {working && <WorkingGauge {...working} />}
            <button type="button" className="audit-link" onClick={() => { setListing(null); setSignature(""); setForm({ title: name }); setNotice(""); setStep("manual"); }}>
              No, enter my details instead
            </button>
          </motion.div>
        )}

        {step === "manual" && (
          <motion.form key="manual" className="audit-card" {...fade}
            onSubmit={(e) => { e.preventDefault(); setListing(null); setSignature(""); prepare(manualListing()); }}>
            <h2>Your business</h2>
            {notice && <p className="audit-notice" role="status">{notice}</p>}
            {field("title", "Business name")}
            {field("address", "Address, including postcode")}
            {field("category", "What kind of business is it?", { hint: "e.g. dentist, plumber, accountant" })}
            {field("website", "Website (optional)", { type: "url" })}
            {field("phone", "Phone (optional)", { type: "tel" })}
            <button className="btn btn--primary btn--lg" disabled={busy || !form.title || !form.category}>
              {busy ? "Getting your details…" : "Continue →"}
            </button>
            {working && <WorkingGauge {...working} />}
            <button type="button" className="audit-link" onClick={() => { setNotice(""); setStep("find"); }}>
              Search Google again
            </button>
          </motion.form>
        )}

        {step === "check" && (
          <motion.form key="check" className="audit-card" onSubmit={start} {...fade}>
            <h2>Check your details</h2>
            <p className="audit-help">We'll write 20 questions a customer might ask ChatGPT, then see whether it recommends you.</p>
            {field("brand", "Business name")}
            {field("variations", "Other names people use", { hint: "Separate with commas" })}
            {field("towns", "Towns you serve", { hint: "Up to three, separated with commas. Delete any you don't cover and add the ones you most want work in." })}
            <ServicesPicker items={services} onChange={(s) => { setServices(s); setConfirmed(false); }} />
            <QuestionPreview services={services.filter((s) => s.on).map((s) => s.name)} towns={lines(form.towns || "")} />
            {field("website", "Website", { type: "url" })}
            {field("phone", "Phone", { type: "tel" })}
            {field("address", "Address")}
            <label className="audit-check audit-confirm">
              <input type="checkbox" required checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} />
              <span><strong>These are the services I offer and the towns I cover.</strong> The report is only as good as this list.</span>
            </label>
            <button className="btn btn--primary btn--lg" disabled={busy || !confirmed || !services.some((s) => s.on)}>{busy ? "Writing your questions…" : "Run my free audit →"}</button>
            {working && <WorkingGauge {...working} />}
          </motion.form>
        )}

        {step === "running" && (
          <motion.div key="running" className="audit-card" {...fade}>
            <h2>Asking ChatGPT…</h2>
            <p className="audit-help">This usually takes 1 to 3 minutes. You can leave this page open, or come back later.</p>
            <div className="audit-gauge">
              <AnimatedCircularProgressBar value={progress} gaugePrimaryColor="var(--cyan-lt)"
                gaugeSecondaryColor="var(--lt-border)" className={progress > 0 ? "" : "acpb--waiting"}
                label={progress > 0 ? "Answers received" : "Waiting for ChatGPT's first answers"} />
              <p aria-live="polite">{status && status.received > 0 ? `${status.received} of ${status.total} answers in` : "ChatGPT is answering your 20 questions…"}</p>
            </div>
            <VisibilityQuiz answers={quiz} onAnswer={answer} />
          </motion.div>
        )}

        {(step === "teaser" || step === "done") && status && (
          <motion.div key="teaser" className="audit-card" {...fade}>
            <p className="audit-eyebrow">{status.brand}</p>
            {earlier && status.created_at && (
              <p className="audit-notice" role="status">
                These are the results from your check on {checkedOn(status.created_at)}. Each business can be checked once a week.
              </p>
            )}
            <p className="audit-score">
              ChatGPT mentioned you in <strong>{status.score ?? 0}</strong> of {status.answered ?? 0} answers
            </p>
            {status.competitors.length > 0 && (
              <>
                <h3>It recommended these instead</h3>
                <ol className="audit-rivals">
                  {status.competitors.map((c) => <li key={c.name}>{c.name} <small>({c.count})</small></li>)}
                </ol>
              </>
            )}
            {status.sample && (
              <div className="audit-sample">
                <p className="audit-q">“{status.sample.question}”</p>
                <p className="audit-a">{plain(status.sample.answer)}</p>
              </div>
            )}
            <div className="audit-blurred" aria-hidden="true">
              <p>Question 2 · Who would you recommend near me for …</p>
              <p>Question 3 · Which company is best for …</p>
              <p>Question 4 · I need someone reliable for …</p>
            </div>

            {step === "teaser" && (
              <form className="audit-unlock" onSubmit={sendReport}>
                <h3>Get the full report by email</h3>
                <p className="audit-help">Every question, every answer, the sources ChatGPT used, and who it recommends.</p>
                <label className="audit-field"><span>Your name</span>
                  <input required maxLength={120} value={unlock.name} onChange={(e) => setUnlock({ ...unlock, name: e.target.value })} />
                </label>
                <label className="audit-field"><span>Email</span>
                  <input required type="email" maxLength={255} value={unlock.email} onChange={(e) => setUnlock({ ...unlock, email: e.target.value })} />
                </label>
                <label className="audit-check">
                  <input type="checkbox" checked={unlock.consent} onChange={(e) => setUnlock({ ...unlock, consent: e.target.checked })} />
                  <span>Send me occasional tips and offers from Cumulus Digital. You can unsubscribe at any time.</span>
                </label>
                <p className="audit-small">We'll email your report either way. See our <a href="/privacy/">privacy notice</a>.</p>
                <button className="btn btn--primary btn--lg" disabled={busy}>{busy ? "Sending…" : "Email me the report →"}</button>
              </form>
            )}

            {step === "done" && (
              <div className="audit-done" aria-live="polite">
                {result && !result.email_sent
                  ? <p>We couldn't send the email just now, but your report is ready:</p>
                  : <p>Your report is on its way. Check your inbox.</p>}
                {result && <p><a className="btn btn--ghost" href={result.report_url} target="_blank" rel="noopener">Open the report</a></p>}
              </div>
            )}
            {QUIZ.some((q) => !quiz[q.key]) ? (
              <VisibilityQuiz answers={quiz} onAnswer={answer} />
            ) : (
              <section className="quiz">
                <h3>{gaps(quiz).length ? "What we'd do for you" : "You're covering the basics"}</h3>
                <QuizHelp answers={quiz} />
              </section>
            )}
            <section className="audit-pitch">
              <h3>More than AI search</h3>
              <p className="audit-help">Cumulus Digital looks after the whole picture: we review and rebuild websites, run Google Ads and Facebook and Instagram campaigns, and work on getting you into the Google Maps top 3 and recommended by ChatGPT.</p>
              <a className="btn btn--primary btn--lg" href="/contact/">Book a free call →</a>
            </section>
            <button type="button" className="audit-link" onClick={restart}>Audit another business</button>
          </motion.div>
        )}
      </AnimatePresence>
      {turnstile.enabled && (
        <div className={"audit-turnstile" + (turnstile.asking ? " audit-turnstile--asking" : "")}>
          {turnstile.asking && <p className="audit-turnstile__ask">Tick "Verify you are human" to continue.</p>}
          <div ref={turnstile.ref} />
        </div>
      )}
    </div>
  );
}
