// ===== Content: edit skills, services and projects here =====
const SKILLS = [
  "Python",
  "Django",
  "Laravel",
  "PHP",
  "MySQL",
  "JavaScript",
  "REST APIs",
  "PostgreSQL",
  "Selenium",
  "Pytest",
  "Playwright",
  "Docker",
];
const STEPS = [
  [
    "Web apps",
    "Django and Laravel web applications with REST APIs.",
    ["M8 10H62V40H28L16 52L18 40H8Z", "M20 18H50", "M20 28H40"],
  ],
  [
    "ERP systems",
    "HR and payroll, diagnosis, hotel and pharmacy modules.",
    ["M10 50L14 36L46 4L58 16L26 48Z", "M40 10L52 22"],
  ],
  [
    "Websites",
    "Responsive business websites with an easy CMS.",
    ["M10 8H60V42H10Z", "M3 50H67", "M26 18L18 25L26 32", "M44 18L52 25L44 32"],
  ],
  [
    "Testing",
    "Manual and automated testing with Selenium and Playwright.",
    [
      "M35 4C48 14 50 30 44 42H26C20 30 22 14 35 4Z",
      "M26 34L16 44H26",
      "M44 34L54 44H44",
      "M35 48V58",
    ],
  ],
];
const WORK = [
  [
    "Multi-Module ERP",
    "HR, diagnosis, hotel, pharmacy and bank modules.",
    "ERP_System_Django",
    "#1b2560",
  ],
  ["LifeBlood", "Blood bank management in Laravel.", "Blood-Bank-Management-System", "#c4432b"],
  [
    "TSBD Website & CMS",
    "Business website with a Django CMS.",
    "TSBD_CMS_Django_Website",
    "#4d7860",
  ],
  [
    "Quantum Healing",
    "Laravel app for healing programs: sessions, events, teams and members.",
    "Quantum_Laravel",
    "#6b4a86",
  ],
  [
    "Diagnosis ERP",
    "Diagnostic centre and hospital module in Django.",
    "Diagnosis-Management-ERP-System",
    "#1f6f7a",
  ],
  [
    "HR & Payroll ERP",
    "Employee profiles, monthly salary and PDF salary slips.",
    "HR-Payroll-ERP-System",
    "#8a6a2f",
  ],
  [
    "Hotel ERP",
    "Hotel and guest house management in Django.",
    "Hotel-Management-ERP-System",
    "#8a3b52",
  ],
  [
    "Fraud Detection",
    "Machine learning on card transactions.",
    "Credit_Card_Fraud_Analysis",
    "#333338",
  ],
];

// ===== Extra project and live demo links (key = project name) =====
WORK.push(["Student Management System", "Manages student records for institutes.", "", "#2f4f7f"]);
const LIVE = {
  "TSBD Website & CMS": "https://teamsolutionsbangladesh.com/",
  "Student Management System": "https://erp1.teamsolutionsbangladesh.com/",
  "Quantum Healing": "https://quantum.teamsolutionsbangladesh.com/",
};

// ===== Render content into the page =====
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
$("#skills").innerHTML = SKILLS.map((s) => `<span class="pill">${s}</span>`).join("");
$("#steps").innerHTML = STEPS.map(
  (s, i) =>
    `<div class="step"><div class="n">${i + 1}</div><div><h3 data-w>${s[0]}</h3><p class="mu">${s[1]}</p><div class="ib"></div></div></div>`,
).join("");
$("#cards").innerHTML = WORK.map(
  (w) =>
    `<a class="card" target="_blank" href="https://github.com/simichakma/${w[2]}"><div class="th" style="--c:${w[3]}">${w[0]}</div><h3>${w[0]}</h3><small class="mu">${w[1]}</small></a>`,
).join("");
$$("[data-w]").forEach((el) => {
  el.setAttribute("aria-label", el.textContent);
  el.innerHTML = el.textContent
    .split(" ")
    .map(
      (w) =>
        `<span style="display:inline-block">${[...w].map((c) => `<span class="c">${c}</span>`).join("")}</span>`,
    )
    .join(" ");
});

