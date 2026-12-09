import { type RouteConfig, index, prefix, route } from "@react-router/dev/routes";

// Same public URLs as the former Astro site (src/shared/config/pages.ts lists them for the prerender).
export default [
  index("routes/home.tsx", { id: "home-pt" }),
  route("politica-de-privacidade", "routes/privacy.tsx", { id: "privacy-pt" }),
  route("politica-de-cookies", "routes/cookies.tsx", { id: "cookies-pt" }),
  ...prefix("en", [
    index("routes/home.tsx", { id: "home-en" }),
    route("privacy-policy", "routes/privacy.tsx", { id: "privacy-en" }),
    route("cookies-policy", "routes/cookies.tsx", { id: "cookies-en" }),
  ]),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
