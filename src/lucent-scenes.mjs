export const n = (count, fn) =>
  Array.from({ length: count }, (_, i) => fn(i)).join("");
let seed = 514;
export const rand = () =>
  (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
const stops = (s) =>
  s
    .split(" ")
    .map((v, i, a) => {
      const [col, alpha = 1, pos = i / (a.length - 1)] = v.split("/");
      return `<stop offset="${pos}" stop-color="#${col}" stop-opacity="${alpha}"/>`;
    })
    .join("");
export const l = (id, colors, x = 0, y = 1) =>
  `<linearGradient id="${id}" x2="${x}" y2="${y}">${stops(colors)}</linearGradient>`;
export const r = (id, colors, x = 0.5, y = 0.5, r = 0.5) =>
  `<radialGradient id="${id}" cx="${x}" cy="${y}" r="${r}">${stops(colors)}</radialGradient>`;
export const path = (d, c, more = "") =>
  `<path d="${d}" fill="${c[0] === "#" || c === "none" ? c : `url(#${c})`}" ${more}/>`;
export const line = (d, c, w = 1, o = 1) =>
  `<path fill="none" d="${d}" stroke="${c}" stroke-width="${w}" opacity="${o}" stroke-linecap="round"/>`;
export const el = (x, y, a, b, c, more = "") =>
  `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="url(#${c})" ${more}/>`;
export const stars = (count, x, y, w, h) =>
  n(
    count,
    () =>
      `<circle cx="${x + rand() * w}" cy="${y + rand() * h}" r="${0.2 + rand() * 0.65}" fill="white" opacity="${0.25 + rand() * 0.75}"/>`,
  );
export const scene = (cls, defs, body) =>
  `<svg aria-hidden="true" class="scene ${cls}" viewBox="0 0 440 260" preserveAspectRatio="none"><defs>${defs}</defs>${body}</svg>`;
const windowD = "M221 190V100a78 78 0 01156 0v90Z";
const leaves = n(17, (i) => {
  const x = [
      357, 378, 396, 406, 361, 353, 429, 431, 378, 392, 401, 419, 409, 384, 394,
      415, 362,
    ][i],
    y = 38 + i * 5 + rand() * 13;
  return `<g transform="translate(${x} ${y})">${line(`M${393 - x} ${182 - y} Q${390 - x} 17 0 0`, "#201833", 1.25)}<g transform="rotate(${x < 389 ? -47 - (i % 4) * 10 : 38 + (i % 5) * 11})">${path("M0 10 Q-15 0 0 -21 Q17 1 0 10", "leaf")}${line("M0 9Q-2 0 0 -16", "#ffcec5", 0.5, 0.4)}</g></g>`;
});
export const room = scene(
  "interior",
  [
    l("wall", "27233d 493852 886276 51354c", 1, 0.15),
    l("arch", "ffc49b 926490 462d50 312844", 1, 0),
    l("evening", "393c86 846aae e290ae ffbe8d f9d197 804563"),
    l("floor", "714257 36243e 221f39"),
    l("leaf", "fdbe98 8f515f 55334c 231a32 171731", 1, 0.36),
    l("shadeRoom", "27213b 312541/.93 29203c/.56 2e1f39/0", 1, 0),
    l("sofa", "ffc298 e58785 9b4e62 602f4c 2f223a", 0.1, 1),
    l("seat", "ffd097 fd957d a6505e 7b415b 3f2a45", 0.06, 1),
    l("cush", "ffdfb8 db8f80 a65e67 6c3e55", 0.93, 0.32),
    l("cush2", "b490a6 655274 402d4c 1a1933", 1, 0.6),
    l("wood", "d9a87e 9a6553 573846 2c2033", 0.2, 1),
    l("tile", "e9f4ff bcd0df 8095ab 4a5a72", 0.3, 1),
    l("water", "e2fdff 86e6f5 3aaacb 1a5f88", 0.4, 1),
    l("screen", "2a3760 1b2440 0d1528", 1, 0.4),
    l("counter", "f5e0cc cba98b 8e6a58 5b4247", 0.5, 1),
    r("ember", "fffede ffd183/.8 ff864b/.26 ff7a4c/0"),
    r("bulb", "ffffff ffffee ffd584 ec855d", 0.5, 0.8, 0.82),
    r("shadow", "110e24 110e24/.6 110e24/0"),
    `<clipPath id="aperture"><path d="${windowD}"/></clipPath>`,
  ].join(""),
  `
 <rect width="440" height="260" fill="url(#wall)"/><rect y="195" width="440" height="65" fill="url(#floor)"/>
 ${path("M210 190V100a90 90 0 01180 0v90Z", "arch", 'stroke="#fabeaa" stroke-width=".8"')}
 <g clip-path="url(#aperture)"><rect width="400" height="190" fill="url(#evening)"/>${stars(62, 228, 22, 148, 80)}
 ${el(299, 128, 64, 59, "ember")}${path("M211 122L241 102L256 109L286 95L317 116L354 97L385 111V191H211Z", "#a86789")}
 ${path("M212 135Q255 142 300 119T387 110V190H212Z", "#805376")}
 ${n(20, (i) => {
   const h = rand() * 30;
   return `<rect x="${220 + i * 8}" width="9" y="${143 - h}" height="49" fill="#58426a"/>${line(`M${222 + i * 8} ${148 - h}v2`, "#ffb979", 1.2)}`;
 })}
 ${line("M307 20V180M218 97H378M258 31V180M355 36V180", "#412d54", 2.4, 0.86)}${line("M305 20V180M218 99H378", "#ffc7a6", 0.8, 0.72)}</g>
 <g class="pendant">${line("M231 0V60", "#36223e", 1.7)}${el(231, 79, 80, 83, "ember")}${el(231, 77, 18, 18, "bulb")}${path("M225 59h12l1 3h-14Z", "#7c4346")}</g>
 ${leaves}
 <g class="interior-scene" data-room="living">
 ${el(320, 218, 156, 22, "shadow")}${line("M248 199l-3 19M382 195l3 23", "#2b1d30", 5)}
 ${path("M231 191V161Q231 132 260 132L361 130Q388 131 388 161V193Z", "sofa", 'stroke="#ffbc9e" stroke-width="1"')}
 ${path("M241 185Q225 134 255 134L304 133Q316 133 316 147V184Z", "sofa")}${line("M316 145l1 34", "#55283d", 1, 0.48)}
 ${path("M246 174Q300 169 377 173L390 193H232Z", "seat")}${path("M232 183Q307 179 387 183V204Q302 210 232 205Z", "seat")}
 ${path("M255 146Q268 151 286 141Q281 155 291 172Q274 171 258 177Q261 159 255 146Z", "cush")}${path("M325 141Q347 149 364 146Q356 160 356 178Q341 170 320 173Q330 161 325 141Z", "cush2")}
 ${path("M219 194V171C219 151 249 151 249 173L251 206Q218 213 219 194Z", "seat")}${path("M370 207V172C371 149 404 149 404 173V192Q405 211 370 207Z", "seat")}
 ${line("M233 182Q292 179 372 182", "#ffa48e", 1, 0.67)}${el(296, 238, 70, 10, "shadow")}${path("M255 211h83l-12 26h-57Z", "cush2")}${el(296, 211, 53, 8, "cush", 'stroke="#ffc79e" stroke-width="1"')}
 ${path("M282 196Q274 203 282 209H292Q300 203 292 196Z", "bulb")}${line("M287 199l-6-14M287 199l7-16", "#413047", 1.1)}
 <rect width="266" height="260" fill="url(#shadeRoom)"/></g>
 <g class="interior-scene" data-room="bedroom">
 ${el(300, 240, 140, 12, "shadow")}
 ${path("M140 104h270v92H140Z", "cush2")}${path("M140 152h270v44H140Z", "seat")}
 ${path("M140 142q135 -18 270 0v14H140Z", "cush")}
 ${path("M156 112h120q10 0 10 10v34H156Z", "sofa")}${path("M292 112h120q10 0 10 10v34H292Z", "sofa")}
 ${line("M156 158q60 -7 120 0M292 158q60 -7 120 0", "#ffd8b0", 1, 0.6)}${line("M140 196h270", "#5a3350", 1, 0.5)}
 ${path("M96 158h44v54H96Z", "cush2")}${path("M96 154h44v10H96Z", "seat")}
 ${el(118, 148, 16, 11, "bulb")}${path("M108 158h20l6 -14h-32Z", "cush")}${line("M118 130v18", "#4a3450", 2)}
 ${path("M352 60h52v42h-52Z", "cush2")}${path("M358 66h40v30h-40Z", "evening")}${path("M362 90l10 -12 8 8 6 -6 8 10Z", "#5d4460")}
 <rect width="266" height="260" fill="url(#shadeRoom)"/></g>
 <g class="interior-scene" data-room="kitchen">
 ${el(310, 238, 120, 12, "shadow")}
 ${path("M188 150h180v14H188Z", "counter")}${path("M188 164h180v6H188Z", "cush2")}${line("M188 150h180", "#fff2dc", 1.4)}
 ${path("M204 170h26v64h-26ZM262 170h26v64h-26Z", "cush2")}
 ${path("M196 108h74v34h-74Z", "cush2")}${path("M202 114h28v22h-28ZM236 114h28v22h-28Z", "evening")}
 ${path("M290 98h96v16H290Z", "counter")}${path("M296 114h20v-8h20v8h20v-8h20v8", "cush2")}
 ${n(5, (i) => `<circle cx="${302 + i * 18}" cy="92" r="${4 + (i % 2)}" fill="url(#bulb)"/>`)}
 ${el(330, 186, 56, 26, "seat")}${path("M274 186h112v12H274Z", "cush2")}${line("M286 198v34M374 198v34", "#3a2a3e", 5)}
 ${path("M300 166q30 -14 60 0v6h-60Z", "cush")}${el(330, 160, 20, 8, "bulb")}
 <rect width="266" height="260" fill="url(#shadeRoom)"/></g>
 <g class="interior-scene" data-room="bathroom">
 ${el(320, 240, 130, 12, "shadow")}
 <rect x="150" y="176" width="270" height="62" rx="16" fill="url(#tile)"/><rect x="158" y="186" width="254" height="42" rx="12" fill="url(#water)"/>
 ${line("M166 200q60 8 120 0t118 2", "#e8ffff", 2, 0.7)}${line("M176 214q70 6 130 -1t100 3", "#7fd6ea", 1.4, 0.8)}
 ${path("M386 176h18v-24h-10v18", "none", 'stroke="#f3ffff" stroke-width="3" fill="none"')}
 ${path("M96 118h62v90H96Z", "cush2")}${el(127, 160, 36, 46, "tile")}${line("M100 140h54M100 180h54", "#a8c6d8", 1, 0.6)}
 ${path("M84 212h86v22H84Z", "counter")}${el(127, 210, 30, 8, "water")}
 ${el(230, 96, 46, 54, "ember")}${path("M210 88q20 -18 40 0v10h-40Z", "bulb")}
 ${path("M346 210h30v30h-30Z", "cush2")}${path("M352 210q8 -26 18 0Z", "leaf")}
 <rect width="266" height="260" fill="url(#shadeRoom)"/></g>
 <g class="interior-scene" data-room="office">
 ${el(310, 240, 130, 14, "shadow")}
 ${path("M168 186h216v12H168Z", "wood")}${path("M180 198h10v40h-10ZM362 198h10v40h-10Z", "cush2")}
 ${path("M232 130h96v58h-96Z", "cush2")}${path("M238 136h84v46h-84Z", "screen")}
 ${path("M244 146h50v4h-50ZM244 156h62v4h-62ZM244 166h40v4h-40Z", "#7fd6ff")}
 ${path("M276 188h14v6h-14Z", "cush2")}
 ${path("M300 210h56v10h-56Z", "cush2")}${path("M312 220h32v14h-32Z", "cush2")}${line("M316 234l-8 18M340 234l8 18", "#3a2a3e", 4)}
 ${path("M110 168h52v66h-52Z", "cush2")}${n(3, (i) => `<rect x="${118}" y="${176 + i * 20}" width="36" height="12" fill="url(#cush)"/>`)}
 ${el(182, 176, 10, 8, "bulb")}${line("M182 150v26", "#4a3450", 2)}
 <rect width="266" height="260" fill="url(#shadeRoom)"/></g>
 <g class="interior-scene" data-room="hallway">
 ${el(300, 240, 140, 12, "shadow")}
 ${path("M212 60h130v190H212Z", "cush2")}${path("M222 70h110v180H222Z", "wood")}
 ${path("M226 74h102v172H226Z", "evening")}${line("M277 74v172M226 160h102", "#4a3450", 3)}
 ${el(326, 160, 4, 8, "bulb")}
 ${path("M120 130h44v6h-44Z", "cush2")}${n(3, (i) => `${path(`M${128 + i * 16} 136v30`, "#c9a488", 4)}${path(`M${126 + i * 16} 156h10`, "cush")}`)}
 ${path("M112 178h60v60h-60Z", "cush2")}${path("M118 184h48v48h-48Z", "evening")}${path("M122 226l16 -20 12 12 10 -10 6 18Z", "#5d4460")}
 ${path("M352 196h54v56h-54Z", "cush2")}${path("M360 204h38v6h-38Z", "cush")}${path("M360 216h38v6h-38Z", "cush")}
 ${path("M370 110h18v40h-18Z", "bulb")}${line("M379 72v38", "#4a3450", 2)}${el(379, 150, 30, 10, "ember")}
 <rect width="266" height="260" fill="url(#shadeRoom)"/></g>
 <g class="interior-scene" data-room="utility">
 ${el(310, 240, 130, 12, "shadow")}
 ${path("M150 96h120v148H150Z", "cush2")}${n(6, (i) => `${path(`M160 ${104 + i * 24}h100v18H160Z`, "screen")}${n(4, (j) => `<circle cx="${168 + j * 8}" cy="${113 + i * 24}" r="1.6" fill="#7fd6ff"/>`)}`)}
 ${path("M296 140h74v104h-74Z", "cush2")}${el(333, 190, 26, 40, "water")}${line("M333 150v104", "#a8c6d8", 2, 0.6)}
 ${path("M300 118h66v18h-66Z", "counter")}${path("M310 108h10v10h-10ZM330 108h10v10h-10ZM350 108h10v10h-10Z", "bulb")}
 ${path("M380 60v210", "cush2")}${path("M376 90h10v30h-10ZM376 140h10v30h-10Z", "cush")}
 ${path("M118 120h44v120h-44Z", "cush2")}${path("M126 128h28v100h-28Z", "screen")}${n(4, (i) => `${line(`M130 ${140 + i * 20}h20`, "#7fd6ff", 2)}`)}
 <rect width="266" height="260" fill="url(#shadeRoom)"/></g>
 <g class="interior-scene" data-room="outside">
 <rect width="440" height="260" fill="url(#evening)"/>${stars(95, 0, 0, 440, 130)}
 ${path("M0 170Q90 120 180 160T360 150T460 168V260H0Z", "#2c2a4c")}${path("M0 196Q120 160 240 190T460 186V260H0Z", "#1d1c36")}
 ${el(348, 66, 46, 46, "ember")}${`<circle cx="348" cy="66" r="24" fill="#ffe6b8"/>`}
 ${path("M196 150L246 118 296 150V250H196Z", "#3a3050")}${path("M188 152L246 112 304 152Z", "cush2")}
 ${path("M214 172h26v30h-26ZM260 172h26v30h-26Z", "bulb", 'opacity=".85"')}
 ${n(4, (i) => `<g transform="translate(${20 + i * 130} 210)">${path("M0 40V10", "#1a1830", 5)}${el(0, 6, 26, 26, "leaf")}</g>`)}
 ${path("M0 222h440", "#17162c", 6)}${n(24, (i) => `${path(`M${i * 20} 222v22`, "#17162c", 3)}`)}
 </g>`,
);
function ridge(y, amp, offset, col) {
  let d = "M-5 260";
  for (let i = -5; i < 450; i += 3) {
    const v =
      y +
      amp *
        (Math.sin(i / 41 + offset) * 0.45 +
          Math.sin(i / 17 + offset) * 0.22 +
          Math.cos(i / 73 + offset) * 0.35 +
          rand() * 0.1);
    d += `L${i} ${v.toFixed(1)}`;
  }
  return path(d + "V260Z", col);
}
const pine = (x, y, h, c) =>
  `<g transform="translate(${x} ${y}) scale(${h / 100})">${path("M-3 0L-2-12L-18-9L-8-27L-16-23L-6-44L-12-40L-5-61L-8-58L0-100L7-59L4-62L11-39L5-43L15-22L8-26L18-10L2-13L3 0Z", c)}</g>`;
export const sky = scene(
  "vista",
  [
    l("sky", "395390 8f84be f4a59e ffc081 ffc885"),
    l("lake", "e3a8a4 988dc1 3c5289 253254"),
    l("haze", "122747/.9 242c52/.62 272549/0", 1, 0.1),
    r("corona", "fffbd4 ffd181/.74 ffa56d/.25 ff827c/0"),
    l("disc", "fffef4 ffe9a5 ffc058"),
    l("hill", "916e9e d28b95"),
    l("close", "2c416e 162541"),
    l("shore", "2c4368/0 162844/.88 0f1d36"),
  ].join(""),
  `
 <rect width="440" height="155" fill="url(#sky)"/>${stars(76, 0, 0, 440, 66)}
 <g class="moon">${el(312, 68, 64, 64, "mist")}${path("M322 24A36 36 0 1 0 347 84A44 44 0 0 1 322 24Z", "#ffffff")}</g>
 <g class="snow">${stars(165, 165, 10, 270, 178)}</g>
 <g class="sunny">${el(302, 93, 123, 123, "corona")}${el(302, 93, 36, 36, "disc")}</g>
 <g class="clouds"><defs>${l("cloudglass", "fffcff e0eafd/.82 8c9ecd/.56")}${r("mist", "ffffff/.74 eeeeff/0")}</defs>
 ${el(308, 81, 104, 52, "mist")}${path("M265 107C222 107 239 64 265 71C268 31 324 29 335 64C377 51 388 107 349 107Z", "cloudglass", 'stroke="#ffffff" stroke-width="1.3"')}
 ${path("M327 113C295 113 305 84 328 86C339 59 374 68 375 89C399 83 399 113 380 113Z", "cloudglass", 'stroke="#ffffff" stroke-width="1"')}
 </g>
 ${n(5, (i) => path(`M${200 + i * 11} ${53 + i * 4}q15 -3 23 -2t${55 - i * 5} -4Q297 ${52 + i * 4} ${200 + i * 11} ${53 + i * 4}`, "#ffefe6", 'opacity=".31"'))}
 ${ridge(113, 28, 2.4, "hill")}${ridge(129, 22, 4, "#805f8c")}${ridge(145, 20, 0.6, "#535381")}
 <rect y="151" width="440" height="109" fill="url(#lake)"/>
 ${n(85, () => {
   const y = 152 + rand() * 53;
   return line(
     `M${292 + (rand() - 0.5) * (y - 129) * 1.8} ${y}h${rand() * 19}`,
     "#ffeabd",
     0.5 + rand(),
     rand() * 0.88,
   );
 })}
 ${path("M0 81L90 126Q164 159 259 162L0 166Z", "close")}${path("M440 100Q382 147 335 152L440 154Z", "#354373")}
 ${n(52, (i) => pine(351 + i * 2, 153 - i * 0.66, rand() * 22 + 3 + i * 0.3, "#354373"))}
 ${n(60, (i) => pine(2 * i, 146 + i * 0.33, rand() * 39 + 55 - i * 1.1, "#24365b"))}
 ${path("M0 130Q60 179 221 180L0 196Z", "#24365b")}
 ${n(28, (i) => pine(364 + i * 3, 188 - i * 0.74, rand() * 43 + i * 1.3, "#192a48"))}
 ${path("M440 150L350 187H440Z", "#192a48")}
 <rect width="325" height="260" fill="url(#haze)"/><rect y="151" width="440" height="109" fill="url(#shore)"/>
 <g class="rainfall">${n(75, (i) => line(`M${200 + rand() * 240} ${rand() * 188}l-4 9`, "white", 1, rand() * 0.63))}</g>`,
);
const hood = "M236 147C236 8 420 8 420 147Q419 170 328 171Q236 169 236 147Z";
export const lamp = scene(
  "chime",
  [
    r("lightfog", "ffdeb0 ffaa61/.68 ff843e/.23 ff903c/0"),
    l("socket", "412433 c89775 fffad9 d69969 713a24 2d1f24", 1, 0),
    r(
      "bell",
      "fffad6/1/0 ffd78a/.73/.36 ffba7d/.51/.71 ffdfc3/.49/.9 fff8d8/.9/1",
      0.51,
      0.7,
      0.61,
    ),
    r("fire", "ffffff fffff8 fff8ce ffc466 ffa25d/.15", 0.5, 0.43, 0.57),
    r("inner", "fff8cd/.85 ffa74d/.76 ffaf55/.5 9c5028/.3"),
    l("cord", "2a1c24 dbb185 291c23", 1, 0),
    l("lit", "fffbec/0 fff7df/.83 fff7c8/.16 fffdda/.56 ffffff/.82"),
    l("glint", "ffffff/0 ffffff/.8 fffadf/.18 ffffff/0"),
    l("pool", "ffcc73/.3 ffbc6d/0"),
  ].join(""),
  `
 <g class="source">${el(327, 124, 224, 220, "lightfog")}${el(325, 174, 144, 135, "lightfog", 'opacity=".62"')}</g>
 <rect x="326" y="0" width="4" height="42" fill="url(#cord)"/><rect x="312" y="34" width="32" height="38" rx="8" fill="url(#socket)"/>
 ${el(328, 146, 92, 24, "inner", 'stroke="#ffe7b9" stroke-width="2"')}
 ${path("M309 58L311 97Q328 108 345 97L347 58Z", "socket")}
 ${el(328, 125, 36, 36, "fire")}${path(hood, "bell", 'stroke="#fff4cc" stroke-width="1.7"')}
 ${n(39, (i) => {
   const t = Math.sin(((i - 19) / 19) * 1.56),
     v = Math.sqrt(1 - t * t);
   return `<g>${line(`M${328 + t * 4} 43C${328 + t * 57} 45 ${328 + t * 92} 82 ${328 + t * 92} 147q0 ${14 * v} ${-t * 3} ${22 * v}`, "#854420", 2.2 * v + 0.5, 0.2)}${line(`M${329 + t * 4} 43C${329 + t * 57} 45 ${330 + t * 92} 82 ${330 + t * 92} 147q0 ${14 * v} ${-t * 3} ${22 * v}`, "url(#lit)", 1.8 * v + 0.45, 0.86)}</g>`;
 })}
 ${el(328, 147, 90, 22, "inner", 'stroke="#ffedbb" stroke-width="1.8"')}${el(328, 146, 82, 18, "fire", 'opacity=".72"')}
 <g class="source">${el(328, 137, 68, 62, "lightfog")}${el(328, 135, 31, 29, "fire")}</g>
 ${path("M243 136Q247 57 312 47Q265 70 262 141Z", "glint")}${path("M372 60Q407 78 414 137H407Q401 85 372 60", "glint")}
 ${line("M237 151C251 174 405 177 419 149", "#fff7cc", 2.4)}${line("M247 152Q273 164 322 164", "#fffff0", 1.3)}`,
);
export const power = scene(
  "tide",
  [
    r("plasma", "85fff9/.8 29e5d6/.46 04b8be/.16 06b8da/0"),
    r(
      "glass",
      "13354c/0/0 0c3648/.14/.62 4cb5c6/.28/.81 b1ffff/.62/.96 ffffff/.91/1",
    ),
    l("rim", "ffffff a8dff8/.48 54d2e4/.27 94f3ed/.66 ffffff", 0.55, 1),
    l("water", "abfff7/.98 1eebd9/.78 00aab6/.72 3064c0/.54 7faefa/.77"),
    l("wave", "8bfffd/.8 38a4ce/.48 2756a8/.48 86f0ff/.86"),
    l("crest", "d5fffa/.9 c3ffff/.2 47ffe8/.73 aaffff/.45 ffffff/.86", 1, 0),
    l("flash", "ffffff/.95 e6ffff/.32 eaffff/0", 0.26, 0.8),
    r("edge", "102339/0/0 092949/0/.7 0c235c/.31/.92 02ffff/.4/1"),
    r("halo", "c3ffff/.85 46e5ea/.68 3693d4/.16 03bbbb/0"),
    '<clipPath id="inside"><circle cx="313" cy="122" r="91"/></clipPath>',
  ].join(""),
  `
 ${el(317, 130, 175, 169, "plasma", 'opacity=".58"')}${el(313, 226, 108, 14, "halo", 'opacity=".72"')}${el(313, 222, 70, 6, "halo")}
 ${el(313, 122, 95, 95, "glass", 'stroke="url(#rim)" stroke-width="2"')}
 <g clip-path="url(#inside)"><g id="surface" transform="translate(0 96)">
 ${path("M202 5 Q239 -23 298 -7T420 -9V203H202Z", "wave", 'stroke="#b9fffa" stroke-width="1"')}
 ${path("M202 9 C273 43 345 -37 426 12L426 205H202Z", "water", 'stroke="#d6ffff" stroke-width="1.6"')}
 ${path("M202 9 C274 43 345 -37 426 12Q393 -11 363 -8C315 -5 272 36 202 9Z", "crest")}
 ${n(31, (i) => {
   let x = 229 + rand() * 163,
     y = 4 + rand() * 100,
     s = i % 4 ? rand() * 1.8 : rand() * 5;
   return (
     el(x, y, s, s, "glass", 'stroke="#cdffff" stroke-width=".45"') +
     line(`M${x - s * 0.62} ${y - s * 0.38}l.6 -.6`, "white", 0.9)
   );
 })}
 ${n(15, (i) => line(`M206 ${45 + i * 3}Q260 ${-20 + i * 4} 309 ${35 + i * 4}T439 ${12 + i * 5}`, "#adfff7", 0.65, 0.18))}</g>
 ${el(313, 122, 92, 92, "edge")}${el(313, 200, 75, 27, "halo", 'opacity=".55"')}
 ${path("M231 112C234 50 305 10 371 60Q332 45 293 83T231 112", "flash", 'opacity=".74"')}
 ${line("M237 91Q247 63 277 49", "#fcffff", 4.2, 0.96)}${line("M238 103l-1 6", "#fff", 3.3, 0.94)}${line("M364 53Q391 75 394 110", "#efffff", 2, 0.76)}
 ${line("M262 188Q306 222 354 195", "#b8fff6", 3, 0.8)}${line("M314 206Q355 209 382 169", "#fff", 1.45, 0.95)}</g>
 ${n(5, (i) => {
   const [x, y, a] = [
     [404, 43, 9],
     [389, 21, 3.8],
     [391, 204, 6],
     [418, 66, 2.4],
     [407, 192, 3],
   ][i];
   return (
     el(x, y, a, a, "glass") +
     line(
       `M${x - a * 0.6} ${y - a * 0.36}l${a * 0.23} ${-a * 0.24}`,
       "white",
       1.4,
     )
   );
 })}
 ${n(31, (i) => {
   const angle = (i - 15) * 0.058,
     a = 313 - 107 * Math.cos(angle),
     b = 122 + 107 * Math.sin(angle);
   return line(
     `M${a} ${b}l${-(i % 5 ? 3 : 8) * Math.cos(angle)} ${(i % 5 ? 3 : 8) * Math.sin(angle)}`,
     "#bdfbff",
     i % 5 ? 0.84 : 1.55,
     i % 5 ? 0.54 : 0.9,
   );
 })}
 <g fill="#d5ffff" font-size="13" font-weight="500"><text x="216" y="39">5</text><text x="216" y="214">0</text></g>`,
);
