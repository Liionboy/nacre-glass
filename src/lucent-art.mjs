// Build-time vector studio. Pure artwork: no entity text is interpolated into SVG.
import { welcomeScene } from "./welcome.mjs";
import {
  n,
  l,
  r,
  path as p,
  line as s,
  el as e,
  stars,
  room,
  sky,
  lamp,
  power,
} from "./lucent-scenes.mjs";
const defs =
  l("pearl", "ffffff ffead1 98cdee 56598e e1fbff", 0.68, 1) +
  l("metal", "efffff a1c5df 526384 28304d 101d36", 0.14, 1) +
  l("case", "c7f5ff 668ab3 2b4668 16253f 476282", 1, 0.15) +
  l("shade", "35486c 0f1531 243b58", 0.55, 1) +
  l("gold", "ffffe3 ffc88c f48175 9b386c", 0.4, 1) +
  l("mint", "f5ffff 83ffdf 1bacc0 2667a7", 0.3, 1) +
  l("rose", "fff8ed ff9dbb ab61d0 4d4791", 0.5, 1) +
  l("foil", "ffffff/.86 cffcff/.28 ffffff/.06 b1c8ff/.38 ffffff/.8", 0.5, 1) +
  r("glass", "ffffff/.02 b6faff/.04 81d6ff/.25 e8ffff/.92", 0.5, 0.5, 0.5) +
  r("spark", "ffffff fffacb ffb068 ff7c5c/0") +
  r("ice", "ffffff 66ffed 39beec 30bff9/0") +
  r("dark", "10102c/.95 050e26/.6 132141/0") +
  r("ink", "1c203c 10182d 040821 313459") +
  r("shine", "ffffff/1 ffffff/.2 ffffff/0", 0.24, 0.1, 0.76);
const stroke = 'stroke="url(#foil)" stroke-width="1.5"',
  box = (x, y, w, h, rx = 10, f = "case", attr = stroke) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#${f})" ${attr}/>`,
  g = (tr, html, attr = "") => `<g transform="${tr}" ${attr}>${html}</g>`,
  disc = (x, y, a, f = "glass") => e(x, y, a, a, f, stroke),
  ring = (x, y, a, w = 1, color = "#ecffff", alpha = 0.5) =>
    `<circle cx="${x}" cy="${y}" r="${a}" stroke="${color}" fill="none" stroke-width="${w}" opacity="${alpha}"/>`;
const ticks = (count, rad, major = 5) =>
  n(count, (i) =>
    g(
      `rotate(${(360 * i) / count} 100 100)`,
      s(
        `M100 ${100 - rad}v${i % major ? 3 : 8}`,
        "white",
        i % major ? 1 : 2,
        0.76,
      ),
    ),
  );
const small = (name, object, base = true) =>
  `<svg viewBox="0 0 200 200" class="${name}" aria-hidden="true"><defs>${defs}</defs>${base ? e(101, 179, 93, 13, "dark") : ""}${object}</svg>`;
const orb = (x, y, a, fill) =>
  disc(x, y, a, fill) +
  e(x, y, a, a, "glass") +
  e(x, y, a * 0.96, a * 0.96, "shine") +
  s(
    `M${x - a * 0.8} ${y - a * 0.4}q${a * 0.13} ${-a * 0.3} ${a * 0.48} ${-a * 0.43}`,
    "white",
    a * 0.044,
    0.85,
  );
const drop = (x, y, scale, fill = "mint") =>
  g(
    `translate(${x} ${y}) scale(${scale})`,
    p(
      "M0 -70C-16 -32 -49 -6 -49 22C-49 90 49 90 49 22C49 -6 16 -32 0 -70Z",
      fill,
      stroke,
    ) +
      p("M-4 -46C-20 -17 -56 10 -32 43Q-38 15 -4 -46", "foil") +
      s("M-25 50Q17 84 39 29", "#fff", 3, 0.63),
  );
const crystal = (x, y, h, w, f) =>
  g(
    `translate(${x} ${y})`,
    p(`M0 0V-${h}l${w} -9 ${w} 9v${h}l-${w} 9Z`, f, stroke) +
      p(
        `M0 -${h}l${w} 9 ${w} -9V0L${w} 9V${9 - h}Z`,
        "#091445",
        'opacity=".35"',
      ) +
      s(`M0 -${h}l${w} 9 ${w} -9`, "white", 1.5, 0.8),
  );
