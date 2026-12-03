import type { Role } from "@/data/portfolio";

const EVENT = "portfolio:rolechange";
const STORAGE_KEY = "portfolio-view";

function parse(value: string | null): Role | null {
  return value === "ai" || value === "software" ? value : null;
}

/** URL wins; localStorage is the fallback; Software Engineer is the default. */
export function readRole(): Role {
  const fromUrl = parse(new URLSearchParams(window.location.search).get("view"));
  if (fromUrl) return fromUrl;
  try {
    return parse(window.localStorage.getItem(STORAGE_KEY)) ?? "software";
  } catch {
    return "software";
  }
}

export function writeRole(role: Role) {
  const url = new URL(window.location.href);
  url.searchParams.set("view", role);
  window.history.replaceState(window.history.state, "", url);
  try {
    window.localStorage.setItem(STORAGE_KEY, role);
  } catch {
    // Storage can be unavailable (private mode); the URL still holds the choice.
  }
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeRole(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("popstate", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("popstate", callback);
  };
}

export const serverRole = (): Role => "software";
