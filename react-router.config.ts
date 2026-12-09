import type { Config } from "@react-router/dev/config";
import { join } from "node:path";
import { PAGES } from "./src/shared/config/pages";
import { finalizeBuild } from "./scripts/postbuild";

export default {
  appDirectory: "src/app",
  ssr: false,
  // Every public URL is prerendered to `<path>/index.html`; the Cloudflare Worker serves it at `<path>/` (wrangler.jsonc).
  prerender: [...PAGES.map((page) => page.path), "/404"],
  async buildEnd({ reactRouterConfig }) {
    await finalizeBuild(join(reactRouterConfig.buildDirectory, "client"));
  },
} satisfies Config;
