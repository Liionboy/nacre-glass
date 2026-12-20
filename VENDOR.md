# Pinned inputs and notices

`vendor/orbit` is a selected, unmodified snapshot of [Liionboy/orbit-lovelace at a349803](https://github.com/Liionboy/orbit-lovelace/tree/a3498031d5ac96ce9e79362fc2c8a7e60aa09a2c). `dist/orbit-lovelace.js` matches the v1.22.0 release asset, SHA-256 `bf9ec2b9041be5a5b1cc71132ded89efa1f389b7191535aa6524b0f6cea7dbe3`. The retained `components.json` describes the upstream tree, not additional files to install. It lists the source packages and their licenses; links in the generated catalog point to that same revision.

The build produces a derivative with distinct Nacre tags, UI labels, editor names, suite global, UniFi picker defaults and scoped presentation hooks. It does not import any code from GitHub at runtime. The original Orbit resource is not a second Nacre dashboard resource. Only install **nacre-glass.js**.

- [Orbit license](vendor/orbit/LICENSE), [notices](vendor/orbit/THIRD_PARTY_NOTICES.md), [individual package licenses](vendor/orbit/cards), [Lit and helper licenses](vendor/orbit/licenses). The upstream distribution embeds the notices alongside the code.
- The Playwright fixtures and offline Plus demo use [Pictogrammers icon paths](vendor/orbit/test/fixtures/modern-icons-NOTICE.md), [Bambu icon credits](vendor/orbit/test/fixtures/bambu-icons-NOTICE.md) and [Apache-2.0 license](vendor/orbit/test/fixtures/chips-icons-LICENSE.txt). These preview paths are not shipped in the dashboard module.
- `test/replay.mjs` adapts test files in `artifacts/replay` only: it translates public tags and the suite global, handles the dynamic Bambu test tag, and updates the historical alarm count from 16 to 20 themes (including Satin). No production tokens, dashboards or live service calls are required. The Frigate regression uses locally generated solid-color frames, not a real stream.

## Power indicators · 0.4.2

`src/lucent-power.css` and `src/lucent-runtime.js` style existing power controls from reported entity state with **translucent glass** tints (gold ON, cool-dark OFF, dashed ?), keeping the label as the primary cue. The build wraps the Luma action text, hooks the native Chips update and tracks connection changes for Luma, Switch Control and Room, which can skip rendering unchanged entity snapshots. The original listeners and service paths remain in place. `test/power.mjs` exercises the generated module in Chromium with mixed states, connection loss, narrow columns and simulated pending commands, and asserts the state faces stay translucent.

## Slim presentation · 0.4.0

Slim adjusts the Lucent compositions in `src/lucent.css` and `src/lucent.mjs` without changing the pinned Orbit snapshot or the command bindings. `test/heights-030.json` records rendered heights of the published 0.3.0 module using `test/plus-fixtures.mjs`, the Modern design and a 366 px column in both layouts. `test/slim.mjs` checks the distribution against those heights and exercises narrow chip slots, multi-chip wrapping, paired readings and shortcuts.

## Lucent presentation · 0.3.0

The original Nacre scene sources are `src/lucent-scenes.mjs` and `src/lucent-art.mjs`. `src/lucent.mjs` builds individual compositions; `src/lucent.css` and `src/lucent-runtime.js` provide responsive framing and state binding. The renderer attaches an inert, isolated SVG layer, not a second set of device controls. The generated derivative reserves that layer during native DOM reconciliation and exposes a capability-gated brightness input when the native light panel is closed. It uses the existing brightness event binding. The linked upstream code and notices under `vendor/orbit` are unchanged. `test/plus.mjs` compares inherited control signatures; `test/lucent.mjs` checks the additional dimmer, scale, scene updates and bounds.
