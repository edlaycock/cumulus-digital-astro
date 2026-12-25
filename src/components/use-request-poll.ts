import { useEffect, useRef } from "react";
import { ApiError, call } from "./audit-api";

export type RequestState = { status: "pending" | "confirmed" | "expired"; token?: string };

const POLL_MS = 5000;

/* Polls GET /requests/{handle} every 5 s, and at once when the tab comes back
   (phones pause timers while the visitor is in their mail app). Stops on the
   first answer that isn't "pending"; an unknown handle counts as expired. */
export function useRequestPoll(handle: string | null, onDone: (r: RequestState) => void) {
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => {
    if (!handle) return;
    let stop = false;
    let busy = false;
    let timer = 0;
    const tick = async () => {
      if (stop || busy) return;
      busy = true;
      window.clearTimeout(timer);
      let next: RequestState | null = null;
      try {
        next = await call<RequestState>("/requests/" + encodeURIComponent(handle));
      } catch (e) {
        if (e instanceof ApiError && e.status === 404) next = { status: "expired" };
      }
      busy = false;
      if (stop) return;
      if (next && next.status !== "pending" && (next.status !== "confirmed" || next.token)) {
        stop = true;
        done.current(next);
        return;
      }
      timer = window.setTimeout(tick, POLL_MS);
    };
    const wake = () => { if (document.visibilityState === "visible") tick(); };
    document.addEventListener("visibilitychange", wake);
    window.addEventListener("focus", wake);
    window.addEventListener("pageshow", wake);
    tick();
    return () => {
      stop = true;
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", wake);
      window.removeEventListener("focus", wake);
      window.removeEventListener("pageshow", wake);
    };
  }, [handle]);
}
