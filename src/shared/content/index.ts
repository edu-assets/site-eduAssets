import type { Locale } from "~/shared/config/pages";
import { useLocale } from "~/shared/i18n/locale";
import { en } from "./en";
import { ptBr } from "./pt-br";
import type { LandingContent } from "./types";

const CONTENT: Record<Locale, LandingContent> = { "pt-br": ptBr, en };

export function contentFor(locale: Locale): LandingContent {
  return CONTENT[locale];
}

export function useContent(): LandingContent {
  return CONTENT[useLocale()];
}

export type { LandingContent } from "./types";
