// Scoped only to Plus shadow roots. No registry patches, external libraries or network calls.
const glassSheets = new Map(),
  glassObservers = new WeakMap();
const aliasType = "nacre-plus-living-temperature-card";
function glassCSS(type, p) {
  const chips = type === "nacre-plus-chips-card",
    title = type === "nacre-plus-title-card";
  const target = chips
    ? ".chip.chip::before"
    : title
      ? ".title-icon"
      : "ha-card";
  return `:host{--ng-accent:${colors[p.tint]};--ng-fog:rgba(17,21,44,.74);--ng-line:#ffffff29;--ng-panel:#e5f1ff0d;color-scheme:dark;--primary-text-color:#f8fbff;--secondary-text-color:#cdd5e8;--disabled-text-color:#a1acc5;--divider-color:#ffffff30;--card-background-color:#202640;--ha-card-background:#202640;--primary-background-color:#161d33;--secondary-background-color:#252e48;--orbit-theme-muted:#cdd5e8;--orbit-theme-line:#ffffff35;--orbit-theme-card-radius:24px;--orbit-theme-shell-background:transparent;--orbit-theme-strip-background:none;--orbit-theme-metric-background:var(--ng-panel);--orbit-theme-accent:var(--ng-accent);--orbit-theme-accent-2:#95bcff;--orbit-theme-temperature-color:#ffcaab;--orbit-theme-humidity-color:#87e8fa;--orbit-theme-shadow:0 12px 30px -14px #0509207d;--ng-light:linear-gradient(130deg,#ffffff16,transparent 58%,#ffffff04);font-family:var(--ha-font-family-body,system-ui,sans-serif)}
  :host([data-orbit-satin]){--ng-light:linear-gradient(155deg,#ffffff40,transparent 38%,#ffffff05 70%,#ffffff15)}
  :host(:defined) ${target}{--ng-surface:var(--ng-fog);background-color:var(--ng-fog)!important;background-image:var(--ng-light),radial-gradient(ellipse at 98% 5%,color-mix(in srgb,var(--ng-accent) 18%,transparent),transparent 80%)!important;background-position:right top!important;background-repeat:no-repeat!important;-webkit-backdrop-filter:blur(22px) saturate(145%);backdrop-filter:blur(22px) saturate(145%);border:1px solid var(--ng-line)!important;border-top-color:#ffffff63!important;border-left-color:#ffffff45!important}
  ${
    title || chips
      ? ""
      : `:host(:defined) ha-card{color:var(--primary-text-color);border-radius:24px!important;overflow:hidden}
  :host(:not([data-orbit-glow])) ha-card{box-shadow:0 12px 26px -14px #07062180,inset 0 1px 2px #ffffff18!important}
  :host(:defined) .shell.shell{background:transparent!important}
  :host(:defined) .shell.shell::before{display:none!important}
  :host([data-orbit-layout=compact]) ha-card{border-radius:19px!important;background-size:85px 73px,cover,cover!important}`
  }
  :host(:defined) :is(h2,.name,.title,.player-name,.orbit-tile-name){letter-spacing:-.02em}
  :host(:defined) :is(.metric,.stat,.entry,.slot,.shortcut){border-color:var(--ng-line)}
  :host(:defined) button:focus-visible{outline:2px solid #fff;outline-offset:-3px}
  ${type === "nacre-plus-gauge-card" ? ":host(:defined) .reading[data-ng-value]::after{background-position:center!important}" : ""}
  ${type === "nacre-plus-action-button-card" ? ":host(:defined) .action{color:#121932!important;background:linear-gradient(110deg,var(--ng-accent),#a1f2de)!important}" : ""}
  ${["nacre-plus-luma-control-card", "nacre-plus-switch-control-card", "nacre-plus-climate-control-card"].includes(type) ? ":host(:defined) :is(button.power,button.toggle):not(.off){color:#fff!important;box-shadow:inset 0 0 0 90px #070d29a6, inset 0 0 0 1px #fff3!important}" : ""}
  @media screen and (forced-colors:none){
    :host(:defined) [data-ng-value]{position:relative}
    :host(:defined) [data-ng-value],:host(:defined) [data-ng-value] :is(.unit,small){color:transparent!important;text-shadow:none!important;-webkit-text-fill-color:transparent!important}
    :host(:defined) [data-ng-value]::after{content:'';position:absolute;inset:auto 0 0;height:min(100%,1.1em);pointer-events:none;background:var(--ng-number) left center/contain no-repeat}
    :host(:defined) .reading-value[data-ng-value]{font-size:max(14px,1em);display:inline-block}
  }
  @media(prefers-reduced-transparency:reduce),(prefers-contrast:more){:host{--ng-fog:#11152c}:host(:defined) ${target}{backdrop-filter:none;-webkit-backdrop-filter:none}}
  @supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){:host{--ng-fog:#151b34}}`;
}
function nacreAttach(card, type) {
  const key =
    card.localName === aliasType
      ? "nacre-plus-temperature-humidity-card"
      : type;
  const profile = plusProfiles[key],
    root = card.shadowRoot;
  if (!root || !profile) return;
  let sheet = glassSheets.get(key);
  if (!sheet) {
    sheet = new CSSStyleSheet();
    sheet.replaceSync(glassCSS(key, profile) + lucentCSS(key.slice(11, -5)));
    glassSheets.set(key, sheet);
  }
  if (!root.adoptedStyleSheets.includes(sheet))
    root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
  if (card.isConnected) {
    lucentUpdate(card, root, key.slice(11, -5));
    if (profile.reading) watchReadings(card, root, profile);
  }
}
function nacreLifecycle(C, type) {
  const p = C.prototype,
    disconnect = p.disconnectedCallback;
  // Connection changes can leave entity snapshots identical, skipping render.
  const slug = type.slice(11, -5);
  if (["room", "luma-control", "switch-control", "welcome", "climate-control"].includes(slug)) {
    const descriptor = Object.getOwnPropertyDescriptor(p, "hass");
    Object.defineProperty(p, "hass", {
      ...descriptor,
      set(value) {
        const offline = this._lcOffline;
        this._lcOffline = value?.connection?.connected === false;
        descriptor.set.call(this, value);
        const item = lucentLayers.get(this);
        // Welcome's native render signature tracks weather, but not sun.sun.
        if (item && slug === "welcome") syncWelcome(this, item.layer);
        else if (item && slug === "climate-control") syncThermostat(this, item.layer);
        else if (item && offline !== this._lcOffline)
          syncScene(this, this.shadowRoot, slug, item.layer);
      },
    });
  }
  // Both UniFi classes expose their default configuration on the instance.
  if (!C.getStubConfig && typeof p.getStubConfig === "function") {
    C.getStubConfig = function () {
      return this.prototype.getStubConfig();
    };
  }
  p.disconnectedCallback = function (...args) {
    glassObservers.get(this)?.disconnect();
    glassObservers.delete(this);
    lucentDetach(this);
    return disconnect?.apply(this, args);
  };
}
// Render only recognized measurement strings. The source DOM, precision, semantic
// text and unit remain intact. If an image cannot decode, keep native text.
const liquidImages = new Map();
function imageFor(value, unit, tint) {
  const key = JSON.stringify([value, unit, tint]);
  if (liquidImages.has(key)) return liquidImages.get(key);
  const canvas = document.createElement("span");
  canvas.innerHTML = `<span class="value">${face}</span>`;
  drawNumber(canvas, value, unit);
  const svg = canvas.querySelector("svg");
  const width = svg.viewBox.baseVal.width;
  svg.removeAttribute("style");
  svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  if (unit) {
    const text = document.createElementNS(svg.namespaceURI, "text");
    text.setAttribute("x", width + 3);
    text.setAttribute("y", 43);
    text.setAttribute("fill", "#effaff");
    text.setAttribute("font-size", "33");
    text.setAttribute("font-family", "sans-serif");
    text.setAttribute("font-weight", "600");
    text.textContent = unit;
    svg.append(text);
    svg.setAttribute("viewBox", `0 0 ${width + 8 + unit.length * 31} 72`);
  }
  const url =
    "data:image/svg+xml," +
    encodeURIComponent(svg.outerHTML.replaceAll("var(--a)", colors[tint]));
  const image = new Image();
  image.src = url;
  const ready = image.decode().then(
    () => `url("${url}")`,
    () => null,
  );
  if (liquidImages.size >= 64)
    liquidImages.delete(liquidImages.keys().next().value);
  liquidImages.set(key, ready);
  return ready;
}
function watchReadings(card, root, profile) {
  if (glassObservers.has(card)) return;
  const current = new WeakMap();
  function update() {
    for (const node of root.querySelectorAll(profile.reading)) {
      const text = node.textContent.trim();
      if (
        current.get(node) === text &&
        node.hasAttribute("data-ng-value") ===
          !!node.style.getPropertyValue("--ng-number")
      )
        continue;
      current.set(node, text);
      node.removeAttribute("data-ng-value");
      node.style.removeProperty("--ng-number");
      const parsed =
        /^([+-]?\d+(?:[.,]\d+)?)\s*(°C|°F|°|K|%|W|kW|kWh|Wh|V|Mbit\/s|Mbps|Gbps|ms|GB|TB|MB|GHz|MHz|rpm|lx)?$/.exec(text);
      if (
        !parsed ||
        parsed[1].length > 7 ||
        node.querySelector("button,input,ha-icon,a")
      )
        continue;
      imageFor(parsed[1], parsed[2] || "", profile.tint).then((image) => {
        if (
          !image ||
          glassObservers.get(card) !== observer ||
          !root.contains(node) ||
          node.textContent.trim() !== text
        )
          return;
        node.style.setProperty("--ng-number", image);
        node.setAttribute("data-ng-value", "");
      });
    }
  }
  const observer = new MutationObserver(update);
  glassObservers.set(card, observer);
  observer.observe(root, {
    childList: true,
    characterData: true,
    subtree: true,
  });
  update();
}
