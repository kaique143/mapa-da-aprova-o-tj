export const CHECKOUT_BASICO = "https://pay.cakto.com.br/33k9pc6_1562381?sck=pagina-de-vendas";
export const CHECKOUT_PREMIUM = "https://pay.cakto.com.br/gsfvfka_1555891?sck=pagina-de-vendas";

export const AUTO_TRACKING_MODE_ENABLED = true;

export const UPGRADE_POPUP_ENABLED = true;
export const UPGRADE_BASIC_PRICE = 27;
export const UPGRADE_ORIGINAL_PRICE = 47;
export const UPGRADE_SPECIAL_PRICE = 37.9;
export const UPGRADE_SERVICE_FEE = 0.99;
export const UPGRADE_CHECKOUT_URL = "https://pay.cakto.com.br/exydhra?sck=pagina-de-vendas";
export const UPGRADE_POPUP_SESSION_KEY = "tj2027-upgrade-dismissed-v3";
export const TRACKING_CONSENT_STORAGE_KEY = "tj2027-tracking-consent-v1";
const TRACKING_PARAMS_SESSION_KEY = "tj2027-checkout-tracking-params-v1";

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

function getTrackingParams() {
  if (typeof window === "undefined") return new URLSearchParams();

  try {
    if (window.localStorage.getItem(TRACKING_CONSENT_STORAGE_KEY) === "denied") {
      window.sessionStorage.removeItem(TRACKING_PARAMS_SESSION_KEY);
      return new URLSearchParams();
    }
  } catch {
    return new URLSearchParams();
  }

  const values = new Map<string, string>();

  try {
    const storedParams = new URLSearchParams(
      window.sessionStorage.getItem(TRACKING_PARAMS_SESSION_KEY) ?? "",
    );
    storedParams.forEach((value, key) => {
      if (FORWARDED_TRACKING_PARAMS.has(key) && value.trim()) values.set(key, value);
    });
  } catch {
    // A indisponibilidade do armazenamento não impede o uso dos parâmetros atuais.
  }

  const incomingParams = new URLSearchParams(window.location.search);
  incomingParams.forEach((value, key) => {
    if (FORWARDED_TRACKING_PARAMS.has(key) && value.trim()) values.set(key, value.trim());
  });

  const trackingParams = new URLSearchParams();
  values.forEach((value, key) => trackingParams.set(key, value));

  if (trackingParams.size > 0) {
    try {
      window.sessionStorage.setItem(TRACKING_PARAMS_SESSION_KEY, trackingParams.toString());
    } catch {
      // Os parâmetros atuais continuam disponíveis mesmo sem sessionStorage.
    }
  }

  return trackingParams;
}

export function captureTrackingParams() {
  getTrackingParams();
}

export function withTrackingParams(destination: string) {
  if (!destination || destination.trim() === "#" || typeof window === "undefined") {
    return destination;
  }

  try {
    const checkoutUrl = new URL(destination, window.location.href);
    const trackingParams = getTrackingParams();

    trackingParams.forEach((value, key) => {
      if (!checkoutUrl.searchParams.has(key)) checkoutUrl.searchParams.set(key, value);
    });

    return checkoutUrl.toString();
  } catch {
    return destination;
  }
}

captureTrackingParams();