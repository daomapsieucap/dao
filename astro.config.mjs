import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import pageWeight from "./src/integrations/page-weight";
import { SITE_URL } from "./src/data/config";

export default defineConfig({
  integrations: [sitemap(), pageWeight()],
  site: SITE_URL,
  trailingSlash: "always",
  build: {
    inlineStylesheets: "always",
  },
  markdown: {
    shikiConfig: {
      theme: "css-variables",
    },
  },
});
