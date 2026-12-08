// Lets any part of the site (for example the footer) reopen the cookie banner.
export const OPEN_COOKIE_SETTINGS = "mg:open-cookie-settings";
export const openCookieSettings = () =>
  window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS));
