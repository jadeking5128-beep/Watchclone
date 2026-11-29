import type { InstalledAddon } from "@/lib/addons-types";

/**
 * Source-controlled catalogue providers.
 * Add or remove entries here; changes are deployed with the application.
 * This registry intentionally contains catalogue metadata only, never stream providers.
 */
export const BUILT_IN_ADDONS: InstalledAddon[] = [
  {
    manifest: {
      id: "com.stremio.cinemeta",
      version: "3.0.0",
      name: "Cinemeta",
      description: "Official Stremio catalogue metadata for movies and series.",
      resources: ["catalog"],
      types: ["movie", "series"],
      catalogs: [],
    },
    manifestUrl: "https://v3-cinemeta.strem.io/manifest.json",
    installedAt: "2026-11-29T00:00:00.000Z",
  },
];
