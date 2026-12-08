import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { OPEN_COOKIE_SETTINGS } from "@/lib/consent";

// Google Analytics is only loaded after the visitor accepts (see index.html).
// The choice is stored on this device and can be changed from the footer.
const STORAGE_KEY = "mg-cookie-consent";
type Choice = "granted" | "denied";

declare global {
  interface Window {
    loadAnalytics?: () => void;
    gtag?: (...args: unknown[]) => void;
  }
}

const readChoice = (): Choice | null => {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
};

const removeAnalyticsCookies = () => {
  const host = window.location.hostname;
  const domains = ["", host, `.${host.replace(/^www\./, "")}`];
  document.cookie
    .split(";")
    .map((cookie) => cookie.split("=")[0].trim())
    .filter((name) => name === "_ga" || name.startsWith("_ga_"))
    .forEach((name) =>
      domains.forEach((domain) => {
        document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
      }),
    );
};

const CookieConsent = () => {
  // Rendered only after mount, so the prerendered HTML never contains it.
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!readChoice()) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS, reopen);
  }, []);

  const choose = (choice: Choice) => {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Storage blocked: honour the choice for this page view only.
    }
    if (choice === "granted") {
      window.loadAnalytics?.();
      // Re-enables analytics if it was loaded and then declined this visit.
      window.gtag?.("consent", "update", { analytics_storage: "granted" });
    } else {
      window.gtag?.("consent", "update", { analytics_storage: "denied" });
      removeAnalyticsCookies();
    }
    setOpen(false);
  };

  if (!open) return null;

  return (
    <section
      className="cookie-banner"
      role="region"
      aria-labelledby="cookie-banner-heading"
    >
      <div>
        <h2 id="cookie-banner-heading">
          Can we use analytics cookies?
        </h2>
        <p>
          With your permission, we use Google Analytics cookies to understand
          how visitors use this site so we can improve it. We don’t use
          advertising cookies, and the site works fully if you decline. You can
          change your choice at any time from “Cookie settings” in the footer.{" "}
          <Link to="/privacy">Read our privacy notice</Link>.
        </p>
      </div>
      <div className="cookie-banner-actions">
        <button
          type="button"
          className="button button-outline"
          onClick={() => choose("denied")}
        >
          Decline
        </button>
        <button
          type="button"
          className="button button-light"
          onClick={() => choose("granted")}
        >
          Accept analytics
        </button>
      </div>
    </section>
  );
};

export default CookieConsent;