// ===== Ink colours =====
const INKS = ["#1b2560", "#2343c4", "#ff5a36", "#1f6f54"];
let ink = 0;
try {
  ink = +localStorage.getItem("ink") || 0;
} catch (e) {}
const TECH = [
  "Python, Django, MySQL, Bootstrap, jQuery, AJAX",
  "PHP, Laravel, MySQL, Bootstrap, JavaScript",
  "Python, Django, MySQL, JavaScript, AJAX, Bootstrap",
  "PHP, Laravel, MySQL, Bootstrap, jQuery",
  "Python, Django, MySQL",
  "Python, Django, MySQL, jQuery, AJAX, ReportLab",
  "Python, Django, MySQL",
  "Python, Pandas, NumPy, Scikit-Learn, TensorFlow",
];
const col = () => INKS[ink % 4],
  still = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ===== Handwritten word "portfolio" =====
const P = (s) => s.split(" ").map((p) => p.split(",").map(Number));
const STROKES = [
  "14,212 40,190 62,140 72,116 69,170 64,232 59,284 66,236 71,176 76,146 96,122 122,119 137,142 131,176 107,197 80,192 98,202 130,200 160,178 180,126 160,121 148,150 154,189 178,203 202,189 208,152 196,124 181,122 195,131 222,124 240,106 246,126 263,117 268,146 266,200 284,196 302,166 316,96 322,44 316,108 313,170 319,198 340,202 358,182 376,128 394,62 392,38 378,42 371,84 369,152 366,222 360,282 374,270 381,236 386,206 404,199 426,182 446,124 426,122 414,150 419,189 442,203 465,189 470,152 459,124 445,122 459,131 486,124 506,96 526,56 528,36 515,36 505,66 502,126 502,182 510,200 530,200 548,180 560,148 566,120 564,162 566,196 584,203 604,186 622,124 602,121 590,150 595,189 618,203 641,189 646,152 635,124 621,122 636,130 668,124 700,112",
  "296,96 318,92 343,90",
  "563,85 566,90 569,95",
  "700,112 726,140 724,180 706,224 640,248 480,258 300,256 150,250 70,244",
].map((s) => {
  const p = P(s),
    o = [];
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] || p[i],
      b = p[i],
      c = p[i + 1],
      d = p[i + 2] || c;
    for (let t = 0; t < 1; t += 0.05)
      o.push(
        [0, 1].map(
          (k) =>
            0.5 *
            (2 * b[k] +
              (c[k] - a[k]) * t +
              (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t +
              (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t),
        ),
      );
  }
  return o;
});
const W = $("#word"),
  wx = W.getContext("2d");
function nib(x, a, b, w) {
  const n = w * 0.354;
  x.beginPath();
  x.moveTo(a[0] + n, a[1] - n);
  x.lineTo(b[0] + n, b[1] - n);
  x.lineTo(b[0] - n, b[1] + n);
  x.lineTo(a[0] - n, a[1] + n);
  x.fill();
  x.lineWidth = 1.6;
  x.lineCap = "round";
  x.beginPath();
  x.moveTo(...a);
  x.lineTo(...b);
  x.stroke();
}
let done = [0, 0, 0, 0],
  wordInk = col();
function word() {
  const d = Math.min(devicePixelRatio, 2);
  W.width = W.clientWidth * d;
  W.height = W.clientHeight * d;
  wx.setTransform(W.width / 760, 0, 0, W.width / 760, 0, 0);
  wx.fillStyle = wx.strokeStyle = wordInk;
  STROKES.forEach((s, j) => {
    for (let i = 1; i < done[j] * s.length; i++) nib(wx, s[i - 1], s[i], j == 3 ? 5 : 13);
  });
}

// ===== Fountain pen movement =====
let tip = [innerWidth + 80, 200],
  goal = [...tip],
  lift = 1,
  up = 1;
