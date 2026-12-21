import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
// Nacre Atelier: presentation layer owned by Nacre, applied over the pinned
// Orbit element DOM. It only paints; Orbit keeps config, validation, services,
// pending guards and native dialogs unchanged.
const P = ":host(:defined:defined:defined) ha-card";
const PC = P + "[data-nga-compact]";
export function scope(css) {
  return css.replace(/(^|[}])\s*([^{}@]+)\{/g, (_, lead, sel) => {
    const list = sel
      .split(",")
      .map((s) => {
        const t = s.trim();
        if (!t) return t;
        if (t.startsWith("[frame]"))
          return P + " " + t.slice("[frame]".length).trim();
        if (t.startsWith("[compact]"))
          return PC + " " + t.slice("[compact]".length).trim();
        if (t.startsWith("[card-on]"))
          return P + "[data-nga-on] " + t.slice("[card-on]".length).trim();
        if (t.startsWith("[card-off]"))
          return P + "[data-nga-off] " + t.slice("[card-off]".length).trim();
        return t.startsWith(":host") || t === "from" || t === "to"
          ? t
          : P + " " + t;
      })
      .join(",");
    return lead + list + "{";
  });
}

const tokens = `
[hidden]{display:none!important}
:host(:defined){--nga-ink:#f4f7ff;--nga-soft:#dfe7fb;--nga-cold:#93a0c2;--nga-cta:#0a10279c;--nga-ring:#ffffff3b}
:host(:defined) ha-card{border-radius:22px!important}
:host([data-orbit-layout=compact]) ha-card{border-radius:18px!important}
`;

const headIdentity = `
.header:has(.identity){display:grid!important;grid-template-columns:30px minmax(0,1fr);column-gap:9px;row-gap:1px;align-items:center!important;width:auto!important;min-height:0!important;margin:0!important;padding:0!important}
.header:has(.identity) .identity,.header:has(.identity) .identity-copy{display:contents!important}
.header:has(.identity) .icon-wrap{grid-column:1;grid-row:1;width:30px!important;height:30px!important;flex:none;border-radius:50%!important;display:grid!important;place-items:center;background:#ffffff10!important;color:var(--ng-accent)!important;box-shadow:inset 0 0 0 1px #ffffff30!important;overflow:visible!important}
.header:has(.identity) .icon-wrap :is(ha-icon,svg){--mdc-icon-size:16px!important;width:16px!important;height:16px!important}
.header:has(.identity) .eyebrow{grid-column:2;grid-row:1;display:block!important;align-self:center;font-size:10.5px!important;font-weight:650!important;letter-spacing:.14em!important;text-transform:uppercase!important;color:#e9eeff!important;opacity:.74;line-height:1.3!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:0!important}
.header:has(.identity) .title{grid-column:1/-1;grid-row:2;margin:0!important;font-size:clamp(14px,calc(10px + 1.2cqi),16px)!important;font-weight:600!important;letter-spacing:-.01em!important;line-height:1.25!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.header:has(.identity) :is(.pill,.status){grid-column:1/-1;grid-row:3;justify-self:start;display:inline-flex!important;align-items:center;gap:6px;background:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important;min-height:17px;font-size:12.5px!important;font-weight:550!important;color:var(--nga-soft)!important;letter-spacing:0!important;text-transform:none!important;line-height:1.35!important}
.header:has(.identity) :is(.pill,.status) :is(.dot,.status-dot){width:7px;height:7px;border-radius:50%;background:var(--nga-cold)!important;box-shadow:0 0 0 3px #ffffff14!important;flex:none}
.header:has(.identity) :is(.pill.on,.status.on,.status.running):not(.off) :is(.dot,.status-dot){background:var(--ng-accent)!important;box-shadow:0 0 12px var(--ng-accent),0 0 0 3px color-mix(in srgb,var(--ng-accent) 24%,transparent)!important}
`;

const roundCta = `
.shell .compact-control button.power{position:absolute!important;top:12px;right:13px;width:44px!important;height:44px!important;min-height:44px!important;min-width:44px!important;padding:0!important;margin:0!important;border-radius:50%!important;display:grid!important;place-items:center;flex:none!important;color:#fff!important;background:var(--nga-cta)!important;border:0!important;box-shadow:inset 0 0 0 1px var(--nga-ring),0 6px 14px -6px #020515!important;gap:0!important;font-size:0!important;line-height:0!important;z-index:2;backdrop-filter:blur(8px)}
.shell .compact-control button.power :is(ha-icon,svg){--mdc-icon-size:19px!important;width:19px!important;height:19px!important}
.shell .compact-control button.power .lc-command{display:none!important}
.shell .compact-control button.power::after{display:none!important;content:none!important}
.shell .compact-control button.power[data-lc-power=ON]{color:#2a1a0e!important;background:radial-gradient(circle at 34% 26%,#fffff6,color-mix(in srgb,var(--ng-accent) 60%,#fff) 46%,var(--ng-accent) 96%)!important;box-shadow:inset 1px 1px 3px #fff,0 0 20px color-mix(in srgb,var(--ng-accent) 55%,transparent),0 4px 10px -4px #1f0f18!important}
:host([data-orbit-layout=compact]) .shell .compact-control button.power{top:10px;right:11px}
`;

const powerUnknown = `
.shell :is(button.power,button.toggle)[data-lc-power="?"]{background:rgba(74,79,96,.55)!important;color:#e8edf8!important;box-shadow:inset 0 0 0 1px #ffffff55!important;border:1px dashed #ffffff66!important}
`;
const slider = `
input[type=range]{-webkit-appearance:none!important;appearance:none!important;height:44px!important;min-height:44px!important;background:transparent!important;border:0!important;padding:0!important;margin:0!important;box-shadow:none!important}
input[type=range]::-webkit-slider-runnable-track{height:4px!important;border-radius:99px!important;background:linear-gradient(90deg,var(--ng-accent) var(--nga-fill,50%),#ffffff2b var(--nga-fill,50%))!important}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none!important;width:16px!important;height:16px!important;margin-top:-6px!important;border-radius:50%!important;background:#fff!important;box-shadow:0 0 0 4px color-mix(in srgb,var(--ng-accent) 30%,transparent),0 2px 6px #0006!important}
input[type=range]:disabled::-webkit-slider-thumb{display:none!important}
`;


const sqArt = `.lc-art.lc-art{top:0!important;left:auto!important;bottom:0!important;right:0!important;width:54%!important;height:100%!important;aspect-ratio:auto!important;transform:none!important;mask-image:linear-gradient(to right,transparent 0,#000 36%)!important;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 36%)!important}`;
const ch = `[compact] .shell.shell{min-height:0!important;padding:10px 13px 9px!important;gap:5px!important}
[compact] .header:has(.identity){grid-template-columns:24px minmax(0,1fr)!important;column-gap:7px!important;row-gap:0!important;padding-right:44px!important}
[compact] .header:has(.identity) .icon-wrap{width:24px!important;height:24px!important;grid-row:1/span 2!important}
[compact] .header:has(.identity) .icon-wrap :is(ha-icon,svg){--mdc-icon-size:14px!important;width:14px!important;height:14px!important}
[compact] .header:has(.identity) .eyebrow{display:none!important}
[compact] .header:has(.identity) .title{grid-column:2!important;grid-row:1!important;font-size:14px!important}
[compact] .header:has(.identity) :is(.pill,.status){grid-column:2!important;grid-row:2!important;font-size:12px!important}`;

const atelierDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "atelier");
const extra = {};
if (fs.existsSync(atelierDir))
  for (const file of fs.readdirSync(atelierDir).sort()) {
    if (!file.endsWith(".css")) continue;
    extra[file.slice(0, -4)] = scope(
      fs
        .readFileSync(path.join(atelierDir, file), "utf8")
        .replaceAll("@SQ@", sqArt)
        .replaceAll("@CH@", ch),
    );
  }
