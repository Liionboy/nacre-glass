import { art } from "./lucent-art.mjs";
// Per-card geometry: reserve a measured space next to the sculpture for native
// controls. Explicit selectors avoid moving form, dialog or media nodes.
export const compositions = {};
const palettes = {
  plum: ["#32243bf2", "#b55e8b99"],
  ice: ["#172743ee", "#5ba8e893"],
  lagoon: ["#0d2638ef", "#2daab88a"],
  orchid: ["#271f43ef", "#ae72db91"],
  amber: ["#35202def", "#e58b48ab"],
  jade: ["#112938ee", "#39bda590"],
};
const host = ":host(:defined:defined) ha-card";
// Match the available clear glass behind each header, not its item count.
// Keep existing panoramas, frameless chips and section headings independent.
const backdrops = {
  dial: ["climate-control"],
  open: ["temperature", "sensor-meter", "fan", "home-connect-washer", "speedtest", "select", "number", "animated-gate"],
  panel: ["action-button", "switch-control", "sensor-graph", "vacuum-commander", "person", "battery", "alerts", "scenes", "bambu-print", "bambu-ams", "hp-printer", "pihole-control", "alecoair-dehumidifier"],
  dense: ["temperature-humidity", "nas", "server", "unifi", "unifi-command-center", "media-player"],
  camera: ["frigate-control", "bambu-camera"],
};
function card(slug, color, lead, extra = "", size = 35) {
  const [deep, light] = palettes[color];
  const wide = art[slug].includes("440 260");
  const selector = lead
    ? `:host(:defined:not([data-orbit-layout=compact])) ha-card ${lead}{min-height:var(--lc-top)!important;width:var(--lc-space)!important;max-width:100%;box-sizing:border-box;align-content:center;flex-wrap:wrap!important}`
    : "";
  const layout = extra.replaceAll("&", host);
  const css =
    `:host{--lc-deep:${deep};--lc-light:${light};--lc-top:0px;--lc-size:${size + 10}px;--lc-space:calc(100% - ${size + 12}px);--lc-ratio:${wide ? "440/260" : "1"}}` +
    (slug === "chips"
      ? layout
      : `@container (min-width:266px){${selector}${layout}}`);
  compositions[slug] = {
    svg: art[slug].replace(/(\d+\.\d{2})\d+/g, "$1"),
    backdrop: Object.keys(backdrops).find((key) => backdrops[key].includes(slug)),
    css,
  };
}
const warm = `background:radial-gradient(circle at 35% 20%,#fffff8,#ffe3a9 48%,#ffb870 90%)!important;color:#522a1e!important;border-color:#fff3d4!important;box-shadow:inset 1px 1px 3px #fff,0 0 18px #ffb05e66,0 3px 9px #24111b66!important`;
const full = `& .lc-art.lc-art{right:0;width:100%;aspect-ratio:440/260;mask-image:linear-gradient(#000 77%,transparent)}`;
card(
  "room",
  "plum",
  null,
  `& .lc-art.lc-art{width:100%;right:0;top:auto;bottom:0;aspect-ratio:440/260;mask-image:linear-gradient(to bottom,transparent 0 12%,#000 46%),linear-gradient(to right,transparent,#000 22%)}
& .summary .identity.identity,& .telemetry .reading.reading{text-shadow:0 1px 6px #0b0d1ecc}
& .summary.summary{display:flex!important;align-items:flex-start!important;flex-direction:column;justify-content:center;min-height:0;gap:3px!important;position:static!important;margin:0!important}
& .summary .identity.identity{width:100%!important;display:flex!important;flex-flow:row wrap!important;align-items:center!important;gap:2px 6px!important;position:static;padding-right:44px;box-sizing:border-box}
& .identity h2{flex-basis:100%}& .room-icon.room-icon::after{display:none!important}
& .identity .room-icon.room-icon{position:absolute!important;right:7px;top:7px;width:44px;height:44px;background:#1a203d80!important;backdrop-filter:blur(8px)}
& .telemetry.telemetry{display:flex!important;flex-flow:row wrap!important;align-items:center!important;gap:2px 8px!important;margin:0!important;min-width:0}
& .telemetry .reading.reading{display:flex;align-items:center;min-height:32px!important;padding:0!important;background:none!important;max-width:100%;gap:4px}
& .reading .reading-value{font-size:18px!important;line-height:1.3!important;overflow-wrap:anywhere}
& .reading:first-child .reading-value{font-size:21px!important}
& .reading:first-child ha-icon{display:none!important}
& .shortcuts.shortcuts{display:flex!important;flex-wrap:wrap;justify-content:flex-start!important;gap:3px!important;width:auto!important;margin:0!important}
& .shortcuts .quick.quick{height:44px!important;width:44px!important;backdrop-filter:blur(9px)}
& .quick:is(.active,.on,[data-state=on],[aria-pressed=true]){${warm}}
& .orbit-tile.orbit-tile{width:72%;min-height:0;margin:0!important}
& .orbit-tile .orbit-tile-state{display:none!important}
& .climate-status{background:#13142972!important;color:#fff!important;border-radius:12px!important;padding:4px 9px!important}`,
);
card(
  "weather",
  "ice",
  null,
  `${full}& .shell.shell{display:flex!important;flex-direction:column;gap:7px!important;align-items:stretch}
& .shell:not(:has(.orbit-tile))>.eyebrow{display:block!important;order:-3;font-size:17px!important;text-transform:none!important;color:#fff!important;letter-spacing:-.03em!important}
& .shell>.orbit-tile .orbit-tile-state,& .shell>.orbit-tile .orbit-tile-side{display:none!important}& .shell>.orbit-tile.orbit-tile{order:-4;min-height:0;width:55%}
& .current.current{order:-2;background:none!important;border:0!important;box-shadow:none!important;min-height:0;width:68%;margin:0!important;padding:0!important;justify-content:flex-start!important;display:flex!important;text-align:left!important}
& .current .orbit{display:none!important}& .temperature{background:none!important;font-size:clamp(25px,8.5cqi,39px)!important;line-height:1.1!important}
& .datetime.datetime{display:flex;align-items:center;flex-wrap:wrap;background:#121b3659!important;border-radius:18px;padding:8px 12px;margin:0!important}
& .outdoor.outdoor{display:flex;align-items:center;justify-content:space-between;background:#16203673!important;border-radius:12px!important;margin:0!important}
& .forecast{margin:0!important}& .entries.entries{padding:5px!important}& .entry.entry{border-radius:12px!important;background:#ffffff09!important;border:none!important}`,
);
card(
  "gauge",
  "lagoon",
  null,
  `& .lc-art.lc-art{width:min(81%,310px);right:0;top:0;aspect-ratio:440/260}
& .shell.shell{min-height:min(46cqi,184px)!important;display:flex!important;flex-direction:column;justify-content:center;align-items:flex-start;gap:2cqi!important}
& .shell>:is(.head,.orbit-tile,.scale,.caption,.dial){width:46%!important;max-width:46%!important;margin:0!important;min-height:0!important}
& .head .info{display:flex;align-items:center;overflow-wrap:anywhere;max-width:100%}
& .dial.dial{display:block!important;position:relative;aspect-ratio:auto!important;height:auto!important;inset:auto!important}
& .dial .gauge{position:absolute!important;clip-path:inset(100%);height:1px!important;width:1px!important}
& .dial .readout{position:static!important;display:flex!important;flex-wrap:wrap;align-items:center!important;justify-content:flex-start!important;transform:none!important;max-width:100%!important;width:100%!important;text-align:left!important}
& .dial .reading{font-size:clamp(22px,7.8cqi,36px)!important;line-height:1.2!important;overflow-wrap:anywhere;max-width:100%}
& .dial .unit{font-size:15px!important;margin-left:4px}& .scale:not([hidden]){display:flex!important;justify-content:space-between;gap:4px;flex-wrap:wrap;color:white!important;border-bottom:1px solid #fff4;padding:0 0 3px!important}
& .caption.caption{text-align:left!important;overflow-wrap:anywhere}& .orbit-tile-state{display:none!important}`,
);
card(
  "luma-control",
  "amber",
  null,
  `& .lc-art.lc-art{width:clamp(142px,46cqi,194px);right:0;top:0;aspect-ratio:440/260;mask-image:linear-gradient(#000 76%,transparent)}
& .orbit-tile-copy{display:flex;flex-wrap:wrap;align-items:center;gap:2px 8px}
& .shell.shell{display:flex!important;flex-direction:column;justify-content:center;gap:11px}
& .shell>:is(.header,.orbit-tile,.summary){width:68%!important;min-height:0!important;margin:0!important;justify-content:flex-start!important}
& .compact-control.compact-control{display:flex!important;flex-wrap:wrap;gap:6px;width:68%;min-height:0;align-items:center;justify-content:flex-start;margin:0!important}
& .compact-control button{flex:1 1 74px!important;min-width:0!important;overflow-wrap:anywhere;padding:3px!important;font-size:12px!important;line-height:1.15;white-space:normal;max-width:100%}
& .lc-dimmer{display:flex;align-items:center;gap:8px;width:100%}& .lc-dimmer output{font-size:17px;font-weight:600;line-height:1.3}
& .lc-dimmer input{min-width:0;flex:1;min-height:44px;accent-color:#ffe9b2}& .lc-dimmer input::-webkit-slider-runnable-track{height:6px;background:linear-gradient(90deg,#ff9944,#fff2c9);border-radius:14px}& .lc-dimmer input::-webkit-slider-thumb{height:16px;width:16px;margin-top:-5px;background:#fff2d6;box-shadow:0 1px 7px #24162699;border-radius:50%}`,
);
card(
  "welcome",
  "plum",
  null,
  `${full}& .shell.shell{display:flex;flex-direction:column;justify-content:center;gap:8px}
& .header.header{width:68%;margin:0!important;min-height:0}& .header .orbit{display:none!important}& .header h1{font-size:clamp(16px,4.6cqi,21px)!important;letter-spacing:-.04em;line-height:1.15!important;overflow-wrap:anywhere;white-space:normal!important}
& .toolbar.toolbar{margin:0!important}& .weather.weather{border-radius:12px!important;backdrop-filter:blur(12px);background:#1b193c73!important;width:auto!important;align-self:flex-start;max-width:100%;margin:0!important}& .temperature{background:none!important;font-size:25px!important}`,
);
const reading = `& .readout.readout{margin:0!important;padding:4px 0!important;max-width:56%;background:none!important;border:none!important;box-shadow:none!important;text-align:left!important}& .readout :is(.reading,.value){font-size:clamp(20px,6cqi,26px)!important;line-height:1.16!important;overflow-wrap:anywhere}`;
card(
  "temperature",
  "amber",
  ".head",
  `${reading}& .readout.readout{min-height:0}& .history.history{border-radius:12px!important;background:linear-gradient(180deg,#ffffff06,#ffede818)!important;padding:5px!important}& .history svg{filter:drop-shadow(0 2px 6px #ffb98755)}& .stats .metric{display:flex;flex-direction:column-reverse}`,
  42,
);
card(
  "temperature-humidity",
  "lagoon",
  ".topline",
  `& .lc-art.lc-art{width:35px;right:7px;top:5px}
& .shell.shell{display:grid!important;grid-template-columns:minmax(0,1fr) auto;align-items:center}
& .orbit-tile.orbit-tile{max-width:100%;margin:0!important}
& .orbit-tile-state,& .orbit-tile-side{display:none!important}
& .shell .topline.topline{width:auto!important;grid-column:1/-1;margin:0 39px 0 0!important;min-height:22px!important}
& .orbit-tile~.topline.topline{grid-column:2}
& .metrics.metrics{grid-column:1/-1;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;padding:0!important;margin:7px 0 0!important;gap:4px!important;background:none!important;border:none!important;box-shadow:none!important}
& .metrics .metric.metric{display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:4px!important;padding:7px!important;min-height:0!important;min-width:0}
& .metric .metric-head{margin:0!important;flex-wrap:wrap}& .metric-label{letter-spacing:.04em;overflow-wrap:anywhere;white-space:normal}
& .humidity-content{display:contents!important}& .humidity-ring{align-self:start!important}
& .metric-value{font-size:18px!important;line-height:1.3!important;overflow-wrap:anywhere}& .temperature-scale{margin:0!important}
& .footer.footer{grid-column:1/-1;margin:0!important;padding:3px 0 0!important}`,
  37,
);
card(
  "sensor-graph",
  "orchid",
  ".header",
  `& .header.header{display:flex;flex-direction:column;align-items:flex-start!important;justify-content:center;gap:6px}& .series.series{padding:14px;border-radius:12px!important;margin:10px 0!important}& .axis{opacity:.94}& .series svg{filter:drop-shadow(0 2px 6px #77e7ff40)}`,
);
card(
  "sensor-meter",
  "ice",
  ".header",
  `& .header.header{flex-direction:column;align-items:flex-start!important;gap:10px;justify-content:center!important}& .reading.reading{display:flex;flex-direction:column-reverse;align-items:flex-start!important;text-align:left!important;background:none!important;border:none!important;padding:0!important}& .reading-value{font-size:clamp(20px,6cqi,26px)!important;line-height:1.2!important}& .meter-panel.meter-panel{padding:5px!important}& .track{height:16px!important;box-shadow:inset 0 2px 5px #0006}`,
  43,
);
card(
  "person",
  "orchid",
  ".person",
  `& .person.person{display:flex;justify-content:flex-start;background:none!important;border:none!important;padding:0!important}& .person .avatar{border-radius:50%!important;box-shadow:0 0 0 4px #fff2}& .metrics .metric{border-radius:12px!important;padding:5px!important}& .metrics.metrics{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important}& .metric-copy{display:flex;flex-direction:column-reverse;gap:4px}`,
  35,
);
for (const key of ["alerts", "battery"])
  card(
    key,
    key === "alerts" ? "amber" : "jade",
    "header",
    `& .header.header{justify-content:flex-start!important}& .counts.counts{display:flex!important;flex-wrap:wrap;justify-content:flex-start;gap:6px!important;margin:4px 0 10px}& .counts span{border-radius:12px!important;display:flex;align-items:center;gap:6px;padding:7px 10px!important;background:#fff1!important}& .rows button{padding:5px!important;background:none!important;border-radius:13px!important;border:0!important;border-bottom:1px solid #fff2!important}& .rows .copy{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:5px}& .meter{flex:1 0 100%;height:8px!important}`,
    34,
  );
