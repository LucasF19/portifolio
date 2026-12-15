import { defineConfig, type HtmlTagDescriptor, type Plugin } from "vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

/**
 * LinkedIn e WhatsApp só mostram a imagem de prévia se a URL for absoluta.
 * Na Vercel o domínio é detectado sozinho; em outro host, defina SITE_URL no build.
 */
function absoluteSocialTags(): Plugin {
  const { SITE_URL, VERCEL_PROJECT_PRODUCTION_URL } = process.env;
  const siteUrl = (
    SITE_URL ??
    (VERCEL_PROJECT_PRODUCTION_URL && `https://${VERCEL_PROJECT_PRODUCTION_URL}`)
  )?.replace(/\/$/, "");

  return {
    name: "absolute-social-tags",
    transformIndexHtml() {
      const image = `${siteUrl ?? ""}/og-image.jpg`;
      const tags: HtmlTagDescriptor[] = [
        { tag: "meta", attrs: { property: "og:image", content: image } },
        { tag: "meta", attrs: { name: "twitter:image", content: image } },
      ];

      if (siteUrl) {
        tags.push(
          { tag: "meta", attrs: { property: "og:url", content: `${siteUrl}/` } },
          { tag: "link", attrs: { rel: "canonical", href: `${siteUrl}/` } },
        );
      }

      return tags;
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), absoluteSocialTags()],
});
