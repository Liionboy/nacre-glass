# Nacre Glass · Atelier

**45 dashboard cards for Home Assistant. One JavaScript module.** Atelier is a composition language owned by Nacre: an editorial header, one large Liquid reading, a round action control, flat controls on glass and a large Lucent illustration beside the content instead of Orbit's boxed tiles and pills. All 37 Nacre Glass Plus cards use it, while the eight original Nacre cards keep their existing configuration.

![Nacre Glass Atelier cards: Room, Weather, Luma Light and Gauge with simulated readings](docs/lucent.jpg)

[Latest release](https://github.com/Liionboy/nacre-glass/releases/latest) · [Download the interactive Plus demo](https://github.com/Liionboy/nacre-glass/releases/latest/download/nacre-plus-demo.html) · [All 37 Plus types](CATALOG.md) · [Installation](#install) · [Original cards](#cards)

## Fixed in 0.7.1 · Person cards on narrow shelves

Person cards in two-column phone grids no longer stretch or split their readings. The metrics grid now uses the whole card width, values scale with the card (about 11–12 px at 164–203 px, up to 18 px on wide cards), never wrap per word, and truncate cleanly instead of breaking "0.0073 km" or "Stopped" across lines. Compact Person cards dropped from roughly 300 px to about 116 px tall at those widths; Normal cards are about 155 px. No configuration changes.

## Fixed in 0.7.2 · Room titles on narrow phones

Room cards with a single shortcut no longer collapse their summary column, which had squeezed titles into ~25 px and split words letter by letter ("Camer/e", "Se/rv/er"). The summary now spans the full card width, titles scale down to 13 px on phones and wrap only at word boundaries (max two lines, ellipsis beyond), and Compact Room cards show their title again in normal flow instead of an absolutely positioned clipped label. General card headers also use a slightly smaller title on narrow cards, per feedback that smaller text reads better on a phone.

## Fixed in 0.7.3 · Slimmer Room shortcuts

The ON/OFF shortcut buttons in Room cards no longer render as 44 px squares with stacked icon and label. They are now horizontal glass capsules painted at 32 px high (~50 px wide) with a 14 px icon and 10 px ON/OFF label, while the touch target stays a 44 px-high, at-least-44 px-wide invisible button. ON and OFF keep their translucent warm/cool tints and dashed unknown face. Room compact heights are unchanged.

## What's new in 0.7.0 · Atelier

Every Nacre Glass Plus card now uses a Nacre-owned layout instead of Orbit's card skeleton, so Orbit and Nacre no longer look alike:

- **Header as identity** — a round glass medallion with the card accent, an uppercase tracked eyebrow and a 16 px title. Reported state is a dot and a written label under the title (On, Off, Heating, Closed, Unknown…), with no coloured pill behind it.
- **One hero reading** — the main measurement is a large Liquid numeral in the lower-left (brightness, current temperature, storage, speed, humidity, gauge value), with its unit beside it. Secondary readings are flat text columns, not boxed metric tiles.
- **Round action control** — power, toggle and play live in a 44 px circular button at the top-right. ON uses the card accent with a soft glow; OFF and unknown stay glass, and unknown adds a dashed ring. Action labels such as "Turn off" are no longer shown as the state; a state line carries the reported value.
- **Flat controls** — sliders are thin accent lines with 44 px touch height, selects are compact glass fields, steppers and transport buttons are circular, and detail panes have no nested panels.
- **Illustration as subject** — the Lucent artwork sits large on the right of the glass card (wide scene art on Luma Light and Gauge), fading into the text side so readings stay legible.
- **Every type composed** — Room, Welcome, Weather, Chips and Title keep their specialised layouts; Alerts, Battery, Person, Scenes, Media, Frigate, Gate, Vacuum, Network, UniFi, Broadcast/storage/printer cards, Bambu, Select, Number, Temperature, Gauge and Action all follow the same grammar.

![Atelier controls: Luma Light, Switch, Climate, Fan, Select, Number and Action](docs/plus-controls-normal.jpg)

No YAML changes are needed. Every existing option still works: Normal / Compact, Classic / Modern, palettes, Glow, Satin, `read_only`, `glow`, and all native controls, editors, service guards and More Info dialogs. The Orbit code remains pinned only for behaviour; this release changes presentation, not commands. Existing installations update the single `nacre-glass.js` module.

## Welcome daylight and weather · 0.5.0

The house on `custom:nacre-plus-welcome-card` now reflects the sky outside. Daylight brings blue reflections, clear nights show a crescent and stars, and the windows light up after dark. Near sunrise and sunset, clear skies turn gold. Clouds, fog, wind, rain, downpours, lightning, snow, sleet and hail can appear by day or night. Lightning is a still illustration, not a flashing effect.

![Welcome with simulated conditions: sunny day, clear night, partly cloudy sunset, rain, a night storm and snow](docs/welcome-weather.png)

No YAML changes are needed. Both Normal and Compact use the card's existing **Weather entity** (`weather_entity`) for current conditions and Home Assistant's `sun.sun` for day/night. The warm horizon uses the reported solar elevation from −5° to +6°. A change in the Sun entity updates the artwork even if the weather stays the same. No extra API requests, timers or location access.

If the Sun entity is missing, `sunny` and `clear-night` can still identify the phase. Other conditions use neutral lighting until daylight is known. Missing, unsupported or unavailable weather adds no weather effects. Without a connection the artwork returns to a neutral scene.

## Room scenes · 0.4.5

Each Room card now chooses its interior from its own title, so the artwork represents the room instead of repeating one scene everywhere: living room, bedroom, kitchen, bathroom, office, hallway, technical/utility and outside. Matching understands Romanian and English names and ignores diacritics ("Bucătărie", "Dormitor Maya", "Outside"); anything unrecognized falls back to the living room. Only the chosen scene is kept in the page, so the extra artwork costs no per-card DOM.

## Room backgrounds · 0.4.4

Room cards bring back the **full representative illustration as a background**, like earlier Nacre releases, while keeping the Slim height and the compact readings. The artwork sits behind the content, anchored to the bottom, and uses each room's own scene. Text keeps a soft shadow so it stays readable.

This now also applies to **narrow cards under 266 px** (for example two phone columns), which previously kept only a small corner badge. No YAML changes are needed.

![Room card with the living-room illustration as a full background, Slim height](docs/room-background.png)

## Power states · 0.4.2

**ON is accent-lit; OFF is glass.** Luma, Switch Control, Room shortcuts and power Chips show the reported state in a written readout and keep the distinction visible without colour. In Atelier the round action control is accent-lit for ON and stays translucent glass for OFF/unknown, while the translucent state readout under the title spells out the reported value. Tap to change power where enabled. Sending a command never changes the reported state.

A dashed **?** means the card cannot confirm the state, not that the device is off. A missing switch may show a lookup message instead. Power chips use matching glass colors and a dashed edge for uncertain states, respecting `show_name` and `show_state`. These styles apply to lights, switches and input booleans in Room and Chips, not to sensors or alarms. No YAML changes are needed.

![Phone preview with lights and switches on at left, off at right, using simulated readings](docs/power-phone.png)

## Slim layouts · 0.4.0

**Slim is automatic in both Normal and Compact.** There is no `layout: slim` setting. Illustrations no longer need a separate row in narrow columns. Temperature and humidity sit side by side where space permits. Room readings and shortcuts wrap to fit. Luma places its main actions together, keeping the direct brightness control.

**Chips** no longer draws a full-width panel around the collection. A single Compact row is 44 px tall with a 32 px glass capsule; Normal uses 48 px with a 36 px capsule. The rest is touch space. Configured titles, additional rows and feedback can take more space. Short labels work best in very narrow slots. Use a single Chips card with multiple entries to let whole chips wrap naturally.

![Compact phone examples: single and grouped chips, Room, Luma Light, Temperature and Humidity](docs/slim-phone.png)

Measured heights in CSS pixels, using the same sample data at a 366 px card width in Chromium (390 px viewport, Modern design, Compact layout):

| Example | 0.3.0 | 0.4.0 |
| --- | ---: | ---: |
| One chip, no title | 93 | 44 |
| Room with two shortcuts | 217 | 116 |
| Dimmable light, advanced panel closed | 243 | 131 |
| Temperature and humidity | 361 | 171 |

These are examples, not fixed card heights. Content, language, font metrics and dashboard columns affect the final size.

## Lucent artwork and controls

The cards above are running the release module with fictional entities. The scenes are embedded vector drawings. No image hosting, external fonts, extra themes, card-mod or separate Orbit installation is required.

- **Room** combines temperature, humidity and shortcuts with a furnished interior. The pendant follows the first configured `light.*` shortcut. The room icon still opens details.
- **Weather** shows a landscape with condition-dependent sun, moon, clouds, rain or snow. The clock, outdoor sensor, forecast tiles and daily range bars remain configurable.
- **Luma Light** shows a ribbed glass lamp and exposes the brightness slider when an on, capable light reports a numeric brightness. Dragging previews the value; committing sends the command. Open **Adjust controls** for the other supported settings. The drawing follows reported state, not the draft.
- **Gauge** replaces the wide semicircular dial with a liquid sphere. The sensor reading stays numeric even outside the scale; only the level is clamped. Missing limits, an invalid value, a changed manual-scale unit or a disconnected session do not show a stale liquid level. This is a read-only instrument, not a power control.
- **Gate and Washer** use moving glass panels and a drum tied to the reported state. Reduced motion is respected. Network, media and printer cards have their own illustrations alongside the actual metrics, media or controls.

Artwork is decorative unless explicitly tied to state. Use the labels, readings and native controls to determine what the device reports. For example, the colors of the illustrated filament rolls are not the AMS tray readings. Liquid numerals are used for selected measurements; long readings and unsupported units retain text. In narrow columns the layout and illustration size adapt; for the full scene use a full-width card within a section.

## Upgrading from 0.3.0 or 0.2.0

Update **Nacre Glass** in **Settings → Updates** when offered, then fully reload each browser or Companion frontend. Existing `custom:nacre-plus-…` cards adopt Slim automatically. **Keep the same resource and YAML.** No new layout key, theme or dashboard import is needed. Existing design, palette, Satin and Glow settings are accepted; the illustrations have their own colors. If you fixed the height of a grid cell, allow automatic rows for the new composition. To restore the earlier Slim power buttons, restore [0.4.1](https://github.com/Liionboy/nacre-glass/releases/tag/v0.4.1) and reload the frontend. Updating Nacre does not convert Orbit cards.

## Gallery · all 37 Plus cards

Download the [offline demo](https://github.com/Liionboy/nacre-glass/releases/latest/download/nacre-plus-demo.html) and open it locally in a browser. Select a group and switch between Normal and Compact. Try the simulated light, its brightness slider and the switch. Other service attempts are logged in the demo instead of reaching a device. Native camera players are represented by placeholders.

| Group | Included cards | Desktop | Phone |
| --- | --- | --- | --- |
| Home · 6 | Welcome, Room, Weather, Temperature, Gauge, Temperature & Humidity | [Normal](docs/plus-home-normal.jpg) | [Compact](docs/plus-home-compact.jpg) |
| People · 6 | Title, Chips, Person, Scenes, Battery, Alerts | [Normal](docs/plus-people-normal.jpg) | [Compact](docs/plus-people-compact.jpg) |
| Controls · 7 | Luma Light, Switch, Climate, Fan, Select, Number, Action Button | [Normal](docs/plus-controls-normal.jpg) | [Compact](docs/plus-controls-compact.jpg) |
| Media · 4 | Media Player, Frigate, Vacuum Commander, Animated Gate | [Normal](docs/plus-media-normal.jpg) | [Compact](docs/plus-media-compact.jpg) |
| Network · 6 | NAS, Server, Speedtest, Pi-hole, UniFi, UniFi Command Center | [Normal](docs/plus-network-normal.jpg) | [Compact](docs/plus-network-compact.jpg) |
| Devices · 6 | Bambu Print, AMS and Camera, HP Printer, Home Connect Washer, AlecoAir | [Normal](docs/plus-devices-normal.jpg) | [Compact](docs/plus-devices-compact.jpg) |
| Sensors · 2 | Sensor Meter and Sensor Graph | [Normal](docs/plus-sensors-normal.jpg) | [Compact](docs/plus-sensors-compact.jpg) |

## Add a Plus card

Search for **Nacre Glass Plus** in the card picker, or use one of these YAML examples. Replace the sample IDs first. Pick a gauge range that matches your sensor and its unit. The 0–5 kW scale below is illustrative, not a device rating.

```yaml
type: custom:nacre-plus-gauge-card
entity: sensor.solar_power_kw
name: Solar power
min: 0
max: 5
decimals: 2
layout: normal
```

```yaml
type: custom:nacre-plus-luma-control-card
entity: light.pendant
title: Pendant
layout: compact
```

The [seven-view Sections example](examples/plus-dashboard.yaml) contains all 37 types. **Import only into a new empty dashboard**, after reviewing entity IDs, routes and discovery settings. Unlike the demo, installed cards can operate devices, including gates, lights, scenes, switches, media, fans and vacuum cleaners. `read_only` is not a universal Plus lock or a substitute for Home Assistant permissions.

### Use an existing Orbit configuration

The Plus collection reuses the control logic and configuration editors from [Orbit Lovelace 1.22.0](https://github.com/Liionboy/orbit-lovelace/releases/tag/v1.22.0) with independent element names and Lucent presentation. Keep Orbit installed while any views still use its types. Back up your dashboard, duplicate a card in a test view and change just its top-level `type` using the [catalog](CATALOG.md). Check controls and navigation before replacing the original. To undo, restore the original `type` or your backup.

```yaml
type: custom:nacre-plus-room-card
title: Living
temperature_entity: sensor.living_temperature
humidity_entity: sensor.humidity
climate_entity: climate.living
entity_1: light.pendant
entity_2: switch.terrace
layout: normal
design: modern
```

The simpler `custom:nacre-room-card` takes `entity` instead. **Original and Plus configurations are not interchangeable.**

## Install

For Home Assistant 2026.11 or newer, as an administrator:

1. Open **Settings → Marketplace → Add from link**. Connect GitHub if prompted.
2. Enter `https://github.com/Liionboy/nacre-glass` and select **Add**. Choose **Dashboard** if asked for a type.
3. Open **Nacre Glass**, select **Install** and reload your browser or Companion frontend. For YAML-managed resources, add the JavaScript module shown by the install dialog once instead of duplicating it.
4. Edit a dashboard, add a card, search for **Nacre Glass** and select an entity. Available updates appear in **Settings → Updates**.

This is a custom repository, not a claim of inclusion in the official catalog. See [Marketplace documentation](https://www.home-assistant.io/integrations/marketplace/#custom-repositories). For a manual install instead, copy `nacre-glass.js` from the release to `config/www/` and register `/local/nacre-glass.js` as a JavaScript module. Do not load both versions.

## Original collection

![Nacre Glass desktop demo](docs/desktop.png)

[Phone preview](docs/phone.png) · [Interactive offline demo](https://github.com/Liionboy/nacre-glass/releases/latest/download/nacre-demo.html) · [Silk wallpaper](docs/silk.jpg) · [Example dashboard](examples/dashboard.yaml)

Download the demo HTML and open it in a browser. Try the evening/night button, light, switch and playback controls. The demo uses fictional states, Romanian labels and a custom grid, not a connection to your home. The header, background switch and footer are part of the demo, not installed dashboard chrome.

### Liquid numerals

Weather, Room, Climate, Gauge and Energy use layered glass numerals with highlights in the card tint. The digits are 20% smaller than the original Liquid design study, with separate, unboxed units. Secondary readings use a droplet, arrow or bolt to distinguish humidity, target temperature and the second energy sensor. Long or scientific readings fall back to wrapping text instead of losing precision. The complete reading stays in the accessible label and tooltip.

On narrow Room, Climate and Gauge cards the artwork moves above the reading and replaces the decorative arrow. Tap the card as before for More Info. No new configuration is needed. Light, Media and Switch retain their original presentation.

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

`nacre-glass.js` is the generated distribution file. Edit `src/` and `scripts/build.mjs`, never the generated module or pinned inputs. The build verifies the SHA-256 of the upstream release, scopes the card and editor names, assembles the per-card Lucent artwork and runtime layer and generates the [catalog](CATALOG.md) and [mapping](suite.json). To build and test with Node 22+:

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

The tests exercise the distribution in Chromium with fixtures, simulated services and DOM events. They check 370 populated Lucent mounts at five widths across both layouts, 330 full-card background checks, 240 thermostat state reports, 74 height comparisons with 0.3.0, single-chip slots down to 65 px, multi-chip wrapping, scene changes and scale guards, all card registrations, editor contracts, controls in both layouts and co-loading in either order. They do not install Home Assistant or certify every device, service or third-party configuration. Marketplace installation, native editor rendering, live streams, Safari and Companion need on-device verification.

MIT · [License](LICENSE) · [Pinned inputs, redistribution and test notes](VENDOR.md)
