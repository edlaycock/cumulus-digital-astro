import { useEffect, useRef } from "react";
import { ApiError, call } from "./audit-api";

export type RequestState = { status: "pending" | "confirmed" | "expired"; token?: string };

const POLL_MS = 5000;
const MAX_BACKOFF_MS = 60000;
const HIDDEN_STOP_MS = 30 * 60000;
const WAKE_GAP_MS = 1000;

/* Polls GET /requests/{handle} every 5 s, and at once when the tab comes back
   (phones pause timers while the visitor is in their mail app). Network errors
   and 5xx back off (5 s, 10 s, 20 s, 40 s, then every 60 s). It stops scheduling once
   the link's lifetime has passed or the tab has been hidden for 30 minutes;
   coming back to the tab polls again. Stops on the first answer that isn't
   "pending"; an unknown handle counts as expired. */
export function useRequestPoll(handle: string | null, expiresAt: number, onDone: (r: RequestState) => void) {
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => {
    if (!handle) return;
    let stop = false;
    let busy = false;
    let timer = 0;
    let fails = 0;
    let lastAt = 0;
    let hiddenSince = document.visibilityState === "hidden" ? Date.now() : 0;
    const tick = async () => {
      if (stop || busy) return;
      busy = true;
      lastAt = Date.now();
      window.clearTimeout(timer);
      let next: RequestState | null = null;
      try {
        next = await call<RequestState>("/requests/" + encodeURIComponent(handle));
        fails = 0;
      } catch (e) {
        if (e instanceof ApiError && e.status === 404) next = { status: "expired" };
        else fails++;
      }
      busy = false;
      if (stop) return;
      if (next && next.status !== "pending" && (next.status !== "confirmed" || next.token)) {
        stop = true;
        done.current(next);
        return;
      }
      const now = Date.now();
      if (now > expiresAt) return; // the server says "expired" on the next wake-up poll
      if (hiddenSince && now - hiddenSince > HIDDEN_STOP_MS) return;
      timer = window.setTimeout(tick, Math.min(MAX_BACKOFF_MS, POLL_MS * 2 ** Math.max(0, fails - 1)));
    };
    const wake = () => {
      if (document.visibilityState === "hidden") {
        hiddenSince = hiddenSince || Date.now();
        return;
      }
      hiddenSince = 0;
      if (Date.now() - lastAt < WAKE_GAP_MS) return; // focus, pageshow and visibilitychange often fire together
      fails = 0;
      tick();
    };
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
  }, [handle, expiresAt]);
}
