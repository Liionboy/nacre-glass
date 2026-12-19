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
function card(
  slug,
  color,
  lead,
  extra = "",
  size = 35,
  top = size - 8,
  space = 100 - size,
) {
  const [deep, light] = palettes[color];
  const wide = art[slug].includes("440 260");
  const selector = lead
    ? `:host(:defined:not([data-orbit-layout=compact])) ha-card ${lead}{min-height:var(--lc-top)!important;width:var(--lc-space)!important;max-width:100%;box-sizing:border-box;align-content:center;flex-wrap:wrap!important}`
    : "";
  const layout = extra.replaceAll("&", host);
  const css = `:host{--lc-deep:${deep};--lc-light:${light};--lc-top:${top}cqi;--lc-size:${size}%;--lc-space:${space}%;--lc-ratio:${wide ? "440/260" : "1"}}@container (min-width:266px){${selector}${layout}}`;
  compositions[slug] = {
    svg: art[slug].replace(/(\d+\.\d{2})\d+/g, "$1"),
    css,
  };
}
const warm = `background:radial-gradient(circle at 35% 20%,#fffff8,#ffe3a9 48%,#ffb870 90%)!important;color:#522a1e!important;border-color:#fff3d4!important;box-shadow:inset 1px 1px 3px #fff,0 0 18px #ffb05e66,0 3px 9px #24111b66!important`;
const full = `& .lc-art.lc-art{right:0;width:100%;aspect-ratio:440/260;mask-image:linear-gradient(#000 77%,transparent)}`;
card(
  "room",
  "plum",
  null,
  `${full}
& .summary.summary{display:flex!important;align-items:flex-start!important;flex-direction:column;justify-content:center;min-height:47cqi;gap:10px!important}
& .summary .identity.identity{width:53%!important;display:flex!important;flex-flow:column nowrap!important;align-items:flex-start!important;gap:4px!important;position:static}
& .identity .room-icon.room-icon{position:absolute!important;right:4%;top:4cqi;width:44px;height:44px;background:#1a203d80!important;backdrop-filter:blur(8px)}
& .telemetry.telemetry{display:flex!important;flex-flow:column nowrap!important;align-items:flex-start!important;gap:1px!important;margin:3px 0!important}
& .telemetry .reading.reading{display:flex;align-items:center;min-height:32px!important;padding:0!important;background:none!important;max-width:100%;gap:4px}
& .reading .reading-value{font-size:clamp(18px,5.8cqi,26px)!important;line-height:1.18!important}
& .reading:first-child .reading-value{font-size:clamp(24px,8cqi,38px)!important}
& .reading:first-child ha-icon{display:none!important}
& .shortcuts.shortcuts{display:flex!important;flex-wrap:wrap;justify-content:flex-start!important;gap:8px!important;width:auto!important}
& .shortcuts .quick.quick{height:clamp(44px,11cqi,54px)!important;width:clamp(44px,11cqi,54px)!important;backdrop-filter:blur(9px)}
& .quick:is(.active,.on,[data-state=on],[aria-pressed=true]){${warm}}
& .orbit-tile.orbit-tile{width:54%;min-height:0;margin:0!important}
& .orbit-tile .orbit-tile-state{display:none!important}& .orbit-tile~.summary.summary{min-height:35cqi}
& .climate-status{background:#13142972!important;color:#fff!important;border-radius:16px!important;padding:4px 9px!important}`,
);
card(
  "weather",
  "ice",
  null,
  `${full}& .shell.shell{display:flex!important;flex-direction:column;gap:7px!important;align-items:stretch}
& .shell:not(:has(.orbit-tile))>.eyebrow{display:block!important;order:-3;font-size:clamp(20px,6cqi,28px)!important;text-transform:none!important;color:#fff!important;letter-spacing:-.03em!important}
& .shell>.orbit-tile .orbit-tile-state,& .shell>.orbit-tile .orbit-tile-side{display:none!important}& .shell>.orbit-tile.orbit-tile{order:-4;min-height:0;width:55%}
& .current.current{order:-2;background:none!important;border:0!important;box-shadow:none!important;min-height:24cqi;width:56%;margin:0!important;padding:0!important;justify-content:flex-start!important;display:flex!important;text-align:left!important}
& .current .orbit{display:none!important}& .temperature{background:none!important;font-size:clamp(25px,8.5cqi,39px)!important;line-height:1.1!important}
& .datetime.datetime{display:flex;align-items:center;flex-wrap:wrap;background:#121b3659!important;border-radius:18px;padding:8px 12px;margin:0!important}
& .outdoor.outdoor{display:flex;align-items:center;justify-content:space-between;background:#16203673!important;border-radius:18px!important;margin:0!important}
& .forecast{margin:0!important}& .entries.entries{padding:5px!important}& .entry.entry{border-radius:15px!important;background:#ffffff09!important;border:none!important}`,
);
card(
  "gauge",
  "lagoon",
  null,
  `& .lc-art.lc-art{width:100%;right:0;aspect-ratio:440/260}
& .shell.shell{min-height:59cqi!important;display:flex!important;flex-direction:column;justify-content:center;align-items:flex-start;gap:2cqi!important}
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
  `& .lc-art.lc-art{width:100%;right:0;aspect-ratio:440/260}
& .shell.shell{min-height:54cqi;display:flex!important;flex-direction:column;justify-content:center;gap:11px}
& .shell>:is(.header,.orbit-tile,.summary){width:50%!important;min-height:14cqi!important;margin:0!important;justify-content:flex-start!important}
& .compact-control.compact-control{display:flex!important;flex-wrap:wrap;gap:7px;width:51%;min-height:20cqi;align-items:center;justify-content:flex-start;margin:0!important}
& .compact-control .power:not(.off){${warm}}& .compact-control button{padding:5px 12px!important;font-size:13px!important;line-height:1.15;white-space:normal;max-width:100%}
& .lc-dimmer{display:flex;align-items:center;gap:14px;width:100%}& .lc-dimmer output{font-size:clamp(20px,6cqi,28px);font-weight:600;line-height:1.3}
& .lc-dimmer input{min-width:0;flex:1;min-height:44px;accent-color:#ffe9b2}& .lc-dimmer input::-webkit-slider-runnable-track{height:12px;background:linear-gradient(90deg,#ff9944,#fff2c9);border-radius:14px}& .lc-dimmer input::-webkit-slider-thumb{height:25px;width:25px;margin-top:-6px;background:#fff2d6;box-shadow:0 1px 7px #24162699;border-radius:50%}`,
);
card(
  "welcome",
  "plum",
  null,
  `${full}& .shell.shell{min-height:54cqi;display:flex;flex-direction:column;justify-content:center;gap:8px}
& .header.header{width:57%;margin:0!important;min-height:26cqi}& .header .orbit{display:none!important}& .header h1{font-size:clamp(19px,5.1cqi,27px)!important;letter-spacing:-.04em;line-height:1.15!important;overflow-wrap:anywhere;white-space:normal!important}
& .toolbar.toolbar{margin:0!important}& .weather.weather{border-radius:24px!important;backdrop-filter:blur(12px);background:#1b193c73!important;width:auto!important;align-self:flex-start;max-width:100%;margin:0!important}& .temperature{background:none!important;font-size:25px!important}`,
);
const reading = `& .readout.readout{margin:0!important;padding:4px 0!important;max-width:56%;background:none!important;border:none!important;box-shadow:none!important;text-align:left!important}& .readout :is(.reading,.value){font-size:clamp(22px,7cqi,34px)!important;line-height:1.16!important;overflow-wrap:anywhere}`;
card(
  "temperature",
  "amber",
  ".head",
  `${reading}& .readout.readout{min-height:18cqi}& .history.history{border-radius:20px!important;background:linear-gradient(180deg,#ffffff06,#ffede818)!important;padding:10px!important}& .history svg{filter:drop-shadow(0 2px 6px #ffb98755)}& .stats .metric{display:flex;flex-direction:column-reverse}`,
  42,
  16,
  56,
);
card(
  "temperature-humidity",
  "lagoon",
  ".topline",
  `& .metrics.metrics{display:flex!important;flex-direction:column;gap:7px!important}& .metric.metric{display:grid!important;grid-template-columns: minmax(0,1fr) minmax(0,1fr);align-items:center;padding:11px!important;gap:8px}
& .metric .metric-head{grid-column:1/-1;margin:0!important}& .metrics .metric.metric{min-height:0!important;grid-template-rows:auto auto!important}& .humidity-content{grid-column:1/-1;display:flex!important;justify-content:space-between!important}
& .metric-value{font-size:clamp(21px,6.6cqi,32px)!important;line-height:1.3!important}& .temperature-scale{margin:0!important}& .humidity-ring{max-height:54px}`,
  37,
);
card(
  "sensor-graph",
  "orchid",
  ".header",
  `& .header.header{display:flex;flex-direction:column;align-items:flex-start!important;justify-content:center;gap:6px}& .series.series{padding:14px;border-radius:26px!important;margin:10px 0!important}& .axis{opacity:.94}& .series svg{filter:drop-shadow(0 2px 6px #77e7ff40)}`,
);
card(
  "sensor-meter",
  "ice",
  ".header",
  `& .header.header{flex-direction:column;align-items:flex-start!important;gap:10px;justify-content:center!important}& .reading.reading{display:flex;flex-direction:column-reverse;align-items:flex-start!important;text-align:left!important;background:none!important;border:none!important;padding:0!important}& .reading-value{font-size:clamp(22px,7.4cqi,35px)!important;line-height:1.2!important}& .meter-panel.meter-panel{padding:15px!important}& .track{height:16px!important;box-shadow:inset 0 2px 5px #0006}`,
  43,
  35,
  55,
);
card(
  "person",
  "orchid",
  ".person",
  `& .person.person{display:flex;justify-content:flex-start;background:none!important;border:none!important;padding:0!important}& .person .avatar{border-radius:50%!important;box-shadow:0 0 0 4px #fff2}& .metrics .metric{border-radius:28px!important;padding:10px!important}& .metrics.metrics{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important}& .metric-copy{display:flex;flex-direction:column-reverse;gap:4px}`,
  35,
);
for (const key of ["alerts", "battery"])
  card(
    key,
    key === "alerts" ? "amber" : "jade",
    "header",
    `& .header.header{justify-content:flex-start!important}& .counts.counts{display:flex!important;flex-wrap:wrap;justify-content:flex-start;gap:6px!important;margin:4px 0 10px}& .counts span{border-radius:25px!important;display:flex;align-items:center;gap:6px;padding:7px 10px!important;background:#fff1!important}& .rows button{padding:11px!important;background:none!important;border-radius:13px!important;border:0!important;border-bottom:1px solid #fff2!important}& .rows .copy{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:5px}& .meter{flex:1 0 100%;height:8px!important}`,
    34,
  );
card(
  "scenes",
  "plum",
  ".header",
  `& .header.header{align-items:center;justify-content:flex-start}& .grid.grid{display:flex!important;flex-direction:column}& .tile.tile{display:flex;align-items:center;border-radius:30px!important;padding:3px 8px!important}& .tile .activate{flex:1;background:none!important;min-width:0}& .tile .info{border-radius:50%!important}`,
  37,
);
card(
  "title",
  "orchid",
  ".heading",
  `& .heading.heading{display:flex;align-items:center;gap:12px}& .separator{background:linear-gradient(90deg,transparent,#fff8,transparent)!important}& .title-icon{border-radius:50%!important;padding:7px}& .lc-art.lc-art{top:50%;transform:translateY(-50%)}`,
  28,
  17,
  72,
);
card(
  "chips",
  "lagoon",
  null,
  `& .shell.shell{display:flex;flex-direction:column;justify-content:center;min-height:25cqi;padding:12px 25% 12px 14px!important}& .chips.chips{gap:4px!important;flex-wrap:wrap}& .chip.chip::before{border-radius:40px!important;box-shadow:inset 0 1px 3px #fff5,0 3px 7px #04071e4a}& .lc-art.lc-art{width:22%;top:50%;transform:translateY(-50%)}`,
  22,
);
card(
  "fan",
  "lagoon",
  ".head",
  `& .head.head{display:flex;flex-direction:column;align-items:flex-start!important;justify-content:center!important}& .controls.controls{display:flex;flex-direction:column;padding:11px!important}& .row{padding:4px!important}& .oscillate{align-self:flex-start!important}`,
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
  `& .panel.panel{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;border:none!important;background:none!important;padding:5px 0!important;box-shadow:none!important}& .panel .state-label{display:none}& .toggle{padding:8px 18px!important}& .consumption.consumption{display:flex!important;flex-wrap:wrap}& .consumption .reading{flex:1 1 98px!important;min-width:0;justify-content:center;text-align:center;flex-direction:column;gap:5px}`,
  40,
);
card(
  "action-button",
  "plum",
  ".header",
  `& .action-area.action-area{display:flex!important;flex-direction:column;align-items:center;background:none!important;gap:9px}& .action.action{border-radius:34px!important;min-height:54px;min-width:70%;box-shadow:inset 0 2px 3px #fff8,0 6px 12px #160e3666!important}& .feedback{text-align:center}`,
  42,
);
for (const key of ["select", "number"])
  card(
    key,
    key === "select" ? "jade" : "orchid",
    ".head",
    `${reading}& .readout.readout{min-height:17cqi}& .head.head{justify-content:flex-start!important;gap:2px!important}& .head .info{flex:1 1 155px!important}& .head .info .name{font-size:clamp(16px,4.9cqi,22px)!important}& .controls.controls{border-radius:34px!important;padding:6px!important}& .field{border-radius:22px!important;padding-inline:15px!important}& .range-row{display:flex!important;gap:9px;align-items:center}& .slider{flex:1;min-width:0}& .meta{flex-wrap:wrap;gap:6px}`,
    41,
    18,
    57,
  );
card(
  "media-player",
  "plum",
  ".topline",
  `& .now-playing.now-playing{display:flex;flex-direction:row-reverse;align-items:center;justify-content:space-between;border-radius:22px!important;padding:12px!important;background:#fff1!important}& .artwork.artwork{border-radius:50%!important;flex:none;box-shadow:0 0 0 4px #fff2}& .controls.controls{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;border-radius:34px!important}& .track-copy{min-width:0;flex:1}& .track-kicker{display:none!important}`,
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
  `& .overview.overview{display:flex;flex-direction:row-reverse;justify-content:space-between;align-items:center;gap:10px;padding:12px!important;background:#d7edff12!important;border-radius:22px!important}& .overview-copy{min-width:0;flex:1}& .metrics{display:flex;flex-wrap:wrap}& .metric{flex:1 1 105px}`,
);
card(
  "server",
  "jade",
  ".header",
  `& .metrics.metrics{display:flex;flex-direction:column;padding:9px!important}& .metric.metric{display:grid!important;grid-template-columns:1fr 1fr;align-items:center;gap:7px;padding:9px!important}& .metric .bar{grid-column:1/-1}& .readout{justify-content:flex-end!important}`,
);
card(
  "speedtest",
  "orchid",
  ".header",
  `& .hero.hero{min-height:0!important;display:flex!important;justify-content:flex-start;align-items:center;padding:7px 0!important;background:none!important;border:none!important}& .radar.radar{display:none!important}& .hero-value{font-size:clamp(23px,9cqi,42px)!important;letter-spacing:-.05em}& .metrics{grid-template-columns:1fr 1fr!important}`,
  40,
);
card(
  "pihole-control",
  "plum",
  ".header",
  `& .metrics.metrics{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important}& .metric{display:flex!important;flex-direction:column-reverse;gap:5px}& .panel.panel{padding:13px!important}& .switch-row{border:0!important;background:none!important}`,
);
card(
  "unifi",
  "lagoon",
  ".header",
  `& .summary.summary{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:6px}& .stat.stat{display:flex;flex-direction:column-reverse;gap:3px;padding:10px!important}& .stage{border-radius:30px!important;background:#06182873!important}`,
);
card(
  "unifi-command-center",
  "ice",
  ".cc-header",
  `& .cc-layout{display:flex!important;flex-direction:column;gap:10px!important}& .cc-rail,.cc-roster,.cc-center{background:#15243e55!important;border-radius:24px!important;padding:10px!important}& .cc-stats{grid-template-columns:repeat(auto-fit,minmax(min(94px,100%),1fr))!important}& .cc-topology{border-radius:22px!important}`,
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
  `& .ink-list.ink-list{padding:11px!important}& .ink.ink{display:grid;grid-template-columns:1fr auto;align-items:center;gap:6px;padding:8px!important;background:none!important}& .ink .track{grid-row:2;grid-column:1/-1;height:14px!important}& .section{padding:9px!important}`,
);
card(
  "alecoair-dehumidifier",
  "lagoon",
  ".header",
  `& .humidity-grid.humidity-grid{display:flex;flex-wrap:wrap}& .humidity-tile{flex:1 1 100px;display:flex;align-items:center;flex-direction:column-reverse;gap:4px}& .tile-value{font-size:clamp(23px,7cqi,32px)!important;line-height:1.18!important}& .slider-section{background:none!important;border:none!important;padding-inline:2px!important}& .controls.controls{padding:11px!important}`,
);
card(
  "bambu-print",
  "jade",
  ".identity",
  `& .job.job{font-size:clamp(17px,5cqi,23px)!important;font-weight:600;letter-spacing:-.03em;white-space:normal!important}& .progress-row{align-items:center!important}& .progress-label{font-size:24px!important}& .progress.progress{height:12px!important;border-radius:16px!important}& .metric.metric{padding:10px!important}& .preview{border-radius:24px!important}`,
);
card(
  "bambu-ams",
  "orchid",
  ".identity",
  `& .slots.slots{grid-template-columns:repeat(2,minmax(0,1fr))!important}& .slot.slot{padding:12px!important;display:flex;flex-direction:column;align-items:center;gap:4px!important;text-align:center}& .slot .spool{border-radius:50%!important;box-shadow:inset 0 2px 6px #fff6}`,
);
card(
  "bambu-camera",
  "ice",
  ".identity",
  `& .preview{border-radius:22px!important;box-shadow:0 0 0 2px #fff4;overflow:hidden}& .media-note{padding:6px 12px!important;text-align:center}`,
  34,
);
