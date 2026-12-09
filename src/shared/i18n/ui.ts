import type { Locale } from "~/shared/config/pages";

/** Labels for site chrome (navigation, theme, language, media and consent controls). Page copy lives in shared/content. */
export const ui = {
  "pt-br": {
    mainNav: "Navegação principal", openMenu: "Abrir menu", closeMenu: "Fechar menu", skip: "Pular para o conteúdo",
    toDark: "Ativar tema escuro", toLight: "Ativar tema claro",
    language: "Idioma", otherLanguage: "Read in English", email: "E-mail", home: "Página inicial do eduAssets",
    pauseVideo: "Pausar vídeo", playVideo: "Reproduzir vídeo",
    consent: {
      title: "Cookies de estatísticas",
      text: "Com o seu aceite, usamos o Google Analytics para entender, de forma agregada, como o site é visitado. Sem aceite, nenhum script do Google é carregado.",
      policy: "Política de cookies", reject: "Recusar", accept: "Aceitar", preferences: "Preferências de cookies",
    },
    privacy: "Privacidade", cookies: "Cookies", backHome: "Voltar ao site", portfolio: "Portfólio do autor",
  },
  en: {
    mainNav: "Main navigation", openMenu: "Open menu", closeMenu: "Close menu", skip: "Skip to content",
    toDark: "Switch to dark theme", toLight: "Switch to light theme",
    language: "Language", otherLanguage: "Ler em português", email: "Email", home: "eduAssets home page",
    pauseVideo: "Pause video", playVideo: "Play video",
    consent: {
      title: "Statistics cookies",
      text: "With your consent, we use Google Analytics to understand, in aggregate, how the site is visited. Without consent, no Google script is loaded.",
      policy: "Cookie policy", reject: "Decline", accept: "Accept", preferences: "Cookie preferences",
    },
    privacy: "Privacy", cookies: "Cookies", backHome: "Back to the website", portfolio: "Author's portfolio",
  },
} satisfies Record<Locale, unknown>;

export type Ui = (typeof ui)["pt-br"];
