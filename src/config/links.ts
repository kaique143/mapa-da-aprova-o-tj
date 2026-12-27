export const CHECKOUT_BASICO = "https://pay.cakto.com.br/33k9pc6_1562381?sck=pagina-de-vendas";
export const CHECKOUT_PREMIUM = "https://pay.cakto.com.br/gsfvfka_1555891?sck=pagina-de-vendas";

export const UPGRADE_POPUP_ENABLED = true;
export const UPGRADE_BASIC_PRICE = 27;
export const UPGRADE_ORIGINAL_PRICE = 47;
export const UPGRADE_SPECIAL_PRICE = 37.9;
export const UPGRADE_SERVICE_FEE = 0.99;
export const UPGRADE_CHECKOUT_URL = "https://pay.cakto.com.br/exydhra";
export const UPGRADE_POPUP_SESSION_KEY = "tj2027-upgrade-dismissed-v3";
export const TRACKING_CONSENT_STORAGE_KEY = "tj2027-tracking-consent-v1";

const FORWARDED_TRACKING_PARAMS = new Set([
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
  "src",
  "sck",
]);

export function withTrackingParams(destination: string) {
  if (!destination || destination.trim() === "#" || typeof window === "undefined") {
    return destination;
  }

  try {
    if (window.localStorage.getItem(TRACKING_CONSENT_STORAGE_KEY) !== "granted") {
      return destination;
    }

    const checkoutUrl = new URL(destination, window.location.href);
    const currentParams = new URLSearchParams(window.location.search);

    currentParams.forEach((value, key) => {
      if (FORWARDED_TRACKING_PARAMS.has(key) && !checkoutUrl.searchParams.has(key)) {
        checkoutUrl.searchParams.append(key, value);
      }
    });

    return checkoutUrl.toString();
  } catch {
    return destination;
  }
}