function pen() {
  const e = $("#pen"),
    dx = (goal[0] - tip[0]) * 0.55;
  tip[0] += dx;
  tip[1] += (goal[1] - tip[1]) * 0.55;
  lift += (up - lift) * 0.2;
  e.style.left = tip[0] - parseFloat(getComputedStyle(e).width) / 2 + "px";
  e.style.top = tip[1] - parseFloat(getComputedStyle(e).height) - lift * 12 + "px";
  e.style.transform = `rotate(${32 + Math.max(-9, Math.min(9, dx * 0.5))}deg)`;
  e.style.filter = `drop-shadow(${3 + lift * 14}px ${3 + lift * 14}px ${2 + lift * 7}px #0004)`;
}
const box = (el) => {
  const r = el.getBoundingClientRect();
  return {
    x: r.left,
    y: r.top + scrollY,
    w: r.width,
    h: r.height,
    r: r.right,
    b: r.bottom + scrollY,
  };
};

// ===== Ink line drawn while scrolling =====
let pieces = [];
function path(d, fade, from) {
  const e = document.createElementNS("http://www.w3.org/2000/svg", "path");
  e.setAttribute("d", d);
  e.style.cssText = "fill:none;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round";
  if (from) e.setAttribute("transform", `translate(${from[0]} ${from[1]}) scale(${from[2]})`);
  $("#ink").append(e);
  const L = e.getTotalLength(),
    s = from ? from[2] : 1,
    at = (p) => {
      const q = e.getPointAtLength(L * p);
      return from ? [from[0] + q.x * s, from[1] + q.y * s] : [q.x, q.y];
    };
  e.style.strokeDasharray = L + " " + (L + 5);
  const a = at(0),
    z = at(1),
    down = Math.max(0, z[1] - a[1]);
  pieces.push({
    y: a[1],
    budget: down > L * s * 0.5 ? down * 0.72 + 10 : L * s * 0.08 + down * 0.6,
    at,
    fade,
    draw(p) {
      if (p && !this.c) e.style.stroke = this.c = col();
      if (!p) this.c = 0;
      e.style.strokeDashoffset = L * (1 - p);
      e.style.opacity = p ? 1 : 0;
    },
  });
  return z;
}
function write(el) {
  const lines = {};
  el.querySelectorAll(".c").forEach((c) => {
    const b = box(c);
    (lines[Math.round(b.y / 20)] ??= []).push([c, b]);
  });
  Object.values(lines).forEach((l) => {
    const a = l[0][1],
      len = l.at(-1)[1].r - a.x,
      r = a.h * 0.13;
    pieces.push({
      y: a.y,
      budget: len * 0.17 + 20,
      at: (p) => {
        const d = p * len,
          t = d / (1.15 * r);
        return [a.x + d - 0.45 * r * Math.sin(t), a.y + a.h / 2 + r * Math.cos(t) - 0.3 * r];
      },
      draw(p) {
        l.forEach(([c, b]) => {
          const on = p * len > b.x + b.w / 2 - a.x;
          if (on && !c.classList.contains("on")) c.style.color = col();
          c.classList.toggle("on", on);
        });
      },
    });
  });
}
let last;
function thread(el) {
  const b = box(el),
    z = [Math.max(12, b.x - 20), b.y + b.h / 2],
    m = (last[1] + z[1]) / 2,
    x = (last[0] + z[0]) / 2;
  path(
    `M${last} C${last[0] + 70},${last[1] + 90} ${x - 90},${m - 60} ${x},${m} c60,30 40,-60 0,-25 C${x - 50},${m + 60} ${z[0] - 70},${z[1] - 80} ${z}`,
  );
}
function build() {
  $("#ink").innerHTML = "";
  pieces = [];
  for (const id of ["ink", "top"]) $("#" + id).style.height = 0;
  const H = document.body.scrollHeight;
  for (const id of ["ink", "top"]) $("#" + id).style.height = H + "px";
  const w = box(W),
    k = w.w / 760;
  last = [w.x + 70 * k, w.y + 244 * k];
  $$("section:not(#hero)").forEach((s) => {
    const h = s.querySelector("h2");
    thread(h);
    write(h);
    const b = box(h);
    last = [b.x + b.w * 0.6, b.b];
    if (s.id == "process")
      s.querySelectorAll(".step").forEach((st, i) => {
        const n = st.querySelector(".n"),
          c = box(n),
          cx = c.x + c.w / 2,
          cy = c.y + c.h / 2;
        thread(n);
        let d = "";
        for (let a = 0; a <= 7.04; a += 0.2) {
          const R = 42 * (1 + 0.04 * Math.sin(a * 3));
          d += (d ? "L" : "M") + [cx + R * Math.cos(a), cy + R * Math.sin(a)];
        }
        path(d);
        write(st.querySelector("h3"));
        const q = box(st.querySelector(".ib"));
        STEPS[i][2].forEach((p) => (last = path(p, 0, [q.x, q.y, 1.6])));
        last = [q.x + 80, q.b];
      });
    if (s.id == "work") {
      path(`M${b.x},${b.b} q90,14 260,-4`);
      s.querySelectorAll(".card").forEach((c) => {
        const q = box(c);
        last = path(`M${q.r - 34},${q.y - 6} l10,10 l22,-28`, c);
      });
    }
    if (s.id == "contact") {
      const q = box($("#say")),
        cx = q.x + q.w / 2,
        cy = q.y + q.h / 2;
      path(`M${b.r - 20},${b.b} q70,40 ${q.r - b.r + 50},${cy - b.b} l18,-4 m-18,4 l6,-18`);
      path(
        `M${q.r + 12},${cy} C${q.r},${q.b + 28} ${q.x - 24},${q.b + 22} ${q.x - 14},${cy} C${q.x},${q.y - 28} ${q.r},${q.y - 24} ${q.r + 18},${cy + 8}`,
      );
      path(`M${q.r + 55},${cy + 14} c-45,-28 -8,-48 0,-24 c8,-24 45,-4 0,24`);
    }
  });
  let end = 0;
  pieces.forEach((p) => {
    p.s = Math.max(end, p.y - 60);
    end = p.s + p.budget;
  });
  if (still)
    $$(".c").forEach((c) => c.classList.add("on")),
      (done = [1, 1, 1, 1]),
      pieces.forEach((p) => {
        p.draw(1);
      });
  word();
}

