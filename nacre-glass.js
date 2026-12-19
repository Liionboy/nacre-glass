/* Nacre Glass 0.1.2 · MIT · Liionboy. No runtime dependencies. */
(() => {
  const types = {
    weather: ["weather", "Weather", "Meteo", "peach"],
    room: ["sensor", "Room", "Cameră", "mint"],
    light: ["light", "Light", "Lumină", "honey"],
    climate: ["climate", "Climate", "Climatizare", "ice"],
    media: ["media_player", "Media", "Media", "rose"],
    energy: ["sensor", "Energy", "Energie", "mint"],
    gauge: ["sensor", "Gauge", "Indicator", "ice"],
    switch: ["switch", "Switch", "Întrerupător", "lilac"],
  };
  const colors = {
    peach: "#ffb994",
    mint: "#71f4d0",
    honey: "#ffda86",
    ice: "#83d9ff",
    rose: "#ffa4cd",
    lilac: "#c6aeff",
  };
  const paths = {
    weather:
      "M7 10a6 6 0 1 1 10 5 M16 20H6a4 4 0 1 1 1-7.9 5 5 0 0 1 9.5 2 3 3 0 1 1-.5 5.9Z",
    room: "M3 11 12 3l9 8v8a2 2 0 0 1-2 2h-5v-7h-4v7H5a2 2 0 0 1-2-2Z",
    light: "M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 21h4",
    climate: "M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0ZM12 10v8M19 6h2m-2 4h1",
    media:
      "M9 17V5l12-3v14M9 9l12-3M9 17a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0M21 15a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0",
    energy: "M14 2 4 14h7l-1 8 10-13h-7Z",
    gauge: "M3 18a10 10 0 1 1 18 0M12 14l5-5M6 13h1m1-5 1 1m3-3v1m5 6h1",
    switch: "M7 3v5M17 3v5M5 8h14v4a7 7 0 0 1-14 0ZM12 19v3",
    power: "M12 2v10M6 5a9 9 0 1 0 12 0",
    play: "M7 4v16l13-8Z",
    pause: "M8 5v14M16 5v14",
    arrow: "M6 18 18 6M7 6h11v11",
  };
  const icon = (name) =>
    `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="${name === "pause" ? 3 : 1.75}" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[name]}"/></svg>`;
  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  const svg = (box, body) =>
    `<svg class="art" aria-hidden="true" viewBox="${box}" preserveAspectRatio="xMaxYMid meet">${body}</svg>`;
  const grad = (id, from, to, end = 1) =>
    `<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}" stop-opacity="${end}"/></linearGradient>`;
  // Static artwork. Only data attributes, text and scalar CSS variables change on state updates.
  function landscape() {
    return `<svg class="art" viewBox="0 0 600 220" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
    <defs><radialGradient id="sky"><stop stop-color="var(--sun)" stop-opacity=".99"/><stop offset=".44" stop-color="var(--haze)" stop-opacity=".67"/><stop offset="1" stop-color="#7166db" stop-opacity="0"/></radialGradient>
    ${grad("disc", "#fffdeb", "var(--sun)")}${grad("sea", "var(--haze)", "#232845", 0.15)}
    <mask id="phase"><rect width="600" height="220" fill="white"/><circle class="eclipse" cx="469" cy="61" r="37" fill="black"/></mask></defs>
    <ellipse cx="448" cy="139" rx="327" ry="211" fill="url(#sky)"/>
    ${repeat(44, (i) => `<circle cx="${(i * 137) % 600}" cy="${(i * 37) % 120}" r="${i % 5 === 0 ? 1 : 0.55}" fill="white" opacity=".65"/>`)}
    <circle cx="446" cy="81" r="39" fill="url(#disc)" mask="url(#phase)"/>
    <g fill="none" stroke="#fff5eb" opacity=".29" stroke-width=".65">${repeat(3, (i) => `<circle cx="446" cy="81" r="${49 + i * 9}"/>`)}</g>
    <path d="M0 68 Q105 58 206 103T349 114L380 105Q400 101 441 121T560 84L600 69V161H0Z" fill="#795b99" opacity=".64"/>
    <path d="M0 83 Q116 54 204 101T309 113Q336 102 380 122T489 120T600 90V155H0Z" fill="#554780" opacity=".81"/>
    <path d="M0 103Q110 72 234 125Q298 146 341 132T457 144Q500 137 541 114L600 92V165H0Z" fill="#393663"/>
    <path d="M0 146H600V220H0Z" fill="url(#sea)"/>
    ${repeat(25, (i) => `<path d="M${446 - ((i * 17) % 32) - 6} ${147 + i * 2.9}h${10 + ((i * 19) % 46)}" stroke="#ffedd7" stroke-linecap="round" opacity="${0.82 - i * 0.03}"/>`)}
    ${repeat(18, (i) => `<path d="M${235 + ((i * 43) % 360)} ${149 + ((i * 23) % 70)}h${25 + ((i * 27) % 62)}" stroke="#faf1ff" opacity=".2" stroke-width=".65"/>`)}
    <path d="M0 107Q120 97 231 140T358 167L281 180 401 220H0ZM600 99Q565 118 538 144L494 163 574 169 516 182 460 190 418 220H600Z" fill="#1d2143"/>
    <g stroke="#eedaff" opacity=".22" fill="none">${repeat(12, (i) => `<path d="M${508 + i * 8} 166Q${562 + i * 8} 125 620 ${96 + i * 7}" stroke-width=".55"/>`)}</g>
  </svg>`;
  }
  function art(k) {
    if (k === "weather") return landscape();
    if (k === "room")
      return svg(
        "0 0 200 170",
        `${grad("wall", "currentColor", "currentColor", 0)}
    <g fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.5">
    <path d="M44 145H202M64 143V27H183V143" opacity=".27"/><path d="M108 28V62M92 75Q108 47 124 75Z"/><circle cx="108" cy="78" r="3" fill="currentColor"/>
    <path d="M93 76H123L150 129H63Z" stroke="none" fill="url(#wall)" opacity=".35"/>
    <path d="M143 50h26v35h-26zM147 78l7-9 5 6 6-4"/><circle cx="161" cy="60" r="3"/>
    <path d="M75 122v-10q0-12 12-12h58q12 0 12 12v10m-40-21v19M74 140v4m84-4v4M83 130v-5q0-5 6-5h55q6 0 6 5v5"/>
    <path d="M69 139v-16a7 7 0 0 1 14 0v7h67v-7a7 7 0 0 1 14 0v16Z" fill="currentColor" fill-opacity=".2"/>
    <path d="M45 145l-3-21h17l-3 21M51 124Q48 107 34 107Q34 118 51 119Q67 116 64 101Q53 106 51 116Q53 96 45 90Q39 102 51 113"/></g>`,
      );
    if (k === "light")
      return svg(
        "0 0 180 180",
        `${grad("beam", "currentColor", "currentColor", 0)}<path d="M86 89H146L185 174H35Z" fill="url(#beam)" opacity="var(--level)"/>
    <g stroke="currentColor" fill="none"><path d="M116 0V47M108 51q8-11 16 0M76 88q40-83 80 0Z" stroke-width="2"/>
    ${repeat(11, (i) => `<path d="M${81 + 7 * i} 88Q${98 + 3.6 * i} 12 ${151 - 7 * i} 88" opacity=".35"/>`)}
    <ellipse cx="116" cy="89" rx="40" ry="5" fill="currentColor" fill-opacity="var(--level)"/></g>`,
      );
    if (k === "media")
      return svg(
        "0 0 180 180",
        `<defs><linearGradient id="vinyl" x2="1" y2=".8"><stop stop-color="#18132d"/><stop offset=".33" stop-color="currentColor" stop-opacity=".65"/><stop offset=".5" stop-color="#190e29"/><stop offset=".8" stop-color="currentColor" stop-opacity=".35"/><stop offset="1" stop-color="#151328"/></linearGradient></defs><circle cx="110" cy="100" r="74" fill="url(#vinyl)"/>
    ${repeat(23, (i) => `<circle cx="110" cy="100" r="${30 + i * 2}" fill="none" stroke="currentColor" opacity="${i % 4 === 0 ? 0.35 : 0.18}" stroke-width=".8"/>`)}
    <circle cx="110" cy="100" r="25" fill="currentColor"/><circle cx="110" cy="100" r="5" fill="#201935"/>`,
      );
    if (k === "energy")
      return svg(
        "0 0 300 180",
        `<g fill="none" stroke="currentColor" stroke-width=".9">${repeat(34, (i) => `<path d="M0 ${142 + i} C131 ${220 - i * 2} 135 ${-70 + i * 5} 211 ${90 + i} S300 ${140 - i * 5} 345 ${10 + i}" opacity="${0.24 + i * 0.013}"/>`)}</g>`,
      );
    if (k === "switch")
      return svg(
        "0 0 180 180",
        `<g fill="none" stroke="currentColor">${repeat(10, (i) => `<rect x="${81 - i * 4}" y="${52 - i * 4}" width="${54 + i * 8}" height="${84 + i * 8}" rx="${27 + i * 4}" opacity="${0.9 - i * 0.092}"/>`)}<circle class="knob" cx="108" cy="79" r="18" fill="currentColor"/></g>`,
      );
    return svg(
      "0 0 180 180",
      `<g transform="translate(105 99)" stroke="currentColor" stroke-linecap="round">${repeat(51, (i) => `<path d="M0 -61V${i % 5 === 0 ? -49 : -55}" transform="rotate(${i * 5.4 - 135})" stroke-width="${i % 5 === 0 ? 2.5 : 1.2}" opacity=".76"/>`)}
    ${k === "gauge" ? '<path class="arc" d="M-30 30 A42.4264 42.4264 0 1 1 30 30" pathLength="100" fill="none" stroke-width="6"/>' : repeat(8, (i) => `<path d="M0 0 Q-16 -23 0 -35 Q16 -23 0 0Z" transform="rotate(${45 * i})" fill="currentColor" fill-opacity=".14"/>`)}</g>`,
    );
  }
  // Liquid: one centerline per mark, with the same six optical layers as study A.
  const marks = {
    0: "M23 7 C11 7 7 16 7 28V37C7 50 12 57 23 57S39 50 39 37V28C39 15 34 7 23 7Z",
    1: "M7 17L22 7V57",
    2: "M8 18C10 10 16 7 24 7C34 7 39 12 39 20C39 36 7 32 7 56H40",
    3: "M9 10Q16 6 24 7C43 8 42 31 22 31C44 30 45 56 24 57Q14 58 7 51",
    4: "M25 7L7 36Q5 40 11 40H42M33 25V57",
    5: "M37 8H12L9 30C19 24 40 23 40 42C40 58 18 62 8 52",
    6: "M31 7C17 8 7 22 7 40C7 64 40 62 40 41C40 22 9 23 7 40",
    7: "M7 8H39L16 57",
    8: "M23 31C4 31 4 7 23 7S42 31 23 31C1 31 1 57 23 57S45 31 23 31Z",
    9: "M15 57C30 54 39 42 39 24C39 0 6 2 6 23C6 42 37 41 39 24",
    ",": "M9 51L7 59",
    ".": "M8 55v.1",
    "-": "M7 34H24",
    "+": "M7 34H25M16 25V43",
  };
  const measured = new Set(["room", "weather", "climate", "energy", "gauge"]);
  const face = `<svg class="digits" aria-hidden="true" preserveAspectRatio="xMinYMid meet" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <defs><linearGradient id="liquid" x2=".32" y2="1"><stop stop-color="#fff"/><stop offset=".26" stop-color="var(--a)"/><stop offset=".47" stop-color="#f1ffff"/><stop offset=".7" stop-color="var(--a)"/><stop offset="1" stop-color="var(--a)"/></linearGradient>
    <linearGradient id="shade" x2=".1" y2="1"><stop stop-color="#092953" stop-opacity=".04"/><stop offset=".32" stop-color="#082543" stop-opacity=".34"/><stop offset=".59" stop-color="#112352" stop-opacity=".05"/><stop offset="1" stop-color="#14345a" stop-opacity=".38"/></linearGradient>
    <linearGradient id="shine" x2=".2" y2="1"><stop stop-color="white"/><stop offset=".32" stop-color="#fff" stop-opacity=".12"/><stop offset=".55" stop-color="#fff" stop-opacity=".8"/><stop offset=".87" stop-color="#fff" stop-opacity=".03"/><stop offset="1" stop-color="#fff" stop-opacity=".8"/></linearGradient></defs><g></g></svg>`;
  const layers = [
    ["#041228", 15, 0, 2, 0.48],
    ["url(#liquid)", 14.4, 0, 0, 1],
    ["url(#shade)", 11, 0.4, 0.7, 1],
    ["url(#shine)", 4.4, -2.4, -2.2, 0.89],
    ["white", 1.45, -3.3, -4.7, 0.72],
    ["var(--a)", 1.8, 2.4, 4, 0.83],
  ];
  function makeDigit(group) {
    const digit = document.createElementNS(group.namespaceURI, "g");
    for (const [color, width, x, y, opacity] of layers) {
      const path = document.createElementNS(group.namespaceURI, "path");
      path.setAttribute("stroke", color);
      path.setAttribute("stroke-width", width);
      path.setAttribute("transform", `translate(${x} ${y})`);
      path.setAttribute("opacity", opacity);
      digit.append(path);
    }
    return group.appendChild(digit);
  }
  function drawNumber(frame, value, unit) {
    const node = frame.querySelector(".value"),
      svg = node.querySelector(".digits");
    const useFace =
      /^[+-]?\d+(?:[.,]\d+)?$/.test(value) &&
      value.length <= 7 &&
      unit.length <= 5;
    node.toggleAttribute("data-liquid", useFace);
    node.toggleAttribute("data-long", !!value && value !== "—" && !useFace);
    frame.toggleAttribute("data-reading", useFace);
    if (!useFace || svg.dataset.reading === value) return;
    const group = svg.querySelector("g");
    let x = 2;
    for (let i = 0; i < value.length; i++) {
      const ch = value[i],
        separator = ch === "," || ch === ".";
      const digit = group.children[i] || makeDigit(group);
      digit.setAttribute("transform", `translate(${x} 3)`);
      if (digit.dataset.mark !== ch) {
        digit.dataset.mark = ch;
        // A straight minus or decimal point has a zero-area gradient box.
        digit.children[1].setAttribute(
          "stroke",
          ch === "-" || ch === "." ? "var(--a)" : "url(#liquid)",
        );
        for (const path of digit.children) path.setAttribute("d", marks[ch]);
      }
      x += separator
        ? 18
        : ch === "1"
          ? 32
          : ch === "-" || ch === "+"
            ? 34
            : 51;
    }
    while (group.childElementCount > value.length)
      group.lastElementChild.remove();
    svg.setAttribute("viewBox", `0 0 ${x} 72`);
    svg.style.width = `${x / 72}em`;
    svg.dataset.reading = value;
  }
  const css = `
:host{display:block;min-width:0;max-width:100%;height:100%;container-type:inline-size}
*{box-sizing:border-box}[hidden]{display:none!important}
ha-card{--a:#c6aeff;--ink:#13162c;--fog:61%;--sun:#ffbf78;--haze:#f58d91;--level:.7;--glass:color-mix(in srgb,var(--ink) var(--fog),transparent);position:relative;display:block;isolation:isolate;color:#fff;overflow:hidden;height:100%;min-height:196px;border-radius:26px;border:1px solid #fff3;border-top-color:#ffffff61;border-left-color:#ffffff40;background:radial-gradient(ellipse at 92% 14%,color-mix(in srgb,var(--a) 18%,transparent),transparent 72%),linear-gradient(140deg,#ffffff10,transparent 55%,#ffffff06),var(--glass);box-shadow:0 12px 26px -12px #0706216e,inset 0 1px 1px #fff2,inset 0 -1px 2px #fff1;-webkit-backdrop-filter:blur(22px) saturate(145%);backdrop-filter:blur(22px) saturate(145%);font:500 14px/1.3 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif}
ha-card::after{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(116deg,#ffffff40,transparent 30%,transparent 68%,color-mix(in srgb,var(--a) 41%,transparent));padding:1px;mask:linear-gradient(white 0 0) content-box,linear-gradient(white 0 0);mask-composite:exclude}
ha-card[data-finish=pearl]{--fog:83%}ha-card[data-finish=solid]{--fog:100%;backdrop-filter:none;-webkit-backdrop-filter:none}
ha-card[data-muted]{--a:#c7cfdf!important;--level:0!important}ha-card[data-muted] .art{opacity:.34;filter:grayscale(1)}
.art{position:absolute;height:100%;width:100%;right:0;top:0;pointer-events:none;color:var(--a);opacity:.88;z-index:-2}
[data-type=weather] .art{right:0;mask-image:linear-gradient(90deg,transparent 3%,#0004 27%,black 65%)}
.eclipse{display:none}[data-sky=night]{--sun:#fff6cd;--haze:#7c94d9}[data-sky=night] .eclipse{display:block}[data-sky=cloud]{--sun:#e6eeff;--haze:#8092c6}
[data-type=energy] .art{right:0;mask-image:linear-gradient(90deg,transparent 5%,black 70%)}
[data-type=media] .art{top:18%;right:-8%;opacity:.78}
[data-type=climate] .art,[data-type=gauge] .art,[data-type=switch] .art{height:81%;top:18%;right:2%}
[data-type=room] .art{height:83%;top:14%;right:1%}
[data-type=light] .art{right:10%;color:var(--lamp,var(--a))}
[data-type=switch][data-muted] .knob{transform:translateY(30px)}
.arc{stroke-dasharray:var(--fill,0) 100}.arc:not([data-valid]){display:none}
button{font:inherit;color:inherit;cursor:pointer;background:none;padding:0;border:0;text-align:start;-webkit-tap-highlight-color:transparent}
button:focus-visible{outline:2px solid white;outline-offset:-4px}button:disabled{cursor:default}
.info{display:flex;flex-direction:column;align-items:flex-start;width:100%;min-height:194px;height:100%;padding:20px 21px 22px;gap:6px;border-radius:inherit;background:linear-gradient(90deg,#0d11252e,transparent 85%)}
.top{display:flex;gap:10px;align-items:center;width:calc(100% - 44px);margin-bottom:auto;min-height:36px}
.badge{flex:none;color:var(--a);width:36px;height:36px;display:grid;place-items:center;background:color-mix(in srgb,var(--a) 13%,#13152c55);border-radius:13px;border:1px solid color-mix(in srgb,var(--a) 30%,transparent);box-shadow:inset 0 1px 0 #fff2}
svg:not(.art){width:21px;height:21px}.name,.value,.detail{max-width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;text-shadow:0 1px 8px #10142b80}
.name{font-size:15px;font-weight:600;letter-spacing:-.02em}.value{display:block;font-weight:450;font-size:clamp(30px,12cqi,43px);line-height:1.13;letter-spacing:-.045em;max-width:76%;font-variant-numeric:tabular-nums}
.value small{font-size:.54em;letter-spacing:-.02em;margin-left:.16em;color:#ffffffda}.detail{font-size:14px;color:#eff2ff;font-weight:450;line-height:20px;min-height:20px}
[data-type=weather] .value{font-size:clamp(43px,11cqi,64px)}[data-type=weather] .detail{font-size:15px}
[data-type=media] .value,.value[data-text]{font-size:clamp(23px,8cqi,29px);font-weight:550;letter-spacing:-.025em}
.action,.arrow{position:absolute;top:15px;right:16px;width:44px;height:44px;display:grid;place-items:center;border-radius:50%}
.arrow{pointer-events:none;color:#f7f6ffe0}.arrow svg{width:18px}
.action{border:1px solid #fff3;background:#1519349e;color:white;box-shadow:inset 0 1px 2px #fff2}
.action:not(:disabled):active{transform:scale(.94)}.action:disabled{opacity:.6}
[data-active] .action{color:#151526;background:var(--a);box-shadow:0 0 24px color-mix(in srgb,var(--a) 35%,transparent),inset 0 1px 1px #fffa}
.status:not(:empty){position:absolute;inset:auto 10px 8px;padding:5px 8px;border-radius:10px;background:#111429fa;font-size:12px;line-height:16px;pointer-events:none;text-align:center}
@container (max-width:269px){ha-card{border-radius:21px;min-height:174px}.info{min-height:172px;padding:13px 14px 16px;gap:4px}.badge{width:30px;height:30px;border-radius:10px}.top{gap:7px;width:100%;flex-wrap:wrap;align-items:flex-start}.name{width:100%;font-size:14px}.action,.arrow{top:6px;right:7px}.badge svg{width:18px;height:18px}.detail{font-size:12px}.value{max-width:100%;font-size:29px}.art{width:80%;right:-12%;top:-2%;opacity:.71;mask-image:linear-gradient(180deg,black 45%,transparent 88%)}[data-type=weather] .art{width:100%;top:0;opacity:.62}[data-type=media] .art{right:-19%;top:0}[data-type=weather] .detail{font-size:12px}[data-type=weather] .value{font-size:36px}}
@container (max-width:269px){
[data-type=climate] .art,[data-type=gauge] .art,[data-type=switch] .art,[data-type=room] .art{top:18%;height:72%;right:-9%;mask-image:linear-gradient(180deg,transparent 4%,black 26%,black 51%,transparent 84%)}
[data-type=light] .art{top:4%;right:-4%;mask-image:linear-gradient(180deg,transparent 0%,black 34%,black 54%,transparent 85%)}
[data-type=media] .art{top:15%;right:-17%;mask-image:linear-gradient(180deg,black 32%,#0004 61%,transparent 85%)}
}
@container (max-width:269px){
[data-type=climate] .art,[data-type=gauge] .art,[data-type=switch] .art{right:-2%;height:62%;top:24%;mask-image:none}
[data-type=room] .art{right:-5%;width:70%;top:14%;mask-image:linear-gradient(90deg,transparent 11%,black 42%)}
[data-type=media] .art{mask-image:linear-gradient(180deg,black 28%,#0002 53%,transparent 80%)}
}
@container (min-width:270px) and (max-width:310px){[data-type=room] .art,[data-type=light] .art{mask-image:linear-gradient(90deg,transparent 30%,black 68%)}[data-type=light] .art{right:6%}}
@container (max-width:320px){[data-type=weather] .art{mask-image:linear-gradient(90deg,transparent,black 93%)}}
.digits{display:none}
ha-card .value[data-liquid]{display:flex;align-items:flex-start;max-width:100%;gap:5px;direction:ltr;overflow:visible;font-size:clamp(27.2px,15.6cqi,45.6px);margin:0 0 5px -1px}
.value[data-liquid] .num{display:none}
.value[data-liquid] svg.digits{display:block;height:1em;min-width:0;filter:drop-shadow(0 1px 6px color-mix(in srgb,var(--a) 26%,transparent))}
.value[data-liquid] small{margin:3px 0 0;flex:none;color:#ecffff;font-weight:600;font-size:clamp(14px,5.6cqi,16px);line-height:1.2;letter-spacing:-.04em}
.value[data-liquid] small:empty{display:none}
ha-card .value[data-long]{max-width:100%;font-size:clamp(19px,8cqi,31px);white-space:normal;overflow-wrap:anywhere;letter-spacing:-.02em}
[data-reading] .detail{display:flex;gap:6px;align-items:center;font-size:13px;font-weight:500;letter-spacing:.01em;color:#e3e8fa}
.detail .label{min-width:0;overflow:hidden;text-overflow:ellipsis}
.detail .metric{color:color-mix(in srgb,var(--a) 74%,white);font-weight:650;font-size:1.06em;letter-spacing:0;font-variant-numeric:tabular-nums}
.detail .metric:not(:empty){display:flex;align-items:center;gap:4px;flex:none;max-width:100%;white-space:normal;overflow-wrap:anywhere}
.detail .metric svg{width:15px;height:15px;flex:none}
@container (min-width:270px) and (max-width:320px){
[data-type=room][data-reading] .art{height:60%;top:4%;right:2%;width:43%;mask-image:none}
[data-type=room][data-reading] .arrow{display:none}
}
@container (max-width:269px){
ha-card .value[data-liquid]{font-size:clamp(24px,18.4cqi,38.4px);gap:4px}
ha-card .value[data-liquid] small{font-size:14px}
[data-reading] .detail{font-size:12px;gap:5px}
[data-type=room][data-reading] .art,[data-type=gauge][data-reading] .art,[data-type=climate][data-reading] .art{height:46%;top:3%;right:0;width:54%}
[data-type=room][data-reading] .art{mask-image:none;right:3%}
ha-card:is([data-type=room],[data-type=climate],[data-type=gauge])[data-reading] .arrow{display:none}
ha-card:is([data-type=room],[data-type=climate],[data-type=gauge])[data-reading] .top{max-width:58%}
}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){ha-card[data-finish]{--fog:95%}}
@media (prefers-reduced-transparency:reduce),(prefers-contrast:more){ha-card[data-finish]{--fog:100%;backdrop-filter:none;-webkit-backdrop-filter:none}.art{opacity:.44}}
`;
  const numeric = (v) =>
    (typeof v === "number" ||
      (typeof v === "string" &&
        /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(v.trim()))) &&
    Number.isFinite(+v)
      ? +v
      : null;
  const valid = (e) =>
    e &&
    typeof e.state === "string" &&
    !["unknown", "unavailable", ""].includes(e.state);
  const canAct = (k) => ["switch", "media", "light"].includes(k);
  function schema(k) {
    const entity = (name, domain, required = false) => ({
      name,
      required,
      selector: { entity: { filter: { domain } } },
    });
    const select = (name, options) => ({
      name,
      selector: { select: { options, mode: "dropdown" } },
      default: options[0],
    });
    const fields = [
      entity("entity", types[k][0], true),
      { name: "name", selector: { text: {} } },
    ];
    if (k === "room") fields.push(entity("humidity_entity", "sensor"));
    if (k === "energy") fields.push(entity("secondary_entity", "sensor"));
    if (k === "gauge")
      for (const [name, value] of [
        ["min", 0],
        ["max", 100],
      ])
        fields.push({
          name,
          default: value,
          selector: { number: { mode: "box", step: "any" } },
        });
    fields.push(
      select("tint", ["auto", ...Object.keys(colors)]),
      select("finish", ["frost", "pearl", "solid"]),
    );
    if (canAct(k))
      fields.push({
        name: "read_only",
        selector: { boolean: {} },
        default: false,
      });
    return {
      schema: fields,
      computeLabel: ({ name }) =>
        ({
          entity: "Entity",
          name: "Display name",
          humidity_entity: "Humidity sensor",
          secondary_entity: "Second reading",
          min: "Scale minimum",
          max: "Scale maximum",
          tint: "Glass tint",
          finish: "Glass finish",
          read_only: "Hide direct control",
        })[name],
    };
  }
  function config(k, c) {
    if (!c || typeof c !== "object" || Array.isArray(c))
      throw Error("Expected a Nacre card configuration");
    const out = {};
    for (const field of schema(k).schema) {
      const key = field.name,
        v = c[key] ?? field.default ?? "",
        type = field.selector;
      if (
        type.entity &&
        (typeof v !== "string" ||
          (v &&
            !new RegExp(`^${type.entity.filter.domain}\\.[a-z0-9_]+$`).test(v)))
      )
        throw Error(`Choose a ${type.entity.filter.domain} for ${key}`);
      if (
        (type.text && typeof v !== "string") ||
        (type.select && !type.select.options.includes(v)) ||
        (type.boolean && typeof v !== "boolean") ||
        (type.number && !Number.isFinite(v))
      )
        throw Error(`Invalid ${key}`);
      out[key] = v;
    }
    if (k === "gauge" && out.max <= out.min)
      throw Error("Maximum must exceed minimum");
    return out;
  }
  function command(k, e, h) {
    if (
      !valid(e) ||
      h?.connected === false ||
      h?.connection?.connected === false ||
      typeof h?.callService !== "function"
    )
      return;
    const domain = types[k][0];
    let service, expected;
    if (k === "media") {
      const flags = e.attributes?.supported_features || 0;
      if (e.state === "playing" && flags & 1) {
        service = "media_pause";
        expected = "paused";
      }
      if (["paused", "idle"].includes(e.state) && flags & 16384) {
        service = "media_play";
        expected = "playing";
      }
    } else if (
      ["light", "switch"].includes(k) &&
      ["on", "off"].includes(e.state)
    ) {
      expected = e.state === "on" ? "off" : "on";
      service = "turn_" + expected;
    }
    if (service && h.services?.[domain]?.[service])
      return { domain, service, expected };
  }
  function define(k) {
    const tag = "nacre-" + k + "-card";
    if (customElements.get(tag)) return;
    class Nacre extends HTMLElement {
      static getStubConfig() {
        return { entity: "" };
      }
      static getConfigForm() {
        return schema(k);
      }
      getCardSize() {
        return 4;
      }
      getGridOptions() {
        return { columns: k === "weather" ? 12 : 6, min_columns: 6 };
      }
      constructor() {
        super();
        const root = this.attachShadow({ mode: "open" });
        root.innerHTML = `<style>${css}</style><ha-card data-type="${k}">${art(k)}
      <button class="info" type="button"><span class="top"><span class="badge">${icon(k)}</span><span class="name"></span></span>
      <span class="value"><span class="num"></span>${measured.has(k) ? face : ""}<small></small></span><span class="detail"><span class="label"></span><span class="metric"></span></span></button>
      <span class="arrow">${icon("arrow")}</span><button type="button" class="action" hidden></button><span class="status" role="status"></span></ha-card>`;
        this.$ = (s) => root.querySelector(s);
        this.frame = this.$("ha-card");
        this.action = this.$(".action");
        this.info = this.$(".info");
        this.info.onclick = () => {
          if (this.h?.states?.[this.c?.entity])
            this.dispatchEvent(
              new CustomEvent("hass-more-info", {
                detail: { entityId: this.c.entity },
                bubbles: true,
                composed: true,
              }),
            );
        };
        this.action.onclick = () => this.send();
      }
      setConfig(input) {
        const c = config(k, input);
        if (c.entity !== this.c?.entity) this.reset();
        this.c = c;
        this.frame.dataset.finish = c.finish;
        this.frame.style.setProperty(
          "--a",
          colors[c.tint === "auto" ? types[k][3] : c.tint],
        );
        this.draw();
      }
      set hass(h) {
        const c = this.c,
          prev = this.h;
        this.h = h;
        if (
          !prev ||
          !c ||
          [c.entity, c.humidity_entity, c.secondary_entity].some(
            (id) => id && prev.states?.[id] !== h?.states?.[id],
          ) ||
          prev.services !== h?.services ||
          prev.locale !== h?.locale ||
          prev.language !== h?.language ||
          prev.config !== h?.config ||
          this.offline !== this.isOffline()
        )
          this.draw();
      }
      connectedCallback() {
        this.draw();
      }
      disconnectedCallback() {
        this.reset();
      }
      isOffline() {
        return (
          this.h?.connected === false || this.h?.connection?.connected === false
        );
      }
      reset() {
        clearTimeout(this.timer);
        this.job = null;
        this.$(".status").textContent = "";
      }
      finish(job, msg) {
        if (job !== this.job) return;
        this.reset();
        this.$(".status").textContent = msg;
        this.timer = setTimeout(() => {
          this.$(".status").textContent = "";
        }, 4000);
        this.draw();
      }
      async send() {
        if (!this.isConnected || this.job || !this.c || this.c.read_only)
          return;
        const entity_id = this.c.entity,
          job = command(k, this.h?.states?.[entity_id], this.h);
        if (!job) return;
        this.reset();
        this.job = job;
        this.$(".status").textContent = this.ro ? "Se trimite…" : "Sending…";
        this.draw();
        this.timer = setTimeout(
          () =>
            this.finish(
              job,
              this.ro ? "Stare neconfirmată" : "State unconfirmed",
            ),
          15000,
        );
        try {
          await this.h.callService(job.domain, job.service, { entity_id });
          if (this.job !== job) return;
          job.sent = true;
          this.$(".status").textContent = this.ro
            ? "Aștept confirmarea…"
            : "Waiting for state…";
          this.draw();
        } catch {
          this.finish(job, this.ro ? "Comandă eșuată" : "Command failed");
        }
      }
      draw() {
        const c = this.c,
          h = this.h;
        if (!c) return;
        const e = h?.states?.[c.entity],
          a = e?.attributes || {},
          s = e?.state,
          f = this.frame;
        this.ro = (h?.locale?.language || h?.language || "").startsWith("ro");
        const t = (en, ro) => (this.ro ? ro : en);
        this.offline = this.isOffline();
        const ok = valid(e) && !this.offline;
        if (this.job?.sent && ok && s === this.job.expected) {
          this.finish(this.job, t("Confirmed", "Confirmat"));
          return;
        }
        const title =
          c.name || a.friendly_name || c.entity || t(types[k][1], types[k][2]);
        const state = (obj) => {
          try {
            return h.formatEntityState?.(obj) || obj.state;
          } catch {
            return obj.state;
          }
        };
        const fmt = (n) =>
          numeric(n) === null ? "—" : String(n).replace(".", t(".", ","));
        const reading = (id) => {
          const obj = h?.states?.[id];
          return valid(obj) ? state(obj) : "—";
        };
        const temp = h?.config?.unit_system?.temperature || "";
        let value = "—",
          unit = "",
          detail = "",
          metric = "",
          label = null,
          text = false;
        const active = ok && ["on", "playing"].includes(s);
        f.toggleAttribute(
          "data-muted",
          !ok || (["light", "switch"].includes(k) && s === "off"),
        );
        f.toggleAttribute("data-active", active);
        if (!ok) {
          detail = !c.entity
            ? t("Choose an entity", "Alege o entitate")
            : this.offline
              ? t("Offline", "Deconectat")
              : !e
                ? t("Entity not found", "Entitate lipsă")
                : state(e);
          f.style.removeProperty("--lamp");
          f.removeAttribute("data-sky");
          this.$(".arc")?.removeAttribute("data-valid");
        } else if (k === "weather") {
          f.dataset.sky =
            s === "clear-night"
              ? "night"
              : ["sunny", "partlycloudy"].includes(s)
                ? "day"
                : "cloud";
          value = fmt(a.temperature);
          unit = value === "—" ? "" : a.temperature_unit || temp;
          if (numeric(a.humidity) !== null) {
            label = state(e);
            metric = fmt(a.humidity) + "%";
          }
          detail = [
            state(e),
            numeric(a.humidity) !== null
              ? fmt(a.humidity) + "% " + t("humidity", "umiditate")
              : "",
          ]
            .filter(Boolean)
            .join("  ·  ");
        } else if (k === "climate") {
          value = fmt(a.current_temperature);
          unit = value === "—" ? "" : temp;
          const target =
            numeric(a.temperature) !== null
              ? fmt(a.temperature)
              : numeric(a.target_temp_low) !== null &&
                  numeric(a.target_temp_high) !== null
                ? fmt(a.target_temp_low) + "–" + fmt(a.target_temp_high)
                : "";
          detail =
            state(e) +
            (target && s !== "off"
              ? "  ·  " + t("Set to ", "Setat la ") + target + temp
              : "");
          if (target && s !== "off") {
            label = state(e);
            metric = target + temp;
          }
        } else if (k === "media") {
          value = a.media_title || state(e);
          text = true;
          detail = [a.media_artist, a.media_title ? state(e) : a.source]
            .filter(Boolean)
            .join("  ·  ");
        } else if (k === "light" || k === "switch") {
          const b = numeric(a.brightness),
            rgb = a.rgb_color;
          const hasBrightness =
            k === "light" && active && b !== null && b >= 0 && b <= 255;
          value = hasBrightness ? Math.round((b / 255) * 100) : state(e);
          unit = hasBrightness ? "%" : "";
          text = !hasBrightness;
          detail = hasBrightness
            ? state(e) + "  ·  " + t("Brightness", "Luminozitate")
            : k === "switch"
              ? t("Switch", "Întrerupător")
              : t("Light", "Lumină");
          f.style.setProperty(
            "--level",
            hasBrightness ? String(0.14 + (0.8 * b) / 255) : ".72",
          );
          if (
            k === "light" &&
            active &&
            Array.isArray(rgb) &&
            rgb.length === 3 &&
            rgb.every((x) => Number.isInteger(x) && x >= 0 && x <= 255)
          )
            f.style.setProperty("--lamp", `rgb(${rgb.join(",")})`);
          else f.style.removeProperty("--lamp");
        } else {
          text = numeric(s) === null;
          value = text ? state(e) : fmt(s);
          unit = text ? "" : a.unit_of_measurement || "";
          if (k === "room")
            detail = c.humidity_entity
              ? t("Humidity ", "Umiditate ") + reading(c.humidity_entity)
              : t("Room sensor", "Senzor cameră");
          if (k === "room" && c.humidity_entity) {
            label = t("Humidity", "Umiditate");
            metric = reading(c.humidity_entity);
          }
          if (k === "energy")
            detail = c.secondary_entity
              ? reading(c.secondary_entity) +
                " · " +
                (h.states?.[c.secondary_entity]?.attributes?.friendly_name ||
                  t("Second sensor", "Al doilea senzor"))
              : t("Current reading", "Valoare curentă");
          if (k === "energy" && c.secondary_entity) {
            label =
              h.states?.[c.secondary_entity]?.attributes?.friendly_name ||
              t("Second sensor", "Al doilea senzor");
            metric = reading(c.secondary_entity);
          }
          if (k === "gauge") {
            this.$(".arc").toggleAttribute("data-valid", !text);
            f.style.setProperty(
              "--fill",
              String(
                text
                  ? 0
                  : Math.min(
                      100,
                      Math.max(0, (100 * (+s - c.min)) / (c.max - c.min)),
                    ),
              ),
            );
            detail = fmt(c.min) + " – " + fmt(c.max) + " " + unit;
          }
        }
        this.info.disabled = !e;
        if (measured.has(k)) {
          drawNumber(f, text ? "" : String(value), String(unit));
          if (!f.hasAttribute("data-reading")) {
            label = null;
            metric = "";
          }
        }
        for (const [sel, v] of [
          [".name", title],
          [".num", value],
          ["small", unit],
          [".label", label ?? detail],
        ]) {
          const node = this.$(sel);
          if (node.textContent !== String(v)) node.textContent = String(v);
        }
        this.$(".value").toggleAttribute("data-text", text);
        const secondary = this.$(".metric");
        if (secondary.textContent !== String(metric)) {
          secondary.replaceChildren();
          if (metric) {
            const symbol =
              k === "weather" || k === "room"
                ? "M12 2C10 6 5 10 5 15a7 7 0 0 0 14 0C19 10 14 6 12 2ZM9 15q0 3 3 3"
                : k === "climate"
                  ? "M3 12h17m-6-6 6 6-6 6"
                  : paths.energy;
            secondary.innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${symbol}"/></svg>`;
            secondary.append(String(metric));
          }
        }
        this.info.title = [title, value + unit, detail].join(" · ");
        this.info.setAttribute(
          "aria-label",
          this.info.title + " · " + t("More info", "Detalii"),
        );
        const job = !c.read_only && canAct(k) && command(k, e, h);
        this.action.hidden = !job;
        this.action.disabled = !job || !!this.job;
        this.$(".arrow").hidden = !!job || !e;
        if (job) {
          const glyph = k === "media" ? (active ? "pause" : "play") : "power";
          if (this.action.dataset.icon !== glyph) {
            this.action.dataset.icon = glyph;
            this.action.innerHTML = icon(glyph);
          }
          this.action.setAttribute(
            "aria-label",
            {
              turn_on: t("Turn on", "Pornește"),
              turn_off: t("Turn off", "Oprește"),
              media_play: t("Play", "Redă"),
              media_pause: t("Pause", "Pauză"),
            }[job.service] +
              " · " +
              title,
          );
        }
      }
    }
    customElements.define(tag, Nacre);
    (window.customCards ??= []).push({
      type: tag,
      name: "Nacre Glass · " + types[k][1],
      description: "Frosted glass · " + types[k][0],
      preview: true,
    });
  }
  Object.keys(types).forEach(define);
})();