const hearth = welcomeScene(defs, stars(80, 125, 0, 320, 99));
export const art = {
  room,
  weather: sky,
  "luma-control": lamp,
  gauge: power.replace(/<g fill="#d5ffff"[\s\S]*?<\/g>/, ""),
  welcome: hearth,
  temperature: small(
    "quicksilver",
    n(4, (i) => ring(100, 111, 40 + i * 13, 1, "#ffb594", 0.22)) +
      g(
        "rotate(21 100 100)",
        box(79, 9, 42, 130, 21, "foil") +
          box(92, 23, 16, 112, 8, "shade") +
          box(94, 59, 12, 78, 6, "gold") +
          orb(100, 144, 35, "gold") +
          n(9, (i) =>
            s(`M127 ${23 + i * 11}h${i % 2 ? 7 : 16}`, "#ffebc5", 2, 0.8),
          ),
      ),
  ),
  "temperature-humidity": small(
    "dew",
    disc(98, 97, 82) +
      drop(92, 97, 1.04) +
      drop(149, 120, 0.56, "gold") +
      orb(149, 47, 10, "pearl") +
      orb(32, 78, 7, "mint"),
  ),
  "sensor-graph": small(
    "folds",
    n(6, (i) =>
      crystal(
        11 + i * 26,
        145 - i * 4,
        [30, 60, 44, 96, 76, 108][i],
        13,
        ["mint", "rose", "pearl"][i % 3],
      ),
    ) + s("M18 98L47 63 72 77 102 24 126 36 160 6", "white", 2),
  ),
  "sensor-meter": small(
    "instrument",
    disc(100, 100, 86, "shade") +
      ticks(48, 80, 4) +
      ring(100, 100, 60, 6, "#68ffde") +
      orb(100, 100, 48, "case") +
      n(10, (i) => g(`rotate(${36 * i} 100 100)`, disc(100, 42, 3, "pearl"))),
  ),
  title: small(
    "pearl-line",
    n(9, (i) =>
      s(
        `M0 ${100 + i * 3}Q60 ${30 + i * 7} 103 100T210 ${85 - i * 6}`,
        "#ffe8ff",
        1.3,
        0.57,
      ),
    ) +
      orb(101, 97, 36, "rose") +
      orb(164, 121, 15, "mint") +
      orb(42, 78, 11, "pearl"),
    false,
  ),
  chips: small(
    "beads",
    orb(58, 100, 45, "mint") +
      orb(137, 65, 41, "rose") +
      orb(135, 147, 29, "gold"),
    false,
  ),
  person: small(
    "cameo",
    ring(100, 100, 89, 2) +
      disc(100, 100, 79, "foil") +
      p("M37 145C48 87 154 87 163 145Q100 217 37 145Z", "rose", stroke) +
      orb(100, 72, 36, "pearl") +
      orb(164, 151, 16, "glass"),
  ),
  scenes: small(
    "slides",
    n(3, (i) =>
      g(
        `rotate(${(i - 1) * 23} 100 162)`,
        box(52, 30, 96, 134, 14, ["mint", "rose", "gold"][i]) +
          disc(99, 80, 30, "foil") +
          p("M92 64L117 80 92 96Z", "#ffffff") +
          s("M69 126H129M69 137H110", "white", 4, 0.8),
      ),
    ),
  ),
  battery: small(
    "cells",
    n(3, (i) =>
      g(
        `translate(${i * 49} ${23 - i * 10})`,
        box(27, 20, 37, 110, 15, "foil") +
          box(36, 12, 18, 8, 2, "metal") +
          box(
            31,
            83 - i * 22,
            29,
            43 + i * 22,
            10,
            ["gold", "rose", "mint"][i],
          ) +
          s("M34 33V105", "#fff", 3, 0.68),
      ),
    ) + p("M111 62L79 105H98L87 132L121 92H103Z", "pearl", stroke),
  ),
  alerts: small(
    "bell",
    g(
      "rotate(14 100 100)",
      ring(100, 33, 13, 6) +
        orb(100, 149, 20, "gold") +
        p(
          "M31 136C72 114 20 47 100 42C180 47 128 114 169 136Q172 144 162 145H38Q28 144 31 136Z",
          "gold",
          stroke,
        ) +
        p("M55 126C77 97 51 65 96 53Q77 71 76 126Z", "foil") +
        s(
          "M42 135H159M34 44Q14 65 16 87M166 44Q186 65 184 87",
          "#fff9de",
          4,
          0.8,
        ),
    ),
  ),
  "climate-control": small(
    "thermal",
    `<style>
      .thermal{--rim:#d1e2ff;--light:#bed6ff}
      .heat-mark,.cool-mark{display:none}
      :host([data-hvac=heating]) .thermal{--rim:#ff9b54;--light:#ffcd7d}
      :host([data-hvac=cooling]) .thermal{--rim:#49c9ff;--light:#8effff}
      :host([data-hvac=heating]) .heat-mark,:host([data-hvac=cooling]) .cool-mark{display:inline}
      :host(:is([data-hvac=heating],[data-hvac=cooling])) .rest-mark{display:none}
      :host([data-hvac=off]) .thermal{opacity:.59;filter:grayscale(.8)}
    </style>
    <defs><radialGradient id="aura"><stop stop-color="var(--light)"/><stop offset=".6" stop-color="var(--rim)" stop-opacity=".65"/><stop offset="1" stop-color="var(--rim)" stop-opacity="0"/></radialGradient></defs>` +
      e(100, 100, 132, 132, "aura") +
      disc(100, 100, 86, "metal") + disc(100, 100, 80, "ink") +
      ring(100, 100, 76, 4, "var(--rim)") + ticks(60, 68) +
      disc(100, 100, 51, "shade") + e(100, 117, 48, 34, "aura", 'opacity=".5"') +
      `<g class="heat-mark">${p("M101 59C101 82 71 89 75 113Q78 127 96 134C83 114 101 110 101 94Q124 118 105 135C129 127 138 100 113 81Q116 92 110 96Q114 75 101 59Z", "gold", stroke)}</g>
       <g class="cool-mark">${n(6,i=>g(`rotate(${i*60} 100 100)`,s("M100 100V66M88 73L100 84 112 73", "#e5ffff", 5)))}</g>
       <g class="rest-mark">${box(93,67,14,48,7,"case")}${s("M100 91V120", "#e1faff", 6)}${orb(100,120,14,"pearl")}${s("M115 73h9M115 84h6M115 95h9", "#edffff", 3)}</g>` +
      e(100,100,78,78,"shine",'opacity=".45"') +
      s("M36 64Q54 31 90 27M147 157Q170 139 173 112", "#fff", 2.3, .82),
  ),
  fan: small(
    "breeze",
    box(85, 110, 30, 62, 7, "case") +
      e(100, 173, 63, 10, "metal", stroke) +
      disc(100, 86, 78, "shade") +
      n(6, (i) =>
        g(
          `rotate(${i * 60} 100 86)`,
          p("M100 86C92 56 50 72 66 40C78 13 129 19 100 86Z", "mint", stroke),
        ),
      ) +
      n(5, (i) => ring(100, 86, 23 + i * 13, 1.3, "#defaff", 0.54)) +
      orb(100, 86, 18, "pearl"),
  ),
  "switch-control": small(
    "rocker",
    g(
      "rotate(-27 100 100)",
      box(45, 10, 110, 174, 55, "metal") +
        box(55, 20, 90, 153, 45, "ink") +
        orb(100, 63, 40, "pearl") +
        ring(100, 139, 14, 4) +
        s("M100 52v22", "#29405a", 5),
    ),
  ),
  "action-button": small(
    "key",
    e(100, 138, 84, 36, "shade", stroke) +
      box(16, 111, 168, 26, 10, "case") +
      e(100, 111, 84, 35, "metal", stroke) +
      e(100, 106, 72, 29, "shade") +
      box(36, 67, 128, 40, 9, "rose") +
      e(100, 68, 64, 28, "rose", stroke) +
      e(100, 67, 51, 21, "glass") +
      p("M87 52L125 68 87 80Z", "pearl"),
  ),
  select: small(
    "layers",
    n(3, (i) =>
      g(
        `translate(${i === 2 ? 6 : 0} ${108 - i * 43})`,
        p(
          "M12 30L91 0L182 31V43L103 74L12 42Z",
          i === 2 ? "mint" : "case",
          stroke,
        ) + p("M12 30L91 0L182 31L103 62Z", "foil", stroke),
      ),
    ) + s("M79 33L99 41 132 22", "white", 5),
  ),
  number: small(
    "faders",
    box(27, 16, 146, 160, 29, "case") +
      n(
        3,
        (i) =>
          box(49 + 43 * i, 36, 14, 122, 7, "shade") +
          orb(56 + 43 * i, [80, 125, 62][i], 20, ["gold", "mint", "rose"][i]),
      ),
  ),
  "media-player": small(
    "vinyl",
    disc(98, 94, 85, "ink") +
      n(20, (i) => ring(98, 94, 38 + i * 2.35, 0.8, "#ced4ff", 0.26)) +
      p(
        "M98 94L30 44Q46 20 86 10ZM98 94L166 144Q150 168 110 178Z",
        "foil",
        'opacity=".62"',
      ) +
      disc(98, 94, 34, "rose") +
      disc(98, 94, 9, "shade") +
      s("M180 31V99L148 139", "#ffe7bd", 7) +
      orb(180, 30, 13, "pearl") +
      g("rotate(38 146 139)", box(137, 128, 18, 32, 5, "metal")),
  ),
  "vacuum-commander": small(
    "rover",
    box(14, 86, 172, 46, 16, "case") +
      e(100, 129, 86, 45, "shade", stroke) +
      e(100, 104, 86, 51, "metal", stroke) +
      e(100, 87, 86, 58, "pearl", stroke) +
      e(100, 83, 79, 51, "case") +
      e(100, 75, 27, 17, "shade") +
      e(100, 66, 27, 15, "metal", stroke) +
      s("M80 160Q100 165 120 160", "#8affe1", 4) +
      disc(100, 111, 6, "ice"),
  ),
  "frigate-control": small(
    "lens",
    box(15, 35, 170, 130, 38, "case") +
      box(21, 40, 158, 117, 33, "ink") +
      disc(97, 100, 61, "metal") +
      disc(97, 100, 56, "ink") +
      n(9, (i) =>
        g(`rotate(${i * 40} 97 100)`, p("M97 46Q128 53 123 99L99 79Z", "case")),
      ) +
      orb(97, 100, 28, "ink") +
      disc(85, 92, 7, "mint") +
      disc(158, 58, 5, "gold"),
  ),
  "animated-gate": small(
    "entrance",
    disc(100, 77, 64, "gold") +
      p("M0 127L48 86L100 124L172 83L200 120V167H0Z", "shade") +
      n(
        2,
        (i) =>
          box(16 + i * 143, 51, 25, 121, 3, "case") +
          disc(28 + i * 143, 45, 11, "gold"),
      ) +
      n(2, (j) =>
        g(
          "",
          n(6, (i) => box(41 + j * 59, 76 + i * 15, 58, 11, 2, "metal")),
          `class="wing w${j}"`,
        ),
      ),
  ),
  nas: small(
    "vault",
    box(12, 21, 176, 149, 22, "metal") +
      box(18, 26, 164, 136, 18, "shade") +
      n(
        4,
        (i) =>
          box(26 + 35 * i, 36, 29, 116, 7, "case") +
          box(32 + 35 * i, 102, 17, 40, 5, "ink") +
          s(`M${36 + 35 * i} 47v18`, "#d0f7ff", 2.4),
      ) +
      disc(172, 47, 5, "ice"),
  ),
  server: small(
    "rack",
    n(3, (i) =>
      g(
        `translate(0 ${i * 46})`,
        p("M19 48L52 20H178L182 54L152 82H19Z", "case", stroke) +
          box(18, 46, 137, 37, 8, "shade") +
          n(9, (j) => s(`M${28 + j * 8} 57v15`, "#7292be", 3)) +
          disc(136, 65, 6, "ice") +
          disc(118, 65, 4, "pearl"),
      ),
    ),
  ),
  speedtest: small(
    "comet",
    n(9, (i) =>
      s(
        `M8 ${126 + i * 5}Q85 ${97 + i * 7} 171 ${27 + i * 3}`,
        ["#8fffe9", "#d5dfff", "#ffb085"][i % 3],
        2,
        0.56,
      ),
    ) +
      g(
        "rotate(40 101 91)",
        p("M82 88L58 133 102 119 144 133 119 88Z", "rose", stroke) +
          p("M101 1Q145 55 116 119H86Q57 55 101 1Z", "pearl", stroke) +
          disc(101, 65, 15, "ink") +
          disc(101, 65, 11, "mint") +
          e(101, 143, 17, 34, "spark"),
      ),
    false,
  ),
  unifi: small(
    "beacon",
    e(100, 138, 83, 36, "metal", stroke) +
      e(100, 126, 83, 36, "pearl", stroke) +
      e(100, 122, 49, 21, "mint") +
      e(100, 121, 43, 17, "pearl") +
      n(3, (i) =>
        s(
          `M${82 - i * 19} ${78 - i * 19}Q100 ${61 - i * 28} ${118 + i * 19} ${78 - i * 19}`,
          "#abfcff",
          7,
          0.96 - i * 0.14,
        ),
      ) +
      orb(100, 96, 7, "mint"),
  ),
  "unifi-command-center": small(
    "constellation",
    ring(100, 99, 75) +
      n(6, (i) =>
        g(
          `rotate(${60 * i} 100 99)`,
          s("M100 99L100 24 165 62", "#acf6ff", 1.8) +
            orb(100, 24, 16, i % 2 ? "pearl" : "mint"),
        ),
      ) +
      orb(100, 99, 37, "case") +
      s("M84 83V103A16 16 0 0 0 116 103V83", "#e5fcff", 6),
  ),
  "pihole-control": small(
    "shield",
    p("M100 10L177 39Q179 144 100 182Q21 144 23 39Z", "mint", stroke) +
      p("M100 25L163 49Q163 135 100 166Q37 135 37 49Z", "shade", stroke) +
      n(3, (i) =>
        n(i + 1, (j) => disc(100 - i * 15 + j * 30, 124 - i * 25, 14, "rose")),
      ) +
      p("M100 62Q98 35 67 43Q71 62 100 62Q111 31 135 43Q129 63 100 62", "mint"),
  ),
  "home-connect-washer": small(
    "washer",
    box(33, 8, 134, 170, 15, "metal") +
      box(38, 13, 124, 32, 8, "shade") +
      box(47, 20, 36, 16, 3, "case") +
      disc(140, 29, 12, "pearl") +
      disc(100, 109, 56, "pearl") +
      disc(100, 109, 47, "ink") +
      '<g class="drum">' +
      p("M56 110Q77 90 102 110T144 110A44 44 0 0 1 56 110", "mint") +
      orb(100, 109, 44, "glass") +
      disc(91, 124, 6, "glass") +
      disc(112, 114, 10, "glass") +
      "</g>",
  ),
  "alecoair-dehumidifier": small(
    "dryer",
    box(46, 16, 114, 160, 29, "pearl") +
      box(53, 21, 99, 150, 23, "case") +
      n(6, (i) => s(`M67 ${39 + i * 8}H138`, "#1b2b48", 4)) +
      box(62, 99, 74, 59, 12, "ink") +
      drop(100, 129, 0.35) +
      drop(157, 117, 0.62, "foil"),
  ),
  "hp-printer": small(
    "paper",
    box(42, 19, 116, 76, 6, "pearl") +
      box(11, 58, 178, 94, 18, "case") +
      box(16, 66, 168, 45, 11, "metal") +
      disc(159, 86, 6, "ice") +
      box(34, 116, 132, 22, 6, "ink") +
      p("M51 126H147L171 177H29Z", "pearl", stroke) +
      n(4, (i) =>
        s(
          `M${58 + i * 26} 141l${i * 4 - 6} 23`,
          ["#22c7fe", "#fa4dab", "#ffd558", "#26233a"][i],
          19,
        ),
      ),
  ),
  "bambu-print": small(
    "printer",
    box(21, 8, 158, 168, 10, "metal") +
      box(31, 18, 138, 146, 5, "ink") +
      box(41, 26, 118, 121, 3, "case") +
      s("M41 56H159M43 143H157", "#a9d8e6", 6) +
      box(81, 33, 38, 38, 7, "shade") +
      p("M91 71H109L100 82Z", "gold") +
      n(17, (i) =>
        e(
          100,
          138 - i * 3,
          34 - 13 * Math.sin(i / 5),
          6,
          "mint",
          'stroke="#b7ffff" stroke-width=".45"',
        ),
      ) +
      box(31, 18, 138, 146, 5, "foil", 'opacity=".31"'),
  ),
  "bambu-ams": small(
    "filament",
    box(7, 50, 186, 105, 24, "shade") +
      n(4, (i) =>
        g(
          `translate(${i * 43} 0)`,
          e(34, 100, 21, 55, "metal", stroke) +
            box(22, 52, 25, 95, 11, ["mint", "rose", "gold", "pearl"][i]) +
            n(8, (j) => s(`M${24 + j * 3} 64v71`, "#302f58", 1.25, 0.35)),
        ),
      ) +
      box(7, 36, 186, 125, 23, "foil", 'opacity=".58" ' + stroke),
  ),
  "bambu-camera": small(
    "monitor",
    box(84, 127, 33, 40, 5, "metal") +
      e(100, 168, 58, 7, "metal") +
      box(5, 30, 190, 118, 14, "case") +
      box(13, 38, 174, 100, 10, "ink") +
      p("M100 48L140 69V109L100 130L60 109V69Z", "mint", stroke) +
      p("M60 69L100 90 140 69 100 48Z", "pearl") +
      s(
        "M100 90V130M26 70V51H45M155 51H174V70M26 108V125H45M155 125H174V108",
        "white",
        2,
      ),
  ),
};