export const atelier = {
  base:
    scope(tokens + headIdentity + roundCta + powerUnknown + slider) +
    `
[compact] input[type=range]::-webkit-slider-thumb{width:14px!important;height:14px!important;margin-top:-5px!important}
`,
  per: {
    "luma-control": scope(`
.orbit-tile{display:none!important}
.shell.shell{position:relative!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:space-between!important;gap:8px!important;padding:13px 15px 12px!important;min-height:176px!important;box-sizing:border-box}
.lc-art.lc-art{top:0!important;left:auto!important;bottom:0!important;right:0!important;width:76%!important;height:100%!important;aspect-ratio:auto!important;transform:none!important;mask-image:linear-gradient(to right,transparent 0,#000 36%)!important;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 36%)!important}
.shell > .header{padding-right:52px!important}
.shell > .compact-control{display:contents!important}
.shell > .compact-control > .controls-toggle{order:5;align-self:flex-start;background:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important;min-height:24px!important;height:24px!important;width:auto!important;flex:0 0 auto!important;font-size:10.5px!important;letter-spacing:.1em!important;text-transform:uppercase!important;font-weight:650!important;color:var(--nga-soft)!important;opacity:.7}
.shell > .lc-dimmer{display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:0!important;width:100%!important;margin:0!important}
.lc-dimmer output{display:inline-flex!important;align-items:flex-start;align-self:flex-start;width:auto!important;font-size:clamp(34px,13cqi,52px)!important;font-weight:450!important;line-height:1!important;height:1em!important;min-height:1em;letter-spacing:-.04em;text-shadow:none!important;position:relative}
.lc-dimmer input{width:100%!important}
.shell > .compact-control > .feedback{order:5;align-self:flex-start;background:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important;min-height:0!important;font-size:12px!important;font-weight:500!important;color:var(--nga-soft)!important;opacity:.86;line-height:1.35!important}
.shell:has(.pill:not(.on)) > .header:has(.identity) .pill:not(.on){font-size:clamp(28px,10cqi,34px)!important;font-weight:550!important;letter-spacing:-.02em!important;gap:8px!important;line-height:1.15!important}
.shell:has(.pill:not(.on)) > .header:has(.identity) .pill:not(.on) .dot{width:11px!important;height:11px!important}
`) + scope(`
[compact] .shell.shell{min-height:0!important;padding:7px 13px 6px!important;gap:1px!important}
[compact] .lc-dimmer output{font-size:clamp(24px,9.6cqi,30px)!important}
[compact] .shell > .compact-control > .controls-toggle{min-height:18px!important;height:18px!important;font-size:8.5px!important;letter-spacing:.08em!important;opacity:.62!important}
[compact] .header:has(.identity){grid-template-columns:24px minmax(0,1fr)!important;column-gap:7px!important;row-gap:0!important;padding-right:44px!important}
[compact] .header:has(.identity) .icon-wrap{width:24px!important;height:24px!important;grid-row:1/span 2!important}
[compact] .header:has(.identity) .icon-wrap :is(ha-icon,svg){--mdc-icon-size:14px!important;width:14px!important;height:14px!important}
[compact] .header:has(.identity) .eyebrow{display:none!important}
[compact] .header:has(.identity) .title{grid-column:2!important;grid-row:1!important;font-size:14px!important}
[compact] .header:has(.identity) .pill{grid-column:2!important;grid-row:2!important;font-size:12px!important}
[compact] .shell:has(.pill:not(.on)) > .header:has(.identity) .pill:not(.on){font-size:24px!important}
[compact] .shell > .compact-control > .feedback{font-size:11px!important}
`),

    "switch-control": scope(`
.orbit-tile{display:none!important}
.shell.shell{position:relative!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:space-between!important;gap:8px!important;padding:13px 15px 12px!important;min-height:176px!important;box-sizing:border-box}
.lc-art.lc-art{top:0!important;left:auto!important;bottom:0!important;right:0!important;width:56%!important;height:100%!important;aspect-ratio:auto!important;transform:none!important;mask-image:linear-gradient(to right,transparent 0,#000 36%)!important;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 36%)!important}
.shell > .header{padding-right:52px!important}
.shell > .header .pill{display:none!important}
.shell > .panel{display:contents!important}
.panel .copy{order:2;display:flex!important;align-items:center;gap:8px;margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important}
.panel .state-icon{display:none!important}
.panel .state-copy{display:flex;align-items:center;gap:8px}
.panel .state-label{display:none!important}
.panel .state-value{font-size:clamp(28px,10cqi,34px)!important;font-weight:550!important;letter-spacing:-.02em!important;line-height:1.15!important;color:#f6faff!important;display:inline-flex!important;align-items:center;gap:8px;text-shadow:0 2px 10px #070c1fcc}
.panel .state-value::before{content:"";width:11px;height:11px;border-radius:50%;background:#93a0c2;box-shadow:0 0 0 3px #ffffff14;flex:none}
.panel .copy:has(.state-icon.on) .state-value::before{background:var(--ng-accent)!important;box-shadow:0 0 0 3px color-mix(in srgb,var(--ng-accent) 24%,transparent)!important}
.shell > .panel > button.toggle{position:absolute!important;top:12px!important;right:13px!important;width:44px!important;height:44px!important;min-height:44px!important;min-width:44px!important;padding:0!important;margin:0!important;border-radius:50%!important;display:grid!important;place-items:center;flex:none!important;color:#fff!important;background:var(--nga-cta)!important;border:0!important;box-shadow:inset 0 0 0 1px var(--nga-ring),0 6px 14px -6px #020515!important;font-size:0!important;line-height:0!important;z-index:2;backdrop-filter:blur(8px)}
.shell > .panel > button.toggle :is(ha-icon,svg){--mdc-icon-size:19px!important;width:19px!important;height:19px!important}
.shell > .panel > button.toggle > span{display:none!important}
.shell > .panel > button.toggle::after{display:none!important;content:none!important}
.shell > .panel > button.toggle[data-lc-power=ON]{color:#1d1433!important;background:radial-gradient(circle at 34% 26%,#fffff6,color-mix(in srgb,var(--ng-accent) 60%,#fff) 46%,var(--ng-accent) 96%)!important;box-shadow:inset 1px 1px 3px #fff,0 0 20px color-mix(in srgb,var(--ng-accent) 55%,transparent),0 4px 10px -4px #1f0f18!important}
.shell > .consumption{order:4;display:flex!important;flex-wrap:wrap!important;gap:4px 16px!important;margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;min-height:0!important}
.consumption .reading{display:flex!important;flex-direction:column!important;gap:1px!important;padding:0!important;margin:0!important;background:none!important;border:0!important;min-width:0!important}
.consumption .reading-copy{display:flex;flex-direction:column;gap:1px;min-width:0}
.consumption .reading-label{font-size:9px!important;letter-spacing:.12em!important;text-transform:uppercase!important;color:var(--nga-soft)!important;opacity:.66;line-height:1.3!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.consumption .reading-value{font-size:20px!important;font-weight:500!important;line-height:1!important;display:inline-block!important;height:1.05em;text-shadow:none!important}
`) + scope(`
[compact] .shell.shell{min-height:0!important;padding:10px 13px 9px!important;gap:5px!important}
[compact] .header:has(.identity){grid-template-columns:24px minmax(0,1fr)!important;column-gap:7px!important;row-gap:0!important;padding-right:44px!important}
[compact] .header:has(.identity) .icon-wrap{width:24px!important;height:24px!important;grid-row:1/span 2!important}
[compact] .header:has(.identity) .icon-wrap :is(ha-icon,svg){--mdc-icon-size:14px!important;width:14px!important;height:14px!important}
[compact] .header:has(.identity) .eyebrow{display:none!important}
[compact] .header:has(.identity) .title{grid-column:2!important;grid-row:1!important;font-size:14px!important}

[compact] .panel .state-value{font-size:24px!important}
[compact] .consumption .reading-value{font-size:17px!important}
`),
    "climate-control": scope(`
.orbit-tile{display:none!important}
.shell.shell{position:relative!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:space-between!important;gap:8px!important;padding:13px 15px 12px!important;min-height:176px!important;box-sizing:border-box}
.lc-art.lc-art{top:0!important;left:auto!important;bottom:0!important;right:0!important;width:58%!important;height:100%!important;aspect-ratio:auto!important;transform:none!important;mask-image:linear-gradient(to right,transparent 0,#000 36%)!important;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 36%)!important}
.shell > .header{padding-right:52px!important}
.shell > .temperatures{order:2;display:flex!important;flex-direction:column!important;gap:1px!important;max-width:60%!important;margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important}
.temperatures .temperature{display:flex!important;flex-direction:column!important;align-items:flex-start!important;justify-content:flex-start!important;text-align:left!important;gap:0!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important;min-height:0!important}
.temperatures .temperature-label{font-size:9px!important;letter-spacing:.12em!important;text-transform:uppercase!important;color:var(--nga-soft)!important;opacity:.66;line-height:1.3!important;font-weight:650}
.temperatures .temperature-value{font-size:20px!important;font-weight:500!important;line-height:1!important;display:inline-block!important;height:1.05em;margin:0!important;text-shadow:none!important;letter-spacing:-.02em}
.temperatures .temperature:first-child .temperature-value{font-size:clamp(34px,13cqi,52px)!important;font-weight:450!important;letter-spacing:-.04em}
.temperatures .temperature-hint{display:none!important}
.temperatures .temperature:nth-child(2){flex-direction:row!important;align-items:baseline!important;gap:6px!important}
.shell > .target-row{order:3;display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:10px!important;max-width:none!important;margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;min-height:0!important}
.target-row .step-label{display:none!important}
.target-row .stepper{display:flex!important;gap:8px!important}
.target-row .step-button{width:38px!important;height:38px!important;min-height:38px!important;min-width:38px!important;padding:0!important;margin:0!important;border-radius:50%!important;display:grid!important;place-items:center;background:#0a10279c!important;color:#fff!important;border:0!important;box-shadow:inset 0 0 0 1px var(--nga-ring)!important;backdrop-filter:blur(8px)}
.target-row .step-button:disabled{opacity:.4}
.target-row .step-button :is(ha-icon,svg){--mdc-icon-size:17px!important;width:17px!important;height:17px!important}
.shell > .compact-control{display:contents!important}
.compact-control .actions{display:contents!important}
.compact-control .feedback{order:5;align-self:flex-start;background:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important;min-height:0!important;font-size:12px!important;font-weight:500!important;color:var(--nga-soft)!important;opacity:.86;line-height:1.35!important}
.compact-control .feedback:empty,.compact-control .feedback:not(.error){display:none!important}
.compact-control .controls-toggle{order:5;align-self:flex-start;background:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important;min-height:24px!important;height:24px!important;width:auto!important;flex:0 0 auto!important;font-size:10.5px!important;letter-spacing:.1em!important;text-transform:uppercase!important;font-weight:650!important;color:var(--nga-soft)!important;opacity:.7}
[card-on] .shell .compact-control button.power{color:#12243c!important;background:radial-gradient(circle at 34% 26%,#fffff6,color-mix(in srgb,var(--ng-accent) 60%,#fff) 46%,var(--ng-accent) 96%)!important;box-shadow:inset 1px 1px 3px #fff,0 0 20px color-mix(in srgb,var(--ng-accent) 55%,transparent),0 4px 10px -4px #1f0f18!important}
`) + scope(`
[compact] .shell.shell{min-height:0!important;padding:10px 13px 9px!important;gap:5px!important}
[compact] .header:has(.identity){grid-template-columns:24px minmax(0,1fr)!important;column-gap:7px!important;row-gap:0!important;padding-right:44px!important}
[compact] .header:has(.identity) .icon-wrap{width:24px!important;height:24px!important;grid-row:1/span 2!important}
[compact] .header:has(.identity) .icon-wrap :is(ha-icon,svg){--mdc-icon-size:14px!important;width:14px!important;height:14px!important}
[compact] .header:has(.identity) .eyebrow{display:none!important}
[compact] .header:has(.identity) .title{grid-column:2!important;grid-row:1!important;font-size:14px!important}
[compact] .header:has(.identity) .pill{grid-column:2!important;grid-row:2!important;font-size:12px!important}
[compact] .temperatures .temperature:first-child .temperature-value{font-size:clamp(28px,10.6cqi,38px)!important}
[compact] .target-row .step-button{width:36px!important;height:36px!important;min-width:36px!important;min-height:36px!important}
[compact] .shell > .compact-control > .controls-toggle{min-height:18px!important;height:18px!important;font-size:8.5px!important;letter-spacing:.08em!important;opacity:.62!important}
`),
    "sensor-meter": scope(`
.orbit-tile{display:none!important}
.shell.shell{position:relative!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:space-between!important;gap:8px!important;padding:13px 15px 12px!important;min-height:176px!important;box-sizing:border-box}
.lc-art.lc-art{top:0!important;left:auto!important;bottom:0!important;right:0!important;width:56%!important;height:100%!important;aspect-ratio:auto!important;transform:none!important;mask-image:linear-gradient(to right,transparent 0,#000 36%)!important;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 36%)!important}
.header:has(.identity){grid-template-columns:30px minmax(0,1fr)!important}
.header:has(.identity) .reading{grid-column:1/-1;grid-row:3;display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:1px!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important;min-height:0!important;text-align:left!important}
.header:has(.identity) .reading-value{font-size:clamp(34px,13cqi,52px)!important;font-weight:450!important;line-height:1!important;display:inline-block!important;height:1.05em;text-shadow:none!important;letter-spacing:-.04em}
.header:has(.identity) .reading-label{font-size:12px!important;font-weight:500!important;color:var(--nga-soft)!important;opacity:.86;line-height:1.35!important;letter-spacing:0!important;text-transform:none!important}
.shell > .meter-panel{order:4;display:flex!important;flex-direction:column!important;gap:3px!important;margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;min-height:0!important}
.meter-panel .section-head{display:flex!important;justify-content:space-between;align-items:baseline;gap:8px;margin:0!important;padding:0!important}
.meter-panel .section-title{font-size:9px!important;letter-spacing:.12em!important;text-transform:uppercase!important;color:var(--nga-soft)!important;opacity:.66;font-weight:650}
.meter-panel .meter-pct{font-size:11px!important;color:var(--nga-soft)!important;opacity:.85;background:none!important;border:0!important;box-shadow:none!important;padding:0!important;border-radius:0!important}
.meter-panel .track{height:4px!important;border-radius:99px!important;background:#ffffff2b!important;overflow:hidden;box-shadow:none!important;margin:2px 0!important}
.meter-panel .fill{height:100%!important;border-radius:99px!important;background:var(--ng-accent)!important;box-shadow:0 0 10px color-mix(in srgb,var(--ng-accent) 55%,transparent)!important}
.meter-panel .range-limits{display:flex!important;justify-content:space-between;margin:0!important;font-size:11px!important;color:var(--nga-soft)!important;opacity:.8;line-height:1.3!important}
`) + scope(`
[compact] .shell.shell{min-height:0!important;padding:10px 13px 9px!important;gap:5px!important}
[compact] .header:has(.identity){grid-template-columns:24px minmax(0,1fr)!important;column-gap:7px!important;row-gap:0!important}
[compact] .header:has(.identity) .icon-wrap{width:24px!important;height:24px!important;grid-row:1/span 2!important}
[compact] .header:has(.identity) .icon-wrap :is(ha-icon,svg){--mdc-icon-size:14px!important;width:14px!important;height:14px!important}
[compact] .header:has(.identity) .eyebrow{display:none!important}
[compact] .header:has(.identity) .title{grid-column:2!important;grid-row:1!important;font-size:14px!important}
[compact] .header:has(.identity) .reading{grid-column:1/-1!important;grid-row:2!important}
[compact] .header:has(.identity) .reading-value{font-size:clamp(28px,10.6cqi,38px)!important}
`),
    "fan": scope(`
.orbit-tile{display:none!important}
.shell.shell{position:relative!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:space-between!important;gap:8px!important;padding:13px 15px 12px!important;min-height:176px!important;box-sizing:border-box}
.lc-art.lc-art{top:0!important;left:auto!important;bottom:0!important;right:0!important;width:56%!important;height:100%!important;aspect-ratio:auto!important;transform:none!important;mask-image:linear-gradient(to right,transparent 0,#000 36%)!important;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 36%)!important}
.shell > .head{display:flex!important;align-items:center!important;gap:9px!important;margin:0!important;padding:0 52px 0 0!important;min-height:0!important;background:none!important;border:0!important;box-shadow:none!important}
.head .info{display:flex!important;align-items:center!important;gap:9px!important;background:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important;text-align:left!important;flex:1;min-width:0;min-height:0!important;height:auto!important}
.shell > .head .info::after{display:none!important;content:none!important}
.head .orbit{width:30px!important;height:30px!important;min-width:30px!important;min-height:0!important;padding:0!important;box-sizing:border-box!important;border-radius:50%!important;display:grid!important;place-items:center;background:#ffffff10!important;color:var(--ng-accent)!important;box-shadow:inset 0 0 0 1px #ffffff30!important;flex:0 0 30px!important}
.head .orbit :is(ha-icon,svg){--mdc-icon-size:16px!important;width:16px!important;height:16px!important}
.head .copy{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:0!important;min-width:0!important}
.head .name{font-size:16px!important;font-weight:600!important;letter-spacing:-.01em!important;color:#f6faff!important;line-height:1.25!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-transform:none!important;opacity:1!important}
.head .status{display:inline-flex!important;align-items:center!important;gap:6px;font-size:12.5px!important;font-weight:550!important;color:var(--nga-soft)!important;line-height:1.35!important}
.head .status::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--nga-cold);box-shadow:0 0 0 3px #ffffff14;flex:none}
[card-on] .head .status::before{background:var(--ng-accent)!important;box-shadow:0 0 12px var(--ng-accent),0 0 0 3px color-mix(in srgb,var(--ng-accent) 24%,transparent)!important}
.shell > .head > button.power{position:absolute!important;top:12px!important;right:13px!important;width:44px!important;height:44px!important;min-height:44px!important;min-width:44px!important;padding:0!important;margin:0!important;border-radius:50%!important;display:grid!important;place-items:center;flex:none!important;color:#fff!important;background:var(--nga-cta)!important;border:0!important;box-shadow:inset 0 0 0 1px var(--nga-ring),0 6px 14px -6px #020515!important;font-size:0!important;line-height:0!important;z-index:2;backdrop-filter:blur(8px)}
.shell > .head > button.power::after{display:none!important;content:none!important}
.shell > .head > button.power::before{content:"";width:19px;height:19px;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='black' d='M16.56 5.44L15.11 6.89C16.84 7.94 18 9.83 18 12A6 6 0 0 1 12 18A6 6 0 0 1 6 12C6 9.83 7.16 7.94 8.88 6.88L7.44 5.44C5.36 6.88 4 9.28 4 12A8 8 0 0 0 12 20A8 8 0 0 0 20 12C20 9.28 18.64 6.88 16.56 5.44M13 3H11V13H13'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='black' d='M16.56 5.44L15.11 6.89C16.84 7.94 18 9.83 18 12A6 6 0 0 1 12 18A6 6 0 0 1 6 12C6 9.83 7.16 7.94 8.88 6.88L7.44 5.44C5.36 6.88 4 9.28 4 12A8 8 0 0 0 12 20A8 8 0 0 0 20 12C20 9.28 18.64 6.88 16.56 5.44M13 3H11V13H13'/%3E%3C/svg%3E") center/contain no-repeat}
[card-on] .shell > .head > button.power{color:#10202a!important;background:radial-gradient(circle at 34% 26%,#fffff6,color-mix(in srgb,var(--ng-accent) 60%,#fff) 46%,var(--ng-accent) 96%)!important;box-shadow:inset 1px 1px 3px #fff,0 0 20px color-mix(in srgb,var(--ng-accent) 55%,transparent),0 4px 10px -4px #1f0f18!important}
.shell > .controls{order:3;display:flex!important;flex-direction:column!important;gap:2px!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important}
.controls .row{display:flex!important;flex-direction:column!important;gap:0!important;padding:0!important;margin:0!important;background:none!important;border:0!important;min-height:0!important}
.controls .row-head{display:flex!important;align-items:baseline!important;justify-content:flex-start!important;gap:8px;padding:0!important;margin:0!important}
.controls .row-head label{font-size:9px!important;letter-spacing:.12em!important;text-transform:uppercase!important;color:var(--nga-soft)!important;opacity:.66;font-weight:650}
.controls .row-head .value{font-size:20px!important;font-weight:500!important;line-height:1!important;display:inline-block!important;height:1.05em;letter-spacing:-.02em;text-shadow:none!important}
.controls .row:first-child{order:0}
.controls .row:first-child .row-head{flex-direction:column!important;align-items:flex-start!important;gap:0!important}
.controls .row:first-child .row-head .value{font-size:clamp(32px,12cqi,46px)!important;font-weight:450!important;letter-spacing:-.04em}
.controls .row:first-child input[type=range]{width:100%}
.controls .row:not(:first-child){flex-direction:row!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;min-height:32px!important;order:2}
.controls select{background:#ffffff12!important;border:0!important;border-radius:10px!important;height:32px!important;min-height:32px!important;color:#eef3ff!important;font:600 12px/1.2 inherit!important;padding:0 8px!important;max-width:58%;box-shadow:inset 0 0 0 1px #ffffff1f!important}
.controls .row:not(:first-child) > label{font-size:9px!important;letter-spacing:.12em!important;text-transform:uppercase!important;color:var(--nga-soft)!important;opacity:.66;font-weight:650!important;line-height:1.3!important}
.controls .oscillate{align-self:flex-start!important;order:3;background:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important;min-height:26px!important;font-size:10.5px!important;letter-spacing:.08em!important;text-transform:uppercase!important;font-weight:650!important;color:var(--nga-soft)!important;opacity:.78}
.controls .oscillate[aria-pressed=true]{color:var(--ng-accent)!important;opacity:1}
.shell > .message{font-size:12px;color:var(--nga-soft);opacity:.86;margin:0;min-height:0}
.shell > .message:empty{display:none!important}
`) + scope(`
[compact] .shell.shell{min-height:0!important;padding:10px 13px 9px!important;gap:5px!important}
[compact] .shell > .head{padding-right:44px!important;gap:7px!important}
[compact] .head .orbit{width:24px!important;height:24px!important}
[compact] .head .orbit :is(ha-icon,svg){--mdc-icon-size:14px!important;width:14px!important;height:14px!important}
[compact] .head .name{font-size:14px!important}

[compact] .controls .row:first-child .row-head .value{font-size:clamp(26px,11cqi,34px)!important}
[compact] .controls .row:not(:first-child){min-height:28px!important}
[compact] .controls select{height:28px!important;min-height:28px!important;font-size:11px!important}
`),
    "media-player": scope(`
.orbit-tile{display:none!important}
.shell.shell{position:relative!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:space-between!important;gap:7px!important;padding:13px 15px 12px!important;min-height:176px!important;box-sizing:border-box}
.lc-art.lc-art{top:0!important;left:auto!important;bottom:0!important;right:0!important;width:56%!important;height:100%!important;aspect-ratio:auto!important;transform:none!important;mask-image:linear-gradient(to right,transparent 0,#000 36%)!important;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 36%)!important}
.shell > .topline{display:grid!important;grid-template-columns:30px minmax(0,1fr)!important;column-gap:9px!important;row-gap:1px!important;align-items:center!important;margin:0!important;padding:0 52px 0 0!important;min-height:0!important}
.topline .brand{display:contents!important}
.topline .brand-icon{grid-column:1;grid-row:1;width:30px!important;height:30px!important;border-radius:50%!important;display:grid!important;place-items:center;background:#ffffff10!important;color:var(--ng-accent)!important;box-shadow:inset 0 0 0 1px #ffffff30!important}
.topline .brand-icon :is(ha-icon,svg){--mdc-icon-size:16px!important;width:16px!important;height:16px!important}
.topline .brand-copy{display:contents!important}
.topline .eyebrow{grid-column:2;grid-row:1;display:block!important;font-size:10.5px!important;font-weight:650!important;letter-spacing:.14em!important;text-transform:uppercase!important;color:#e9eeff!important;opacity:.74;line-height:1.3!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:0!important}
.topline .player-name{grid-column:1/-1;grid-row:2;margin:0!important;font-size:16px!important;font-weight:600!important;letter-spacing:-.01em!important;line-height:1.25!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.topline .state-pill{grid-column:1/-1;grid-row:3;justify-self:start;display:inline-flex!important;align-items:center!important;gap:6px;background:none!important;border:0!important;padding:0!important;box-shadow:none!important;min-height:17px;font-size:12.5px!important;font-weight:550!important;color:var(--nga-soft)!important;letter-spacing:0!important;text-transform:none!important}
.topline .state-dot{width:7px!important;height:7px!important;border-radius:50%;background:var(--nga-cold)!important;box-shadow:0 0 0 3px #ffffff14!important;flex:none}
.topline .state-pill.playing .state-dot{background:var(--ng-accent)!important;box-shadow:0 0 12px var(--ng-accent),0 0 0 3px color-mix(in srgb,var(--ng-accent) 24%,transparent)!important}
.shell > .now-playing{order:2;display:flex!important;flex-direction:column!important;align-items:flex-start!important;justify-content:flex-start!important;gap:0!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important;min-height:0!important;min-width:0!important;max-width:100%!important}
.now-playing .artwork{display:none!important}
.now-playing .track-copy{display:flex;flex-direction:column;align-items:flex-start;gap:0;min-width:0;max-width:100%;text-align:left!important}
.now-playing .track-kicker{display:none!important}
.now-playing .track-title{font-size:clamp(20px,7cqi,26px)!important;font-weight:550!important;letter-spacing:-.02em!important;line-height:1.2!important;color:#f6faff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;text-shadow:0 1px 7px #080c1edd}
.now-playing .track-subtitle{font-size:12px!important;color:var(--nga-soft)!important;opacity:.86;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.35!important}
.now-playing .album{display:none!important}
.shell > .progress-wrap{order:4;padding:0!important;margin:0!important;background:none!important;min-height:0!important}
.progress-line{display:flex!important;align-items:center!important;gap:8px!important}
.progress-line > span{font-size:11px!important;color:var(--nga-soft)!important;font-variant-numeric:tabular-nums;flex:none}
.progress-line input{flex:1!important;min-width:0}
.shell > .controls{order:5;display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:8px!important;padding:0!important;margin:0!important;background:none!important;min-height:0!important}
.shell > .controls .control{margin:0!important}
.controls .control{width:38px!important;height:38px!important;min-height:38px!important;min-width:38px!important;border-radius:50%!important;padding:0!important;display:grid!important;place-items:center;background:#0a10279c!important;color:#fff!important;border:0!important;box-shadow:inset 0 0 0 1px var(--nga-ring)!important;backdrop-filter:blur(8px)}
.controls .control :is(ha-icon,svg){--mdc-icon-size:18px!important;width:18px!important;height:18px!important}
.controls .control.primary{position:absolute!important;top:12px!important;right:13px!important;width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;color:#26122e!important;background:radial-gradient(circle at 34% 26%,#fffff6,color-mix(in srgb,var(--ng-accent) 60%,#fff) 46%,var(--ng-accent) 96%)!important;box-shadow:inset 1px 1px 3px #fff,0 0 20px color-mix(in srgb,var(--ng-accent) 55%,transparent),0 4px 10px -4px #1f0f18!important}
.controls .control.primary :is(ha-icon,svg){--mdc-icon-size:19px!important;width:19px!important;height:19px!important}
.shell > .volume-row{order:6;display:flex!important;align-items:center!important;gap:8px!important;padding:0!important;margin:0!important;min-height:0!important;background:none!important;border:0!important}
.volume-row input{flex:1!important;min-width:0}
.volume-row .volume-value{font-size:11px!important;color:var(--nga-soft)!important;flex:none;min-width:32px;text-align:right}
.volume-row > :is(ha-icon,svg){width:18px!important;height:18px!important;flex:none;color:var(--nga-soft);opacity:.85}
.volume-row button{width:34px!important;height:34px!important;min-width:34px!important;min-height:34px!important;border-radius:50%!important;padding:0!important;display:grid!important;place-items:center;background:#0a10279c!important;color:#fff!important;border:0!important;box-shadow:inset 0 0 0 1px var(--nga-ring)!important;flex:none}
.volume-row button :is(ha-icon,svg){--mdc-icon-size:16px!important;width:16px!important;height:16px!important}
`) + scope(`
[compact] .shell.shell{min-height:0!important;padding:10px 13px 9px!important;gap:4px!important}
[compact] .shell > .topline{grid-template-columns:24px minmax(0,1fr)!important;column-gap:7px!important;padding-right:44px!important}
[compact] .topline .brand-icon{width:24px!important;height:24px!important}
[compact] .topline .brand-icon :is(ha-icon,svg){--mdc-icon-size:14px!important;width:14px!important;height:14px!important}
[compact] .topline .eyebrow{display:none!important}
[compact] .topline .player-name{grid-column:2!important;grid-row:1!important;font-size:14px!important}
[compact] .topline .state-pill{grid-column:2!important;grid-row:2!important;font-size:12px!important}
[compact] .now-playing .track-title{font-size:18px!important}
[compact] .controls .control{width:34px!important;height:34px!important;min-width:34px!important;min-height:34px!important}

`),
    "temperature-humidity": scope(`
.orbit-tile{display:none!important}
.shell.shell{position:relative!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:space-between!important;gap:6px!important;padding:13px 15px 12px!important;min-height:160px!important;box-sizing:border-box}
.lc-art.lc-art{top:0!important;left:auto!important;bottom:0!important;right:0!important;width:54%!important;height:100%!important;aspect-ratio:auto!important;transform:none!important;mask-image:linear-gradient(to right,transparent 0,#000 36%)!important;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 36%)!important}
.shell > .topline{display:grid!important;grid-template-columns:30px minmax(0,1fr)!important;column-gap:9px!important;row-gap:1px!important;align-items:center!important;margin:0!important;padding:0!important;min-height:0!important}
.topline .brand{display:contents!important}
.topline .brand-icon{grid-column:1;grid-row:1;width:30px!important;height:30px!important;border-radius:50%!important;display:grid!important;place-items:center;background:#ffffff10!important;color:var(--ng-accent)!important;box-shadow:inset 0 0 0 1px #ffffff30!important}
.topline .brand-icon :is(ha-icon,svg){--mdc-icon-size:16px!important;width:16px!important;height:16px!important}
.topline .brand-copy{display:contents!important}
.topline .eyebrow{grid-column:2;grid-row:1;display:block!important;font-size:10.5px!important;font-weight:650!important;letter-spacing:.14em!important;text-transform:uppercase!important;color:#e9eeff!important;opacity:.74;line-height:1.3!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:0!important}
.topline .title{grid-column:1/-1;grid-row:2;margin:0!important;font-size:16px!important;font-weight:600!important;letter-spacing:-.01em!important;line-height:1.25!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.topline .live{grid-column:1/-1;grid-row:3;justify-self:start;display:inline-flex!important;align-items:center!important;gap:6px;background:none!important;border:0!important;padding:0!important;box-shadow:none!important;min-height:17px;font-size:12.5px!important;font-weight:550!important;color:var(--nga-soft)!important}
.topline .live-dot{width:7px!important;height:7px!important;border-radius:50%;background:var(--ng-accent)!important;box-shadow:0 0 12px var(--ng-accent),0 0 0 3px color-mix(in srgb,var(--ng-accent) 24%,transparent)!important;flex:none}
.shell > .metrics{order:2;display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:2px!important;margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important}
.metrics .metric{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:0!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important;min-height:0!important;min-width:0!important}
.metrics .metric::after,.metrics .metric::before{display:none!important;content:none!important}
.metric .metric-head{display:flex!important;margin:0!important;padding:0!important;min-height:0!important}
.metric .metric-label{font-size:9px!important;letter-spacing:.12em!important;text-transform:uppercase!important;color:var(--nga-soft)!important;opacity:.66;font-weight:650;line-height:1.3!important}
.metric .metric-badge{display:none!important}
.metrics .metric.temperature .metric-value{font-size:clamp(32px,12cqi,46px)!important;font-weight:450!important;line-height:1!important;display:inline-block!important;height:1.05em;text-shadow:none!important;letter-spacing:-.04em}
.metrics .metric.humidity{flex-direction:row!important;align-items:baseline!important;gap:8px!important}
.metrics .metric.humidity .metric-head{display:contents!important}
.metrics .metric.humidity .humidity-content{display:flex!important;align-items:baseline!important}
.metrics .metric.humidity .metric-value{font-size:20px!important;font-weight:500!important;line-height:1!important;display:inline-block!important;height:1.05em;text-shadow:none!important}
.metrics .temperature-scale,.metrics .humidity-ring{display:none!important}
.shell > .footer{display:none!important}
`) + scope(`
[compact] .shell.shell{min-height:0!important;padding:10px 13px 9px!important;gap:4px!important}
[compact] .shell > .topline{grid-template-columns:24px minmax(0,1fr)!important;column-gap:7px!important}
[compact] .topline .brand-icon{width:24px!important;height:24px!important}
[compact] .topline .brand-icon :is(ha-icon,svg){--mdc-icon-size:14px!important;width:14px!important;height:14px!important}
[compact] .topline .eyebrow{display:none!important}
[compact] .topline .title{grid-column:2!important;grid-row:1!important;font-size:14px!important}
[compact] .topline .live{grid-column:2!important;grid-row:2!important;font-size:12px!important}
[compact] .metrics .metric.temperature .metric-value{font-size:clamp(28px,10.6cqi,38px)!important}
`),
    "gauge": scope(`
.orbit-tile{display:none!important}
.shell.shell{position:relative!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:space-between!important;gap:4px!important;padding:13px 15px 12px!important;min-height:176px!important;box-sizing:border-box}
.lc-art.lc-art{top:0!important;left:auto!important;bottom:0!important;right:0!important;width:72%!important;height:100%!important;aspect-ratio:auto!important;transform:none!important;mask-image:linear-gradient(to right,transparent 0,#000 36%)!important;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 36%)!important}
.shell > .head{display:flex!important;align-items:center!important;gap:9px!important;margin:0!important;padding:0!important;min-height:0!important;background:none!important;border:0!important;box-shadow:none!important}
.head .info{display:flex!important;align-items:center!important;gap:9px!important;background:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important;text-align:left!important;flex:1;min-width:0;min-height:0!important;height:auto!important}
.head .orbit{width:30px!important;height:30px!important;min-width:30px!important;min-height:0!important;padding:0!important;box-sizing:border-box!important;border-radius:50%!important;display:grid!important;place-items:center;background:#ffffff10!important;color:var(--ng-accent)!important;box-shadow:inset 0 0 0 1px #ffffff30!important;flex:0 0 30px!important}
.head .orbit :is(ha-icon,svg){--mdc-icon-size:16px!important;width:16px!important;height:16px!important}
.head .copy{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:0!important;min-width:0!important}
.head .eyebrow{display:block!important;font-size:10.5px!important;font-weight:650!important;letter-spacing:.14em!important;text-transform:uppercase!important;color:#e9eeff!important;opacity:.74;line-height:1.3!important;margin:0!important}
.head .name{font-size:16px!important;font-weight:600!important;letter-spacing:-.01em!important;color:#f6faff!important;line-height:1.25!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.shell > .summary-reading{display:none!important}
.shell > .dial{order:2;display:flex!important;align-items:flex-end!important;margin:0!important;padding:0!important;min-height:0!important;height:auto!important;aspect-ratio:auto!important;background:none!important;border:0!important;box-shadow:none!important;position:static!important}
.dial > .gauge{display:none!important}
.dial .readout{position:static!important;display:flex!important;align-items:baseline!important;justify-content:flex-start!important;gap:6px!important;transform:none!important;inset:auto!important;width:auto!important;max-width:100%!important;margin:0!important;padding:0!important;background:none!important;border:0!important;text-align:left!important}
.dial .reading{font-size:clamp(34px,13cqi,52px)!important;font-weight:450!important;line-height:1!important;display:inline-block!important;height:1.05em;letter-spacing:-.04em;text-shadow:none!important}
.dial .unit{font-size:16px!important;font-weight:600!important;margin:0!important;color:#eef4ff!important}
.shell > .caption{order:3;font-size:12px!important;color:var(--nga-soft)!important;opacity:.86;margin:0!important;text-align:left!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.shell > .scale{order:4;display:flex!important;justify-content:space-between!important;gap:4px!important;margin:0!important;padding:3px 0 0!important;border-top:1px solid #ffffff2b!important;border-radius:0!important;background:none!important;box-shadow:none!important;font-size:11px!important;color:var(--nga-soft)!important;opacity:.85;line-height:1.3!important}
.shell > .status{order:5;font-size:11px!important;color:var(--nga-soft)!important;margin:0!important;min-height:0!important}
.shell > .status:empty{display:none!important}
.shell > .scale-hint{display:none!important}
`) + scope(`
[compact] .shell.shell{min-height:0!important;padding:10px 13px 9px!important;gap:3px!important}
[compact] .shell > .head{gap:7px!important}
[compact] .head .orbit{width:24px!important;height:24px!important}
[compact] .head .orbit :is(ha-icon,svg){--mdc-icon-size:14px!important;width:14px!important;height:14px!important}
[compact] .head .eyebrow{display:none!important}
[compact] .head .name{grid-column:2!important;grid-row:1!important;font-size:14px!important}
[compact] .dial .reading{font-size:clamp(28px,10.6cqi,38px)!important}
`),
    "nas": scope(`
.orbit-tile{display:none!important}
.shell.shell{position:relative!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:space-between!important;gap:8px!important;padding:13px 15px 12px!important;min-height:176px!important;box-sizing:border-box}
${sqArt}
.shell > .header{padding-right:52px!important}
.shell > .overview{order:2;display:flex!important;flex-direction:column!important;gap:2px!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important;max-width:64%!important}
.overview .storage{display:block!important;width:auto!important;height:auto!important;min-height:0!important;background:none!important;border:0!important;box-shadow:none!important;margin:0!important;padding:0!important}
.overview .storage::before,.overview .storage::after{display:none!important;content:none!important}
.overview .storage-core{display:flex!important;align-items:baseline!important;gap:6px!important;width:auto!important;height:auto!important;flex:none!important;background:none!important;border:0!important;box-shadow:none!important;width:auto!important;height:auto!important;min-height:0!important;padding:0!important;margin:0!important;border-radius:0!important}
.overview .storage-icon{display:none!important}
.overview .storage-value{font-size:clamp(34px,13cqi,52px)!important;font-weight:450!important;line-height:1!important;display:inline-block!important;height:1.05em;letter-spacing:-.04em;text-shadow:none!important}
.overview .storage-label{font-size:12px!important;color:var(--nga-soft)!important;opacity:.86}
.overview .overview-copy{display:flex!important;flex-direction:column!important;gap:2px!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important}
.overview .section-label{font-size:9px!important;letter-spacing:.12em!important;text-transform:uppercase!important;color:var(--nga-soft)!important;opacity:.66;font-weight:650}
.overview .capacity{font-size:12px!important;color:var(--nga-soft)!important;opacity:.9}
.overview .capacity-sub{display:none!important}
.overview .bar{height:4px!important;border-radius:99px!important;background:#ffffff2b!important;overflow:hidden;margin:2px 0 0!important;box-shadow:none!important}
.overview .bar-fill{background:var(--ng-accent)!important;height:100%!important;border-radius:99px!important}
.shell > .metrics{order:4;display:flex!important;gap:4px 16px!important;flex-wrap:wrap!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important}
.shell > .metrics .metric{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:1px!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important;min-height:0!important;min-width:0!important}
.shell > .metrics .metric::after,.shell > .metrics .metric::before{display:none!important}
.shell > .metrics .metric-head{font-size:9px!important;letter-spacing:.12em!important;text-transform:uppercase!important;color:var(--nga-soft)!important;opacity:.66;font-weight:650;line-height:1.3!important}
.shell > .metrics .metric-value{font-size:20px!important;font-weight:500!important;line-height:1!important;text-shadow:none!important}
.shell > .metrics .metric-unit{font-size:10px!important;margin-left:2px;font-weight:600}
.shell > .footer{order:5;margin:0!important;padding:0!important;font-size:11px!important;color:var(--nga-soft)!important;opacity:.72}
${ch}
`),
    "server": scope(`
.orbit-tile{display:none!important}
.shell.shell{position:relative!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:space-between!important;gap:8px!important;padding:13px 15px 12px!important;min-height:176px!important;box-sizing:border-box}
${sqArt}
.shell > .header{padding-right:52px!important}
.shell > .metrics{order:2;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px 14px!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important}
.shell > .metrics .metric{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:2px!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important;min-height:0!important;min-width:0!important}
.shell > .metrics .metric::after,.shell > .metrics .metric::before{display:none!important}
.shell > .metrics .metric-head{display:flex!important;margin:0!important;font-size:9px!important;letter-spacing:.12em!important;text-transform:uppercase!important;color:var(--nga-soft)!important;opacity:.66;font-weight:650;line-height:1.3!important}
.shell > .metrics .readout{display:flex!important;align-items:baseline!important;gap:4px!important;margin:0!important;padding:0!important;background:none!important;border:0!important}
.shell > .metrics .readout .gauge{display:none!important}
.shell > .metrics .metric-value{font-size:22px!important;font-weight:500!important;line-height:1!important;text-shadow:none!important}
.shell > .metrics .metric-unit{font-size:10px!important;margin-left:2px;font-weight:600}
.shell > .metrics .bar{display:none!important}
.shell > .footer{order:5;margin:0!important;padding:0!important;font-size:11px!important;color:var(--nga-soft)!important;opacity:.72}
${ch}
`),
    "speedtest": scope(`
.orbit-tile{display:none!important}
.shell.shell{position:relative!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:space-between!important;gap:8px!important;padding:13px 15px 12px!important;min-height:176px!important;box-sizing:border-box}
${sqArt}
.shell > .header{padding-right:52px!important}
.shell > .hero{order:2;display:flex!important;flex-direction:column!important;gap:0!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important;max-width:64%!important}
.hero .radar{display:none!important}
.hero .hero-copy{display:flex!important;flex-direction:column!important;gap:0!important}
.hero .hero-label{font-size:9px!important;letter-spacing:.12em!important;text-transform:uppercase!important;color:var(--nga-soft)!important;opacity:.66;font-weight:650;line-height:1.3!important}
.hero .hero-value{font-size:clamp(34px,13cqi,52px)!important;font-weight:450!important;line-height:1!important;display:inline-block!important;height:1.05em;letter-spacing:-.04em;text-shadow:none!important}
.hero .hero-unit{font-size:16px!important;font-weight:600!important;letter-spacing:-.02em}
.hero .hero-value[data-ng-value] .hero-unit{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important}
.hero .hero-sub{display:none!important}
.shell > .metrics{order:4;display:flex!important;gap:4px 16px!important;flex-wrap:wrap!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important}
.shell > .metrics .metric{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:1px!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important;min-height:0!important;min-width:0!important}
.shell > .metrics .metric::after,.shell > .metrics .metric::before{display:none!important}
.shell > .metrics .metric-head{font-size:9px!important;letter-spacing:.12em!important;text-transform:uppercase!important;color:var(--nga-soft)!important;opacity:.66;font-weight:650;line-height:1.3!important}
.shell > .metrics .metric-value{font-size:20px!important;font-weight:500!important;line-height:1!important;text-shadow:none!important}
.shell > .metrics .metric-unit{font-size:10px!important;margin-left:2px;font-weight:600}
${ch}
`),
    "pihole-control": scope(`
.orbit-tile{display:none!important}
.shell.shell{position:relative!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:space-between!important;gap:8px!important;padding:13px 15px 12px!important;min-height:176px!important;box-sizing:border-box}
${sqArt}
.shell > .header{padding-right:52px!important}
.shell > .metrics{order:2;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:6px 12px!important;max-width:66%!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important}
.shell > .metrics .metric{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:1px!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important;min-height:0!important;min-width:0!important}
.shell > .metrics .metric::after,.shell > .metrics .metric::before{display:none!important}
.shell > .metrics .metric-label :is(ha-icon,svg){display:none!important}
.shell > .metrics .metric-label{font-size:9px!important;letter-spacing:.1em!important;text-transform:uppercase!important;color:var(--nga-soft)!important;opacity:.66;font-weight:650;line-height:1.3!important;white-space:normal!important}
.shell > .metrics .metric-value{font-size:18px!important;font-weight:500!important;line-height:1.05!important;text-shadow:none!important;overflow-wrap:anywhere}
.shell > .panel{order:4;display:flex!important;flex-direction:column!important;gap:2px!important;max-width:66%!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important}
.panel .panel-head{display:flex!important;align-items:baseline!important;justify-content:flex-start!important;gap:8px!important;padding:0!important;margin:0!important;min-height:0!important}
.panel .panel-title{font-size:9px!important;letter-spacing:.12em!important;text-transform:uppercase!important;color:var(--nga-soft)!important;opacity:.66;font-weight:650}
.panel .switch-name{font-size:12px!important;color:var(--nga-soft)!important;opacity:.86}
.panel .switch-row{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;padding:0!important;margin:0!important;min-height:0!important}
.panel .switch-copy{display:flex!important;align-items:center!important;gap:6px!important;min-width:0!important}
.panel .switch-icon{display:none!important}
.panel .switch-row .switch-name{font-size:13px!important;color:#f2f6ff!important;opacity:.92;font-weight:550;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.panel .switch-row button.toggle{min-height:40px!important;height:40px!important;padding:0 18px!important;border-radius:99px!important;border:0!important;background:#0a10279c!important;color:#f4f7ff!important;font-size:12.5px!important;font-weight:600!important;box-shadow:inset 0 0 0 1px var(--nga-ring)!important;flex:none!important}
.panel .switch-row button.toggle::after{display:none!important;content:none!important}
${ch}
[compact] .shell > .metrics .metric-value{font-size:17px!important}
`),
    "unifi": scope(`
.orbit-tile{display:none!important}
.noise{display:none!important}
[frame]{position:relative!important;box-sizing:border-box!important;padding:13px 15px 12px!important;display:flex!important;flex-direction:column!important;justify-content:space-between!important;gap:8px!important;min-height:176px!important}
${sqArt}
[frame] > .header{display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;align-items:start!important;gap:8px!important;padding:0!important;margin:0!important}
[frame] > .header > div:first-child{display:flex;flex-direction:column;gap:1px;min-width:0}
[frame] > .header .eyebrow{display:block!important;font-size:10.5px!important;font-weight:650!important;letter-spacing:.14em!important;text-transform:uppercase!important;opacity:.74;color:#e9eeff!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.3!important}
[frame] > .header h2{margin:0!important;font-size:16px!important;font-weight:600!important;letter-spacing:-.01em!important;line-height:1.25!important}
[frame] > .header .subtitle{font-size:12px!important;color:var(--nga-soft)!important;opacity:.86;line-height:1.35!important}
[frame] > .header .live{display:inline-flex!important;align-items:center!important;gap:6px;background:none!important;border:0!important;padding:0!important;margin:2px 0 0!important;font-size:12.5px!important;font-weight:550!important;color:var(--nga-soft)!important;box-shadow:none!important;letter-spacing:0!important;text-transform:none!important}
[frame] > .header .live-dot{width:7px!important;height:7px!important;border-radius:50%;background:var(--nga-cold)!important;box-shadow:0 0 0 3px #ffffff14!important}
[frame] > .summary{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:6px 12px!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important;max-width:62%!important}
.summary .stat{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:1px!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important;min-height:0!important}
.summary .stat::after,.summary .stat::before{display:none!important}
.summary .stat-label{font-size:9px!important;letter-spacing:.12em!important;text-transform:uppercase!important;color:var(--nga-soft)!important;opacity:.66;font-weight:650;line-height:1.3!important}
.summary .stat-value{font-size:15px!important;font-weight:550!important;line-height:1.15!important;text-shadow:none!important;white-space:normal!important;overflow-wrap:anywhere}
.summary .stat:nth-child(3){grid-column:span 2!important}
.lc-art.lc-art{top:0!important;left:auto!important;bottom:0!important;right:0!important;width:46%!important;height:100%!important;aspect-ratio:auto!important;transform:none!important;opacity:.92;mask-image:linear-gradient(to right,transparent 0,#000 36%)!important;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 36%)!important}
.stage{display:flex!important;align-items:center!important;gap:8px!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important;min-height:0!important}
.stage .core{display:none!important}
.stage .node{display:inline-flex!important;align-items:center!important;gap:6px!important;min-height:32px!important;background:#ffffff0c!important;border:0!important;border-radius:99px!important;padding:0 10px!important;color:var(--nga-soft)!important;font-size:11px!important;box-shadow:inset 0 0 0 1px #ffffff1f!important;flex-wrap:wrap}
[frame] > .footer{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;padding:0!important;margin:0!important;font-size:11px!important;color:var(--nga-soft)!important;opacity:.75}
[frame] > .footer button{white-space:normal!important;text-align:right;background:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important;min-height:24px!important;font-size:10px!important;letter-spacing:.08em!important;text-transform:uppercase!important;font-weight:650!important;color:var(--nga-soft)!important}
[compact] [frame]{padding:10px 13px 9px!important;gap:5px!important;min-height:0!important}
[compact] [frame] > .header .eyebrow{display:none!important}
[compact] [frame] > .header h2{font-size:14px!important}
[compact] .summary .stat-value{font-size:15px!important}
`),
    "unifi-command-center": scope(`
.orbit-tile{display:none!important}
.lc-art.lc-art{top:0!important;left:auto!important;bottom:0!important;right:0!important;width:46%!important;height:100%!important;aspect-ratio:auto!important;transform:none!important;opacity:.8;mask-image:linear-gradient(to right,transparent 0,#000 40%)!important;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 40%)!important}
.cc-shell{display:flex!important;flex-direction:column!important;gap:10px!important}
.cc-header{display:flex!important;align-items:flex-start!important;justify-content:space-between!important;gap:10px!important;padding:0!important;margin:0!important}
.cc-brand{display:flex!important;align-items:center!important;gap:9px!important;min-width:0!important}
.cc-mark{width:30px!important;height:30px!important;border-radius:50%!important;display:grid!important;place-items:center;background:#ffffff10!important;color:var(--ng-accent)!important;box-shadow:inset 0 0 0 1px #ffffff30!important;font-size:16px!important;flex:none}
.cc-eyebrow{font-size:10.5px!important;font-weight:650!important;letter-spacing:.14em!important;text-transform:uppercase!important;opacity:.74;color:#e9eeff!important;line-height:1.3!important}
.cc-title{font-size:16px!important;font-weight:600!important;letter-spacing:-.01em!important;margin:0!important;line-height:1.25!important;color:#f6faff!important}
.cc-subtitle{font-size:12px!important;color:var(--nga-soft)!important;opacity:.86;margin:0!important}
.cc-status{display:inline-flex!important;align-items:center!important;gap:6px;font-size:12.5px!important;font-weight:550!important;color:var(--nga-soft)!important;margin-top:4px;flex:none}
.cc-status-dot{width:7px!important;height:7px!important;border-radius:50%;background:var(--nga-cold)!important;box-shadow:0 0 0 3px #ffffff14!important}
.cc-layout{display:flex!important;flex-direction:column!important;gap:8px!important}
.cc-rail,.cc-center,.cc-roster{display:flex!important;flex-direction:column!important;gap:6px!important;min-width:0!important}
.cc-label,.cc-section-title{font-size:9px!important;letter-spacing:.12em!important;text-transform:uppercase!important;color:var(--nga-soft)!important;opacity:.66;font-weight:650;margin:0!important}
.cc-health{display:none!important}
.cc-stats{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important}
.cc-stat{display:flex!important;flex-direction:column!important;gap:1px!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important;min-height:0!important}
.cc-stat::after,.cc-stat::before{display:none!important}
.cc-stat-label{font-size:9px!important;letter-spacing:.12em!important;text-transform:uppercase!important;color:var(--nga-soft)!important;opacity:.66;font-weight:650}
.cc-stat-value{font-size:16px!important;font-weight:550!important;line-height:1.15!important;text-shadow:none!important}
.cc-rail-card,.cc-topology,.cc-roster-list{background:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important;border-radius:0!important}
.cc-traffic-row{display:flex!important;align-items:center!important;gap:8px!important;font-size:11px!important;color:var(--nga-soft)!important}
.cc-bar{height:3px!important;flex:1!important;border-radius:99px!important;background:#ffffff2b!important;overflow:hidden!important}
.cc-bar span{background:var(--ng-accent)!important}
.cc-traffic-row strong{font-size:11px!important;font-weight:600!important;color:#f2f6ff!important;min-width:0}
.cc-footer{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;font-size:11px!important;color:var(--nga-soft)!important;opacity:.75;padding:0!important;margin:0!important}
.cc-footer button{background:none!important;border:0!important;box-shadow:none!important;padding:0!important;min-height:24px!important;font-size:10px!important;letter-spacing:.08em!important;text-transform:uppercase!important;font-weight:650!important;color:var(--nga-soft)!important}
.cc-center .cc-section-head{display:flex!important;justify-content:space-between!important;align-items:baseline!important;gap:8px!important}
.cc-topology{display:flex!important;flex-direction:column!important;gap:6px!important;align-items:stretch!important}
.cc-core{display:none!important}
.cc-node{display:flex!important;align-items:center!important;gap:8px!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important;min-height:44px!important}
.cc-roster-row{display:flex!important;align-items:center!important;gap:8px!important;padding:0!important;margin:0!important;background:none!important;border:0!important;box-shadow:none!important;min-height:36px!important;font-size:12px!important;color:var(--nga-soft)!important}
`) + scope(`
[compact] .cc-title{font-size:14px!important}
[compact] .cc-eyebrow{display:none!important}
[compact] .cc-stats{grid-template-columns:repeat(2,minmax(0,1fr))!important}
`),
  },
};
Object.assign(atelier.per, extra);
