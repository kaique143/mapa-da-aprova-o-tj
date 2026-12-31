import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import tjFavicon from "@/assets/uploads/47343.png";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Button } from "@/components/ui/button";
import {
  AUTO_TRACKING_MODE_ENABLED,
  TRACKING_CONSENT_STORAGE_KEY,
} from "@/config/links";

const META_PIXEL_ID = "2330512934191639";
const CAKTO_TRACKER_SRC = "https://api.cakto.com.br/api/product/checkout/tracker.js";
const UTMIFY_TRACKER_SRC = "https://cdn.utmify.com.br/scripts/utms/latest.js";

type MetaPixelFunction = ((...args: string[]) => void) & {
  callMethod?: (...args: string[]) => void;
  queue: string[][];
  push?: (...args: string[]) => void;
  loaded?: boolean;
  version?: string;
};

type TrackingWindow = Window & {
  fbq?: MetaPixelFunction;
  _fbq?: MetaPixelFunction;
  __tjMetaPixelInitialized?: boolean;
  __tjCaktoTrackerLoaded?: boolean;
  __tjUtmifyTrackerLoaded?: boolean;
};

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Mapa da Aprovação TJ 2027 — +120 mapas mentais" },
      { name: "description", content: "+120 mapas mentais + 4 bônus para concursos de Tribunais de Justiça." },
      { name: "author", content: "Lovable" },
      { property: "og:title", content: "Mapa da Aprovação TJ 2027" },
      { property: "og:description", content: "+120 mapas mentais + 4 bônus para concursos de Tribunais de Justiça." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@Lovable" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" },
      { rel: "icon", href: tjFavicon, type: "image/png", sizes: "512x512" },
      { rel: "apple-touch-icon", href: tjFavicon, sizes: "512x512" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const [trackingConsent, setTrackingConsent] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const savedConsent = window.localStorage.getItem(TRACKING_CONSENT_STORAGE_KEY);
      setTrackingConsent(savedConsent === "granted" ? true : savedConsent === "denied" ? false : null);
    } catch {
      setTrackingConsent(null);
    }
  }, []);

  useEffect(() => {
    const handleConsentChange = (event: Event) => {
      const granted = (event as CustomEvent<boolean>).detail;
      if (typeof granted === "boolean") setTrackingConsent(granted);
    };

    window.addEventListener("tj2027-tracking-consent-change", handleConsentChange);
    return () => window.removeEventListener("tj2027-tracking-consent-change", handleConsentChange);
  }, []);

  useEffect(() => {
    if (!AUTO_TRACKING_MODE_ENABLED || trackingConsent === false) return;

    try {
      if (window.localStorage.getItem(TRACKING_CONSENT_STORAGE_KEY) === "denied") return;
    } catch {
      // Sem preferência disponível, vale a ativação explícita do administrador.
    }

    const trackingWindow = window as TrackingWindow;

    if (!trackingWindow.fbq) {
      const fbq = ((...args: string[]) => {
        if (fbq.callMethod) fbq.callMethod(...args);
        else fbq.queue.push(args);
      }) as MetaPixelFunction;
      fbq.queue = [];
      fbq.loaded = true;
      fbq.version = "2.0";
      fbq.push = fbq;
      trackingWindow.fbq = fbq;
      trackingWindow._fbq = fbq;
    }

    if (!Array.from(document.scripts).some((script) => script.src === "https://connect.facebook.net/en_US/fbevents.js")) {
      const pixelScript = document.createElement("script");
      pixelScript.async = true;
      pixelScript.src = "https://connect.facebook.net/en_US/fbevents.js";
      document.head.appendChild(pixelScript);
    }

    if (!trackingWindow.__tjMetaPixelInitialized && trackingWindow.fbq) {
      trackingWindow.fbq("init", META_PIXEL_ID);
      trackingWindow.fbq("track", "PageView");
      trackingWindow.__tjMetaPixelInitialized = true;
    }

    if (!trackingWindow.__tjCaktoTrackerLoaded) {
      const caktoScriptExists = Array.from(document.scripts).some(
        (script) => script.src === CAKTO_TRACKER_SRC,
      );

      if (!caktoScriptExists) {
        const caktoScript = document.createElement("script");
        caktoScript.async = true;
        caktoScript.src = CAKTO_TRACKER_SRC;
        document.head.appendChild(caktoScript);
      }

      trackingWindow.__tjCaktoTrackerLoaded = true;
    }

    if (!trackingWindow.__tjUtmifyTrackerLoaded) {
      const utmifyScriptExists = Array.from(document.scripts).some(
        (script) => script.src === UTMIFY_TRACKER_SRC,
      );

      if (!utmifyScriptExists) {
        const utmifyScript = document.createElement("script");
        utmifyScript.src = UTMIFY_TRACKER_SRC;
        utmifyScript.setAttribute("data-utmify-prevent-xcod-sck", "");
        utmifyScript.setAttribute("data-utmify-prevent-subids", "");
        utmifyScript.async = true;
        utmifyScript.defer = true;
        document.head.appendChild(utmifyScript);
      }

      trackingWindow.__tjUtmifyTrackerLoaded = true;
    }
  }, [trackingConsent]);

  function saveTrackingPreference(granted: boolean) {
    try {
      window.localStorage.setItem(TRACKING_CONSENT_STORAGE_KEY, granted ? "granted" : "denied");
    } catch {
      // The preference remains active for this page view if storage is unavailable.
    }
    setTrackingConsent(granted);
  }

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
