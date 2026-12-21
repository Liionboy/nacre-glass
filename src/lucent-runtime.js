// A private, non-interactive scene. Keep illustration IDs out of control selectors,
// and keep entity values out of the trusted, build-time SVG markup.
const lucentLayers = new WeakMap();
// Atelier paint helper: reflect a range control's own reported value in its track.
const atelierWired = new WeakSet();
function atelierRange(input) {
  const min = Number(input.min) || 0, max = Number(input.max) || 100;
  const v = Number(input.value);
  if (max > min && Number.isFinite(v))
    input.style.setProperty("--nga-fill", Math.min(100, Math.max(0, ((v - min) / (max - min)) * 100)) + "%");
}
function atelierSync(root) {
  if (!atelierWired.has(root)) {
    atelierWired.add(root);
    root.addEventListener("input", (e) => {
      if (e.target?.matches?.('input[type="range"]')) atelierRange(e.target);
    }, true);
    root.addEventListener("change", (e) => {
      if (e.target?.matches?.('input[type="range"]')) atelierRange(e.target);
    }, true);
  }
  root.querySelectorAll('input[type="range"]').forEach(atelierRange);
}
// A Room card has no per-room artwork of its own, so pick one from its title.
const roomKinds = [
  ["outside", /(outside|exterior|teras|terrace|garden|gradin|curte|yard|balcon)/],
  ["bedroom", /(dormitor|bedroom|copii|kids|maya|oaspet)/],
  ["kitchen", /(bucat|kitchen|dining|sufragerie de zi)/],
  ["bathroom", /(baie|bath|wc|toilet|dus|shower)/],
  ["office", /(birou|office|studio|video|camera video)/],
  ["hallway", /(hol|hall|coridor|corridor|intrare|entry|vestibul)/],
  ["utility", /(central|server|pompa|utility|tehnic|garaj|garage|spalator|laundry)/],
];
function roomKind(title = "") {
  const text = String(title)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  for (const [kind, pattern] of roomKinds) if (pattern.test(text)) return kind;
  return "living";
}
const roomStash = new WeakMap();
function applyRoom(layer, kind) {
  const stage = layer.shadowRoot,
    stash = roomStash.get(layer),
    svg = stage?.querySelector("svg");
  if (!svg || !stash || layer.dataset.room === kind) return;
  layer.dataset.room = kind;
  for (const group of [
    ...svg.querySelectorAll(".interior-scene"),
    ...stash.querySelectorAll(".interior-scene"),
  ]) {
    const target = group.dataset.room === kind ? svg : stash;
    if (group.parentElement !== target) target.append(group);
  }
}
function lucentDetach(card) {
  const item = lucentLayers.get(card);
  if (!item) return;
  item.observer.disconnect();
  item.layer.remove();
  lucentLayers.delete(card);
}
function lucentUpdate(card, root, slug) {
  const profile = lucentProfiles[slug];
  if (!profile) return;
  let item = lucentLayers.get(card);
  if (!item) {
    const layer = document.createElement("div");
    layer.className = "lc-art";
    layer.dataset.scene = slug;
    if (profile.backdrop) layer.dataset.backdrop = profile.backdrop;
    layer.setAttribute("aria-hidden", "true");
    layer.inert = true;
    const stage = layer.attachShadow({ mode: "open" });
    stage.innerHTML =
      `<style>svg{display:block;width:100%;height:100%;overflow:visible}.clouds,.rainfall,.moon,.snow,.source{display:none}:host([data-lit]) .source,:host([data-sky=cloud]) .clouds,:host([data-sky=rain]) :is(.clouds,.rainfall),:host([data-sky=night]) .moon,:host([data-sky=snow]) :is(.clouds,.snow),:host([data-sky=mixed]) .clouds{display:inline}:host([data-sky=mixed]) .clouds{transform:translate(50px,27px);opacity:.86}:host(:not([data-sky=sun],[data-sky=mixed])) .sunny{display:none}:host([data-sky=rain]) svg{filter:saturate(.48) brightness(.72)}:host([data-sky=night]) svg{filter:hue-rotate(25deg) brightness(.58)}:host([data-sky=neutral]) svg{filter:grayscale(.95) brightness(.68)}:host([data-dim]) .interior .pendant{filter:grayscale(.85) brightness(.42)}:host([data-dim]) .interior{filter:brightness(.76)}:host(:not([data-lit])) .chime{filter:saturate(.13) brightness(.49)}:host([data-lit]) .chime{filter:brightness(var(--lc-light,1))}:host([data-dim]) .rocker{transform:rotate(180deg);filter:saturate(.35)}:host([data-neutral]) svg{filter:grayscale(.9);opacity:.62}@media(prefers-reduced-motion:no-preference){svg{transition:filter .25s}.wing{transition:transform .65s ease-in-out}:host([data-spin]) .drum{transform-origin:100px 109px;animation:swirl 4s infinite linear}@keyframes swirl{to{transform:rotate(360deg)}}:host([data-moving]) .wing{animation:move 1.3s infinite alternate}@keyframes move{to{opacity:.52}}}</style>` +
      profile.svg;
    const observer = new MutationObserver(() => {
      if (card.isConnected && lucentLayers.has(card))
        syncScene(card, root, slug, layer);
    });
    observer.observe(root, { childList: true, subtree: true });
    item = { observer, layer };
    lucentLayers.set(card, item);
    if (slug === "room") roomStash.set(layer, document.createElement("div"));
  }
  {
    const svg = item.layer.shadowRoot.querySelector("svg");
    if (profile.backdrop && svg) {
      if (svg.getAttribute("preserveAspectRatio") !== "xMidYMid slice")
        svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    } else if (
      (slug === "luma-control" || slug === "gauge") &&
      svg &&
      svg.getAttribute("preserveAspectRatio") === "none"
    )
      svg.setAttribute("preserveAspectRatio", "xMaxYMid slice");
  }
  syncScene(card, root, slug, item.layer);
}
// Only reported binary power qualifies. Never infer it from an action, CSS
// class, brightness, disabled state or a successful service acknowledgement.
function lucentPower(node, id, state) {
  if (!/^(light|switch|input_boolean)\./.test(id)) {
    node.removeAttribute("data-lc-power");
    return;
  }
  const label = state === "on" ? "ON" : state === "off" ? "OFF" : "?";
  if (node.dataset.lcPower !== label) node.dataset.lcPower = label;
}
// Compose daylight and conditions independently. Never put untrusted state
// strings into the artwork or assume unreported conditions mean clear skies.
const welcomeWeather = new Map([
  ["sunny", "clear"], ["clear-night", "clear"],
  ["partlycloudy", "clear broken"], ["cloudy", "cloud"],
  ["fog", "cloud mist"], ["windy", "wind"], ["windy-variant", "cloud wind"],
  ["rainy", "cloud rain"], ["pouring", "cloud rain heavy"],
  ["lightning", "cloud bolt"], ["lightning-rainy", "cloud bolt rain"],
  ["snowy", "cloud snow"], ["snowy-rainy", "cloud rain snow"],
  ["hail", "cloud hail"],
]);
function syncWelcome(card, layer) {
  const hass = card._hass;
  const states = hass?.connection?.connected === false || hass?.connected === false
    ? undefined : hass?.states;
  const condition = states?.[card._config.weather_entity]?.state;
  const sun = states?.["sun.sun"], elevation = sun?.attributes?.elevation;
  const daylight = sun?.state === "above_horizon", night = sun?.state === "below_horizon";
  const phase = daylight ? "day" : night ? "night" :
    condition === "sunny" ? "day" : condition === "clear-night" ? "night" : "neutral";
  const horizon = (daylight || night) && Number.isFinite(elevation) && elevation >= -5 && elevation <= 6;
  const effects = welcomeWeather.get(condition) || "neutral";
  if (layer.dataset.phase !== phase) layer.dataset.phase = phase;
  if (layer.dataset.effects !== effects) layer.dataset.effects = effects;
  if (layer.hasAttribute("data-horizon") !== horizon) layer.toggleAttribute("data-horizon", horizon);
}
// Mode is an instruction, not evidence that the unit is actively running.
function syncThermostat(card, layer) {
  const hass = card._hass, entity = hass?.states?.[card._config?.entity];
  const known = hass?.connection?.connected !== false && hass?.connected !== false &&
    entity?.state && !["unknown", "unavailable"].includes(entity.state);
  const action = entity?.attributes?.hvac_action;
  const face = !known ? "unknown" : entity.state === "off" ? "off" :
    action === "heating" || action === "cooling" ? action : "rest";
  if (layer.dataset.hvac !== face) layer.dataset.hvac = face;
  layer.toggleAttribute("data-neutral", !known);
  card.shadowRoot
    ?.querySelector("ha-card")
    ?.toggleAttribute("data-nga-on", known && entity.state !== "off");
}
function syncScene(card, root, slug, layer) {
  const frame = root.querySelector("ha-card");
  if (!frame) return;
  atelierSync(root);
  if (layer.parentElement !== frame) frame.append(layer);
  const conf = card._config || {},
    hass = card._hass,
    states = hass?.connection?.connected === false ? {} : hass?.states || {};
  frame.toggleAttribute(
    "data-nga-compact",
    card.getAttribute?.("data-orbit-layout") === "compact" ||
      String(conf.layout || "").trim() === "compact",
  );
  if (slug === "welcome") return syncWelcome(card, layer);
  if (slug === "climate-control") return syncThermostat(card, layer);
  if (slug === "room") applyRoom(layer, roomKind(conf.title));
  const state = states[conf.entity];
  frame.toggleAttribute("data-nga-on", state?.state === "on");
  frame.toggleAttribute("data-nga-off", state?.state === "off");
  if (slug === "fan") {
    const fanPower = frame.querySelector(".head button.power");
    if (fanPower) lucentPower(fanPower, conf.entity, state?.state);
  }
  const set = (el, key, val) => {
    if (el.getAttribute(key) !== val) el.setAttribute(key, val);
  };
  if (slug === "gauge") {
    const ratio = card._model().ratio,
      surface = layer.shadowRoot.getElementById("surface");
    if (surface) {
      set(
        surface,
        "visibility",
        ratio === null || ratio === 0 ? "hidden" : "visible",
      );
      set(
        surface,
        "transform",
        `translate(0 ${ratio === 1 ? 10 : 213 - 182 * (ratio || 0)})`,
      );
    }
    layer.toggleAttribute("data-neutral", ratio === null);
  } else if (slug === "room") {
    for (const button of frame.querySelectorAll(".quick[data-entity]")) {
      const id = button.dataset.entity;
      lucentPower(button, id, states[id]?.state);
    }
    const light = [1, 2, 3, 4]
      .map((i) => conf["entity_" + i])
      .find((id) => typeof id === "string" && id.startsWith("light."));
    layer.toggleAttribute(
      "data-dim",
      Boolean(light) && states[light]?.state !== "on",
    );
  } else if (slug === "luma-control" || slug === "switch-control") {
    const button = frame.querySelector("button.power,button.toggle");
    frame.toggleAttribute("data-lc-offline", hass?.connection?.connected === false);
    if (button) {
      lucentPower(button, conf.entity, state?.state);
      const known = ["ON", "OFF"].includes(button.dataset.lcPower);
      button.toggleAttribute("data-lc-sending", !!card._pending);
      const action = known ? (state.state === "on" ? "Turn off" : "Turn on") : "State unavailable";
      set(button, "title", action);
      const name = conf.title || conf.name || state?.attributes?.friendly_name || conf.entity;
      set(button, "aria-label", `${name} · ${card._pending ? "Sending…" : action}`);
      if (known) set(button, "aria-pressed", String(state.state === "on"));
      else button.removeAttribute("aria-pressed");
    }
    const on = state?.state === "on",
      brightness = state?.attributes?.brightness;
    layer.toggleAttribute("data-lit", on);
    layer.toggleAttribute("data-dim", !on);
    layer.toggleAttribute(
      "data-neutral",
      !["on", "off"].includes(state?.state),
    );
    const lum = Number.isFinite(brightness)
      ? Math.min(1, Math.max(0, brightness / 255))
      : 1;
    layer.style.setProperty("--lc-light", String(0.64 + lum * 0.56));
  } else if (slug === "home-connect-washer") {
    layer.toggleAttribute(
      "data-spin",
      Boolean(root.querySelector(".machine.spinning")),
    );
  } else if (slug === "animated-gate") {
    const known = ["open", "closed", "opening", "closing"].includes(
        state?.state,
      ),
      position = state?.attributes?.current_position;
    const progress = Number.isFinite(position)
      ? Math.min(1, Math.max(0, position / 100))
      : state?.state === "open"
        ? 1
        : 0;
    layer.toggleAttribute("data-neutral", !known);
    layer.toggleAttribute(
      "data-moving",
      ["opening", "closing"].includes(state?.state),
    );
    layer.shadowRoot.querySelectorAll(".wing").forEach((wing, i) => {
      wing.style.transformOrigin = `${i ? 159 : 41}px 120px`;
      wing.style.transform = `scaleX(${known ? 1 - 0.94 * progress : 1})`;
    });
  } else if (slug === "weather") {
    const kind = state?.state;
    set(
      layer,
      "data-sky",
      kind === "clear-night"
        ? "night"
        : kind === "sunny"
          ? "sun"
          : kind === "partlycloudy"
            ? "mixed"
            : /rain|pouring|hail/.test(kind)
              ? "rain"
              : kind === "snowy"
                ? "snow"
                : /cloud|fog|lightning/.test(kind)
                  ? "cloud"
                  : "neutral",
    );
  }
}
function lucentCSS(slug) {
  const power = ["room", "luma-control", "switch-control", "chips"].includes(slug);
  return lucentBase + lucentProfiles[slug].css + (power ? lucentPowerCSS : "") + atelierBase + (atelierProfiles[slug] || "");
}
