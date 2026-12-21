import { n, l, r, path, line, el, scene } from "./lucent-scenes.mjs";

// Only this illustration's private shadow tree sees these rules. Switch paints
// and layers in place; keep the house, terrain and all interactive nodes stable.
const style = `<style>
:host{container-type:size}
/* The landscape fills a variable aspect ratio. Undo its horizontal stretch
   for celestial bodies only, including after the shortcuts are opened. */
.disc{transform-origin:312px 39px;transform:scaleX(tan(atan2(440cqh,260cqw)))}
.hearth{--sky:url(#dusk);--ridge:#576485;--hill:#2f3957;--lawn:url(#field);--pane:url(#metal);--cloud:url(#stratus)}
:host([data-phase=day]) .hearth{--sky:url(#azure);--ridge:#7aaaad;--hill:#396f80;--lawn:url(#grass);--pane:url(#mirror);--cloud:url(#cotton)}
:host([data-phase=night]) .hearth{--sky:url(#midnight);--ridge:#484677;--hill:#22284c;--pane:url(#lamp);--cloud:url(#nocturne)}
:host([data-horizon]) .hearth{--sky:url(#twilight);--ridge:#996080;--hill:#513653;--lawn:url(#field);--pane:url(#lamp)}
:host([data-phase=day][data-effects~=cloud]) .hearth{--sky:url(#slate);--ridge:#728b9e;--hill:#435770;--lawn:url(#wet);--cloud:url(#stratus)}
:host([data-phase=night][data-effects~=cloud]) .hearth{--sky:url(#storm);--ridge:#373e5b;--hill:#202643}
:host([data-effects~=snow]) .hearth{--lawn:url(#drift)}
.effect{display:none}
:host([data-phase=day][data-effects~=clear]) .solar,
:host([data-phase=night][data-effects~=clear]) .lunar,
:host([data-phase=night]) .lit-path,:host([data-horizon]) .lit-path,
:host([data-effects~=broken]) .cumulus,:host([data-effects~=cloud]) .overcast,
:host([data-effects~=mist]) .mist,:host([data-effects~=wind]) .wind,
:host([data-effects~=rain]) .showers,:host([data-effects~=heavy]) .downpour,
:host([data-effects~=hail]) .hail,:host([data-effects~=bolt]) .bolt,
:host([data-effects~=snow]) .flakes{display:inline}
:host([data-horizon]) .solar{transform:translate(-42px,34px)}
:host([data-phase=night]) .flakes{opacity:.79}
</style>`;

// Fixed distribution keeps drops and flakes in the same place across refreshes.
function fall(count, seed, draw) {
  const sample = (max) => (seed = (seed * 16807) % 2147483647) % max;
  return n(count, () =>
    draw(176 + sample(270), 28 + sample(177), 1 + sample(4)),
  );
}
const cloud = (
  x,
  y,
  scale,
) => `<g transform="translate(${x} ${y}) scale(${scale})">
  <path d="M0 26Q3 16 17 17C19 1 36 0 43 9C54 -8 79 -1 82 16Q101 13 107 26Q60 33 0 26Z" fill="var(--cloud)"/>
  ${line("M18 16Q24 -1 43 9M49 4Q68 -7 79 9", "#e9ffff", 1, 0.52)}</g>`;

