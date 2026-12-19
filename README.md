# Nacre Glass

Eight frosted-glass dashboard cards for Home Assistant. One JavaScript module, original SVG artwork, no backend, external fonts, runtime downloads or card-mod. Nacre Glass is independent of Orbit Lovelace; you can use both on the same dashboard.

![Nacre Glass desktop demo](docs/desktop.png)

[Phone preview](docs/phone.png) · [Interactive offline demo](https://github.com/Liionboy/nacre-glass/releases/latest/download/nacre-demo.html) · [Silk wallpaper](docs/silk.jpg) · [Example dashboard](examples/dashboard.yaml)

Download the demo HTML and open it in a browser. Try the evening/night button, light, switch and playback controls. The demo uses fictional states, Romanian labels and a custom grid, not a connection to your home. The header, background switch and footer are part of the demo, not installed dashboard chrome.

## New in 0.1.2 · Liquid numerals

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

Tap the card body for Home Assistant's **More Info**. The round action button is separate: Light and Switch send explicit on/off commands; Media sends play or pause when supported. Commands use Home Assistant's service registry and wait for the reported state without automatic retries. If no confirmation arrives in 15 seconds, check the device before trying again. `read_only: true` hides these buttons; it does not restrict permissions inside More Info. No camera, alarm, lock or other sensitive actions are added by the cards.

## Make it yours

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

`nacre-glass.js` is the actual source and distribution file. There is no build step. To run the synthetic browser tests with Node 22+:

```sh
npm ci
npx playwright install chromium
npm test
node test/capture.mjs  # regenerate images and example dashboard
node test/export.mjs   # produce artifacts/nacre-demo.html
```

The tests exercise the real card code in Chromium with fixture states, a mocked service registry and DOM events. They do not install Home Assistant or validate native editor rendering, Marketplace installation, physical devices, Safari or Companion. The first release is an early version; try it in a separate view first.

MIT · [License](LICENSE)
