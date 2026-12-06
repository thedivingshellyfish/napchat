/**
 * Demo cat-motion: composes the cat from the SVG parts in
 * assets/cat/parts/ (extracted from the Inkscape sheets by
 * tools/extract_cat_parts.py) and wires the buttons.
 * States are CSS classes on #demoCat, see cat-motion.css.
 */

const cat = document.getElementById("demoCat");
const stage = document.getElementById("stage");
const status = document.getElementById("status");

const PARTS = "../assets/cat/parts/";

// Placement of each part: x, y, width on the 160x145 canvas.
const PLACE = {
  stand: {
    "tail2-right-sided": [0, 92, 55],
    "body1-right-sided": [28, 80, 100],
    "face1-default": [96, 30, 62],
    "default1-eye": [112, 58, 38],
    "happy1-mouth": [120, 78, 24],
  },
  sit: {
    "tail3-down-sided": [12, 96, 45],
    "body3-right-sided-lying": [28, 80, 108],
    "face3-right": [100, 30, 58],
    "sleepy1-eye": [120, 56, 36],
    "happy1-mouth": [128, 74, 22],
  },
};

const STATUS = {
  idle: "steht und atmet / idle, breathing",
  walk: "läuft / walking",
  sit: "legt sich hin / lying down",
  jump: "springt / jumping",
  lick: "putzt sich / grooming",
  stretch: "streckt sich / stretching",
  random: "Zufallsmodus / random mode",
};

/** One part SVG: inner markup without inline styles + viewBox.
 *  Tries fetch() first; over file:// that is blocked, then falls back
 *  to the inlined copy in assets/cat/parts.js. */
async function loadPart(name) {
  let text = null;
  try {
    const res = await fetch(PARTS + name + ".svg");
    if (res.ok) text = await res.text();
  } catch (err) { /* file:// blocks fetch - use the inlined copy */ }
  if (!text && window.CAT_PARTS && window.CAT_PARTS[name]) {
    const p = window.CAT_PARTS[name];
    return { vb: p.vb, inner: p.svg.replace(/ style="[^"]*"/g, "") };
  }
  if (!text) throw new Error("part not found: " + name);
  const vb = text.match(/viewBox="([^"]+)"/)[1];
  const inner = text.replace(/^.*?<svg[^>]*>/s, "").replace(/<\/svg>\s*$/, "")
    .replace(/ style="[^"]*"/g, "");
  return { inner, vb };
}

/** Build the composed cat SVG for one pose (stand or sit). */
async function buildCat(pose) {
  const parts = await Promise.all(Object.entries(PLACE[pose])
    .map(async ([name, [x, y, w]]) => ({ name, ...(await loadPart(name)),
      x, y, w })));
  const groups = parts.map(({ name, inner, vb, x, y, w }) => {
    const meta = vb.split(" ");
    const s = w / Number(meta[2]);
    const kind = name.includes("eye") ? "eye"
      : name.includes("mouth") ? "mouth"
      : name.split("-")[0].replace(/\d+$/, "");
    const tx = (x - s * Number(meta[0])).toFixed(1);
    const ty = (y - s * Number(meta[1])).toFixed(1);
    return `<g class="part part-${kind}" data-part="${name}"`
      + ` transform="translate(${tx},${ty}) scale(${s.toFixed(3)})">`
      + inner + `</g>`;
  }).join("");
  return `<g id="pose-${pose}">${groups}</g>`;
}

const DURATION = { walk: 2600, sit: 3200, jump: 950, lick: 2400,
  stretch: 2100 };
const STATES = Object.keys(DURATION);
let timer = null;
let randomTimer = null;

/** Run one state, then go back to idle. */
function doState(state) {
  window.clearTimeout(timer);
  cat.className = cat.className.replace(/st-\w+/g, "").trim();
  cat.classList.add(`st-${state}`);
  status.textContent = STATUS[state];
  if (state === "walk") walkAcross();
  timer = window.setTimeout(() => {
    cat.classList.remove(`st-${state}`);
    cat.classList.add("st-idle");
    status.textContent = STATUS.idle;
  }, DURATION[state]);
}

/** Walk to a random spot on the stage, looking where it goes. */
function walkAcross() {
  const width = stage.clientWidth || 600;
  const max = Math.max(10, 100 - 19000 / width);
  const to = 4 + Math.random() * (max - 4);
  const from = parseFloat(cat.style.left) || 40;
  cat.classList.toggle("face-left", to < from);
  cat.style.transitionDuration = `${DURATION.walk}ms`;
  cat.style.left = `${to}%`;
}

document.querySelectorAll("[data-state]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const state = btn.dataset.state;
    if (state === "random") {
      if (randomTimer) {
        window.clearInterval(randomTimer);
        randomTimer = null;
        btn.setAttribute("aria-pressed", "false");
        status.textContent = STATUS.idle;
        return;
      }
      btn.setAttribute("aria-pressed", "true");
      doState(STATES[Math.floor(Math.random() * STATES.length)]);
      randomTimer = window.setInterval(() =>
        doState(STATES[Math.floor(Math.random() * STATES.length)]), 2800);
      return;
    }
    doState(state);
  });
});

const btnPause = document.getElementById("btnPause");
btnPause.addEventListener("click", () => {
  const paused = document.body.classList.toggle("demo-paused");
  btnPause.setAttribute("aria-pressed", String(paused));
  btnPause.textContent = paused ? "Weiter" : "Pausieren";
});

Promise.all([buildCat("stand"), buildCat("sit")]).then(([stand, sit]) => {
  cat.innerHTML = `<svg viewBox="0 0 160 145" aria-hidden="true">`
    + stand + sit + `</svg>`;
  cat.classList.add("st-idle");
}).catch((err) => {
  status.textContent = "Konnte die SVG-Teile nicht laden (" + err.message
    + "). Bitte über python3 tools/serve.py oder die Pages-Adresse öffnen.";
});