// ===== Animation loop =====
let t0,
  cur = 0,
  intro = !still,
  dip = 0,
  hover = null,
  doodle = null;
function frame(t) {
  t0 ??= t;
  const s = (t - t0) / 1000;
  if (intro) {
    const hi = $$("#hi .c"),
      a = box($("#hi")),
      w = box(W),
      k = w.w / 760,
      cl = (v) => Math.max(0, Math.min(1, v));
    const q = cl((s - 0.7) / 1.1);
    hi.forEach((c, i) => c.classList.toggle("on", q > i / hi.length));
    done = [cl((s - 2.25) / 3.3), cl((s - 5.6) / 0.35), cl((s - 6.05) / 0.12), cl(s - 6.3)];
    word();
    let j = s < 5.6 ? 0 : s < 6.05 ? 1 : s < 6.3 ? 2 : 3,
      pt = STROKES[j][Math.floor(done[j] * (STROKES[j].length - 1))];
    goal = [w.x + pt[0] * k, w.y + pt[1] * k];
    up = s < 2.25 ? 1 : 0;
    if (s < 1.8) {
      goal = [a.x + a.w * q + Math.sin(q * 60) * 5, a.y + a.h / 2 + Math.cos(q * 60) * 7];
      up = s < 0.7 ? 1 : 0;
    }
    if (s > 7.3 || scrollY > 5) {
      intro = false;
      done = [1, 1, 1, 1];
      hi.forEach((c) => c.classList.add("on"));
      word();
    }
  } else {
    const max = document.body.scrollHeight - innerHeight,
      end = pieces.length ? pieces.at(-1).s + pieces.at(-1).budget : 0;
    const target =
      scrollY < 2 ? 0 : Math.max(scrollY + innerHeight * 0.62, end - (max - 20 - scrollY) * 2.5);
    cur += (target - cur) * 0.22;
    const w = box(W),
      k = w.w / 760;
    let at = [w.x + 70 * k, w.y + 244 * k],
      busy = false;
    pieces.forEach((p) => {
      const v = Math.max(0, Math.min(1, (cur - p.s) / p.budget));
      if (v !== p.v) {
        p.draw(v);
        p.v = v;
        if (p.fade) {
          p.fade.style.opacity = 0.15 + 0.85 * v;
          p.fade.style.translate = `0 ${20 * (1 - v)}px`;
        }
      }
      if (v > 0) {
        at = p.at(v);
        busy = v < 1;
      }
    });
    goal = hover || at;
    up = busy || doodle ? 0 : 1;
  }
  if (dip) {
    const b = box($("#bottle"));
    goal = [b.x + b.w / 2, b.y + 22];
    up = 0;
    if (Date.now() > dip) {
      dip = 0;
      ink++;
      const o = document.createElement("i");
      o.className = "drop";
      o.style.cssText = `left:${tip[0]}px;top:${tip[1]}px;background:${col()}`;
      document.body.append(o);
      setTimeout(() => o.remove(), 900);
      $("#liq").style.fill = col();
      try {
        localStorage.setItem("ink", ink % 4);
      } catch (e) {}
    }
  }
  pen();
  requestAnimationFrame(frame);
}

