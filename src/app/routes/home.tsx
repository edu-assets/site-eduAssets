import { HomePage } from "~/pages/home/HomePage";
import { HOME_META } from "~/pages/home/description";
import { localeFromPath } from "~/shared/i18n/locale";
import { softwareApplicationJsonLd } from "../seo/jsonld";
import { buildMeta } from "../seo/meta";
import type { Route } from "./+types/home";

export function meta({ location }: Route.MetaArgs) {
  const locale = localeFromPath(location.pathname);
  const { title, description } = HOME_META[locale];
  return buildMeta({ key: "home", locale, title, description, jsonLd: softwareApplicationJsonLd(description) });
}

export default function Home() {
  return <HomePage />;
}
