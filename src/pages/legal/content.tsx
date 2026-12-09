// Legal copy, unchanged from the former Astro pages (src/pages/*-policy.astro, politica-de-*.astro).
import type { Locale } from "~/shared/config/pages";
import type { LegalDoc } from "./LegalPage";

export const LEGAL: Record<Locale, { privacy: LegalDoc; cookies: LegalDoc }> = {
  "pt-br": {
    privacy: {
      title: "Política de privacidade",
      description: "Como o site eduAssets trata dados pessoais e informações de navegação.",
      updated: "Última atualização: 12 de novembro de 2026.",
      body: (
        <>
        <h2>Escopo</h2>
        <p>Esta política se aplica ao site institucional eduAssets em <strong>eduassets.tech</strong>, mantido por Thiago da Silva. A plataforma em <strong>app.eduassets.tech</strong> tem política própria, disponível na tela de entrada do app (<a href="https://app.eduassets.tech/#privacidade">Política de Privacidade do app</a>).</p>
        <h2>Dados coletados</h2>
        <p>A landing page não possui formulário, login nem publicidade e não pede dados pessoais. Ela guarda no navegador apenas preferências de funcionamento (tema, posição da página ao trocar de idioma e a sua escolha sobre cookies), descritas na <a href="/politica-de-cookies/">política de cookies</a>.</p>
        <p>Somente se você aceitar os cookies de estatísticas, o site carrega o Google Analytics, que registra de forma agregada as páginas visitadas, a origem da visita e dados técnicos do navegador e do dispositivo. Os Sinais do Google e a personalização de anúncios ficam desativados. Sem o aceite, nenhum script do Google é carregado.</p>
        <h2>Finalidade e base legal</h2>
        <p>As preferências de funcionamento servem para o site funcionar como você escolheu. As estatísticas servem para entender como o site é usado e melhorá-lo, com base no seu consentimento (art. 7º, I, da LGPD), que pode ser recusado ou revogado a qualquer momento no botão <strong>Preferências de cookies</strong>, no rodapé da página inicial ou abaixo.</p>
        <h2>Compartilhamento e retenção</h2>
        <p>Não vendemos dados. O site é hospedado na Cloudflare, que processa as requisições para entregar as páginas, e o leitor de documentação carrega os guias de <strong>docs.eduassets.tech</strong>. Com o seu aceite, os dados de estatísticas são tratados pelo Google, que pode processá-los fora do Brasil; os cookies do Google Analytics duram até 2 anos no navegador e os eventos ficam pelo prazo de retenção configurado na propriedade. Ao recusar, esses cookies são apagados. As preferências locais permanecem no navegador até que você limpe os dados do site.</p>
        <h2>Seus direitos</h2>
        <p>Para confirmar, acessar, corrigir ou eliminar dados, revogar o consentimento ou tirar dúvidas sobre privacidade (art. 18 da LGPD), entre em contato pelo e-mail indicado no rodapé da página inicial. Também é possível reclamar à Autoridade Nacional de Proteção de Dados (ANPD).</p>
        </>
      ),
    },
    cookies: {
      title: "Política de cookies",
      description: "Informações sobre cookies e armazenamento local no site eduAssets.",
      updated: "Última atualização: 12 de novembro de 2026.",
      body: (
        <>
        <h2>Armazenamento essencial</h2>
        <p>O site guarda no navegador, sem dados pessoais:</p>
        <ul><li><code>eduassets-theme</code> (armazenamento local): tema visual escolhido.</li><li><code>eduassets-lang-scroll</code> (armazenamento da sessão): mantém a posição da página ao trocar de idioma.</li><li><code>eduassets_analytics_consent</code> (armazenamento local): sua escolha sobre cookies de estatísticas e a data dela.</li></ul>
        <h2>Cookies de estatísticas (opcionais)</h2>
        <p>Somente com o seu aceite, o Google Analytics grava os cookies <code>_ga</code> e <code>_ga_9LJ1MQRCEV</code>, que duram até 2 anos e permitem contar visitas de forma agregada. Sem aceite, nenhum script do Google é carregado e nenhum cookie é gravado. O site não usa cookies de publicidade.</p>
        <h2>Como gerenciar</h2>
        <p>Use o botão <strong>Preferências de cookies</strong>, no rodapé da página inicial ou abaixo, para aceitar ou recusar a qualquer momento; ao recusar, os cookies do Google Analytics são apagados. Você também pode limpar os dados do site nas configurações do navegador. Mais detalhes na <a href="/politica-de-privacidade/">política de privacidade</a>.</p>
        </>
      ),
    },
  },
  "en": {
    privacy: {
      title: "Privacy policy",
      description: "How eduAssets handles personal data and browsing information.",
      updated: "Last updated: November 12, 2026.",
      body: (
        <>
        <h2>Scope</h2>
        <p>This policy applies to the eduAssets institutional website at <strong>eduassets.tech</strong>, maintained by Thiago da Silva. The platform at <strong>app.eduassets.tech</strong> has its own policy, available on the app entry screen (<a href="https://app.eduassets.tech/#privacidade">app Privacy Policy</a>).</p>
        <h2>Data collection</h2>
        <p>This landing page has no forms, log-in or advertising and does not ask for personal data. It stores in your browser only functional preferences (theme, page position when switching language and your cookie choice), described in the <a href="/en/cookies-policy/">cookies policy</a>.</p>
        <p>Only if you accept statistics cookies does the site load Google Analytics, which records in aggregate the pages visited, where the visit came from and technical browser and device data. Google signals and ad personalization are turned off. Without consent, no Google script is loaded.</p>
        <h2>Purpose and legal basis</h2>
        <p>Functional preferences make the site work the way you chose. Statistics help us understand how the site is used and improve it, based on your consent (Brazilian LGPD art. 7, I), which you can refuse or withdraw at any time with the <strong>Cookie preferences</strong> button, in the home page footer or below.</p>
        <h2>Sharing and retention</h2>
        <p>We do not sell data. The site is hosted on Cloudflare, which processes requests to deliver the pages, and the documentation reader loads guides from <strong>docs.eduassets.tech</strong>. With your consent, statistics data is processed by Google, which may process it outside Brazil; Google Analytics cookies last up to 2 years in the browser and events are kept for the retention period configured in the property. Refusing deletes those cookies. Local preferences stay in the browser until you clear the site data.</p>
        <h2>Your rights</h2>
        <p>To confirm, access, correct or delete data, withdraw consent or ask privacy questions (LGPD art. 18), contact the email shown in the home page footer. You may also file a complaint with the Brazilian Data Protection Authority (ANPD).</p>
        </>
      ),
    },
    cookies: {
      title: "Cookies policy",
      description: "Information about cookies and local storage on the eduAssets website.",
      updated: "Last updated: November 12, 2026.",
      body: (
        <>
        <h2>Essential storage</h2>
        <p>The site stores in your browser, without personal data:</p>
        <ul><li><code>eduassets-theme</code> (local storage): the chosen visual theme.</li><li><code>eduassets-lang-scroll</code> (session storage): keeps the page position when switching language.</li><li><code>eduassets_analytics_consent</code> (local storage): your statistics cookie choice and its date.</li></ul>
        <h2>Statistics cookies (optional)</h2>
        <p>Only with your consent, Google Analytics sets the <code>_ga</code> and <code>_ga_9LJ1MQRCEV</code> cookies, which last up to 2 years and count visits in aggregate. Without consent, no Google script is loaded and no cookie is set. The site uses no advertising cookies.</p>
        <h2>Managing preferences</h2>
        <p>Use the <strong>Cookie preferences</strong> button, in the home page footer or below, to accept or refuse at any time; refusing deletes the Google Analytics cookies. You can also clear the site data in your browser settings. More details in the <a href="/en/privacy-policy/">privacy policy</a>.</p>
        </>
      ),
    },
  },
};