card(
  "scenes",
  "plum",
  ".header",
  `& .header.header{align-items:center;justify-content:flex-start}& .grid.grid{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(min(160px,100%),1fr))!important}& .tile.tile{display:flex;align-items:center;border-radius:12px!important;padding:3px 8px!important}& .tile .activate{flex:1;background:none!important;min-width:0}& .tile .info{border-radius:50%!important}`,
  37,
);
card(
  "title",
  "orchid",
  ".heading",
  `& .heading.heading{display:flex;align-items:center;gap:12px}& .separator{background:linear-gradient(90deg,transparent,#fff8,transparent)!important}& .title-icon{border-radius:50%!important;padding:7px}& .lc-art.lc-art{top:50%;transform:translateY(-50%)}`,
  28,
);
card(
  "chips",
  "lagoon",
  null,
  `& .shell.shell{padding:0!important;min-height:0!important;gap:0!important}
  & .chips.chips{gap:0 6px!important;flex-wrap:wrap}
  & .chip.chip::before{box-sizing:border-box;inset:6px 0!important;height:auto!important;border-radius:12px!important;border:1px solid #ffffff50!important;box-shadow:inset 0 1px 2px #fff2,0 3px 6px #10142f30}
  & .chip-name{font-size:12px!important;font-weight:550!important}
  & .lc-art.lc-art{inset:6px auto auto 4px!important;width:28px!important;filter:blur(5px);opacity:.14;z-index:-1}
  &:not(:has(.chip)) .lc-art,&:has(.chips:not([data-alignment=start])) .lc-art{opacity:0}
  @container (min-width:131px){& .chip.chip{padding-inline:11px!important}}`,
  22,
);
card(
  "fan",
  "lagoon",
  ".head",
  `& .head.head{display:flex;flex-direction:column;align-items:flex-start!important;justify-content:center!important}& .controls.controls{display:flex;flex-direction:column;padding:5px!important}& .row{padding:4px!important}& .oscillate{align-self:flex-start!important}`,
  43,
);
card(
  "climate-control",
  "amber",
  ".header",
  `& .temperatures.temperatures{padding:4px!important;grid-template-columns:repeat(2,minmax(0,1fr))!important}& .temperatures .temperature{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:10px 5px!important}& .temperature-value{font-size:clamp(22px,6.5cqi,32px)!important;line-height:1.2!important}& .stepper.stepper{gap:12px}& .step-button.step-button{width:46px!important;height:46px!important}& .target-row{border:0!important;background:none!important}`,
  39,
);
card(
  "switch-control",
  "jade",
  ".header",
  `& .panel.panel{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;border:none!important;background:none!important;padding:5px 0!important;box-shadow:none!important}& .panel .state-label{display:none}& .toggle{padding:8px 18px!important}& .consumption.consumption{display:flex!important;flex-wrap:wrap}& .consumption .reading{flex:1 1 84px!important;min-width:0;justify-content:center;text-align:center;flex-direction:column;gap:5px}`,
  40,
);
card(
  "action-button",
  "plum",
  ".header",
  `& .action-area.action-area{display:flex!important;flex-direction:column;align-items:center;background:none!important;gap:9px}& .action.action{border-radius:12px!important;min-height:44px;min-width:70%;box-shadow:inset 0 2px 3px #fff8,0 6px 12px #160e3666!important}& .feedback{text-align:center}`,
  42,
);
for (const key of ["select", "number"])
  card(
    key,
    key === "select" ? "jade" : "orchid",
    ".head",
    `${reading}& .readout.readout{min-height:0}& .head.head{justify-content:flex-start!important;gap:2px!important}& .head .info{flex:1 1 155px!important}& .head .info .name{font-size:clamp(14px,4.2cqi,17px)!important}& .controls.controls{border-radius:12px!important;padding:6px!important}& .field{border-radius:12px!important;padding-inline:15px!important}& .range-row{display:flex!important;gap:9px;align-items:center}& .slider{flex:1;min-width:0}& .meta{flex-wrap:wrap;gap:6px}`,
    41,
  );
