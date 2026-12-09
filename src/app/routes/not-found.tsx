import { NotFoundPage } from "~/pages/not-found/NotFoundPage";
import { buildMeta } from "../seo/meta";

export function meta() {
  return buildMeta({ key: "404", locale: "pt-br", title: "Página não encontrada", description: "A página solicitada não existe." });
}

export default function NotFound() {
  return <NotFoundPage />;
}
