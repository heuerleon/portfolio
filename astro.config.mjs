import { defineConfig, envField, fontProviders } from "astro/config";
import react from "@astrojs/react";
import vercel from "@astrojs/vercel";

export default defineConfig({
  site: "https://heuer.ovh",
  output: "static",
  adapter: vercel(),
  integrations: [react()],
  fonts: [
    {
      name: "Geist",
      cssVariable: "--font-sans",
      provider: fontProviders.google(),
      weights: ["100 900"],
      styles: ["normal"],
    },
    {
      name: "VT323",
      cssVariable: "--font-vt",
      provider: fontProviders.google(),
      weights: [400],
      styles: ["normal"],
      fallbacks: ["monospace"],
    },
  ],
  env: {
    schema: {
      PUBLIC_CAPTCHA_KEY: envField.string({ context: "client", access: "public", optional: true }),
      CAPTCHA_SECRET: envField.string({ context: "server", access: "secret", optional: true }),
      EMAIL_SENDER: envField.string({ context: "server", access: "secret", optional: true }),
      EMAIL_RECIPIENT: envField.string({ context: "server", access: "secret", optional: true }),
      RESEND_API_KEY: envField.string({ context: "server", access: "secret", optional: true }),
    },
  },
});
