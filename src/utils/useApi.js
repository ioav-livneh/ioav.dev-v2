import { useEffect, useState } from "react";

const TIMEOUT_MS = 8000;

// Fetches JSON from one of the site's /api functions.
// Returns { status: "loading" | "ready" | "error", data }.
export function useApi(url) {
  const [state, setState] = useState({ status: "loading", data: null });

  useEffect(() => {
    const controller = new AbortController();
    // A request that hangs gives up after a while and shows the error state,
    // rather than "Loading…" forever
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, TIMEOUT_MS);

    fetch(url, { signal: controller.signal })
      .then((response) => {
        // Under `npm start` there is no /api, and the dev server answers with
        // the HTML page instead: treat anything that isn't JSON as a failure
        const isJson = response.headers
          .get("content-type")
          ?.includes("application/json");
        if (!response.ok || !isJson) throw new Error(`${url}: ${response.status}`);
        return response.json();
      })
      .then((data) => setState({ status: "ready", data }))
      .catch((error) => {
        // Aborted because the component went away: nothing to show
        if (error.name === "AbortError" && !timedOut) return;
        setState({ status: "error", data: null });
      })
      .finally(() => clearTimeout(timer));

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [url]);

  return state;
}
