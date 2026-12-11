import { useState } from "react";

/* The services every audit question is built from. Suggested from the Google
   listing and website, so each one is shown as a tick box the visitor keeps
   or unticks, with a box to add what is missing. */

export type Service = { name: string; on: boolean };
const MAX = 20;

export default function ServicesPicker({ items, onChange }: { items: Service[]; onChange: (items: Service[]) => void }) {
  const [extra, setExtra] = useState("");
  const on = items.filter((s) => s.on).length;
  const add = () => {
    const name = extra.trim().replace(/\s+/g, " ").slice(0, 120);
    if (!name || items.length >= MAX) return;
    const known = items.findIndex((s) => s.name.toLowerCase() === name.toLowerCase());
    onChange(known >= 0 ? items.map((s, i) => (i === known ? { ...s, on: true } : s)) : [...items, { name, on: true }]);
    setExtra("");
  };
  return (
    <fieldset className="svc-picker">
      <legend>Services you offer</legend>
      <p className="audit-help">
        We guessed these from your Google listing and website. <strong>Untick anything you don't do</strong> and
        add anything that's missing: every question is about one of these, so a wrong service means wasted questions.
      </p>
      <ul className="svc-picker__list">
        {items.map((s, i) => (
          <li key={s.name}>
            <label className={"svc-chip" + (s.on ? " svc-chip--on" : "")}>
              <input type="checkbox" checked={s.on}
                onChange={() => onChange(items.map((x, j) => (j === i ? { ...x, on: !x.on } : x)))} />
              <span>{s.name}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="svc-picker__add">
        <input value={extra} maxLength={120} placeholder="Add a service you offer"
          onChange={(e) => setExtra(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); add(); } }} />
        <button type="button" className="btn btn--outline" onClick={add} disabled={!extra.trim() || items.length >= MAX}>Add</button>
      </div>
      <small className={on ? "" : "svc-picker__warn"}>{on ? `${on} selected` : "Choose at least one service"}</small>
    </fieldset>
  );
}

/* Two example questions in the shape the audit asks, so the visitor can see
   whether the list is right before anything is spent. */
export function QuestionPreview({ services, towns }: { services: string[]; towns: string[] }) {
  if (!services.length) return null;
  const town = (i: number) => towns[i % Math.max(towns.length, 1)] || "your area";
  const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
  const examples = [
    `Who is the best company for ${lower(services[0])} in ${town(0)}?`,
    `Which business would you recommend for ${lower(services[1] || services[0])} in ${town(1)}?`,
  ];
  return (
    <div className="svc-preview">
      <p className="audit-eyebrow">Your questions will be like</p>
      <ul>{examples.map((q) => <li key={q}>“{q}”</li>)}</ul>
    </div>
  );
}
