import { useEffect, useState } from "react";
import { AnimatedCircularProgressBar } from "./ui/animated-circular-progress-bar";

/* Progress for the waits that have no real progress to report (the Google
   lookup, reading the website, writing the questions): the ring eases
   towards 95% over roughly the usual time and never claims to be done. */

export type Working = { label: string; seconds: number };

export default function WorkingGauge({ label, seconds }: Working) {
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    const started = Date.now();
    const timer = window.setInterval(() => setElapsed((Date.now() - started) / 1000), 400);
    return () => window.clearInterval(timer);
  }, [label]);
  const value = Math.round(95 * (1 - Math.exp((-2.3 * elapsed) / seconds)));
  return (
    <div className="audit-gauge audit-gauge--working" aria-live="polite">
      <AnimatedCircularProgressBar value={value} gaugePrimaryColor="var(--cyan-lt)"
        gaugeSecondaryColor="var(--lt-border)" label={label} />
      <p>{label}</p>
      {elapsed > seconds * 1.5 && <p className="audit-small">Still working: this one is taking longer than usual.</p>}
    </div>
  );
}