// ===== Project popup =====
$$(".card").forEach(
  (c, i) =>
    (c.onclick = (e) => {
      e.preventDefault();
      const d = $("#info");
      d.querySelector("h3").textContent = WORK[i][0];
      const p = d.querySelectorAll("p");
      p[0].textContent = WORK[i][1];
      p[1].textContent = TECH[i];
      d.querySelector("a").href = c.href;
      d.showModal();
    }),
);

// ===== Live demo button in the popup =====
TECH.push("Python, Django");
$$(".card").forEach((c, i) =>
  c.addEventListener("click", () => {
    const live = $("#live");
    live.hidden = !LIVE[WORK[i][0]];
    live.href = LIVE[WORK[i][0]] || "#";
    $("#github").hidden = !WORK[i][2];
  }),
);

// ===== Drawing on the first screen, ink bottle, start-up =====
const D = $("#draw"),
  dx = D.getContext("2d"),
  hero = $("#hero");
function size() {
  const old = document.createElement("canvas");
  old.width = D.width;
  old.height = D.height;
  if (D.width) old.getContext("2d").drawImage(D, 0, 0);
  D.width = hero.clientWidth;
  D.height = hero.clientHeight;
  if (old.width) dx.drawImage(old, 0, 0);
}
hero.onpointerdown = (e) => {
  if (e.pointerType == "touch" || e.target.closest("a,button")) return;
  e.preventDefault();
  const b = box(D);
  doodle = [e.pageX - b.x, e.pageY - b.y];
};
hero.onpointermove = (e) => {
  if (e.pointerType == "touch") return;
  hover = [e.pageX, e.pageY];
  if (doodle) {
    const b = box(D),
      p = [e.pageX - b.x, e.pageY - b.y];
    dx.fillStyle = dx.strokeStyle = col();
    nib(dx, doodle, p, 8);
    doodle = p;
  }
};
hero.onpointerleave = () => (hover = null);
onpointerup = () => (doodle = null);
$("#bottle").onclick = () => (dip = Date.now() + 700);
let timer;
onresize = () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    size();
    build();
  }, 150);
};
document.fonts.ready.then(() => {
  $("#liq").style.fill = col();
  size();
  build();
  if (!still) requestAnimationFrame(frame);
  else $("#top").hidden = true;
});

// ===== Auto typing line: edit the roles here =====
const ROLES = ['Django Developer', 'Laravel Developer', 'ERP System Builder', 'QA & Automation Learner'];
let role = 0, length = 0, step = 1;
(function type() {
  length += step;
  document.getElementById('typed').textContent = ROLES[role].slice(0, length);
  let wait = step > 0 ? 90 : 45;
  if (length === ROLES[role].length) { step = -1; wait = 1500; }
  if (length === 0) { step = 1; role = (role + 1) % ROLES.length; wait = 300; }
  setTimeout(type, wait);
})();