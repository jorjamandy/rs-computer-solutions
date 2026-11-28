import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// `site` gives every page its full address for search engines (canonical links,
// sitemap, social previews).
export default defineConfig({
  site: "https://rscomputersolutions.com",
  integrations: [sitemap()],
});
