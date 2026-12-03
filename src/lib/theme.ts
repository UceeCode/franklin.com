export type Theme = "light" | "dark";

const EVENT = "portfolio:themechange";
export const THEME_KEY = "portfolio-theme";

/** Runs in <head> before paint: saved choice, else the system setting. */
export const themeInitScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem("${THEME_KEY}");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}d.dataset.theme=t}catch(e){d.dataset.theme="dark"}})();`;

export const readTheme = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");
export const serverTheme = (): Theme => "dark";

export function writeTheme(theme: Theme) {
  const root = document.documentElement;
  // Brief colour cross-fade, only while switching.
  root.classList.add("theme-switching");
  root.dataset.theme = theme;
  window.setTimeout(() => root.classList.remove("theme-switching"), 350);
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage unavailable: the choice lasts for this visit only.
  }
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeTheme(callback: () => void) {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}
