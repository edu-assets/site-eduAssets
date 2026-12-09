import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation } from "react-router";
import { CookieConsent } from "~/features/cookie-consent/CookieConsent";
import { HTML_LANG, localeFromPath } from "~/shared/i18n/locale";
import type { Route } from "./+types/root";
import "./styles/app.css";

export function links(): Route.LinkDescriptors {
  return [
    { rel: "preload", as: "font", type: "font/woff2", href: "/fonts/ibm-plex-sans-latin-wght.woff2", crossOrigin: "anonymous" },
    { rel: "icon", href: "/favicon.ico?v=3", sizes: "48x48" },
    { rel: "icon", type: "image/svg+xml", href: "/favicon.svg?v=3" },
    { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon/icon-32.png?v=3" },
    { rel: "icon", type: "image/png", sizes: "48x48", href: "/favicon/icon-48.png?v=3" },
    { rel: "apple-touch-icon", sizes: "180x180", href: "/favicon/icon-180.png?v=3" },
    { rel: "sitemap", type: "application/xml", href: "/sitemap.xml" },
  ];
}

export function Layout({ children }: { children: React.ReactNode }) {
  const locale = localeFromPath(useLocation().pathname);
  return (
    <html lang={HTML_LANG[locale]} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light dark" />
        {/* External and synchronous: sets data-theme before first paint (no flash of the wrong theme). */}
        <script src="/theme-init.js" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <>
      <Outlet />
      <CookieConsent />
    </>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const status = isRouteErrorResponse(error) ? error.status : 500;
  return (
    <main className="p-8">
      <h1 className="text-2xl">{status === 404 ? "404" : "Error"}</h1>
    </main>
  );
}