export function welcomeScene(defs, stars) {
  const paints = [
    l("azure", "2388dd 73d4f7 fce4ac 6ac9c9 305784"),
    l("twilight", "3c4089 bc6fa2 ffa367 ffe6ac 734c84"),
    l("midnight", "080f36 243889 806abb 434b8a 121c39"),
    l("dusk", "34446b 7086a6 a3b2c7 464669 242744"),
    l("slate", "495980 829fbc bbd6de 8097b3 455782"),
    l("storm", "10162f 293556 616186 2f3b61 182344"),
    l("veil", "0c1734/.97 10203e/.85 152440/.76 14223f/.15 17213c/0", 1, 0),
    l("field", "242643 191e3e 3d3254"),
    l("grass", "477e7c 285660 1b304a"),
    l("wet", "415970 283954 1e2645"),
    l("drift", "eefbff 98b6d8 395177"),
    l("mirror", "eaffff 83d3f8 4086b7 274270", 0.4, 1),
    l("lamp", "fffbd4 ffc16c e67c5e", 0.35, 1),
    l("cotton", "ffffff f6faff/.94 cee7fc/.5"),
    l("stratus", "d8e6f4 91a5bd 596c8c/.84"),
    l("nocturne", "8592c4 445582 334363/.69"),
    r("halo", "fffde1 ffd87c/.6 fff4b3/0"),
    r("luster", "ecffff a1daff/.36 8eacff/0"),
    r("mist", "eeffff/.87 deeefc/.5 ddecff/0"),
  ].join("");
  const sky = `<rect width="440" height="260" fill="var(--sky)"/>
  <g class="effect solar">${el(312, 39, 78, 78, "halo")}
    <g class="disc"><svg x="284" y="11" width="56" height="56" viewBox="0 0 56 56">
      <circle cx="28" cy="28" r="24" fill="none" stroke="#fffada" opacity=".55"/>
      <circle cx="28" cy="28" r="19" fill="#fffde0"/></svg></g></g>
  <g class="effect lunar">${stars}${el(312, 38, 65, 57, "luster")}
    <g class="disc"><svg x="284" y="11" width="56" height="56" viewBox="0 0 56 56">
      ${path("M28 5A23 23 0 1 0 51 35A21 21 0 0 1 28 5Z", "#f0fcff")}
      ${path("M43 7l1.5 6L50 15l-5.5 1.5L43 23l-2-6.5L35 15l6-2Z", "#fff")}</svg></g></g>
  <g class="effect cumulus">${cloud(328, 34, 1.1)}${cloud(209, 24, 0.76)}</g>
  <g class="effect overcast">${cloud(178, -20, 1.94)}${cloud(299, -18, 1.7)}${cloud(226, 8, 1.43)}${cloud(353, 11, 1.14)}</g>
  <g class="effect bolt">${el(275, 65, 48, 56, "luster")}${path("M287 28L257 67H273L254 104L298 55H280L300 28Z", "#fff7b2", 'stroke="white" stroke-width="2"')}</g>
  <g class="effect wind">${line("M212 42H339C371 42 356 14 342 28M257 52H386Q406 53 395 64Q387 69 383 62M241 31H305Q322 31 316 19", "#e6ffff", 2.5, 0.82)}</g>`;
  const terrain = `<path d="M0 150L151 107 189 120 249 83 288 112 372 70 447 124V260H0Z" fill="var(--ridge)"/>
  <path d="M0 166Q188 77 310 135Q382 89 450 130V260H0Z" fill="var(--hill)"/>
  <path d="M0 165Q230 122 460 169V260H0Z" fill="var(--lawn)"/>
  ${n(8, (i) => path(`M${200 + i * 7} 154l12 -${32 + i * 4} 12 ${32 + i * 4}Z`, "shade"))}
  ${el(339, 159, 107, 13, "dark")}`;
  const house = `${path("M254 155V105L306 73 352 105V155Z", "shade", 'stroke="url(#foil)"')}
  ${path("M346 155V105H417V155Z", "metal")}
  ${path("M241 109L306 66 367 109 355 111 306 77 251 114Z", "pearl")}
  ${path("M305 66L370 65 431 108 366 109Z", "shade")}
  <g fill="var(--pane)" stroke="url(#foil)" stroke-width="1.5">
    <rect x="268" y="113" width="24" height="41" rx="2"/>
    <rect x="303" y="108" width="32" height="28" rx="2"/>
    <rect x="375" y="113" width="26" height="23" rx="2"/></g>
  ${line("M319 108V136M303 122H335M388 113V137", "#35304a", 2)}
  <g class="effect lit-path">${el(280, 142, 38, 37, "halo", 'opacity=".31"')}${path("M268 154H292Q296 165 351 190L313 190Z", "gold", 'opacity=".46"')}</g>`;
  const rain = (x, y, k) =>
    line(`M${x} ${y}l-${2 + k} ${5 + k * 2}`, "#dcfaff", 1.25, 0.26 + k * 0.12);
  return scene(
    "hearth",
    defs + paints,
    `${style}${sky}${terrain}${house}
    <g class="effect showers">${fall(65, 13, rain)}${line("M324 175h45M371 182h28M287 167h27M362 171h22", "#c2faff", 1.3, 0.64)}</g>
    <g class="effect downpour">${fall(100, 47, rain)}</g>
    <g class="effect hail">${fall(58, 55, (x, y, k) => `<circle cx="${x}" cy="${y}" r="${1 + k / 2}" fill="url(#pearl)"/>`)}</g>
    <g class="effect flakes">${path("M239 108L305 62 371 61 433 108 426 111 370 70 309 72 244 114Z", "#eefaff")}
      ${fall(76, 29, (x, y, k) => `<circle cx="${x}" cy="${y}" r="${0.4 + k * 0.55}" fill="white" opacity="${0.4 + k * 0.14}"/>`)}</g>
    <g class="effect mist">${el(319, 98, 195, 32, "mist")}${el(370, 143, 225, 26, "mist")}${el(272, 164, 203, 21, "mist")}</g>
    <rect width="374" height="260" fill="url(#veil)"/>`,
  );
}
