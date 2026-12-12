import { useEffect, useRef, useState } from 'react';

// Cloudflare Turnstile, rendered explicitly so React owns the widget's lifetime.
// Formspree verifies the `cf-turnstile-response` token itself, so no server code.

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string | undefined;
  getResponse: (id: string) => string | undefined;
  reset: (id: string) => void;
  remove: (id: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
const LOAD_TIMEOUT = 15000;
let loader: Promise<void> | null = null;

const loadScript = () => {
  if (window.turnstile) return Promise.resolve();
  loader ??= new Promise<void>((resolve, reject) => {
    const s = document.createElement('script');
    const fail = () => {
      window.clearTimeout(timer);
      loader = null;
      s.remove();
      reject(new Error('turnstile'));
    };
    // a hung request never fires onerror, so give up after a while
    const timer = window.setTimeout(fail, LOAD_TIMEOUT);
    s.src = SRC;
    s.async = true;
    s.defer = true;
    s.onload = () => {
      window.clearTimeout(timer);
      resolve();
    };
    s.onerror = fail;
    document.head.appendChild(s);
  });
  return loader;
};

export function useTurnstile(siteKey?: string) {
  const ref = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const [failed, setFailed] = useState(false);
  // Cloudflare wants a visible tick ("Verify you are human") before it gives a token.
  const [asking, setAsking] = useState(false);
  const askingNow = useRef(false);
  const ask = (on: boolean) => {
    askingNow.current = on;
    setAsking(on);
  };

  useEffect(() => {
    if (!siteKey || !ref.current) return;
    let gone = false;
    loadScript()
      .then(() => {
        if (gone || !ref.current || !window.turnstile) return;
        // flexible needs at least 300px; narrow phones get the compact widget
        const id = window.turnstile.render(ref.current, {
          sitekey: siteKey,
          size: ref.current.clientWidth < 300 ? 'compact' : 'flexible',
          'refresh-expired': 'auto',
          callback: () => {
            setFailed(false);
            ask(false);
          },
          'error-callback': () => setFailed(true),
          'before-interactive-callback': () => ask(true),
        });
        if (id === undefined || id === null) setFailed(true);
        else widget.current = id;
      })
      .catch(() => setFailed(true));
    return () => {
      gone = true;
      if (widget.current) window.turnstile?.remove(widget.current);
      widget.current = null;
    };
  }, [siteKey]);

  return {
    enabled: !!siteKey,
    ref,
    failed,
    asking,
    isAsking: () => askingNow.current,
    token: () => (widget.current && window.turnstile?.getResponse(widget.current)) || '',
    reset: () => {
      if (widget.current) window.turnstile?.reset(widget.current);
    },
  };
}