card(
  "media-player",
  "plum",
  ".topline",
  `& .now-playing.now-playing{display:flex;flex-direction:row-reverse;align-items:center;justify-content:space-between;border-radius:12px!important;padding:5px!important;background:#fff1!important}& .artwork.artwork{border-radius:50%!important;flex:none;box-shadow:0 0 0 4px #fff2}& .controls.controls{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;border-radius:12px!important}& .track-copy{min-width:0;flex:1}& .track-kicker{display:none!important}`,
  39,
);
card(
  "vacuum-commander",
  "ice",
  ".header",
  `& .header.header{justify-content:flex-start!important}& .header-meta{display:flex;flex-wrap:wrap;gap:6px}& .controls.controls{display:flex!important;flex-wrap:wrap;justify-content:center}& .ctrl-btn{flex:1 1 50px}& .quick-clean{display:flex;flex-wrap:wrap}`,
  41,
);
card(
  "animated-gate",
  "amber",
  ".head",
  `& .scene.scene{display:none!important}& .status.status{background:none!important;border:none!important;padding-inline:0!important}& .control-btn{flex-direction:column;gap:4px;padding:7px!important}`,
);
card(
  "frigate-control",
  "lagoon",
  ".header",
  `& .camera-frame{border-radius:23px!important;box-shadow:0 0 0 2px #ffffff42;overflow:hidden}& .sensor-grid.sensor-grid{padding:7px!important}& .sensor{flex-direction:column;text-align:center;gap:4px!important}`,
);
card(
  "nas",
  "ice",
  ".header",
  `& .overview.overview{display:flex;flex-direction:row-reverse;justify-content:space-between;align-items:center;gap:10px;padding:5px!important;background:#d7edff12!important;border-radius:12px!important}& .overview-copy{min-width:0;flex:1}& .metrics{display:flex;flex-wrap:wrap}& .metric{flex:1 1 91px}`,
);
card(
  "server",
  "jade",
  ".header",
  `& .metrics.metrics{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(min(138px,100%),1fr));padding:3px!important}& .metric.metric{display:grid!important;grid-template-columns:minmax(0,1fr);align-items:center;gap:3px;padding:5px!important;min-width:0}& .metric .bar{grid-column:1/-1}& .readout{justify-content:flex-end!important}`,
);
card(
  "speedtest",
  "orchid",
  ".header",
  `& .hero.hero{min-height:0!important;display:flex!important;justify-content:flex-start;align-items:center;padding:7px 0!important;background:none!important;border:none!important}& .radar.radar{display:none!important}& .hero-value{font-size:clamp(21px,6cqi,28px)!important;letter-spacing:-.05em}& .metrics{grid-template-columns:1fr 1fr!important}`,
  40,
);
card(
  "pihole-control",
  "plum",
  ".header",
  `& .metrics.metrics{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important}& .metric{display:flex!important;flex-direction:column-reverse;gap:5px}& .panel.panel{padding:5px!important}& .switch-row{border:0!important;background:none!important}`,
);
card(
  "unifi",
  "lagoon",
  ".header",
  `& .summary.summary{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:6px}& .stat.stat{display:flex;flex-direction:column-reverse;gap:3px;padding:5px!important}& .stage{border-radius:12px!important;background:#06182873!important}`,
);
card(
  "unifi-command-center",
  "ice",
  ".cc-header",
  `& .cc-layout{display:flex!important;flex-direction:column;gap:5px!important}& .cc-rail,.cc-roster,.cc-center{background:#15243e55!important;border-radius:12px!important;padding:5px!important}& .cc-stats{grid-template-columns:repeat(auto-fit,minmax(min(94px,100%),1fr))!important}& .cc-topology{border-radius:12px!important}`,
);
card(
  "home-connect-washer",
  "ice",
  ".head",
  `& .hero.hero{display:flex;align-items:center;justify-content:flex-start;background:none!important;border:none!important;padding:0!important}& .hero .machine{display:none!important}& .hero.hero{min-height:0!important;grid-template-columns:1fr!important}& .operation{font-size:clamp(20px,6cqi,26px)!important;overflow-wrap:anywhere}& .hero-info{flex:1;min-width:0}& .progress-block{margin:8px 0!important}& .track{height:12px!important}& .info-grid .info{display:flex;flex-direction:column-reverse;gap:5px}`,
);
card(
  "hp-printer",
  "orchid",
  ".header",
  `& .ink-list.ink-list{padding:5px!important}& .ink.ink{display:grid;grid-template-columns:1fr auto;align-items:center;gap:6px;padding:5px!important;background:none!important}& .ink .track{grid-row:2;grid-column:1/-1;height:14px!important}& .section{padding:5px!important}`,
);
card(
  "alecoair-dehumidifier",
  "lagoon",
  ".header",
  `& .humidity-grid.humidity-grid{display:flex;flex-wrap:wrap}& .humidity-tile{flex:1 1 100px;display:flex;align-items:center;flex-direction:column-reverse;gap:4px}& .tile-value{font-size:clamp(23px,7cqi,32px)!important;line-height:1.18!important}& .slider-section{background:none!important;border:none!important;padding-inline:2px!important}& .controls.controls{padding:5px!important}`,
);
card(
  "bambu-print",
  "jade",
  ".identity",
  `& .job.job{font-size:clamp(17px,5cqi,23px)!important;font-weight:600;letter-spacing:-.03em;white-space:normal!important}& .progress-row{align-items:center!important}& .progress-label{font-size:24px!important}& .progress.progress{height:12px!important;border-radius:12px!important}& .metric.metric{padding:5px!important}& .preview{border-radius:12px!important}`,
);
card(
  "bambu-ams",
  "orchid",
  ".identity",
  `& .slots.slots{grid-template-columns:repeat(auto-fit,minmax(min(132px,100%),1fr))!important}& .slot.slot{padding:5px!important;display:flex;flex-direction:column;align-items:center;gap:2px!important;text-align:center}& .slot .spool{border-radius:50%!important;box-shadow:inset 0 2px 6px #fff6}`,
);
card(
  "bambu-camera",
  "ice",
  ".identity",
  `& .preview{border-radius:12px!important;box-shadow:0 0 0 2px #fff4;overflow:hidden}& .media-note{padding:6px 12px!important;text-align:center}`,
  34,
);
