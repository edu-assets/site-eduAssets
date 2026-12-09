import { LEGAL } from "~/pages/legal/content";
import { LegalPage } from "~/pages/legal/LegalPage";
import { localeFromPath } from "~/shared/i18n/locale";
import { buildMeta } from "../seo/meta";
import type { Route } from "./+types/cookies";

export function meta({ location }: Route.MetaArgs) {
  const locale = localeFromPath(location.pathname);
  const { title, description } = LEGAL[locale].cookies;
  return buildMeta({ key: "cookies", locale, title, description });
}

export default function Page() {
  return <LegalPage page="cookies" />;
}
