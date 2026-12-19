# Nacre Glass

**45 Home Assistant dashboard cards in one JavaScript module:** eight original Nacre Glass cards and 37 Nacre Glass Plus cards. No separate Orbit installation, external fonts or card-mod required. Your own integrations still supply entities, services, history and media.

## New in 0.2.0 · Nacre Glass Plus

![Plus dashboard with room controls, forecast, temperature history and a gauge](docs/plus-home-normal.jpg)

[All 37 Plus types and Orbit mapping](CATALOG.md) · [Offline Plus demo](https://github.com/Liionboy/nacre-glass/releases/latest/download/nacre-plus-demo.html) · [Example with all 37 cards](examples/plus-dashboard.yaml) · [Compact preview](docs/plus-home-compact.jpg) · [Controls](docs/plus-controls-normal.jpg)

The Plus cards carry over the functional implementations and configuration editors from [Orbit Lovelace 1.22.0](https://github.com/Liionboy/orbit-lovelace/releases/tag/v1.22.0), with separate element names, frosted surfaces, individual SVG motifs and Liquid styling on selected numeric readings. The original eight cards remain separate, simpler options. **The two sets are not interchangeable by name.** For example, the original Room uses `entity`; Room Plus takes `temperature_entity`, `humidity_entity`, `climate_entity` and up to four shortcuts.

Each Plus card offers `layout: normal` or `compact` and the existing design, palette, Satin and Glow controls. Glass is the base surface, not a third layout. Title and Chips keep their unframed shapes. The optional Orbit theme files are not installed. Some secondary values, controls, charts and long or unsupported formats keep native text. The smaller Liquid style uses the same artwork as the original Nacre cards; sizes follow each card's available space.

### Use an existing Orbit configuration

1. Install or update Nacre Glass and fully reload the frontend. The single existing Nacre resource suffices. **Keep Orbit installed while any view still uses its types.** Neither your dashboard YAML nor your resources are migrated automatically.
2. Back up the dashboard. Duplicate one Orbit card in a test view and change just its `type` using the [catalog](CATALOG.md). Keep your entity IDs and other options. For example:

```yaml
type: custom:nacre-plus-room-card
title: Living
temperature_entity: sensor.living_temperature
humidity_entity: sensor.humidity
climate_entity: climate.living
entity_1: light.pendant
layout: compact
design: modern
```

3. Check labels, navigation, permissions and controls before replacing an original. To undo, restore the original `type` or your backup. Before downgrading Nacre to 0.1.x remove Plus types or revert them to Orbit; the original eight don't need migration.

**Plus controls can operate real devices**, including gates, lights, scenes, switches, media, fans and vacuum cleaners. Check each card's configuration and service permissions. The original cards' `read_only` option is not a universal Plus lock. The sample Sections dashboard has seven views with fictitious IDs and routes. Only import it into a new empty dashboard after replacing or removing the sample entities, including any auto-discovery settings. The offline demo uses simulated entities, logs commands locally instead of operating devices, and uses placeholders for native media. It is not a Home Assistant installation.

## Original collection

![Nacre Glass desktop demo](docs/desktop.png)

[Phone preview](docs/phone.png) · [Interactive offline demo](https://github.com/Liionboy/nacre-glass/releases/latest/download/nacre-demo.html) · [Silk wallpaper](docs/silk.jpg) · [Example dashboard](examples/dashboard.yaml)

Download the demo HTML and open it in a browser. Try the evening/night button, light, switch and playback controls. The demo uses fictional states, Romanian labels and a custom grid, not a connection to your home. The header, background switch and footer are part of the demo, not installed dashboard chrome.

### Liquid numerals

Weather, Room, Climate, Gauge and Energy use layered glass numerals with highlights in the card tint. The digits are 20% smaller than the original Liquid design study, with separate, unboxed units. Secondary readings use a droplet, arrow or bolt to distinguish humidity, target temperature and the second energy sensor. Long or scientific readings fall back to wrapping text instead of losing precision. The complete reading stays in the accessible label and tooltip.

On narrow Room, Climate and Gauge cards the artwork moves above the reading and replaces the decorative arrow. Tap the card as before for More Info. No new configuration is needed. Light, Media and Switch retain their original presentation.

## Install

For Home Assistant 2026.11 or newer, as an administrator:

1. Open **Settings → Marketplace → Add from link**. Connect GitHub if prompted.
2. Enter `https://github.com/Liionboy/nacre-glass` and select **Add**. Choose **Dashboard** if asked for a type.
3. Open **Nacre Glass**, select **Install** and reload your browser or Companion frontend. For YAML-managed resources, add the JavaScript module shown by the install dialog once instead of duplicating it.
4. Edit a dashboard, add a card, search for **Nacre Glass** and select an entity. Available updates appear in **Settings → Updates**.

This is a custom repository, not a claim of inclusion in the official catalog. See [Marketplace documentation](https://www.home-assistant.io/integrations/marketplace/#custom-repositories). For a manual install instead, copy `nacre-glass.js` from the release to `config/www/` and register `/local/nacre-glass.js` as a JavaScript module. Do not load both versions.

## Cards

| Type | Primary entity | What you get |
| --- | --- | --- |
| `custom:nacre-weather-card` | `weather` | Current temperature, condition and humidity. The landscape responds to the reported condition; `clear-night` shows a crescent. Not a forecast. |
| `custom:nacre-room-card` | `sensor` | One reading, typically temperature, plus optional `humidity_entity` sensor. |
| `custom:nacre-light-card` | `light` | On/off, reported brightness and a pendant illustration using reported RGB when available. |
| `custom:nacre-climate-card` | `climate` | Current temperature, HVAC mode and available target or range. Adjust in the native dialog. |
| `custom:nacre-media-card` | `media_player` | Title, artist and supported play/pause commands. |
| `custom:nacre-energy-card` | `sensor` | Primary measurement and optional `secondary_entity` sensor. The silk wave is decorative, not history. No unit conversions. |
| `custom:nacre-gauge-card` | `sensor` | A numeric dial with configurable `min` and `max` (defaults 0 and 100). Only the arc is clamped. Use the same units as your sensor. |
| `custom:nacre-switch-card` | `switch` | Reported state and direct power control. |

For these eight original cards, tap the card body for Home Assistant's **More Info**. The round action button is separate: Light and Switch send explicit on/off commands; Media sends play or pause when supported. Commands use Home Assistant's service registry and wait for the reported state without automatic retries. If no confirmation arrives in 15 seconds, check the device before trying again. `read_only: true` hides these buttons; it does not restrict permissions inside More Info.

## Customize the original cards

```yaml
type: custom:nacre-room-card
entity: sensor.living_temperature
humidity_entity: sensor.humidity
name: Living
tint: mint
finish: frost
```

- `name` overrides the entity name. All cards offer a Home Assistant configuration form and YAML. Card messages use Romanian for `ro` and English otherwise; entity states use Home Assistant formatting where applicable. Form labels are in English.
- `tint`: `auto` (per-card default), `peach`, `honey`, `mint`, `ice`, `rose`, `lilac`. Unavailable states are muted. Illustrations are not additional sensors.
- `finish`: `frost` for more transparency, `pearl` for stronger contrast, `solid` for an opaque surface without backdrop blur. The cards use a dark surface in both app themes. Text may truncate in tight grids; the accessible label and tooltip retain the full reading.
- For a visible blur, set a detailed background on your dashboard view, e.g. download [Silk](docs/silk.jpg) and upload it as the view background. Plain backgrounds have little to blur. No global theme changes are required.
- The [Sections example](examples/dashboard.yaml) is JSON-compatible YAML for a **new empty dashboard**. Replace the sample IDs with your own before use. Do not paste it over an existing dashboard. The native Sections grid differs from the free-standing demo.

## Development and limits

`nacre-glass.js` is the generated distribution file. Edit `src/` and `scripts/build.mjs`, never the generated module or pinned inputs. The build verifies the SHA-256 of the upstream release, scopes the card and editor names, attaches the glass drawing layer and generates the [catalog](CATALOG.md) and [mapping](suite.json). To build and test with Node 22+:

```sh
npm ci
npx playwright install chromium
npm run build
npm test
node test/replay.mjs bambu frigate-live  # extended tests, requires ffmpeg with libx264
node test/capture.mjs  # regenerate images and example dashboard
node test/export.mjs   # produce artifacts/nacre-demo.html
node scripts/showcase.mjs # Plus gallery, screenshots and example dashboard
```

The tests exercise the distribution in Chromium with fixtures, simulated services and DOM events. They check all card registrations, editor contracts, controls in both layouts and co-loading in either order. They do not install Home Assistant or certify every device, service or third-party configuration. Marketplace installation, native editor rendering, live streams, Safari and Companion need on-device verification.

MIT · [License](LICENSE) · [Pinned inputs, redistribution and test notes](VENDOR.md)
