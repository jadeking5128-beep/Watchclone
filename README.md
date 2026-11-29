# AFTERFRAME

A cinematic media-discovery experience with a source-controlled catalogue registry.

## Architecture

- Catalogue providers are declared directly in `lib/addon-registry.ts`.
- Adding, changing, or removing a provider is a source-code change committed to `main`, followed by the normal Vercel deployment.
- There is no admin panel, admin login, dynamic add-on installer, Supabase integration, database migration, or cloud add-on store.
- The saved-title library is stored in the browser on the current device.
- The catalogue API reads metadata only. It does not resolve streams or play third-party video.

## Built-in catalogue sources

The initial registry includes Cinemeta, the official Stremio movie and series metadata catalogue:

- Manifest: `https://v3-cinemeta.strem.io/manifest.json`
- Source registry: `lib/addon-registry.ts`

The source is intentionally configured for catalogue metadata only. The application does not enable stream resources. Catalogue results are normalized and filtered before display; filtering is best-effort and is not a guarantee about every external record.

To change the built-in sources, edit `lib/addon-registry.ts`, keep entries limited to trusted catalogue metadata providers, and commit the change to `main`.

## Product status

- Responsive discovery interface and title detail dossier.
- Catalogue manifest and metadata retrieval with HTTPS, redirect, DNS, timeout, and response-size checks.
- Search when a catalogue declares search support.
- Local saved-title library.
- Playback status clearly indicates that no authorized playback provider is configured.
- HLS/DASH playback, subtitle tracks, episode progression, resume, watch history, and third-party account integrations are not yet implemented.

AFTERFRAME will only add playback integrations for verified, authorized providers. Catalogue metadata is separate from playback availability.

## Development

- Node.js 20+
- `npm install`
- `npm run dev`
- `npm run build`

## API notes

The server-side catalogue route reads the manifest's declared catalogue metadata, requests only declared catalogues, limits response sizes and item counts, applies timeouts, validates HTTPS destinations and redirects, and screens metadata for obvious adult-content indicators. This is a best-effort content filter, not a content-safety guarantee.
